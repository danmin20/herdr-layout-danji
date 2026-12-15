// Plan usage meter for the bottom bar, beside the quickbar: Claude's and Codex's 5-hour and weekly
// limits as small bars with the percent used and when each resets. Click (or the palette's
// "Usage: refresh") to refresh now, at most once a minute; otherwise once on start, then every
// 15 minutes. A failed refresh keeps the last numbers. Codex shows only where the codex command is.
//
// Data
// - Claude: usage.sh (Claude Code's OAuth token from the Keychain, GET /api/oauth/usage). The token
//   never comes into this mod.
// - Codex: codex.sh (Codex's own app server, account/rateLimits/read). Codex signs in by itself.
// The numbers are shared as "usage.claude" and "usage.codex" for other mods:
//   { fiveHour: { pct, resetsAt }, sevenDay: { pct, resetsAt }, at }   (pct 0-100, times in ms)
import { View, div, image } from "gpui-kit";
import { h_flex } from "gpui-base";
import { exec, theme, appHome, checking, shared, setShared, nextCommand, window } from "herdr";

const MOD = "usage";
const EVERY = 15 * 60000;
const COOLDOWN = 60000;
const RED = "#e8736b";
const AMBER = "#e6cb8c";
const GREEN = "#a3d0b1";

const level = (pct) => (pct >= 80 ? RED : pct >= 50 ? AMBER : GREEN);
const pad = (n) => String(n).padStart(2, "0");
const hm = (ms) => { const d = new Date(ms); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const md = (ms) => { const d = new Date(ms); return `${d.getMonth() + 1}/${d.getDate()}`; };
const clamp = (pct) => Math.max(0, Math.min(100, Math.round(pct)));

// Claude: { utilization, resets_at (ISO) }.
function claudeLimit(x) {
  const pct = Number(x?.utilization);
  if (!Number.isFinite(pct)) return null;
  const at = Date.parse(x?.resets_at ?? "");
  return { pct: clamp(pct), resetsAt: Number.isFinite(at) ? at : null };
}

// Codex: { usedPercent, windowDurationMins, resetsAt (seconds) }.
function codexLimit(x) {
  const pct = Number(x?.usedPercent);
  if (!Number.isFinite(pct)) return null;
  const at = Number(x?.resetsAt);
  return { pct: clamp(pct), resetsAt: Number.isFinite(at) && at > 0 ? at * 1000 : null, mins: Number(x?.windowDurationMins) || null };
}

const SOURCES = [
  {
    id: "claude", name: "Claude", icon: "icons/claude.svg", script: "usage.sh",
    parse(r) {
      if (r.code === 3) throw new Error("No Claude Code login in the Keychain");
      const lines = r.stdout.trimEnd().split("\n");
      const status = Number(lines.pop());
      if (status === 429) return "limited";
      if (r.code !== 0 || status !== 200) throw new Error(status ? `HTTP ${status}` : (r.stderr.trim().split("\n").pop() || `exit ${r.code}`));
      const d = JSON.parse(lines.join("\n"));
      return { fiveHour: claudeLimit(d.five_hour), sevenDay: claudeLimit(d.seven_day) };
    },
  },
  {
    id: "codex", name: "Codex", icon: "icons/codex.svg", script: "codex.sh",
    parse(r) {
      if (r.code === 3) return "missing";
      if (r.code !== 0) throw new Error(r.stderr.trim().split("\n").pop() || `exit ${r.code}`);
      const d = JSON.parse(r.stdout.trim().split("\n").pop());
      if (d.error) throw new Error(String(d.error.message ?? "Codex error"));
      const rl = d.result?.rateLimitsByLimitId?.codex ?? d.result?.rateLimits;
      // Which slot a window takes comes from its length, not from primary/secondary: on a plan with only
      // a weekly limit (Pro), the weekly window comes as primary and secondary is null.
      const wins = [codexLimit(rl?.primary), codexLimit(rl?.secondary)].filter(Boolean);
      const short = wins.find((w) => w.mins && w.mins < 1440);
      const long = wins.find((w) => w !== short);
      return { fiveHour: short ?? null, sevenDay: long ?? null, onlyKnown: true, ...(rl?.rateLimitReachedType ? { reached: true } : {}) };
    },
  },
];

// A window's tag from its length: Codex says how long each is (300 and 10080 minutes today).
const tagOf = (x, fallback) => (!x?.mins ? fallback : x.mins % 1440 === 0 ? `${x.mins / 1440}d` : `${Math.round(x.mins / 60)}h`);

export default class Usage extends View {
  init(_props, cx) {
    this.state = {};
    for (const s of SOURCES) {
      const last = shared(`usage.${s.id}`);
      this.state[s.id] = {
        data: last && typeof last === "object" && (last.fiveHour || last.sevenDay) ? last : null,
        loading: false,
        limited: false,   // the last answer was HTTP 429
        missing: false,   // no such command on this machine: not shown
        failed: null,     // why the last refresh failed, when it did
      };
    }
    this.lastTry = 0;
    if (checking()) return;
    cx.spawn((cx) => this.refresh(cx));
    // Due every 15 minutes, checked each minute; not while the window is hidden (it catches up
    // when the window shows again).
    cx.timer.every(60000, (cx) => {
      if (window()?.visible !== false && Date.now() - this.lastTry >= EVERY) cx.spawn((cx) => this.refresh(cx));
    });
    cx.spawn(async (cx) => {
      for (;;) {
        const c = String((await nextCommand()) ?? "");
        if ((c.startsWith(`${MOD}.`) ? c.slice(MOD.length + 1) : c) === "refresh") this.refresh(cx, true);
      }
    });
  }

  async refresh(cx, byHand = false) {
    if (SOURCES.some((s) => this.state[s.id].loading)) return;
    if (byHand && Date.now() - this.lastTry < COOLDOWN) return;
    this.lastTry = Date.now();
    await Promise.all(SOURCES.map((s) => this.refreshOne(cx, s)));
  }

  async refreshOne(cx, s) {
    const st = this.state[s.id];
    if (st.missing) return;
    st.loading = true;
    cx.notify();
    try {
      const r = await exec("/bin/bash", [`${appHome()}/mods/${MOD}/${s.script}`], { timeout: 25000 });
      const got = s.parse(r);
      if (got === "missing") { st.missing = true; st.data = null; return; }
      if (got === "limited") { st.limited = true; st.failed = null; return; }
      if (!got.fiveHour && !got.sevenDay) throw new Error("No usage in the answer");
      const data = { ...got, at: Date.now() };
      st.data = data;
      st.limited = false;
      st.failed = null;
      setShared(`usage.${s.id}`, data);
    } catch (e) {
      st.failed = String(e?.message ?? e).slice(0, 120);
    } finally {
      st.loading = false;
      cx.notify();
    }
  }

  render() {
    const t = theme();
    const part = (id, tag, x, when) => {
      const color = x ? level(x.pct) : t.dim;
      return h_flex().id(id).gap(4).items_center().flex_none()
        .child(div().px(3).h(13).flex().items_center().rounded(3).border(1).border_color(color)
          .text_size(9).font_weight(600).text_color(color).child(tag))
        .child(div().w(34).h(5).rounded(3).bg(t.input ?? t.raised).overflow_hidden()
          .child(div().h_full().w(Math.round((x?.pct ?? 0) * 34 / 100)).rounded(3).bg(color)))
        .child(div().text_size(11).text_color(t.foreground).child(x ? `${x.pct}%` : "--"))
        .when(Boolean(x?.resetsAt), (el) => el.child(div().text_size(10).text_color(t.dim).child(`→ ${when(x.resetsAt)}`)));
    };
    const group = (s) => {
      const st = this.state[s.id], d = st.data;
      const five = d?.fiveHour, week = d?.sevenDay;
      const tip = d
        ? [
          (five || !d.onlyKnown) && `${s.name} ${tagOf(five, "5h")} limit ${five ? `${five.pct}%` : "--"}${five?.resetsAt ? ` (resets ${hm(five.resetsAt)})` : ""}`,
          (week || !d.onlyKnown) && `${five || !d.onlyKnown ? "Weekly" : `${s.name} weekly`} limit ${week ? `${week.pct}%` : "--"}${week?.resetsAt ? ` (resets ${md(week.resetsAt)})` : ""}`,
        ].filter(Boolean).join(" · ")
          + `${d.reached ? " · Limit reached" : ""}${st.limited ? " · Rate limited" : st.failed ? ` · Last refresh failed: ${st.failed}` : ""} · Click to refresh`
        : `${s.name} usage${st.failed ? `: ${st.failed}` : ""} · Click to refresh`;
      const body = !d
        ? [div().text_size(11).text_color(st.failed ? t.blocked : t.dim).child(st.loading ? "…" : st.limited ? "Rate limited" : st.failed ? "Failed" : "Check")]
        // Codex shows only the windows the plan has; Claude always has both, so a gap there shows as "--".
        : [
          (five || !d.onlyKnown) && part(`${s.id}-5h`, tagOf(five, "5h"), five, hm),
          (five || !d.onlyKnown) && (week || !d.onlyKnown) && div().w(1).h(12).bg(t.border),
          (week || !d.onlyKnown) && part(`${s.id}-7d`, tagOf(week, "7d"), week, md),
        ].filter(Boolean);
      return h_flex().id(`usage-${s.id}`).gap(6).items_center().flex_none().tooltip(tip)
        .when(st.loading, (el) => el.opacity(0.55))
        .child(image(s.icon).size(12).flex_none())
        .children(body)
        .when(Boolean(d) && st.limited, (el) => el.child(div().text_size(10).text_color(AMBER).child("Rate limited")));
    };
    const shown = SOURCES.filter((s) => !this.state[s.id].missing);
    const failed = shown.some((s) => this.state[s.id].failed);
    const items = [];
    shown.forEach((s, i) => {
      if (i) items.push(div().w(1).h(14).mx(3).bg(t.border));
      items.push(group(s));
    });
    const pill = h_flex().id("usage-pill").h(20).px(7).gap(8).items_center().rounded(5).flex_none().cursor_pointer()
      .hover((s) => s.bg(t.hover))
      .on_click((_e, cx) => { cx.spawn((cx) => this.refresh(cx, true)); });
    return h_flex().id("usage").size_full().px(4).items_center()
      .bg(t.chrome).border_t(1).border_color(t.border)
      .child(pill.children(items)
        .child(div().text_size(12).text_color(failed ? t.blocked : t.dim).child("↻")));
  }
}
