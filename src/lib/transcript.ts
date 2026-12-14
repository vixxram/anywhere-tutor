/**
 * Turn a Zoom/Teams .vtt or .srt caption file into plain "Speaker: text" lines.
 * Plain text passes through unchanged apart from trimming.
 */
export function cleanTranscript(raw: string): string {
  const text = raw.replace(/^﻿/, "").replace(/\r\n?/g, "\n");
  const looksLikeCaptions = /^WEBVTT/.test(text.trimStart()) || /\d{2}:\d{2}:\d{2}[.,]\d{3}\s*-->/.test(text);
  if (!looksLikeCaptions) return text.trim();

  const out: string[] = [];
  let skippingBlock = false;
  for (const rawLine of text.split("\n")) {
    const line = rawLine.trim();
    if (!line) {
      skippingBlock = false;
      continue;
    }
    if (skippingBlock) continue;
    if (/^WEBVTT/.test(line)) continue;
    if (/^(NOTE|STYLE|REGION)\b/.test(line)) {
      skippingBlock = true;
      continue;
    }
    if (/^\d+$/.test(line)) continue; // cue number
    if (/-->/.test(line)) continue; // timing line
    // <v Speaker Name>text</v>  ->  Speaker Name: text
    const l = line.replace(/<v(?:\.[^ >]*)?\s+([^>]+)>/g, "$1: ").replace(/<[^>]+>/g, "").trim();
    if (!l) continue;
    // Merge consecutive cues from the same speaker into one paragraph.
    const speaker = /^([^:]{1,60}):\s/.exec(l)?.[1];
    const prev = out[out.length - 1];
    const prevSpeaker = prev ? /^([^:]{1,60}):\s/.exec(prev)?.[1] : undefined;
    if (prev && speaker && speaker === prevSpeaker) {
      out[out.length - 1] = `${prev} ${l.slice(speaker.length + 1).trim()}`;
    } else if (prev && !speaker) {
      out[out.length - 1] = `${prev} ${l}`;
    } else {
      out.push(l);
    }
  }
  return out.join("\n\n");
}
