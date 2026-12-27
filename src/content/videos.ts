// Video lessons: wording and limits.

export const VIDEO_TEXT = {
  title: "Video lessons",
  tutorIntro: "Add a video from YouTube or Vimeo, upload one, or record one here. Learners can stop and carry on later, and you see who watched.",
  add: "Add a video",
  ways: { link: "Paste a link", file: "Upload a file", record: "Record now" },
  link: "YouTube or Vimeo link",
  linkHelp: "On YouTube, choose “Unlisted” to keep a video for your learners only.",
  badLink: "Paste the full address of a YouTube or Vimeo video",
  file: "Video file",
  fileHelp: (mb: number) => `MP4 or WebM, up to ${mb} MB. If your connection drops, the upload carries on where it stopped.`,
  name: "Title",
  description: "What it is about (optional)",
  topic: "Lesson",
  noTopic: "The whole course",
  quiz: "Quiz to take after it (optional)",
  noQuiz: "No quiz",
  shareNow: "Share with learners now",
  save: "Save video",
  saving: "Saving...",
  uploading: (n: number) => `Uploading ${n}%`,
  uploaded: "Uploaded",
  retrying: "Connection lost. Trying again…",
  uploadFailed: "The upload stopped. Check your connection and choose the file again: it carries on where it stopped.",
  none: "No videos yet.",
  studentNone: "Your tutor has not shared a video yet. Every lesson can still be watched as slides read aloud: open a lesson and tap “Watch this lesson”.",
  published: "Shared",
  draft: "Draft",
  share: "Share with learners",
  unshare: "Hide from learners",
  remove: "Delete video",
  removeAsk: "Delete this video? This cannot be undone.",
  whoWatched: "Who watched",
  notWatched: "Not started",
  watched: "Watched",
  percent: (n: number) => `${n}% watched`,
  play: "Play the video",
  outside: (where: string) => `This video plays from ${where}, which may use its own cookies.`,
  takeQuiz: "Take the quiz",
  markDone: "I have watched this",
  carryOn: (at: string) => `Carry on from ${at}`,
  shared: "Ready-made lessons",
  sharedHelp: "Add a video to a home school or ACCA lesson. Everyone who has this lesson sees it.",
  sharedLesson: "Ready-made lesson",
  recordScreen: "Screen and voice",
  recordCamera: "Camera and voice",
  recordHelp: "Show a document or a whiteboard and explain it, or speak to the camera. The recording stays on your device until you save it.",
  recordStop: "Stop recording",
  recordAgain: "Record again",
  recordOn: "Recording",
  recordBlocked: "The camera or microphone is off for this site. Turn it on in your browser's settings, then try again.",
  recordNo: "This browser cannot record. Use Chrome, Edge, Firefox or Safari, up to date.",
  recordLong: "A recording can last up to 60 minutes.",
  storageFull: "The video storage is full. Delete videos you no longer need, or use a YouTube link.",
};

export const LESSON_TEXT = {
  watch: "Watch this lesson",
  blurb: "Slides read aloud, about",
  minutes: (n: number) => `${n} min`,
  play: "Play",
  pause: "Pause",
  back: "Back",
  next: "Next",
  slower: "Slower voice",
  close: "Close",
  noVoice: "This device has no voice, so the slides move on by themselves at reading speed.",
  slide: (n: number, of: number) => `${n} of ${of}`,
  end: "The end. Well done!",
  again: "Watch again",
};

export const MAX_VIDEO_MB = 400;
export const MAX_RECORD_MINUTES = 60;
/** Watched this much counts as finished. */
export const WATCHED_AT = 90;

export type VideoSource = "youtube" | "vimeo" | "file";

/** The video a pasted link points to. Vimeo's private links carry a second code, kept after a slash. */
export function parseVideoLink(raw: string): { source: "youtube" | "vimeo"; ref: string } | null {
  let u: URL;
  try {
    u = new URL(/^https?:/i.test(raw.trim()) ? raw.trim() : `https://${raw.trim()}`);
  } catch {
    return null;
  }
  const host = u.hostname.replace(/^(www|m|music)\./, "");
  const parts = u.pathname.split("/").filter(Boolean);
  if (host === "youtu.be" || host === "youtube.com" || host === "youtube-nocookie.com") {
    const id = host === "youtu.be" ? parts[0] : (u.searchParams.get("v") ?? (["embed", "shorts", "live", "v"].includes(parts[0]) ? parts[1] : ""));
    return id && /^[\w-]{11}$/.test(id) ? { source: "youtube", ref: id } : null;
  }
  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const at = parts.findIndex((p) => /^\d{5,12}$/.test(p));
    if (at < 0) return null;
    const code = u.searchParams.get("h") ?? parts[at + 1];
    return { source: "vimeo", ref: code && /^[0-9a-f]{6,20}$/i.test(code) ? `${parts[at]}/${code}` : parts[at] };
  }
  return null;
}

export const clockText = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
