"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { endClass, saveClassRecording } from "@/app/room-actions";
import { recordType } from "@/components/videos/recorder";
import { sendFile } from "@/components/upload";
import { BACKGROUNDS, COLOURS, MAX_CALL, MAX_PAGES, POLL_OPTIONS, ROOM_TEXT as T, TOOLS, type Background, type PollKind, type RoomPerson, type RoomState, type Tool } from "@/content/room";
import { clockText } from "@/content/videos";
import { Board, newId } from "./board";
import { drawBoard, pageImages, pdfOf } from "./draw";
import { useCall, type Remote } from "./use-call";
import { useRoom, type Chat, type Poll } from "./use-room";

type Props = {
  roomKey: string; title: string; me: number; tutor: boolean; first: RoomState; ice: RTCIceServer[]; meetingUrl: string | null; back: string; endsAt: number;
  topics: { id: number; title: string }[]; canSaveBoard: boolean; canRecord: boolean; canDraft: boolean;
};
const chip = "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl px-3 text-sm font-semibold transition disabled:opacity-40";
const dark = `${chip} bg-white/10 text-white hover:bg-white/20`;

export function LiveRoom(p: Props) {
  const callRef = useRef<ReturnType<typeof useCall> | null>(null);
  const { peer, state, lost, send, board, pageMarks, mark, erase } = useRoom(p.roomKey, p.first, (from, d) => void callRef.current?.onSignal(from, d));
  const call = useCall({ me: p.me, peer, people: state.people, ice: p.ice, send });
  useEffect(() => { callRef.current = call; });

  const canvas = useRef<HTMLCanvasElement>(null);
  const [tool, setTool] = useState<Tool>("pen");
  const [colour, setColour] = useState(COLOURS[0]);
  const [thick, setThick] = useState(5);
  const [zoom, setZoom] = useState(1);
  const [panel, setPanel] = useState<"people" | "chat" | "poll" | null>(null);
  const [ending, setEnding] = useState(false);
  const [hideScreen, setHideScreen] = useState(false);
  // Learners follow the tutor's page.
  const page = state.page;
  const canDraw = p.tutor || state.draw;
  const marks = pageMarks(page);
  const bg = board.backs.get(page) ?? "plain";
  const mineOn = state.people.find((x) => x.id === p.me);
  const name = (id: number) => state.people.find((x) => x.id === id)?.name ?? "";
  const screen = call.remotes.find((r) => r.cam === "screen");
  const hands = state.people.filter((x) => x.hand && x.id !== p.me).length;
  const [readChat, setReadChat] = useState(0);
  const unread = panel === "chat" ? 0 : board.chat.filter((c) => c.id > readChat && c.by !== p.me).length;
  const open = (x: typeof panel) => {
    setReadChat(board.chat.at(-1)?.id ?? 0);
    setPanel(panel === x ? null : x);
  };
  const undo = () => {
    const last = marks.filter((m) => m.id.startsWith(`${peer}-`)).at(-1);
    if (last) erase([last.id]);
  };
  const addPicture = async (f: File) => {
    try {
      const bmp = await createImageBitmap(f);
      const k = Math.min(1, 1100 / bmp.width, 900 / bmp.height);
      const c = Object.assign(document.createElement("canvas"), { width: Math.round(bmp.width * k), height: Math.round(bmp.height * k) });
      c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
      let q = 0.85, s = c.toDataURL("image/jpeg", q);
      while (s.length > 690_000 && q > 0.3) s = c.toDataURL("image/jpeg", (q -= 0.15));
      if (s.length > 700_000) throw new Error();
      mark({ id: newId(peer), page, t: "image", p: [60, 50, 60 + c.width, 50 + c.height], s });
    } catch { window.alert(T.imageBig); }
  };
  const finish = useCallback(async (o: { topic: string; save: boolean; draft: boolean }) => {
    const fd = new FormData();
    fd.set("key", p.roomKey);
    if (o.topic) fd.set("topic_id", o.topic);
    const pages = Array.from({ length: state.pages }, (_, i) => ({ marks: pageMarks(i), bg: board.backs.get(i) ?? ("plain" as Background) })).filter((x) => x.marks.length);
    const pics = pages.length && (o.save || o.draft) ? await pageImages(pages) : [];
    if (o.save && pics.length) fd.set("pdf", new File([await pdfOf(pics)], "class-board.pdf", { type: "application/pdf" }));
    if (o.draft) { fd.set("draft", "1"); pics.slice(0, 8).forEach((b, i) => fd.append("page", new File([b], `page${i}.jpg`, { type: "image/jpeg" }))); }
    return endClass(fd);
  }, [p.roomKey, state.pages, pageMarks, board.backs]);

  if (!state.open)
    return <Full><p className="text-2xl font-bold">{T.over}</p><p className="mt-2 text-white/80">{T.overHelp}</p><Link href={p.back} className={`${chip} mt-6 bg-white text-ink-900`}>{T.back}</Link></Full>;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-ink-900 text-ink-900">
      <header className="flex flex-wrap items-center gap-2 px-3 py-2 text-white">
        <Link href={p.back} className={dark} aria-label={T.back}>←</Link>
        <h1 className="min-w-0 flex-1 truncate text-sm font-semibold sm:text-base">{p.title}</h1>
        <TimeLeft until={p.endsAt} />
        {p.meetingUrl && <a href={p.meetingUrl} target="_blank" rel="noreferrer" className={`${dark} hidden sm:inline-flex`}>{T.meeting}</a>}
        {p.tutor && p.canRecord && <Record canvas={canvas} roomKey={p.roomKey} mic={call.audio} repaint={() => { const c = canvas.current?.getContext("2d"); if (c) drawBoard(c, marks, bg); }} />}
        {p.tutor && <button type="button" onClick={() => setEnding(true)} className={`${chip} bg-red-600 text-white hover:bg-red-700`}>{T.end}</button>}
      </header>
      {lost && <p role="status" className="bg-sun-400 px-3 py-1 text-center text-sm font-semibold">{T.lost}</p>}
      {call.error && <p role="alert" className="bg-sun-100 px-3 py-2 text-center text-sm">{call.error === "full" ? T.callFull(MAX_CALL) : call.error === "blocked" ? T.callBlocked : T.callTrouble}{call.error === "trouble" && p.meetingUrl && <> <a href={p.meetingUrl} target="_blank" rel="noreferrer" className="font-bold underline">{T.meeting}</a></>}</p>}

      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <main className="flex min-h-0 min-w-0 flex-1 flex-col gap-2 px-2 pb-2">
          <Faces call={call} people={state.people} me={p.me} />
          <div className="relative min-h-0 flex-1">
            <Board canvas={canvas} marks={marks} bg={bg} page={page} tool={tool} colour={colour} width={thick} canDraw={canDraw} zoom={zoom} peer={peer} onMark={mark} onErase={erase} />
            {screen && !hideScreen && <div className="absolute inset-0 flex flex-col rounded-xl bg-black"><Video stream={screen.stream} className="min-h-0 w-full flex-1 object-contain" /><button type="button" onClick={() => setHideScreen(true)} className={`${chip} absolute right-2 top-2 bg-white`}>Board</button></div>}
            {screen && hideScreen && <button type="button" onClick={() => setHideScreen(false)} className={`${chip} absolute right-2 top-2 bg-brand-700 text-white`}>🖥️ {name(screen.id)}</button>}
          </div>
          {canDraw && (
            <div className="flex items-center gap-1 overflow-x-auto rounded-xl bg-white p-1.5 lg:flex-wrap" role="toolbar" aria-label="Board tools">
              {TOOLS.map((x) => <button key={x.id} type="button" title={x.label} aria-label={x.label} aria-pressed={tool === x.id} onClick={() => setTool(x.id)} className={`${chip} min-w-11 shrink-0 px-2 text-base ${tool === x.id ? "bg-brand-700 text-white" : "hover:bg-ink-100"}`}>{x.sign}</button>)}
              <span className="mx-1 h-7 w-px shrink-0 bg-ink-200" />
              {COLOURS.map((c) => <button key={c} type="button" aria-label={`Colour ${c}`} aria-pressed={colour === c} onClick={() => setColour(c)} className={`h-9 w-9 shrink-0 rounded-full border-4 ${colour === c ? "border-brand-400" : "border-white"}`} style={{ background: c }} />)}
              <select aria-label="Thickness" value={thick} onChange={(e) => setThick(Number(e.target.value))} className="h-10 shrink-0 rounded-lg border border-ink-200 px-1 text-sm">{[3, 5, 9, 16].map((n) => <option key={n} value={n}>{n === 3 ? "Thin" : n === 5 ? "Normal" : n === 9 ? "Thick" : "Very thick"}</option>)}</select>
              <button type="button" onClick={undo} className={`${chip} shrink-0 hover:bg-ink-100`}>↶ {T.undo}</button>
              {p.tutor && (
                <>
                  <label className={`${chip} shrink-0 cursor-pointer hover:bg-ink-100`}>🖼️<span className="sr-only">Add a picture</span><input type="file" accept="image/*" className="sr-only" onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ""; if (f) void addPicture(f); }} /></label>
                  <select aria-label="Paper" value={bg} onChange={(e) => send({ do: "back", page, bg: e.target.value })} className="h-10 shrink-0 rounded-lg border border-ink-200 px-1 text-sm">{BACKGROUNDS.map((b) => <option key={b.id} value={b.id}>{b.label}</option>)}</select>
                  <button type="button" onClick={() => window.confirm(T.clearAsk) && send({ do: "clear", page })} className={`${chip} shrink-0 text-red-700 hover:bg-red-50`}>{T.clear}</button>
                </>
              )}
            </div>
          )}
          <div className="flex flex-wrap items-center gap-1.5 text-white">
            {p.tutor && <button type="button" className={dark} disabled={page === 0} onClick={() => send({ do: "page", page: page - 1 })} aria-label="Previous page">‹</button>}
            <span className="px-1 text-xs tabular-nums text-white/80">{T.page(page + 1, state.pages)}</span>
            {p.tutor && (page + 1 < state.pages ? <button type="button" className={dark} onClick={() => send({ do: "page", page: page + 1 })} aria-label="Next page">›</button> : <button type="button" className={dark} disabled={page + 1 >= MAX_PAGES} onClick={() => send({ do: "page", page: page + 1 })}>+ {T.addPage}</button>)}
            <button type="button" className={dark} onClick={() => setZoom(zoom === 1 ? 1.75 : zoom === 1.75 ? 2.5 : 1)} aria-label={T.zoom}>🔍 {Math.round(zoom * 100)}%</button>
            <span className="flex-1" />
            {!call.on ? <button type="button" title={T.joinCallHelp} onClick={call.join} className={`${chip} bg-emerald-600 text-white hover:bg-emerald-700`}>🔊 {T.joinCall}</button> : (
              <>
                <button type="button" onClick={call.toggleMic} aria-pressed={call.mic} aria-label={call.mic ? T.micOn : T.micOff} className={call.mic ? dark : `${chip} bg-red-600 text-white`}>{call.mic ? "🎙️" : "🔇"}</button>
                <button type="button" onClick={call.toggleCam} aria-pressed={call.cam === "camera"} aria-label={call.cam === "camera" ? T.camOn : T.camOff} className={call.cam === "camera" ? `${chip} bg-emerald-600 text-white` : dark}>📷</button>
                {p.tutor && <button type="button" onClick={call.toggleScreen} aria-label={call.cam === "screen" ? T.shareStop : T.share} className={`hidden sm:inline-flex ${call.cam === "screen" ? `${chip} bg-emerald-600 text-white` : dark}`}>🖥️</button>}
                <button type="button" onClick={call.leave} aria-label={T.leaveCall} className={`${chip} bg-red-600 text-white`}>✆</button>
              </>
            )}
            {!p.tutor && <button type="button" onClick={() => send({ do: "hand", on: !mineOn?.hand })} aria-pressed={mineOn?.hand} className={mineOn?.hand ? `${chip} bg-sun-400 text-ink-900` : dark}>✋<span className="hidden sm:inline">{mineOn?.hand ? T.handDown : T.hand}</span></button>}
            <button type="button" onClick={() => open("people")} aria-pressed={panel === "people"} className={dark}>👥 {state.people.length}{hands > 0 && <span className="rounded-full bg-sun-400 px-1.5 text-ink-900">✋{hands}</span>}</button>
            <button type="button" onClick={() => open("chat")} aria-pressed={panel === "chat"} aria-label={T.chat} className={dark}>💬{unread > 0 && <span className="rounded-full bg-red-600 px-1.5">{unread}</span>}</button>
            {p.tutor && <button type="button" onClick={() => open("poll")} aria-pressed={panel === "poll"} aria-label={T.poll} className={dark}>📊</button>}
          </div>
        </main>
        {panel && (
          <aside className="flex max-h-[45dvh] shrink-0 flex-col rounded-t-2xl bg-white p-4 lg:max-h-none lg:w-80 lg:rounded-none">
            <div className="mb-2 flex items-center"><h2 className="flex-1 font-semibold">{panel === "chat" ? T.chat : panel === "poll" ? T.poll : T.people}</h2><button type="button" onClick={() => open(panel)} aria-label="Close" className="h-10 w-10 text-xl">×</button></div>
            {panel === "people" && <People people={state.people} tutor={p.tutor} me={p.me} draw={state.draw} send={send} />}
            {panel === "chat" && <ChatBox chat={board.chat} me={p.me} tutor={p.tutor} name={name} send={send} />}
            {panel === "poll" && p.tutor && <PollMaker key={board.poll?.id ?? 0} poll={board.poll} send={send} />}
          </aside>
        )}
      </div>
      {!p.tutor && board.poll && <PollAnswer key={board.poll.id} poll={board.poll} me={p.me} send={send} />}
      {ending && <EndClass {...p} onCancel={() => setEnding(false)} onEnd={finish} />}
    </div>
  );
}

function Full({ children }: { children: React.ReactNode }) {
  return <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-brand-900 p-6 text-center text-white">{children}</div>;
}

function TimeLeft({ until }: { until: number }) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const go = () => setLeft(Math.ceil((until - Date.now()) / 60_000));
    const a = setTimeout(go, 0), t = setInterval(go, 15_000);
    return () => { clearTimeout(a); clearInterval(t); };
  }, [until]);
  if (left == null || left > 600 || left < -600) return null;
  return <span className={`text-xs tabular-nums ${left <= 5 ? "font-bold text-sun-300" : "text-white/75"}`}>{left > 0 ? `${left} min left` : "Time is up"}</span>;
}

function Video({ stream, muted = false, className }: { stream: MediaStream; muted?: boolean; className: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => { if (ref.current && ref.current.srcObject !== stream) ref.current.srcObject = stream; }, [stream]);
  return <video ref={ref} autoPlay playsInline muted={muted} className={className} />;
}

function Face({ r, label, own }: { r?: Remote; label: string; own?: MediaStream | null }) {
  const seen = own ? true : r?.cam === "camera";
  return (
    <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-ink-700 sm:h-20 sm:w-28">
      {(own || r) && <Video stream={own ?? r!.stream} muted={Boolean(own)} className={`h-full w-full object-cover ${seen ? "" : "opacity-0"}`} />}
      {!seen && <span className="absolute inset-0 flex items-center justify-center text-2xl font-bold text-white/80">{label.slice(0, 1).toUpperCase()}</span>}
      <span className="absolute inset-x-0 bottom-0 truncate bg-black/50 px-1.5 text-xs text-white">{r && !r.ok ? "… " : ""}{label}</span>
    </div>
  );
}

/** Small pictures of the people in the call. Their sound plays from here. */
function Faces({ call, people, me }: { call: ReturnType<typeof useCall>; people: RoomPerson[]; me: number }) {
  if (!call.on) return null;
  return (
    <div className="flex gap-2 overflow-x-auto">
      <Face label={`${people.find((p) => p.id === me)?.name ?? ""}${call.mic ? "" : " 🔇"}`} own={call.localVideo} />
      {call.remotes.map((r) => <Face key={r.id} r={r} label={people.find((p) => p.id === r.id)?.name ?? "…"} />)}
    </div>
  );
}

type Send = (b: Record<string, unknown>) => Promise<boolean>;

function People({ people, tutor, me, draw, send }: { people: RoomPerson[]; tutor: boolean; me: number; draw: boolean; send: Send }) {
  return (
    <div className="overflow-y-auto text-sm">
      {tutor && <label className="mb-3 flex items-center gap-2 rounded-lg bg-ink-50 p-3"><input type="checkbox" checked={draw} onChange={(e) => send({ do: "draw", on: e.target.checked })} className="h-5 w-5 accent-brand-700" />{T.letDraw}</label>}
      <ul className="divide-y divide-ink-100">
        {[...people].sort((a, b) => Number(b.hand) - Number(a.hand)).map((p) => (
          <li key={p.id} className="flex min-h-11 items-center gap-2">
            <span className="flex-1">{p.name}{p.id === me && " (you)"}{p.tutor && <span className="ml-1 text-xs text-brand-700">{T.tutor}</span>}</span>
            {p.call && <span aria-label="In the call">🔊</span>}
            {p.hand && (tutor ? <button type="button" onClick={() => send({ do: "lower", user: p.id })} title={T.handDown} className="min-h-10 px-2 text-lg">✋</button> : <span>✋</span>)}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ChatBox({ chat, me, tutor, name, send }: { chat: Chat[]; me: number; tutor: boolean; name: (id: number) => string; send: Send }) {
  const end = useRef<HTMLDivElement>(null);
  const [text, setText] = useState("");
  useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [chat.length]);
  return (
    <>
      <div className="min-h-24 flex-1 space-y-2 overflow-y-auto text-sm" aria-live="polite">
        {chat.length === 0 && <p className="text-ink-500">{T.chatEmpty}</p>}
        {chat.map((c) => (
          <div key={c.id} className={`w-fit max-w-[90%] rounded-xl px-3 py-2 ${c.by === me ? "ml-auto bg-brand-100" : "bg-ink-50"}`}>
            <p className="text-xs font-semibold text-ink-600">{c.by === me ? "You" : name(c.by)}{tutor && <button type="button" onClick={() => send({ do: "unchat", id: c.id })} className="ml-2 font-normal text-red-700 underline">{T.removeMsg}</button>}</p>
            <p className="whitespace-pre-wrap break-words">{c.text}</p>
          </div>
        ))}
        <div ref={end} />
      </div>
      <form className="mt-3 flex gap-2" onSubmit={(e) => { e.preventDefault(); if (!text.trim()) return; void send({ do: "chat", text }); setText(""); }}>
        <input value={text} onChange={(e) => setText(e.target.value)} maxLength={1000} aria-label={T.chatPlaceholder} placeholder={T.chatPlaceholder} className="min-w-0 flex-1 rounded-lg border border-ink-200 px-3 text-base" />
        <button className={`${chip} bg-brand-700 text-white`}>{T.send}</button>
      </form>
    </>
  );
}

function Bars({ options, counts, mine }: { options: string[]; counts: number[]; mine?: number }) {
  const all = Math.max(1, counts.reduce((a, b) => a + b, 0));
  return <ul className="space-y-2 text-sm">{options.map((o, i) => <li key={i} className="relative overflow-hidden rounded-lg bg-ink-50"><span aria-hidden className="absolute inset-y-0 left-0 bg-brand-200" style={{ width: `${(counts[i] / all) * 100}%` }} /><span className="relative flex justify-between px-3 py-2 font-semibold"><span>{o}{mine === i && " ✓"}</span><span>{counts[i]}</span></span></li>)}</ul>;
}

function PollMaker({ poll, send }: { poll: Poll | null; send: Send }) {
  const [kind, setKind] = useState<PollKind>("ok");
  const [q, setQ] = useState("");
  if (poll && !poll.counts) {
    const counts = poll.options.map((_, i) => [...poll.votes.values()].filter((v) => v === i).length);
    return <div className="space-y-3">{poll.q && <p className="font-semibold">{poll.q}</p>}<Bars options={poll.options} counts={counts} /><p className="text-sm text-ink-600">{T.pollCount(poll.votes.size)}</p><button type="button" onClick={() => send({ do: "endpoll", poll: poll.id })} className={`${chip} w-full bg-brand-700 text-white`}>{T.pollClose}</button></div>;
  }
  return (
    <form className="space-y-3 text-sm" onSubmit={(e) => { e.preventDefault(); void send({ do: "poll", q, options: POLL_OPTIONS[kind] }); }}>
      {poll?.counts && <div className="border-b border-ink-100 pb-3">{poll.q && <p className="mb-2 font-semibold">{poll.q}</p>}<Bars options={poll.options} counts={poll.counts} /></div>}
      <label className="block font-medium">{T.pollAsk}<input value={q} onChange={(e) => setQ(e.target.value)} maxLength={300} className="mt-1 w-full rounded-lg border border-ink-200 p-2 text-base" /></label>
      <div className="flex flex-wrap gap-2">{(Object.keys(T.pollKinds) as PollKind[]).map((k) => <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)} className={`${chip} ${kind === k ? "bg-brand-100 ring-2 ring-brand-500" : "bg-ink-50"}`}>{T.pollKinds[k]}</button>)}</div>
      <button className={`${chip} w-full bg-brand-700 text-white`}>{T.pollStart}</button>
    </form>
  );
}

function PollAnswer({ poll, me, send }: { poll: Poll; me: number; send: Send }) {
  const [mine, setMine] = useState<number | undefined>(poll.votes.get(me));
  const [closed, setClosed] = useState(false);
  if (closed) return null;
  return (
    <div role="dialog" aria-label={T.poll} className="absolute inset-x-3 bottom-20 mx-auto max-w-md rounded-2xl bg-white p-4 shadow-2xl ring-1 ring-ink-200">
      <div className="mb-3 flex items-start"><p className="flex-1 font-semibold">{poll.q || (poll.counts ? T.poll : T.pollAnswer)}</p>{(poll.counts || mine != null) && <button type="button" onClick={() => setClosed(true)} aria-label="Close" className="h-9 w-9 text-xl">×</button>}</div>
      {poll.counts ? <Bars options={poll.options} counts={poll.counts} mine={mine} /> : (
        <>
          <div className="grid grid-cols-2 gap-2">{poll.options.map((o, i) => <button key={i} type="button" aria-pressed={mine === i} onClick={() => { setMine(i); void send({ do: "vote", poll: poll.id, choice: i }); }} className={`min-h-14 rounded-xl text-lg font-bold ${mine === i ? "bg-brand-700 text-white" : "bg-brand-50"}`}>{o}</button>)}</div>
          {mine != null && <p className="mt-2 text-xs text-ink-600">{T.pollThanks}</p>}
        </>
      )}
    </div>
  );
}

/** Records the board and the tutor's own microphone, then sends it as a draft video. */
function Record({ canvas, roomKey, mic, repaint }: { canvas: React.RefObject<HTMLCanvasElement | null>; roomKey: string; mic: React.RefObject<MediaStreamTrack | null>; repaint: () => void }) {
  const [on, setOn] = useState(false);
  const [sec, setSec] = useState(0);
  const [note, setNote] = useState<string | null>(null);
  const [rescue, setRescue] = useState<string | null>(null);
  const rec = useRef<MediaRecorder | null>(null);
  const paint = useRef(repaint);
  useEffect(() => { paint.current = repaint; });
  useEffect(() => {
    if (!on) return;
    const t0 = Date.now();
    // A still board sends no pictures by itself, so it is painted again every second.
    const t = setInterval(() => { setSec((Date.now() - t0) / 1000); paint.current(); }, 1000);
    return () => clearInterval(t);
  }, [on]);
  const start = async () => {
    const type = recordType();
    if (!type || !canvas.current) return setNote("This browser cannot record.");
    setNote(null);
    let own: MediaStream | null = null;
    try {
      // A copy of the microphone that stays on even when it is muted for the class.
      own = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, ...(mic.current?.getSettings().deviceId ? { deviceId: mic.current.getSettings().deviceId } : {}) } });
    } catch { return setNote(T.callBlocked); }
    const pictures = canvas.current.captureStream(8);
    const r = new MediaRecorder(new MediaStream([...pictures.getVideoTracks(), ...own.getAudioTracks()]), { mimeType: type, videoBitsPerSecond: 600_000, audioBitsPerSecond: 48_000 });
    const bits: Blob[] = [];
    const t0 = Date.now();
    r.ondataavailable = (e) => e.data.size && bits.push(e.data);
    r.onstop = async () => {
      own!.getTracks().forEach((t) => t.stop());
      setOn(false);
      const file = new Blob(bits, { type: type.split(";")[0] });
      try {
        const id = await sendFile(file, "video", (n) => setNote(T.recordSaving(n)));
        const fd = new FormData();
        fd.set("key", roomKey); fd.set("upload", id); fd.set("duration", String(Math.round((Date.now() - t0) / 1000)));
        const a = await saveClassRecording(fd);
        if (a?.error) throw new Error(a.error);
        setNote(T.recordSaved);
      } catch {
        setNote(T.recordLost);
        setRescue(URL.createObjectURL(file));
      }
    };
    rec.current = r;
    r.start(2000);
    setSec(0);
    setOn(true);
  };
  return (
    <span className="flex items-center gap-2">
      {note && <span role="status" className="max-w-52 text-xs">{note} {rescue && <a href={rescue} download="class-recording" className="font-bold underline">Save</a>}</span>}
      <button type="button" title={T.recordHelp} onClick={() => (on ? rec.current?.stop() : void start())} aria-label={on ? T.recordStop : T.record} className={on ? `${chip} bg-red-600 text-white` : dark}>{on ? `■ ${clockText(sec)}` : "⏺"}<span className="hidden xl:inline">{on ? "" : T.record}</span></button>
    </span>
  );
}

function EndClass({ topics, canSaveBoard, canDraft, onCancel, onEnd }: Props & { onCancel: () => void; onEnd: (o: { topic: string; save: boolean; draft: boolean }) => Promise<{ error?: string } | null> }) {
  const [save, setSave] = useState(canSaveBoard);
  const [draft, setDraft] = useState(canDraft);
  const [topic, setTopic] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  return (
    <div className="fixed inset-0 z-10 flex items-end justify-center bg-black/60 p-3 sm:items-center">
      <form role="dialog" aria-label={T.endTitle} className="w-full max-w-md space-y-4 rounded-2xl bg-white p-6 text-sm" onSubmit={async (e) => { e.preventDefault(); setBusy(true); const r = await onEnd({ topic, save, draft: draft && Boolean(topic) }).catch((x: Error) => { if (/NEXT_REDIRECT/.test(x.message)) throw x; return { error: x.message }; }); if (r?.error) { setError(r.error); setBusy(false); } }}>
        <h2 className="text-lg font-bold">{T.endTitle}</h2>
        {topics.length > 0 && <label className="block font-medium">What was the lesson?<select value={topic} onChange={(e) => setTopic(e.target.value)} className="mt-1 w-full rounded-lg border border-ink-200 p-2 text-base"><option value="">Not in the list</option>{topics.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}</select></label>}
        {canSaveBoard && <label className="flex items-center gap-2"><input type="checkbox" checked={save} onChange={(e) => setSave(e.target.checked)} className="h-5 w-5 accent-brand-700" />{T.endSave}</label>}
        {canDraft && <label className={`flex items-center gap-2 ${topic ? "" : "text-ink-400"}`}><input type="checkbox" checked={draft && Boolean(topic)} disabled={!topic} onChange={(e) => setDraft(e.target.checked)} className="h-5 w-5 accent-brand-700" />{T.endDraft}</label>}
        {error && <p role="alert" className="text-red-700">{error}</p>}
        <div className="flex gap-2"><button disabled={busy} className={`${chip} flex-1 bg-red-600 text-white`}>{busy ? T.ending : T.endNow}</button><button type="button" disabled={busy} onClick={onCancel} className={`${chip} flex-1 bg-ink-100`}>{T.cancel}</button></div>
      </form>
    </div>
  );
}
