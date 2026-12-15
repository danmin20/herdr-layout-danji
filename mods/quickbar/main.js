// The bottom-left bar: the focused Claude or Codex session's model and effort, each a button that
// opens a list to change it (typed into the session, only while it is idle: /model and /effort
// for Claude, `/model <slug> --reasoning=<level>` for Codex, which keeps it for that session only), then the model-presets and worktree-cleanup dialogs and the PR and Jira panels.
// Worktrees shows the cleanup worker's progress while it runs (the work goes on with its window
// closed) and a toast when a removal ends.
//
// Where the model and effort come from: Claude Code's status line command
// (claude-status.sh here, set in ~/.claude/settings.json) writes what Claude Code reports
// to ~/.local/state/herdr-claude/<terminal>.json for a session running in a Herdr
// terminal, and session-<id>.json for every session. A tab running `claude attach <id>`
// (a background session) is matched through the process under its shell.
// Codex writes nothing before its first turn, so its model and effort come from the line under its
// prompt ("GPT-6.2-Sol high · ~/folder"), read from the screen while it has focus; its models and
// their efforts from Codex's own list (~/.codex/models_cache.json).
import { View, div } from "gpui-kit";
import { h_flex, v_flex, Popup } from "gpui-base";
import { theme, run, agents, hc, exec, home, appHome, readTextFile, watchFolder, notify, checking } from "herdr";

// `wide`: the model also comes with a 1M-token context, kept when the session has one.
const MODELS = [
  { key: "opus", label: "Opus", wide: true },
  { key: "sonnet", label: "Sonnet", wide: true },
  { key: "haiku", label: "Haiku", wide: false },
  { key: "claude-fable-5-2", label: "Fable", wide: true },
];
const EFFORTS = ["low", "medium", "high", "xhigh"];
const CODEX_LINE = /^\s*(\S(?:.*?\S)?)\s+(minimal|low|medium|high|xhigh|max|ultra|persistent)\s+·\s/;

// A button that opens a mod (`mod`) shows only while that mod is installed.
const ACTIONS = [
  { id: "models", label: "Presets", tip: "Model presets", command: "mod.open", args: { name: "model-presets" }, mod: "model-presets" },
  { id: "worktrees", label: "Worktrees", tip: "Clean up worktrees", command: "mod.open", args: { name: "worktree-cleanup" }, mod: "worktree-cleanup" },
  { id: "prs", label: "PR", tip: "Show or hide the PR panel", command: "layout.toggle", args: { id: "prs" } },
  { id: "jira", label: "Jira", tip: "Show or hide the Jira panel", command: "layout.toggle", args: { id: "jira" } },
];

// The focused Claude Code or Codex agent, if the focus is on one.
const current = () => agents().find((a) => a.focused && (a.app === "claude-code" || a.app === "codex")) ?? null;

export default class QuickBar extends View {
  init(_props, cx) {
    this.dir = `${home()}/.local/state/herdr-claude`;
    this.addr = null;
    this.info = null;
    this.files = {};
    this.open = null;
    this.wt = {};
    this.since = Date.now();
    this.installed = {};
    if (checking()) return;
    cx.spawn(async (cx) => {
      for (const x of ACTIONS) {
        if (x.mod) this.installed[x.mod] = (await readTextFile(`${appHome()}/mods/${x.mod}/mod.json`).catch(() => null)) != null;
      }
      cx.notify();
    });
    const wtDir = `${home()}/.local/state/herdr-worktree-cleanup`;
    cx.spawn(async (cx) => {
      await exec("/bin/mkdir", ["-p", wtDir]).catch(() => null);
      for (;;) {
        const text = await readTextFile(`${wtDir}/state.json`).catch(() => null);
        let s = {};
        try { s = JSON.parse(text ?? "{}"); } catch {}
        const removal = s.removal;
        if (removal?.at > this.since && removal.at !== this.wt.removal?.at) {
          notify({ title: "Worktree cleanup", level: removal.skipped?.length ? "warning" : "success",
            body: `${removal.done} removed${removal.skipped?.length ? ` · ${removal.skipped.length} skipped` : ""}`,
            action: { name: "mod.open", args: { name: "worktree-cleanup" } } });
        }
        // Quiet a minute with its process gone: a worker that died, not one still working.
        if (s.job && s.pid && Date.now() - (s.updated ?? 0) > 60000) {
          const r = await exec("/bin/kill", ["-0", String(s.pid)]).catch(() => null);
          if (r?.code !== 0) s.job = null;
        }
        this.wt = s;
        cx.notify();
        try { await watchFolder(wtDir); } catch { await new Promise((ok) => cx.timer.after(5000, () => ok())); }
      }
    });
    this.addr = current()?.address ?? null;
    // A new focus is read at once; a change to the files, when the folder says so.
    cx.timer.every(700, (cx) => {
      const a = current();
      if ((a?.address ?? null) !== this.addr) { this.addr = a?.address ?? null; cx.spawn((cx) => this.load(cx)); }
    });
    // Codex has no file to watch: its screen is read again every few seconds while it has focus.
    cx.timer.every(4000, (cx) => { if (current()?.app === "codex") cx.spawn((cx) => this.load(cx)); });
    cx.spawn(async (cx) => {
      await this.load(cx);
      for (;;) {
        try { await watchFolder(this.dir); } catch { await new Promise((ok) => cx.timer.after(5000, () => ok())); }
        await this.load(cx);
      }
    });
  }

  // The file a terminal's session reports to: its own, or its attached session's.
  async fileOf(addr) {
    if (this.files[addr]) return this.files[addr];
    const own = `${this.dir}/${addr}.json`;
    if ((await readTextFile(own)) != null) return (this.files[addr] = own);
    try {
      const pid = JSON.parse((await hc(["get", addr])).stdout).pid;
      const ps = (await exec("ps", ["-ax", "-o", "pid=,ppid=,command="])).stdout.split("\n");
      const line = ps.map((l) => l.trim().split(/\s+/)).find(([, ppid, ...cmd]) => Number(ppid) === pid && cmd.join(" ").includes("claude attach "));
      const short = line?.[line.indexOf("attach") + 1];
      if (!short) return null;
      const names = (await exec("ls", [this.dir])).stdout.split("\n");
      const name = names.find((n) => n.startsWith(`session-${short}`));
      return name ? (this.files[addr] = `${this.dir}/${name}`) : null;
    } catch { return null; }
  }

  // Codex's models that its picker lists: { slug, name, efforts }.
  async codexModels() {
    if (this.codexList?.length) return this.codexList;
    try {
      const d = JSON.parse(await readTextFile(`${home()}/.codex/models_cache.json`));
      this.codexList = (d.models ?? []).filter((m) => m.visibility === "list" && m.slug).map((m) => ({
        slug: m.slug, name: m.display_name ?? m.slug,
        efforts: (m.supported_reasoning_levels ?? []).map((x) => x?.effort ?? x).filter((x) => typeof x === "string"),
      }));
    } catch { this.codexList = []; }
    return this.codexList;
  }

  async loadCodex(addr) {
    const models = await this.codexModels();
    const r = await hc(["read", addr]).catch(() => null);
    const lines = (r?.stdout ?? "").split("\n").reverse();
    for (const l of lines) {
      const m = l.match(CODEX_LINE);
      if (!m) continue;
      const model = models.find((x) => x.name.toLowerCase() === m[1].toLowerCase() || x.slug === m[1].toLowerCase());
      const seen = { addr, codex: true, model: model?.name ?? m[1], slug: model?.slug ?? null, effort: m[2] };
      // Just picked: show the pick until the screen says so too (or 6 seconds pass).
      const want = this.expect;
      if (want?.addr === addr && Date.now() < want.until && (want.info.slug !== seen.slug || (want.level && want.level !== seen.effort))) return want.info;
      this.expect = null;
      return seen;
    }
    // Not on screen now (a list or a dialog covers it): keep what was read last.
    return this.info?.addr === addr ? this.info : null;
  }

  async load(cx) {
    const addr = this.addr;
    let info = null;
    if (addr && agents().find((a) => a.address === addr)?.app === "codex") {
      info = await this.loadCodex(addr);
    } else if (addr) {
      const path = await this.fileOf(addr);
      const text = path ? await readTextFile(path) : null;
      try {
        const d = text ? JSON.parse(text) : null;
        if (d) info = { addr, model: d.model?.display_name ?? d.model?.id ?? "?", effort: d.effort?.level ?? null,
          wide: (d.context_window?.context_window_size ?? 0) >= 1000000 };
      } catch {}
    }
    if (addr !== this.addr) return;
    this.info = info;
    cx.notify();
  }

  // Types a command into the focused session, if it is idle.
  async send(line) {
    const a = current();
    if (!a) return;
    if (a.status !== "idle" && a.status !== "done") {
      notify({ title: "Can't change it now", body: "The session is working. Try again when it's done." });
      return;
    }
    const r = await hc(["send", "--if", "idle", a.address, line]);
    if (r.code !== 0) notify({ title: "Couldn't send it", body: (r.stderr || r.stdout).trim().slice(0, 200) });
  }

  // Codex: a model keeps the effort it has when it supports it; an effort alone keeps the model.
  // The bar shows the pick at once, then reads the screen again as soon as Codex has it.
  sendCodex(info, slug, effort, cx) {
    const a = current();
    const line = (level) => `/model${slug ? ` ${slug}` : ""}${level ? ` --reasoning=${level}` : ""}`;
    const model = slug ? this.codexList?.find((m) => m.slug === slug) : null;
    const keep = !effort && model && model.efforts.includes(info.effort) ? info.effort : null;
    const level = effort ?? keep;
    // Busy: send() says so and changes nothing.
    if (!a || (a.status !== "idle" && a.status !== "done")) { this.send(line(level)); return; }
    // A model without the current effort starts on its own default, which only the screen knows.
    const next = { ...info, ...(model ? { slug: model.slug, model: model.name } : {}), effort: level ?? "…" };
    this.expect = { addr: info.addr, info: next, level, until: Date.now() + 6000 };
    this.info = next;
    cx.spawn(async (cx) => {
      await this.send(line(level));
      for (const ms of [300, 700, 1500]) {
        await new Promise((ok) => cx.timer.after(ms, () => ok()));
        await this.load(cx);
        if (!this.expect) break;
      }
    });
  }

  render() {
    const t = theme();
    const a = current();
    const info = this.info && a && this.info.addr === a.address ? this.info : null;
    const button = (id, tip) => h_flex().id(id).h(20).px(6).gap(4).items_center().rounded(5).flex_none()
      .cursor_pointer().text_size(11).text_color(t.muted)
      .hover((s) => s.bg(t.hover).text_color(t.foreground)).tooltip(tip);
    const item = (id, label, on, pick) => h_flex().id(id).h(24).px(8).gap(6).items_center().rounded(5).cursor_pointer()
      .text_size(12).text_color(t.foreground).hover((s) => s.bg(t.hover))
      .on_click((_e, cx) => { this.open = null; pick(cx); cx.notify(); })
      .child(div().flex_1().child(label)).when(on, (el) => el.child(div().text_color(t.accent).child("✓")));
    const menu = (id, items) => v_flex().id(`${id}-list`).w(140).p(4).gap(1).bg(t.popover).rounded(8).border(1).border_color(t.border)
      .on_hover((h, cx) => { if (!h) cx.timer.after(400, (cx) => { if (this.open === id) { this.open = null; cx.notify(); } }); })
      .children(items);
    const chip = (id, label, tip, items) => Popup.new(`${id}-pop`, button(id, tip)
      .when(this.open === id, (el) => el.bg(t.selected).text_color(t.foreground))
      .on_click((_e, cx) => { this.open = this.open === id ? null : id; cx.notify(); })
      .child(div().text_color(t.foreground).child(label)).child(div().text_color(t.dim).child("▾")))
      .anchor("bottom_left").when(this.open === id, (el) => el.content(menu(id, items)));
    const modelKey = info ? MODELS.find((m) => info.model.toLowerCase().includes(m.label.toLowerCase()))?.key : null;
    const codexModel = info?.codex ? (this.codexList ?? []).find((m) => m.slug === info.slug) : null;
    const session = !a
      ? [div().text_size(11).text_color(t.dim).child("Not a Claude or Codex session")]
      : !info
        ? [div().text_size(11).text_color(t.dim).child("Waiting for the model…")]
        : info.codex
        ? [
          chip("model", info.model, "Change this session's model (this session only)", (this.codexList ?? []).map((m) => item(`model-${m.slug}`, m.name,
            m.slug === info.slug, (cx) => this.sendCodex(info, m.slug, null, cx)))),
          chip("effort", info.effort, "Change this session's effort (this session only)", (codexModel?.efforts ?? [info.effort]).map((e) => item(`effort-${e}`, e,
            e === info.effort, (cx) => this.sendCodex(info, null, e, cx)))),
        ]
        : [
          chip("model", info.model, "Change this session's model", MODELS.map((m) => item(`model-${m.key}`, m.label, m.key === modelKey,
            () => this.send(`/model ${m.key}${m.wide && info.wide ? "[1m]" : ""}`)))),
          chip("effort", info.effort ?? "effort", "Change this session's effort", EFFORTS.map((e) => item(`effort-${e}`, e, e === info.effort,
            () => this.send(`/effort ${e}`)))),
        ];
    return h_flex().id("quickbar").size_full().px(10).gap(2).items_center()
      // The status bar's own look, so the two read as one bar.
      .bg(t.chrome).border_t(1).border_color(t.border)
      .children(session)
      .child(div().w(1).h(12).mx(4).bg(t.border))
      .children(ACTIONS.filter((x) => !x.mod || this.installed[x.mod] !== false).map((x) => button(x.id, x.tip).on_click(() => run(x.command, x.args))
        .when(x.id === "worktrees" && Boolean(this.wt.job), (el) => el.text_color(t.foreground)
          .child(div().size(6).rounded(3).bg(t.working).loop("opacity", { from: 0.3, to: 1, period: 900 })))
        .child(x.id === "worktrees" && this.wt.job ? `Worktrees ${this.wt.progress || "…"}` : x.label)));
  }
}
