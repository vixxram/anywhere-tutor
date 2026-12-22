// End-to-end checks of the VIS French calls page against a mock VIS portal.
// Run after a build: npm run build && npm run test:vis
// Uses its own temporary database; never touches ./data or the real portal.
import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { createServer } from "node:http";
import { mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";

const ROOT = join(import.meta.dirname, "..");
const KEY = "test-roster-key-7f3a91";
const PATH = "/tutor/vis-french";
const NOT_LOADED = "The list could not be loaded from the VIS portal. Try again in a few minutes.";
const LIVE = "This list comes live from the VIS portal and is not saved in NuLekol.";
const PERSONAL = ["Asha Client", "5111 1041", "51111041", "asha@example.com"];

const asha = { name: "Asha Client", phone: "+230 5111 1041", email: "asha@example.com", paid_on: "2027-01-15" };
const february = {
  batch: "2027-02",
  first_session: "2027-02-09",
  sessions: ["2027-02-09", "2027-02-12", "2027-02-16", "2027-02-19", "2027-02-23", "2027-02-26"],
  paid: 3,
  confirmed: true,
  candidates: [asha],
};
const march = {
  batch: "2027-03",
  first_session: "2027-03-09",
  sessions: ["2027-03-09", "2027-03-12", "2027-03-16", "2027-03-19", "2027-03-23", "2027-03-26"],
  paid: 1,
  confirmed: false,
  candidates: [{ name: "Ravi Second", phone: "5222 2042", email: "ravi@example.com", paid_on: "2027-01-18" }],
};
const roster = (batches) => ({ generated_at: "2027-01-20T10:15:00Z", timezone: "Indian/Mauritius", time: "19:30-21:30", batches });

// ---------- Mock portal ----------

let answer; // (res) => void
const calls = [];
const json = (body, status = 200) => (res) => res.writeHead(status, { "Content-Type": "application/json" }).end(typeof body === "string" ? body : JSON.stringify(body));
const portal = createServer((req, res) => {
  let body = "";
  req.on("data", (c) => (body += c));
  req.on("end", () => {
    calls.push({ method: req.method, url: req.url, key: req.headers["x-roster-key"], type: req.headers["content-type"], body });
    answer(res);
  });
});

// ---------- NuLekol ----------

const dataDir = mkdtempSync(join(tmpdir(), "vis-french-"));
const servers = [];
const cookies = {};
let rosterUrl;
let on; // the server with the feature on

async function start(env) {
  const child = spawn(process.execPath, [join(ROOT, "node_modules/next/dist/bin/next"), "start", "-p", "0"], {
    cwd: ROOT,
    env: {
      ...process.env, NODE_ENV: "production", DATA_DIR: dataDir, DATABASE_PATH: "", SEED_DEMO_USERS: "1", BACKUPS: "off", REMINDERS: "off", APP_URL: "", AI_DEMO_MODE: "1",
      VIS_FRENCH_ROSTER_URL: rosterUrl, VIS_FRENCH_ROSTER_KEY: KEY, VIS_FRENCH_COACH_EMAIL: "someone@example.com, Coach@Example.com", ...env,
    },
  });
  const s = { child, log: "", base: "" };
  servers.push(s);
  await new Promise((resolve, reject) => {
    const read = (d) => {
      s.log += d;
      const m = /http:\/\/localhost:(\d+)/.exec(s.log);
      if (m && /Ready/.test(s.log)) {
        s.base = `http://localhost:${m[1]}`;
        resolve();
      }
    };
    child.stdout.on("data", read);
    child.stderr.on("data", read);
    child.on("exit", () => reject(new Error(`next start stopped:\n${s.log}`)));
  });
  return s;
}

async function get(who, path = PATH, server = on) {
  const res = await fetch(server.base + path, { redirect: "manual", headers: cookies[who] ? { cookie: `at_session=${cookies[who]}` } : {} });
  const html = await res.text();
  assert.ok(!html.includes(KEY), "the key must never be in a page");
  return { status: res.status, location: res.headers.get("location"), cache: res.headers.get("cache-control"), html };
}

function refusedWithoutData(page) {
  assert.equal(page.status, 404);
  for (const p of PERSONAL) assert.ok(!page.html.includes(p));
  assert.ok(!page.html.includes(LIVE));
}

before(async () => {
  await new Promise((r) => portal.listen(0, "127.0.0.1", r));
  rosterUrl = `http://127.0.0.1:${portal.address().port}/roster`;
  on = await start({});
  await fetch(`${on.base}/api/health`); // creates and seeds the database

  const d = new DatabaseSync(join(dataDir, "app.db"));
  d.exec("PRAGMA busy_timeout = 5000");
  const hash = d.prepare("SELECT password_hash AS h FROM users LIMIT 1").get().h;
  const add = (email, role) => d.prepare("INSERT INTO users (email, name, password_hash, role) VALUES (?, ?, ?, ?)").run(email, email.split("@")[0], hash, role);
  add("coach@example.com", "tutor");
  add("parent@example.com", "parent");
  // The coach list names a tutor account: the same address on a learner account must not open the page.
  add("someone@example.com", "student");
  for (const u of d.prepare("SELECT id, email FROM users").all()) {
    const who = u.email.split("@")[0];
    cookies[who] = `test-session-${who}`;
    d.prepare("INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)").run(createHash("sha256").update(cookies[who]).digest("hex"), u.id, "2099-01-01T00:00:00.000Z");
    if (!d.prepare("SELECT 1 FROM consents WHERE user_id = ?").get(u.id)) {
      d.prepare("INSERT INTO consents (user_id, document, version) SELECT ?, document, version FROM consents WHERE user_id = (SELECT id FROM users WHERE email = 'tutor@example.com')").run(u.id);
    }
  }
  d.close();
});

after(() => {
  for (const s of servers) {
    s.child.removeAllListeners("exit");
    s.child.kill();
  }
  portal.closeAllConnections();
  portal.close();
  rmSync(dataDir, { recursive: true, force: true });
});

test("coach and owner see the paid candidates, soonest batch first", async () => {
  answer = json(roster([march, february]));
  for (const who of ["coach", "owner"]) {
    const p = await get(who);
    assert.equal(p.status, 200);
    assert.match(p.cache, /no-store/);
    const text = p.html.replace(/<!-- -->/g, "");
    for (const t of ["VIS French calls", "February 2027", "19:30 to 21:30, Mauritius time", "3 paid", "Confirmed", "Needs 2 more paid", "Asha Client", "15 Jan 2027", LIVE]) assert.ok(text.includes(t), t);
    for (const s of ["9 Feb", "12 Feb", "16 Feb", "19 Feb", "23 Feb", "26 Feb"]) assert.ok(text.includes(s), s);
    for (const h of ["tel:+23051111041", "https://wa.me/23051111041", "https://wa.me/23052222042", "mailto:asha@example.com"]) assert.ok(text.includes(`href="${h}"`), h);
    assert.ok(text.indexOf("February 2027") < text.indexOf("March 2027"));
  }
});

test("the portal is asked on every page load, with the agreed request", async () => {
  answer = json(roster([february]));
  calls.length = 0;
  await get("coach");
  await get("coach");
  assert.deepEqual(calls, Array(2).fill({ method: "POST", url: "/roster", key: KEY, type: "application/json", body: "{}" }));
});

test("other tutors, learners, parents and visitors are refused, and the portal is not asked", async () => {
  answer = json(roster([february]));
  calls.length = 0;
  for (const who of ["tutor", "student", "someone", "parent"]) refusedWithoutData(await get(who));
  const visitor = await get("nobody");
  assert.equal(visitor.status, 307);
  assert.equal(visitor.location, "/login");
  assert.equal(calls.length, 0);
});

test("the link shows only to the coach and the owner", async () => {
  const has = async (who, path, server) => (await get(who, path, server)).html.includes(`href="${PATH}"`);
  assert.equal(await has("coach", "/tutor"), true);
  assert.equal(await has("owner", "/tutor"), true);
  assert.equal(await has("owner", "/owner"), true);
  assert.equal(await has("tutor", "/tutor"), false);
});

test("the feature is off when any setting is missing", async () => {
  calls.length = 0;
  await Promise.all(
    ["VIS_FRENCH_ROSTER_URL", "VIS_FRENCH_ROSTER_KEY", "VIS_FRENCH_COACH_EMAIL"].map(async (name) => {
      const off = await start({ [name]: "" });
      for (const who of ["coach", "owner", "nobody"]) refusedWithoutData(await get(who, PATH, off));
      for (const [who, path] of [["coach", "/tutor"], ["owner", "/tutor"], ["owner", "/owner"]]) {
        const page = await get(who, path, off);
        assert.equal(page.status, 200);
        assert.ok(!page.html.includes(PATH), `${name} missing: no link for ${who} on ${path}`);
      }
      off.child.removeAllListeners("exit");
      off.child.kill();
    }),
  );
  assert.equal(calls.length, 0);
});

test("no paid candidates", async () => {
  for (const batches of [[], [{ ...february, paid: 0, confirmed: false, candidates: [] }]]) {
    answer = json(roster(batches));
    const p = await get("coach");
    assert.ok(p.html.includes("No paid candidates yet."));
    assert.ok(!p.html.includes(NOT_LOADED));
  }
});

const good = roster([february]);
const failures = {
  "401": json({ error: "unauthorized" }, 401),
  "500 with a roster in it": json(good, 500),
  "503": json("unavailable", 503),
  "201": json(good, 201),
  "a redirect": (res) => res.writeHead(307, { Location: "/elsewhere" }).end(),
  "a dropped connection": (res) => res.destroy(),
  "text that is not JSON": json("<html>Asha Client</html>"),
  "JSON cut short": json(JSON.stringify(good).slice(0, -20)),
  "no batches": json({ ...good, batches: undefined }),
  "another time zone": json({ ...good, timezone: "Europe/Paris" }),
  "one candidate without a payment date": json(roster([{ ...february, candidates: [asha, { ...asha, name: "Unpaid Person", paid_on: null }] }])),
};
for (const [name, reply] of Object.entries(failures)) {
  test(`could not load: ${name}`, async () => {
    answer = reply;
    calls.length = 0;
    errorScreen(await get("coach"));
    assert.equal(calls.length, 1); // in particular, a redirect is not followed
  });
}

test("could not load: the portal is too slow (no answer, or an answer that never ends)", async () => {
  const slow = async (reply) => {
    answer = reply;
    const t = Date.now();
    errorScreen(await get("coach"));
    const s = (Date.now() - t) / 1000;
    assert.ok(s > 7 && s < 11, `gave up after ${s}s`);
  };
  await slow(() => {});
  await slow((res) => res.writeHead(200, { "Content-Type": "application/json" }).write(JSON.stringify(good).slice(0, -5)));
});

function errorScreen(p) {
  assert.ok(p.html.includes(NOT_LOADED));
  assert.match(p.html, /<a href="\/tutor\/vis-french"[^>]*>Try again<\/a>/);
  for (const t of [...PERSONAL, "Unpaid Person", "No paid candidates yet."]) assert.ok(!p.html.includes(t), t);
}

// Runs last, so it covers everything the tests above did.
test("nothing about the candidates or the key is left behind", () => {
  const files = (dir) => readdirSync(dir, { recursive: true, withFileTypes: true }).filter((f) => f.isFile()).map((f) => join(f.parentPath, f.name));
  for (const s of servers) for (const t of [KEY, ...PERSONAL]) assert.ok(!s.log.includes(t), `server log has ${t}`);
  const stored = files(dataDir);
  assert.ok(stored.length > 0);
  for (const f of stored) for (const t of [KEY, ...PERSONAL]) assert.ok(!readFileSync(f).includes(t), `${f} has ${t}`);
  const bundle = files(join(ROOT, ".next/static"));
  assert.ok(bundle.length > 0);
  for (const f of bundle) for (const t of [KEY, "x-roster-key", "VIS_FRENCH_ROSTER"]) assert.ok(!readFileSync(f).includes(t), `${f} has ${t}`);
});
