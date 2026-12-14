export async function register() {
  // Only in the Node.js server, never during the build or in the edge runtime.
  if (process.env.NEXT_RUNTIME !== "nodejs" || process.env.BACKUPS === "off") return;
  const { startBackupSchedule } = await import("./lib/backup");
  startBackupSchedule();
}
