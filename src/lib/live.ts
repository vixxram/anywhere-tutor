import "server-only";
import { EventEmitter } from "node:events";

// "Tell me when something changes", for live games and the live classroom. A page asks and
// the answer waits until there is news, or about 20 seconds. Works through any web host,
// with no extra server. The check once a second covers a second app process.

const g = globalThis as unknown as { __live?: EventEmitter };
const bus = (g.__live ??= new EventEmitter().setMaxListeners(0));

export const bump = (channel: string) => void bus.emit(channel);

/** Waits until `ready()` is true, the time is up or the browser goes away. */
export function waitFor(channel: string, ready: () => boolean, signal: AbortSignal, ms = 20_000): Promise<void> {
  if (ready()) return Promise.resolve();
  return new Promise((resolve) => {
    const done = () => {
      bus.off(channel, check);
      clearInterval(poll);
      clearTimeout(end);
      signal.removeEventListener("abort", done);
      resolve();
    };
    const check = () => { if (ready()) done(); };
    const poll = setInterval(check, 1000);
    const end = setTimeout(done, ms);
    bus.on(channel, check);
    signal.addEventListener("abort", done);
  });
}
