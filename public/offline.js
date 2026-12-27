// The page people see without internet: their saved lessons, with notes, audio, questions and
// flashcards. Plain JavaScript on purpose, so it opens whatever version of the site is live.
// It shares its database with src/components/offline/store.ts; change the two together.
(() => {
  "use strict";
  // Every word on the page, so another language can follow.
  const T = {
    title: "Saved lessons", offline: "You are offline.", offlineHas: "Your saved lessons still work.",
    empty: "You have no saved lessons on this device.", emptyHow: "When you are online, open a lesson and tap “Save for offline”.",
    online: "You are online.", back: "Open NuLekol", retry: "Try again", all: "All saved lessons", onSite: "Open this lesson on NuLekol",
    waiting: (n) => (n === 1 ? "1 piece of work will be sent when you are online." : `${n} pieces of work will be sent when you are online.`),
    read: "Notes", ask: "Questions", cards: "Flashcards", listen: "Listen",
    count: (i, n) => `Question ${i} of ${n}`, card: (i, n) => `Card ${i} of ${n}`, right: "Correct", wrong: "Not quite", answer: "The answer is",
    next: "Next question", finish: "See my score", score: (r, n) => `${r} out of ${n}`, again: "Try again", more: "Ten more questions",
    great: "Excellent work.", good: "Good. Read what you missed, then try again.", low: "Read the notes once more, then try again.",
    show: "Show answer", grades: [["again", "Again"], ["good", "Got it"], ["easy", "Easy"]], done: "All cards done.", failed: "Saved lessons could not be opened on this browser.",
  };
  const SET = 10;
  const app = document.getElementById("app");
  let url = null; // The audio being played, freed when the lesson closes.

  const el = (tag, props = {}, ...kids) => {
    const e = Object.assign(document.createElement(tag), props);
    for (const [k, v] of Object.entries(props)) if (k.startsWith("aria-") || k === "lang") e.setAttribute(k, v);
    e.append(...kids.filter((k) => k !== null && k !== undefined && k !== false));
    return e;
  };
  const show = (...kids) => { app.replaceChildren(...kids.filter(Boolean)); };
  // Saved HTML was made by the site from its own lesson text, with raw HTML left out.
  const html = (h, cls = "notes") => el("div", { className: cls, innerHTML: h });
  const shuffled = (a) => { const o = [...a]; for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; };
  const uid = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`);

  const open = () => new Promise((ok, no) => {
    const r = indexedDB.open("nulekol", 1);
    r.onupgradeneeded = () => { r.result.createObjectStore("lessons", { keyPath: "id" }); r.result.createObjectStore("waiting", { keyPath: "id" }); };
    r.onsuccess = () => ok(r.result);
    r.onerror = () => no(r.error);
  });
  const inStore = async (store, mode, f) => {
    const db = await open();
    try {
      return await new Promise((ok, no) => { const t = db.transaction(store, mode), r = f(t.objectStore(store)); t.oncomplete = () => ok(r.result); t.onerror = t.onabort = () => no(t.error); });
    } finally { db.close(); }
  };
  const keep = (user, work) => inStore("waiting", "readwrite", (s) => s.put({ id: uid(), user, work })).then(send).catch(() => {});

  let sending = false;
  async function send() {
    if (sending || !navigator.onLine) return;
    sending = true;
    try {
      const all = await inStore("waiting", "readonly", (s) => s.getAll());
      for (const user of new Set(all.map((w) => w.user))) {
        const mine = all.filter((w) => w.user === user);
        for (let i = 0; i < mine.length; i += 50) {
          const items = mine.slice(i, i + 50).map(({ id, work }) => ({ id, work }));
          const res = await fetch("/api/offline/sync", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ user, items }) });
          if (!res.ok) break; // Someone else is signed in: it is sent when its owner is back.
          for (const id of (await res.json()).done) await inStore("waiting", "readwrite", (s) => s.delete(id));
        }
      }
    } catch { /* Still offline: tried again later. */ }
    sending = false;
  }

  function bar() {
    const box = el("div", { className: "bar" });
    const fill = () => {
      if (navigator.onLine) box.replaceChildren(el("span", {}, T.online), el("a", { href: "/" }, T.back));
      else box.replaceChildren(el("strong", {}, T.offline), el("span", {}, T.offlineHas));
    };
    fill();
    box.fill = fill;
    box.id = "bar";
    return box;
  }

  async function home() {
    const lessons = (await inStore("lessons", "readonly", (s) => s.getAll())).sort((a, b) => a.place.localeCompare(b.place) || a.key.localeCompare(b.key, "en", { numeric: true }));
    const waiting = (await inStore("waiting", "readonly", (s) => s.getAll())).length;
    if (!lessons.length) {
      show(bar(), el("div", { className: "card" }, el("h1", {}, T.title), el("p", {}, T.empty), el("p", { className: "soft" }, T.emptyHow), el("button", { className: "main", onclick: () => location.replace("/") }, T.retry)));
      return;
    }
    const people = new Set(lessons.map((l) => l.user)).size > 1;
    const heading = (l) => (people ? `${l.learner}: ${l.place}` : l.place);
    const groups = [...new Set(lessons.map(heading))];
    show(
      bar(), el("h1", {}, T.title), waiting ? el("p", { className: "soft" }, T.waiting(waiting)) : null,
      ...groups.flatMap((g) => [
        el("h2", {}, g),
        el("div", { className: "card list" }, ...lessons.filter((l) => heading(l) === g).map((l) =>
          el("button", { className: "row", type: "button", onclick: () => { location.hash = encodeURIComponent(l.id); } },
            el("span", {}, el("b", {}, l.title), el("small", { className: "soft" }, [T.read, l.asks.length && T.ask, l.cards.length && T.cards, l.audio && T.listen].filter(Boolean).join(" · "))), "›"))),
      ]),
    );
  }

  function lesson(l) {
    const body = el("div", { lang: l.lang });
    const parts = [["read", () => read(l, body)], l.asks.length && ["ask", () => ask(l, body)], l.cards.length && ["cards", () => cards(l, body)]].filter(Boolean);
    const tabs = parts.map(([id, go]) => el("button", { type: "button", onclick: () => pick(id, go) }, T[id]));
    const pick = (id, go) => { tabs.forEach((t, i) => t.setAttribute("aria-pressed", String(parts[i][0] === id))); go(); };
    let player = null;
    if (l.audio) {
      url = URL.createObjectURL(l.audio);
      player = el("div", { className: "card" }, el("strong", {}, T.listen), el("audio", { controls: true, src: url, preload: "metadata" }));
    }
    show(bar(), el("button", { className: "link", type: "button", onclick: () => { location.hash = ""; } }, `← ${T.all}`), el("p", { className: "soft small", style: "margin:0" }, l.place), el("h1", { lang: l.lang }, l.title), player, parts.length > 1 && el("nav", {}, ...tabs), body);
    pick("read", parts[0][1]);
    scrollTo(0, 0);
  }

  function read(l, body) {
    body.replaceChildren(...l.notes.map((n) => el("div", { className: "card" }, n.title && el("h3", { style: "margin:0 0 8px" }, n.title), html(n.html))));
    body.append(el("a", { className: "btn", href: l.url }, T.onSite));
  }

  function ask(l, body) {
    // A tutor's quiz is done whole, in its order; other questions come ten at a time.
    let pool = [], picks, set, at, right;
    const start = () => {
      if (l.quiz) set = l.asks;
      else {
        if (pool.length < Math.min(SET, l.asks.length)) pool = shuffled(l.asks);
        set = pool.splice(0, SET);
      }
      picks = []; at = 0; right = 0;
      question();
    };
    const question = () => {
      const q = set[at], end = el("div");
      const options = q.options.map((o) => el("button", { type: "button", className: "opt", onclick: () => choose(o) }, o));
      const choose = (o) => {
        const ok = o === q.right;
        if (ok) right++;
        picks.push(o);
        options.forEach((b, i) => { b.disabled = true; if (q.options[i] === q.right) b.classList.add("good"); else if (q.options[i] === o) b.classList.add("bad"); });
        end.append(
          el("div", { className: `why${ok ? " good" : ""}` }, el("strong", {}, ok ? T.right : `${T.wrong}. ${T.answer} ${q.right}`), el("div", {}, q.why)),
          el("button", { type: "button", className: "main", style: "width:100%", onclick: () => { at++; if (at < set.length) question(); else finish(); scrollTo(0, 0); } }, at + 1 < set.length ? T.next : T.finish),
        );
        end.scrollIntoView({ block: "nearest" });
      };
      body.replaceChildren(
        el("div", { className: "prog" }, el("i", { style: `width:${(at / set.length) * 100}%` })),
        el("div", { className: "card" }, el("p", { className: "soft small" }, T.count(at + 1, set.length)),
          q.passage && el("div", { className: "passage" }, el("strong", {}, q.passage.title), el("div", {}, q.passage.text)),
          el("p", { className: "q" }, q.q), q.show && el("p", { className: "show" }, q.show), ...options, end),
      );
    };
    const finish = () => {
      const answers = set.map((q, i) => ({ key: q.ref, seed: q.seed, picked: picks[i] }));
      const [kind, a, b, ...c] = l.key.split(".");
      if (kind === "acca") keep(l.user, { kind, answers });
      else if (kind === "school") keep(l.user, { kind, grade: Number(a), subject: b, chapter: c.join("."), answers });
      else if (l.quiz) keep(l.user, { kind: "quiz", quiz: l.quiz, picks: Object.fromEntries(set.map((q, i) => [q.ref, q.options.indexOf(picks[i])])) });
      const share = right / set.length;
      body.replaceChildren(el("div", { className: "card" }, el("p", { className: "big" }, T.score(right, set.length)), el("p", { style: "margin-top:8px" }, share >= 0.8 ? T.great : share >= 0.5 ? T.good : T.low),
        el("div", { className: "stack" }, el("button", { type: "button", className: "main", onclick: start }, l.quiz || l.asks.length <= SET ? T.again : T.more))));
    };
    start();
  }

  function cards(l, body) {
    let queue = [...l.cards], done = 0;
    const next = () => {
      const c = queue[0];
      if (!c) {
        body.replaceChildren(el("div", { className: "card" }, el("p", { className: "big" }, T.done), el("div", { className: "stack" }, el("button", { type: "button", onclick: () => cards(l, body) }, T.again))));
        return;
      }
      const under = el("div", {}, el("button", { type: "button", className: "main", style: "width:100%", onclick: () => {
        under.replaceChildren(el("div", { className: "card face" }, html(c.back)), el("div", { className: "three" }, ...T.grades.map(([id, label]) => el("button", { type: "button", onclick: () => {
          keep(l.user, { kind: "card", card: c.id, grade: id });
          queue.shift();
          if (id === "again") queue.push(c); else done++;
          next();
        } }, label))));
      } }, T.show));
      body.replaceChildren(el("p", { className: "soft small" }, T.card(done + 1, l.cards.length)), el("div", { className: "card face" }, html(c.front)), under);
    };
    next();
  }

  async function route() {
    if (url) { URL.revokeObjectURL(url); url = null; }
    try {
      const id = decodeURIComponent(location.hash.slice(1));
      const l = id && (await inStore("lessons", "readonly", (s) => s.get(id)));
      if (l) lesson(l); else await home();
    } catch (e) {
      console.warn("Saved lessons", e);
      show(el("div", { className: "card" }, el("h1", {}, T.offline), el("p", {}, T.failed), el("button", { className: "main", onclick: () => location.reload() }, T.retry)));
    }
  }
  const line = () => { document.getElementById("bar")?.fill?.(); void send(); };
  addEventListener("hashchange", route);
  addEventListener("online", line);
  addEventListener("offline", line);
  void route();
  void send();
})();
