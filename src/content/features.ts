// Parts of the platform the owner has switched on or off. Turning one off hides it
// everywhere but keeps its data, so it can be switched back on later.

export const FEATURES_ON = {
  /** Class recordings with transcripts on each topic. Off since 2026-12-15: the owner chose live classes, notes and a calendar only. */
  recordings: false,
} as const;
