// The live classroom: wording, tools and limits.

export const ROOM_TEXT = {
  title: "Live classroom",
  open: "Open the live classroom",
  startNow: "Start a class now",
  startNowHelp: "Opens the live classroom straight away and tells the learners.",
  join: "Join the class",
  before: "Your class has not started",
  beforeHelp: "This page opens by itself when your tutor starts the class.",
  over: "This class has ended",
  overHelp: "Your tutor's notes will be under your past classes when they are ready.",
  back: "Leave",
  end: "End class",
  endTitle: "End the class for everyone",
  endSave: "Save the board for learners as a PDF in Materials",
  endDraft: "Write a first draft of the class notes for me to check",
  endNow: "End class",
  ending: "Ending the class...",
  cancel: "Keep teaching",
  joinCall: "Turn on sound",
  joinCallHelp: "Join with your microphone. You can add your camera after.",
  leaveCall: "Leave the call",
  micOn: "Microphone on",
  micOff: "Microphone off",
  camOn: "Camera on",
  camOff: "Camera off",
  share: "Share screen",
  shareStop: "Stop sharing",
  callFull: (n: number) => `The call takes ${n} people at a time. You can still see the board and write in the chat.`,
  callBlocked: "The microphone is off for this site. Turn it on in your browser's settings, then try again.",
  callTrouble: "Sound is not getting through on this network. Use the meeting link, or try another network.",
  meeting: "Meeting link",
  hand: "Raise hand",
  handDown: "Lower hand",
  people: "People",
  chat: "Chat",
  poll: "Quick poll",
  chatPlaceholder: "Write to the class",
  chatEmpty: "No messages yet.",
  send: "Send",
  removeMsg: "Remove message",
  letDraw: "Learners can draw",
  muteTip: "Only you can turn a learner's hand down or remove a message.",
  tutor: "Tutor",
  pollAsk: "What do you want to ask? (optional)",
  pollStart: "Start the poll",
  pollKinds: { yesno: "Yes / No", abcd: "A B C D", ok: "Got it / Not yet" },
  pollClose: "Close and show answers",
  pollAnswer: "Tap your answer",
  pollThanks: "Answer sent. You can change it until the poll closes.",
  pollCount: (n: number) => (n === 1 ? "1 answer" : `${n} answers`),
  page: (n: number, of: number) => `Page ${n} of ${of}`,
  addPage: "New page",
  clear: "Clear this page",
  clearAsk: "Clear everything on this page?",
  undo: "Undo",
  zoom: "Zoom",
  textHint: "Type, then tap outside the box",
  imageBig: "This picture could not be added.",
  record: "Record the board",
  recordStop: "Stop recording",
  recordHelp: "Records the board and your voice only. Learners' faces and voices are never recorded.",
  recordSaving: (n: number) => `Saving the recording ${n}%`,
  recordSaved: "Recording saved as a draft in Video lessons.",
  recordLost: "The recording could not be sent. Save it on this device:",
  lost: "Connection lost. Trying again…",
  recapDraft: "First draft for you to check. Learners see it only after you save.",
  recapButton: "Write a first draft for me",
  recapPending: "Writing the draft...",
  recapFail: "The draft could not be written. Please write the notes yourself.",
  boardSaved: "The board is in Materials.",
  boardTitle: (when: string) => `Class board, ${when}`,
};

export type Tool = "move" | "pen" | "marker" | "eraser" | "line" | "arrow" | "rect" | "circle" | "text";
export const TOOLS: { id: Tool; label: string; sign: string }[] = [
  { id: "pen", label: "Pen", sign: "✏️" },
  { id: "marker", label: "Highlighter", sign: "🖍️" },
  { id: "eraser", label: "Eraser", sign: "🧽" },
  { id: "text", label: "Text", sign: "T" },
  { id: "line", label: "Line", sign: "╱" },
  { id: "arrow", label: "Arrow", sign: "→" },
  { id: "rect", label: "Box", sign: "▭" },
  { id: "circle", label: "Circle", sign: "◯" },
  { id: "move", label: "Move around", sign: "✋" },
];
export const COLOURS = ["#111827", "#c0262d", "#1f5fbf", "#1b7a43", "#b45309", "#7a3bb8"];
export const BACKGROUNDS = [
  { id: "plain", label: "Plain" }, { id: "lines", label: "Lines" }, { id: "grid", label: "Squares" }, { id: "axes", label: "Graph" }, { id: "music", label: "Music" },
] as const;
export type Background = (typeof BACKGROUNDS)[number]["id"];

/** The board has one fixed size, so every screen shows the same thing. */
export const BOARD = { w: 1600, h: 1000 };
export const MAX_PAGES = 30;
export const MAX_CALL = 8;

/** One thing on the board. p: x,y pairs in board units. */
export type Mark = { id: string; page: number; t: Exclude<Tool, "move" | "eraser"> | "image"; c?: string; w?: number; p: number[]; s?: string };
export type PollKind = keyof typeof ROOM_TEXT.pollKinds;
export const POLL_OPTIONS: Record<PollKind, string[]> = { yesno: ["Yes", "No"], abcd: ["A", "B", "C", "D"], ok: ["👍 Got it", "🤔 Not yet"] };

export type RoomEvent =
  | { id: number; by: number; kind: "mark"; data: Mark }
  | { id: number; by: number; kind: "erase"; data: { ids: string[] } }
  | { id: number; by: number; kind: "clear"; data: { page: number } }
  | { id: number; by: number; kind: "back"; data: { page: number; bg: Background } }
  | { id: number; by: number; kind: "chat"; data: { text: string } }
  | { id: number; by: number; kind: "unchat"; data: { id: number } }
  | { id: number; by: number; kind: "poll"; data: { q: string; options: string[] } }
  | { id: number; by: number; kind: "vote"; data: { poll: number; choice: number } }
  | { id: number; by: number; kind: "endpoll"; data: { poll: number; counts: number[] } }
  | { id: number; by: number; kind: "signal"; data: Signal };
export type Signal = { peer: string; to: string; cam?: "off" | "camera" | "screen"; description?: RTCSessionDescriptionInit; candidate?: RTCIceCandidateInit };

export type RoomPerson = { id: number; name: string; tutor: boolean; peer: string; hand: boolean; call: boolean };
export type RoomState = { people: RoomPerson[]; page: number; pages: number; draw: boolean; open: boolean };
export type RoomNews = { events: RoomEvent[]; last: number; v: string; state: RoomState };
