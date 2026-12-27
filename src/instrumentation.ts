export async function register() {
  // Only in the Node.js server, never during the build or in the edge runtime.
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  if (process.env.BACKUPS !== "off") {
    const { startBackupSchedule } = await import("./lib/backup");
    startBackupSchedule();
  }
  if (process.env.REMINDERS !== "off") {
    const { startReminderSchedule } = await import("./lib/notify");
    startReminderSchedule();
  }
  const { recheckOpenPayments } = await import("./lib/payments");
  const { recheckPlanPayments } = await import("./lib/plans");
  setInterval(() => Promise.all([recheckOpenPayments(), recheckPlanPayments()]).catch((e) => console.error("Payment recheck failed", e)), 15 * 60_000).unref?.();
}
