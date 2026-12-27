"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { RoomPerson, Signal } from "@/content/room";

export type Cam = "off" | "camera" | "screen";
export type Remote = { id: number; stream: MediaStream; cam: Cam; ok: boolean };
type Link = { pc: RTCPeerConnection; peer: string; first: boolean; wait: RTCIceCandidateInit[]; stream: MediaStream; cam: Cam; fails: number };

/**
 * Voice and video between everyone in the call, straight from device to device. Of each pair
 * the lower user id calls and the other answers, so the two never talk over each other.
 */
export function useCall({ me, peer, people, ice, send }: { me: number; peer: string; people: RoomPerson[]; ice: RTCIceServer[]; send: (b: Record<string, unknown>) => Promise<boolean> }) {
  const [on, setOn] = useState(false);
  const [mic, setMic] = useState(true);
  const [cam, setCam] = useState<Cam>("off");
  const [remotes, setRemotes] = useState<Remote[]>([]);
  const [localVideo, setLocalVideo] = useState<MediaStream | null>(null);
  const [error, setError] = useState<"full" | "blocked" | "trouble" | null>(null);
  const links = useRef(new Map<number, Link>());
  const audio = useRef<MediaStreamTrack | null>(null);
  const video = useRef<MediaStreamTrack | null>(null);
  const camNow = useRef<Cam>("off");
  const live = useRef(false);
  const folk = useRef(people);
  useEffect(() => { folk.current = people; });

  const show = useCallback(() => setRemotes([...links.current].map(([id, l]) => ({ id, stream: l.stream, cam: l.cam, ok: l.pc.connectionState === "connected" }))), []);
  const signal = useCallback((user: number, l: Link, data: Partial<Signal>) => void send({ do: "signal", user, data: { peer, to: l.peer, cam: camNow.current, ...data } }), [send, peer]);

  /** Less picture quality when many people are in the call, so it works on phone data. */
  const tune = useCallback(() => {
    for (const l of links.current.values())
      for (const s of l.pc.getSenders()) {
        if (s.track?.kind !== "video") continue;
        const p = s.getParameters();
        if (!p.encodings?.length) continue;
        p.encodings[0].maxBitrate = camNow.current === "screen" ? 900_000 : links.current.size > 3 ? 120_000 : 300_000;
        void s.setParameters(p).catch(() => {});
      }
  }, []);

  const drop = useCallback((id: number) => {
    links.current.get(id)?.pc.close();
    links.current.delete(id);
    show();
  }, [show]);

  const offer = useCallback(async (id: number, l: Link, again = false) => {
    await l.pc.setLocalDescription(await l.pc.createOffer({ iceRestart: again }));
    signal(id, l, { description: l.pc.localDescription!.toJSON() });
  }, [signal]);

  const connect = useCallback((id: number, theirs: string): Link => {
    const old = links.current.get(id);
    if (old?.peer === theirs) return old;
    old?.pc.close();
    const pc = new RTCPeerConnection({ iceServers: ice });
    const l: Link = { pc, peer: theirs, first: me < id, wait: [], stream: new MediaStream(), cam: "off", fails: 0 };
    links.current.set(id, l);
    pc.onicecandidate = (e) => e.candidate && signal(id, l, { candidate: e.candidate.toJSON() });
    pc.ontrack = (e) => { l.stream.addTrack(e.track); show(); };
    pc.onconnectionstatechange = () => {
      if (pc.connectionState === "connected") { l.fails = 0; setError((x) => (x === "trouble" ? null : x)); tune(); }
      if (pc.connectionState === "failed") {
        if (++l.fails > 1) setError("trouble");
        if (l.first && l.fails < 4) void offer(id, l, true).catch(() => {});
      }
      show();
    };
    if (l.first) {
      pc.addTransceiver(audio.current ?? "audio", { direction: "sendrecv" });
      const v = pc.addTransceiver("video", { direction: "sendrecv" });
      void v.sender.replaceTrack(video.current).then(() => offer(id, l)).catch(() => {});
    }
    show();
    return l;
  }, [ice, me, offer, show, signal, tune]);

  const onSignal = useCallback(async (from: number, d: Signal) => {
    if (!live.current) return;
    let l = links.current.get(from);
    if (l?.peer !== d.peer) {
      if (!d.description || d.description.type !== "offer") return;
      l = connect(from, d.peer);
    }
    if (d.cam) { l.cam = d.cam; show(); }
    try {
      if (d.description) {
        await l.pc.setRemoteDescription(d.description);
        for (const c of l.wait.splice(0)) await l.pc.addIceCandidate(c);
        if (d.description.type === "offer") {
          for (const t of l.pc.getTransceivers()) {
            t.direction = "sendrecv";
            await t.sender.replaceTrack(t.receiver.track.kind === "audio" ? audio.current : video.current);
          }
          await l.pc.setLocalDescription(await l.pc.createAnswer());
          signal(from, l, { description: l.pc.localDescription!.toJSON() });
        }
      } else if (d.candidate) {
        if (l.pc.remoteDescription) await l.pc.addIceCandidate(d.candidate);
        else l.wait.push(d.candidate);
      }
    } catch (e) {
      console.warn("Call message not used", e);
    }
  }, [connect, show, signal]);

  // Call everyone who is in the call, and let go of those who left.
  const inCall = people.filter((p) => p.call && p.id !== me).map((p) => `${p.id}:${p.peer}`).join(",");
  useEffect(() => {
    if (!on) return;
    const now = new Map(inCall.split(",").filter(Boolean).map((x) => [Number(x.split(":")[0]), x.split(":")[1]]));
    for (const [id, l] of links.current) if (now.get(id) !== l.peer) drop(id);
    for (const [id, theirs] of now) if (me < id) connect(id, theirs);
  }, [on, inCall, me, connect, drop]);

  const setVideo = useCallback(async (track: MediaStreamTrack | null, kind: Cam) => {
    video.current?.stop();
    video.current = track;
    camNow.current = kind;
    setCam(kind);
    setLocalVideo(track ? new MediaStream([track]) : null);
    for (const [id, l] of links.current) {
      const t = l.pc.getTransceivers().find((x) => x.receiver.track.kind === "video");
      await t?.sender.replaceTrack(track).catch(() => {});
      signal(id, l, {});
    }
    tune();
  }, [signal, tune]);

  const leave = useCallback(() => {
    live.current = false;
    for (const id of [...links.current.keys()]) drop(id);
    audio.current?.stop();
    audio.current = null;
    void setVideo(null, "off");
    setOn(false);
    void send({ do: "call", on: false });
  }, [drop, send, setVideo]);

  const join = useCallback(async () => {
    setError(null);
    try {
      const s = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
      audio.current = s.getAudioTracks()[0];
    } catch {
      return setError("blocked");
    }
    if (!(await send({ do: "call", on: true }))) {
      audio.current?.stop();
      return setError("full");
    }
    live.current = true;
    setMic(true);
    setOn(true);
  }, [send]);

  const toggleMic = useCallback(() => {
    if (!audio.current) return;
    audio.current.enabled = !audio.current.enabled;
    setMic(audio.current.enabled);
  }, []);
  const toggleCam = useCallback(async () => {
    if (camNow.current === "camera") return setVideo(null, "off");
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 480 }, height: { ideal: 360 }, frameRate: { ideal: 15 } } });
      await setVideo(s.getVideoTracks()[0], "camera");
    } catch { setError("blocked"); }
  }, [setVideo]);
  const toggleScreen = useCallback(async () => {
    if (camNow.current === "screen") return setVideo(null, "off");
    try {
      const s = await navigator.mediaDevices.getDisplayMedia({ video: { frameRate: 10 } });
      const t = s.getVideoTracks()[0];
      t.onended = () => void setVideo(null, "off");
      await setVideo(t, "screen");
    } catch { /* they changed their mind */ }
  }, [setVideo]);

  useEffect(() => {
    const all = links.current;
    return () => { for (const l of all.values()) l.pc.close(); all.clear(); audio.current?.stop(); video.current?.stop(); };
  }, []);
  return { on, mic, cam, remotes, localVideo, error, join, leave, toggleMic, toggleCam, toggleScreen, onSignal, audio };
}
