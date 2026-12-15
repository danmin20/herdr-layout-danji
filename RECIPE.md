# Danji

A Herdr layout whose sidebar is a pixel-art apartment building standing in a town. Each space is a
floor, and its coding agents live there as small residents who work at desks, raise a red "!" when
they need you, celebrate when done and sleep in bed when idle. The top floor is the office of an
always-on Claude Code secretary that you can talk to, feed, dress and put to bed. The town (Seoul,
the Korean and Japanese countryside, Jeju, Tokyo, Hong Kong, Las Vegas, New York, London, Paris,
Prague, Santorini, Reykjavik) picks the building and the
office's furniture. The sky follows the town's real sunrise and sunset, and the season follows the
date. On the right are a GitHub PR panel and a Jira panel. The bottom row holds a model and effort bar
for the focused Claude session and a Claude and Codex plan usage meter. Cmd-T opens a small "New tab" chooser.
The UI text is English. The secretary itself writes Korean, as its CLAUDE.md says.

![Danji](preview.png)

## What you see

### The window, left to right

- **Sidebar**, 280px wide (min 44, max 480), top to bottom:
  - The shipped `sheet-side` top part, 46px.
  - **Danji**, the building, at weight 2 (min 120px). It takes the place of the spaces list.
  - The shipped `sheet-side` agents list at weight 1 (min 90px). The layout option "Agents list"
    hides it.
  - The `sheet-side` footer, 32px.
- **Work column**:
  - **danji-tabs**, a clone of the shipped `sheet-tabs` bar where a dragged tab follows the pointer, 46px.
  - The panes of the active tab. Each pane has a `sheet-pane` header (32px, program background).
    Panes have a 1px `border` edge, a 1px `accent` edge on focus, radius 10, a gap of 4 and
    terminal padding 14x12. A lone pane is framed too.
  - The shipped Files/Changes panel, 368px (min 280, max 900), hidden until opened.
  - **Side column**, 340px: the PR panel (weight 3) over the Jira panel (weight 2). The layout
    option "Work panels" hides the column.
  - **Status row**, 28px: the quickbar (380px), the usage meter (640px), then the shipped
    `workspace-status` taking the rest.
- There is no title bar. The traffic lights sit at (12, 16), and 1px dividers use the `border`
  color.

### Danji, the building (sidebar)

Everything is drawn in art cells. A cell is `u` px, where `u = clamp(floor(width / 140 * 2) / 2, 1, 4)`:
2px at 280px wide, in half-px steps. The building always spans the block's full width. Its side walls
keep their size and the rooms stretch.

1. **Header**, 22px, on the `chrome` color with a bottom border:
   - On the left, a town chip: 18px tall, radius 9, 11.5px text. It shows the town's title and a
     small ▼, with the tooltip "Town, sky and season".
   - On the right, agent counts, only for statuses that have agents. Each count is a 7px dot and a
     number: Needs you `#e5484d`, Done `#30a46c`, Working `#3e8ed0`, Idle `#8b8d98`.
2. **Scrolling body** (scrolls when taller than the block). When the block is taller than the
   building, the building stands at the bottom and the spare height above it is open sky.
3. **The sky** is one layer behind the whole body: the spare height in the sky's top color, then
   bands 2 cells tall blending from the top color to the bottom color over the town band. In the spare
   height:
   - At night, more stars are scattered at the same density as the band's (one per 18x14 cells),
     kept clear of the moon.
   - The sun or the moon stays at its share of the whole height: the sun at cell (5, 2) by day,
     (5, 4) at sunset, and the moon at (6, 3), each scaled by `(band + spare) / band` and wrapped in
     a soft halo.
   - Sky colors per town (top, bottom) are listed in Built from.
4. **The town band**, 44 cells of skyline over a 14-cell street strip:
   - A far row of buildings repeats across the width, with a few landmarks in front:

     | Town | Landmarks |
     |---|---|
     | Seoul | Namsan with its tower, a palace gate, Lotte Tower |
     | Countryside (KR) | A pair of jangseung and a sotdae by a stone wall; a blue-roofed house with a persimmon tree; concrete poles with village loudspeakers, a zelkova and a pavilion; vinyl greenhouses in the far row |
     | Tokyo | Mt Fuji far off in the haze, Tokyo Tower, office blocks, the Skytree, a convenience store |
     | Countryside (JP) | A shrine, a farmhouse, utility poles |
     | Las Vegas | A tower, a hotel, the sign, a pyramid |
     | New York | The Empire State, the Chrysler, a bridge, Liberty |
     | London | Big Ben, the Shard, Tower Bridge, the Eye |
     | Jeju | Hallasan with two palms, a thatched stone house with tangerine trees and a jeongnang gate, a dol hareubang, Seongsan Ilchulbong; oreum, fields and stone walls in the far row |
     | Hong Kong | The Bank of China Tower, two tenement blocks with neon signs, IFC2, a junk with red sails; Victoria Peak behind the towers |
     | Paris | A café and a Morris column, the Eiffel Tower (gold at night), the Arc de Triomphe, Sacré-Cœur; Haussmann rows in the far row |
     | Prague | The castle and St. Vitus, a tram, Charles Bridge, Týn Church, the Old Town Hall's astronomical clock |
     | Santorini | A windmill, a white village on the cliff, a blue-domed church; the caldera and the sea in the far row |
     | Reykjavik | Tin houses, Hallgrímskirkja, Harpa, the Sun Voyager and a lighthouse; Esja across the bay; an aurora at night |

   - Day and night versions of each part. At night, windows light up here and there.
   - Two clouds (26x7 cells) drift to and fro by day.
   - Road towns:
     - A sidewalk with joints, a curb, asphalt with dashes (yellow `#f0c446`, or white `#f2f2ec`
       where traffic keeps left), and a near curb.
     - Traffic in two lanes: sedans, hatchbacks and vans; London red buses and black cabs; New York
       yellow taxis; Hong Kong red taxis.
     - Tokyo, Hong Kong and London keep left. Cars show headlight beams at night.
   - Countryside towns: rice paddies and a dirt lane, with a farm truck, or in Korea sometimes a red
     tractor.
   - Four street trees, placed to hide the landmarks least: pink blossom in spring, green in summer,
     orange and red in autumn, bare with snow in winter.
   - Winter turns the ground white (`#f4f8fc`) and piles plowed snow along the curbs.
   - Sunset lays a warm `#ff8a3c1c` wash over the band.
5. **The roof** stands partly in front of the town band. The cars are drawn over the roof, so a roof
   never hides one, and the tiled roofs (minka, hanok) stand only 4 cells into the fields strip, their
   ridge under the farm lane:
   - Korean apartment (kapt): roof gear (antenna, machine room, water tank) and a big "101" in a 3x5
     pixel font, lit `#ffe7a8` after dark.
   - Tokyo apartment: a stair house with a blue water tank and a fence.
   - Minka: a hipped tile roof.
   - Hanok: a giwa tile roof with eaves sweeping up at both ends.
   - Brownstone: a deep bracketed cornice, chimneys and a wooden water tower.
   - Terrace: a slate roof between chimney stacks with clay pots, and a dormer.
   - Hotel: a stepped gold crown, a red CASINO marquee ringed with bulbs, and a red HOTEL blade sign
     with a star down the right.
   - Snow caps the roof in winter.
6. **The secretary's office**, the top floor (see "The office" below), with its plate, for example
   `Secretary · Working · 1 new`.
7. **One floor per space with agents**, the most urgent first (blocked, done, working, idle), then by
   the most recent change. Each floor has:
   - A lintel (at least 9 cells, never under 17px) carrying the space's **name plate**: 15px tall,
     10.5px semibold, radius 2, with `@machine` after the name for a remote space. The shown
     space's plate is filled in the building's color: kapt `#e2775c`, hanok `#2f5b4e`, Tokyo
     apartment `#2e6670`, minka `#2f4b7c`, brownstone `#2f6b54`, terrace `#1f3a68`, hotel `#b3203a`.
   - The cut-away room.
   - A 3-cell ledge, white along its top in winter.
   - Side walls in the building's style. Some styles keep a wide street-front section beside the
     rooms:
     - Brownstone: a tall window and a black fire escape zigzagging floor to floor.
     - Terrace: a white bay window.
     - Hanok: a hanji lattice window per floor.
     - Hotel: gold mirror glass with lit windows after dark.
8. **The room**:
   - The back wall's style: kapt pale paper; Tokyo a cream band; minka a dark beam; hanok a wooden
     beam; terrace striped paper under a white rail; hotel a gold rail; brownstone wood paneling.
   - A 17x12-cell window showing the town's sky (moon-lit stars at night). The hanok has a closed
     hanji lattice instead, and some styles add curtains or a blind.
   - A ceiling lamp, and a floor strip: boards, tatami, oiled ondol paper, or casino carpet.
   - One furniture slot per agent: 26 cells wide, 2 apart, in rows of 30 cells, with as many per row
     as fit.
     - An agent at work (working, blocked or done) sits at a desk with a chair, a monitor and a mug.
     - An idle agent lies in a bed in one of four quilt colors: `#8fb7e0`, `#f2a7b3`, `#9fd1a4`,
       `#f3cf7a`.
   - In front of the room:
     - kapt: a glass balcony rail.
     - Tokyo: balcony bars with an AC unit, plus laundry by day on two floors out of three.
     - Minka: half-open shoji at both ends.
     - Hanok: a low wooden railing.
9. **Residents**, 16x15 cells each, drawn after their agent's mascot or icon: Claude (Claw'd),
   Codex, Gemini, Cursor, Kiro, OpenCode, Copilot, Amp and Pi, plus a plain character for agents Herdr
   doesn't know.
   - Four variants, picked from the agent's address: plain, a pink bow, a yellow scarf, or round
     glasses.
   - Rows from the shoulders down hide behind the desk or under the quilt.
   - Tooltip: `<pane name or title> · <Working | Needs you | Done | Idle>`.
10. **"Empty floors · N"**: a short band of shut windows with the plate centered. The empty floors
    themselves (a made bed, nobody home) show only when unfolded.
11. **The lobby** (34 cells) over a 6-cell ground strip, with the season's tree by the door (every
    building has one, for the feel of the season):
    - kapt:
      - Glass doors under a canopy on a granite base, with wall lamps.
      - A raised concrete landing. On its left, a long ramp with a steel handrail climbs to the
        landing in one switchback. Narrow blocks get one straight run, and the narrowest none.
      - Three steps down on the right.
      - In Seoul, a plain recycling corner right of the steps: a low green screen, three bins (blue
        with a bottle sign, gray with a can, brown with paper) and a tied stack of cardboard.
    - Tokyo apartment: a foyer with mailboxes and an auto door. In Tokyo, three vending machines to
      the left and two town bikes at a rail past the tree.
    - Minka: a sliding door with a navy noren, koshi lattice windows and a stone lantern.
    - Hanok:
      - A wooden gate with studs and a taegeuk under its own little tiled roof.
      - A stone step with white rubber shoes, which are bare under snow in winter.
      - Lattice windows over a dressed stone base.
      - The jangdokdae's onggi pots, and a dog house with a white jindo.
    - Brownstone: a stoop with iron railings up to a wooden double door, and the fire escape's drop
      ladder.
    - Terrace: a navy door with a fanlight under a white portico, a bay window, and railings with a
      gate.
    - Hotel:
      - Glass doors under a porte-cochere with chaser bulbs.
      - A red carpet between brass stanchions.
      - A palm in a gravel bed on each side, and an agave and a barrel cactus. There is no season
        tree.

Time of day:

- **Night** mixes the outside colors 60% toward `#1f2740`, or uses the style's own night colors
  (the Tokyo tiles stay deep terracotta, and the hotel goes dusky mauve). Lamps, plates and some
  windows light up.
- **Sunset** warms the colors 14% toward `#ffae72`.
- **Rooms at night** warm 16% toward `#ffc777`. A room where everyone is idle at night goes dark
  (`#0a0f22` at 58%) with a small night-light.

### The office (top floor of Danji)

The office picture is 116x40 cells at the building's `u`. It sits in a 1.5-cell frame in the
building's frame color. The wall and floor colors run on to both sides, so it fills any width. It is
furnished to suit the building:

| Building | Room | Wall | Floor | Bed | Desk | Table | Clock |
|---|---|---|---|---|---|---|---|
| kapt | Korean home | korean | ondol | wood | office | dining | round, rim `#7fb8a8` |
| hanok | Korean hanok | hanok | ondol | futon | wooden | soban | octagon, rim `#a8382f` |
| apartment | Japanese home | japanese | oak | wood | wooden | cafe | round, rim `#c9a06a` |
| minka | Japanese old house | shoji | tatami | futon | wooden | kotatsu | square, rim `#4a3426` |
| brownstone | American home | american | walnut | iron | wooden | rustic | round, rim `#4f86c6` |
| terrace | European home | european | parquet | iron | writing | marble | sunburst, rim `#b8892e` |
| hotel | Hotel | hotel | carpet | hotel | hotel | roomservice | sunburst, rim `#2b2d36` |

The pieces are laid out as follows:

- The bed is on the left (cells x 0–35), the desk in the middle (34–79) and the table on the right
  (78–115).
- Every wall has its clock at the middle cell (67, 9). The hands show the real time: the minute hand
  is 4 cells in `#3a3f47` and the hour hand 2 cells in `#2b2d36`.
- The monitor's screen is cells (61, 18) to (72, 24).

**The secretary** is a 24x18-cell chibi: a big head with dot eyes, pink cheeks and a small mouth over a
little body holding a clipboard.

- **Base faces**:
  - Man (the default): short brown hair `#4A3426`, peach skin `#F7C6A3`.
  - Woman: hair pulled up into a bun on top, with a parted fringe.
  - Cat: orange fur `#F2B06A`, pointed ears with pink insides, a pink nose.
  - Dog: fur `#EBCB98`, floppy brown ears `#8A5A3A`, a black nose.
- **Outfits** (blazer, collar and tie, trousers):

  | Outfit | Blazer | Collar | Tie | Trousers |
  |---|---|---|---|---|
  | Suit | `#2E3A5C` | `#F7F7F2` | `#C8453B` | `#2E3A5C` |
  | Hoodie | `#8A93A3` | `#767F90` | `#F7F7F2` | `#3B4252` |
  | Cardigan | `#D9B98A` | `#FFFFFF` | `#5B7FC7` | `#5A5148` |
  | Tee | `#5FB7A0` | `#4FA08B` | `#5FB7A0` | `#3E5C8A` |
  | Pajamas | `#9EC5E8` | `#B9D8F2` | `#F7F7F2` | `#9EC5E8` |

- **Poses**:
  - idle.
  - working: dark square sunglasses with a white glint in each lens, a flat mouth, a pen writing.
  - blocked: the left hand up, an "o" mouth, a red "!" over the clipboard.
  - eat: the right hand to an open mouth, no clipboard.
  - sleep: seen from the front, eyes closed, a nightcap in the outfit color with yellow stars, drawn
    down to the chest.
- **Spots**:
  - It stands at the desk at (36, 19).
  - It eats sitting behind the table at the table's seat, around (84, 17), with the table's front
    drawn over it and the food on the table.
  - It sleeps in the bed at the bed's sleeper spot, under the bed's quilt.
- **Over its head**:
  - A white bubble with rice when hungry.
  - A rising `z` (`#cfe0ff`) when tired.
  - Rising hearts while eating or just patted.
  - A 4-cell dot at its top right for unread notes: `#3e6fd8`, or `#e5484d` for a warning or while
    blocked.
- **The monitor** glows `#7fc4e8` while working and `#e5484d` while blocked.
- **Asleep**, the office dims (`#0b1020` at 45%) and `z` and `Z` float up from the bed.
- **Off** (no session), the secretary is drawn at 45% opacity.
- **The plate** reads `Secretary · Off`, `· Asleep`, `· Eating`, `· Working`, `· Idle` or
  `· Needs you`, plus `· N new` for unread notes.

### Popups and windows

- **Choices menu** (the town chip, or the palette's "Danji: Town, sky and season"): a 300px popup in
  two columns, with radio items 24px tall.
  - Left column, Town: Seoul, Countryside (KR), Jeju, Tokyo, Countryside (JP), Hong Kong, Las Vegas,
    New York, London, Paris, Prague, Santorini, Reykjavik.
  - Right column: Sky (Auto, Day, Sunset, Night) and Season (Auto, Spring, Summer, Autumn, Winter).
- **Floor menu** (right-click a floor): a 196px popup with rows 26px tall:
  - Rename session (only when a resident was right-clicked)
  - Rename floor
  - Open folder (only for spaces on this computer)
  - Copy path
  - Open on GitHub
  - A rule, then Show empty floors or Hide empty floors.
- **Secretary menu** (right-click the secretary or anywhere on the office floor): a 196px popup with
  two items. "Edit" has the tooltip "Edit the secretary's face". "Notes and care" opens the card.
- **Chat**: a 640x540 frameless window beside the office.
  - A 30px bar holds the secretary sprite (24x18px), "Secretary", its status (Working, Idle, Needs
    you, or Off), and the buttons Briefing, Check now and ×.
  - The session's terminal fills the rest.
- **Card**: a 320px popup beside the office. Its height is worked out from the notes. It holds:
  - "Secretary" and the status.
  - The last 5 notes in full, newest first, each with its HH:MM. Unread notes show in the
    foreground color.
  - Care:
    - Meters for Fullness, Energy and Mood.
    - Food chips with icons: Rice, Coffee, Snack.
    - Outfit: five swatches plus the current outfit's name.
    - Pat, and Sleep or Wake up.
  - Buttons: Turn off, Briefing, Check now, Chat. When the secretary is off, only Turn on.
- **Secretary face** (face-editor): a 640x510 dialog.
  - Top: the title "Secretary face", a segmented **Base face** row (Man, Woman, Cat, Dog) and
    "Outfit: <name> · Esc".
  - Layer tabs: All poses, Idle, Working, Needs you, Eating, Asleep. Each tab shows its count of
    edited cells.
  - The board: the current outfit's sprite at 15px a cell over a faint wall-colored check. Rows 0–9
    (the head) can be painted; the body is dimmed to 40%.
  - Beside the board, the color panel: the current color, then six face colors (Skin, or Fur on a
    cat or dog; Hair; Eye; Shine; Blush; Mouth), then ten more (Black, Dark brown, Brown, Blond,
    Gray, White, Red, Pink, Blue, Green), Eraser, Undo and Reset layer.
  - Below the board: a strip of all five poses at 3px a cell, as they will look.
  - Bottom: a status line, then Revert (only when there are edits), Close and Save.
- **Model presets**: a 460x384 dialog titled "Model presets" ("1–4 · Esc").
  - It names the target session and has four rows, each with an Apply and a New session button:
    - Quick (sonnet · medium)
    - Balanced (opus · medium)
    - Deep (opus · high)
    - Max (opus · xhigh)
  - The preset last applied to that session is marked "✓ Current".
- **New tab**: a 260px dialog as tall as its rows, titled "New tab" ("Enter · Esc").
  - One 31px row per coding agent installed on the active space's machine (Claude Code and Codex
    first, then Herdr's order), each with its icon, then Terminal.
  - On the right, each row shows its keys (`1 · C`, `2 · K`, `3 · T`).

### Side panels and status row

- **My PRs** (github-prs), with a 40px header: "My PRs", "updated Nm ago", ↻ and ×.
  - Open: my open PRs (up to 40) with a count, and "N more on GitHub" when there are more.
  - "Last 15 merged".
  - Each section folds.
  - Each row has:
    - A CI dot: passed `ansi2`, failed or error `blocked`, running `working`, none `dim`. Merged
      PRs get `ansi5`.
    - Up to two Jira key chips, then the title without its leading `[KEY-1]`, with a `[Draft]`
      prefix on drafts.
    - `repo#N` and the age, plus the review state (Approved, Changes requested, Review required).
    - A → button when a space's folder is that repo.
- **My Jira** (jira), with a 40px header: "My Jira", the count, "updated …", ↻ and ×.
  - Tabs: By status, By epic, Ungrouped.
  - Folding groups with counts.
  - Each row has:
    - A status-category dot.
    - A key chip and the summary.
    - The type, priority and age.
    - Up to three PR badges from the PR panel: "PR" (`accent`, or `blocked` when CI failed),
      "Draft", "MERGED".
    - A + button.
- **Quickbar**, on the status bar's look: the focused Claude session's model chip and effort chip,
  each ▾ opening a 140px list, then a rule and Presets, Worktrees, PR and Jira.
  - Model list: Opus, Sonnet, Haiku, Fable. Effort list: low, medium, high, xhigh.
  - Without a Claude session it reads "Not a Claude session", and "Waiting for the model…" until the
    status line has reported.
  - Worktrees shows only when a `worktree-cleanup` mod is installed.
- **Usage meter**: a 20px pill with a group for Claude, then a 1px divider and a group for Codex.
  - Each group starts with the agent's 12px icon (Herdr's `icons/claude.svg`, `icons/codex.svg`),
    then two parts, "5h" and "7d". Each part has:
    - A 9px tag box.
    - A 34x5px bar: green `#a3d0b1` under 50%, amber `#e6cb8c` from 50%, red `#e8736b` from 80%.
    - The percent, and `→ HH:MM` (5h) or `→ M/D` (7d) for the reset.
  - The Codex group shows only where there is a `codex` command.
  - The pill ends in ↻. Before any data a group reads "Check" ("…" while loading, "Failed" in the
    blocked color). After a 429 Claude's group adds an amber "Rate limited".

## How it behaves

### Agent statuses in Danji

| Status | Furniture | Resident | Effect |
|---|---|---|---|
| working | desk | bobs fast (0.6 cell, 380ms) | monitor `#7cc7f0`, pulsing |
| blocked | desk | still | monitor `#ff6b6b` pulsing; a white bubble with a red "!" pulsing over it (900ms) |
| done | desk | arms up, bobbing (1.2 cells, 900ms) | monitor `#8be0a4`; five twinkling confetti cells |
| idle | bed | asleep, breathing (3200ms) | a `z` drifting up |

The floor order follows the statuses, so a floor that needs you rises to the top. A floor's room is
lit at night while anyone in it is not idle.

### Danji clicks and keys

- **Clicks**:
  - Click a floor: `space.select`.
  - Click a resident: `pane.focus` on its pane.
  - Right-click a floor: the floor menu. On a resident, the menu adds Rename session.
- **Floor menu items**:
  - Rename session: `pane.rename`. Herdr asks for the name, and an empty name restores the default.
  - Rename floor: `space.rename` with the space's id. Herdr asks for the name.
  - Open folder: `open <folder>`.
  - Copy path: `pbcopy`, with a "Path copied" toast.
  - Open on GitHub: `gh browse` in the folder. On a remote machine it runs `gh browse -n` there and
    opens the URL here. The menu shows "Opening..." until gh answers, and a failure gives a "Couldn't
    open on GitHub" toast.
  - Show or hide empty floors.
- **Menus**: Up and Down move, Left and Right switch columns (choices menu), Enter (or Space in the
  choices menu) picks, Esc closes. The choices menu stays open after a pick so you can try another.
- **The "Empty floors · N" band**: a click folds or unfolds the empty floors.
- **The office floor**:
  - A click on the secretary or the wall opens or closes the chat (`assistant.chat`). When the
    secretary is off it starts it instead (`assistant.start`).
  - Bed: `assistant.bed` (sleep or wake up). Desk: `assistant.desk`. Table: `assistant.table`.
  - Right-click: `assistant.menu`.
  - The furniture takes clicks only while the session runs.
- **Palette** ("Danji" group):
  - Danji: Next town
  - Danji: Next sky
  - Danji: Next season
  - Danji: Show or hide empty floors
  - Danji: Town, sky and season
- **Saved choices**: town, sky, season and showEmpty are kept in the mod's localStorage. The defaults
  are Seoul, Auto, Auto and folded.

### What moves

- **Sky "Auto"**: sunset within 40 minutes either side of the town's real sunrise or sunset (NOAA
  formula on the town's coordinates). Otherwise day or night, and polar day or night where the sun
  never sets or rises.
- **Season "Auto"**: by month. March–May is spring, June–August summer, September–November autumn,
  and the rest winter.
- **Cars**:
  - Each car crosses once as a native linear `transition` on a fresh element, at a speed set per
    vehicle.
  - Road lanes start a new car every 3–17 s after the last one ends. The farm lane waits 12–36 s.
  - A sky check runs once a minute. Everything parks with no timers while the window is hidden.
- **Clouds** are native `loop`s (40 s and 52 s).
- **The office clock** is redrawn just after each minute turns.
- **The secretary** slides between the bed, the desk and the table over 900ms. It bobs fast while
  working (380ms), faster while eating (260ms), and breathes slowly otherwise (2800ms).

### The secretary

- **The session**:
  - A herdr-core terminal named `assistant`, started with `hc run --bg --keep --name assistant --cwd
    ~/.config/herdr-app/assistant -- /bin/zsh -lic "exec claude --model sonnet --effort medium"`.
  - `--continue` is added once a conversation exists in `~/.claude/projects/<that folder>`.
  - It lives outside any tab, so it keeps running with Herdr closed.
  - Its first start copies `CLAUDE.md`, `say` and `.claude/settings.json` from `mods/assistant/home/`,
    but only where they are missing.
- **Messages it is sent**, only while it is idle (`hc send --if idle`):
  - `[자동] 아침 브리핑` (morning briefing): weekdays, once a day, between 09:00 and 18:00.
  - `[자동] 업무 확인` (work check): weekdays from 09:00 to 19:00, every 30 minutes.
  - `[자동] 세션 알림: <address> "<name>" (<space>) 기다림|끝남 · …` (session alert): when another
    agent turns blocked or done. Alerts are batched, at most once a minute. Helper terminals are
    left out.
- **Notes**: the session answers with `./say [--warn | --done] [--link URL] text`, which appends to
  `~/.local/state/herdr-assistant/notes.jsonl` (the last 200 kept). Each new note becomes a toast
  (warn = warning, done = success) whose action opens the chat. Opening the chat marks every note
  read.
- **Chat**:
  - It opens beside the office: to the right, or to the left if there is no room. It is top-aligned
    in the upper half of the window and bottom-aligned in the lower half.
  - A press outside the window closes it, except a press on the office (which toggles it).
  - Opening it wakes a sleeping secretary.
  - Bar buttons: Briefing and Check now send the two messages, and × closes the window (the session
    keeps running).
  - Clicking in the window gives the terminal the keyboard.
- **Care** (shared `assistant.pet`):
  - Fullness, energy and mood run 0–100 and start at 80, 80 and 75.
  - Awake, fullness falls 10/h and energy 7/h. Asleep, fullness falls 4/h and energy rises 25/h.
  - Mood falls 1/h, or 6/h for each of these that holds: fullness under 30, energy under 25.
  - Hungry means fullness under 30, and tired means energy under 25.
  - Food changes fullness, energy and mood as follows. When fullness is already over 90, mood drops
    5 instead of rising.

    | Food | Fullness | Energy | Mood |
    |---|---|---|---|
    | Rice | +45 | +5 | +8 |
    | Coffee | +5 | +25 | +5 |
    | Snack | +20 | +5 | +15 |

  - Eating lasts 6 s, with hearts.
  - The table serves rice under 60 fullness, else coffee under 60 energy, else a snack.
  - The desk is 6 s of work (pose working, monitor lit).
  - Pat: +10 mood and hearts for 3 s. A new outfit: +3 mood.
  - Bed: it walks to the bed, fades in under the quilt and the office dims. Clicking the bed again
    wakes it, and so does its session turning blocked (checked every 5 s).
  - In the card, food, pat and sleep close the card. Outfit swatches keep it open.
- **The note dot and bubbles** update from shared `assistant.unread` (`{count, warn}`).
- **Palette** (assistant):
  - Secretary: chat
  - Secretary: notes and care
  - Secretary: morning briefing
  - Secretary: check now
  - Secretary: give rice
  - Secretary: give coffee
  - Secretary: give a snack
  - Secretary: pat
  - Secretary: sleep / wake up
  - Secretary: go to bed / get up
  - Secretary: work at the desk
  - Secretary: eat at the table

  Their search words include Korean (비서, 밥 …).
- **Turn off** kills the session (`hc kill assistant`) and remembers it (`assistant.stopped`). Turn on
  or a click on the office starts it again.

### Face editor (palette "Secretary: edit face")

- **Painting**:
  - Left-click paints, and left-drag paints a line with no gaps. Right-click picks a cell's color.
  - Cmd-Z (or Ctrl-Z) undoes a stroke, Cmd-S saves, Esc closes.
  - "All poses" paints the four awake poses (not Asleep). A pose's own tab paints that pose only, on
    top of All poses.
  - Painting a cell back to its drawn color (in every outfit) stores nothing.
- **Base face**: picking a face writes `sprites/look.json` (`{"face": "cat"}`) and runs
  `python3 secretary.py`. The status line says, for example, "Base face: Cat. The secretary is
  redrawn." Painted edits stay on top of the new face.
- **Save** writes `mods/assistant/sprites/face.json` (`{"all": {"x,y": "#RRGGBB" | ""}, "idle": {…},
  "working", "blocked", "eat", "sleep"}`, where "" erases) and runs `python3 secretary.py`. Herdr
  picks up the redrawn SVGs by itself.
- **Unsaved edits** are kept in `mods/face-editor/.draft.json` and restored on the next open
  ("Unsaved edits restored.").

### Panels, bar and dialogs

- **github-prs**:
  - Refreshes every 2 minutes while the window is visible; ↻ refreshes now.
  - A row opens the PR. A Jira chip opens `https://<jira host>/browse/<KEY>`, where the host is shared
    `jira.host`. → selects the repo's space.
  - It toasts when an open PR's CI turns failed or passed, or its review turns approved or changes
    requested (never on the first load).
  - × hides the panel (`layout.hide prs`). Folds are kept in localStorage.
  - Jira keys come from the title and branch: uppercase, 2+ digits, not CVE/SHA/UTF and the like.
- **jira**:
  - Refreshes every 5 minutes while visible.
  - Query: `assignee = currentUser() AND statusCategory != Done ORDER BY created DESC`, up to 50
    issues.
  - A row opens the issue. Its key chip copies the link ("Jira link copied"). A PR badge opens the
    PR.
  - + works on the issue in a worktree and space of its own, spinning while it does:
    - The repo: the one its PRs are in (shared `prs.jira`) when that names exactly one of the repos
      `repos.sh` finds around the spaces' folders. Otherwise a popup lists those repos (the open
      ones first, the one last picked for the issue's project on top; type to filter, Enter, Esc).
    - `ticket.sh <repo> <KEY> <bug|other> <root>` finds or makes the worktree, under the worktrees
      folder (settings `worktrees.directory`, default `~/.herdr/worktrees/<repo>/<branch>`): a
      checkout already on a branch with the key; else a branch with the key, local or on origin;
      else a new `fix/KEY` (bugs) or `feat/KEY` from origin's default branch, not tracking it.
    - A space already in that folder is shown. Otherwise `space.new` opens one named "KEY summary"
      with Claude, whose first message asks it to read the ticket and propose a plan before it
      edits anything.
  - It toasts on newly assigned issues. The grouping mode and folds are kept in localStorage.
- **quickbar**:
  - The model and effort lists type `/model <key>` (adding `[1m]` when the session has a 1M context
    and the model offers it) or `/effort <level>` into the focused session. It only types while the
    session is idle or done; otherwise it shows a "Can't change it now" toast.
  - Presets opens model-presets. PR and Jira toggle the panels (`layout.toggle`).
- **usage**:
  - Refreshes once on start, then every 15 minutes, checked each minute and skipped while the window
    is hidden.
  - A click or the palette's "Usage: refresh" (`usage.refresh`) refreshes both now, at most once a
    minute.
  - A failed refresh keeps the last numbers and puts the reason in the tooltip. Each group's
    tooltip spells out both limits and their reset times.
- **model-presets**: opened from the palette's "Model presets" or the quickbar's Presets. It acts on
  the Claude session that had focus.
  - Apply types `/model` then `/effort` while it is idle, shows a "Model changed" toast and closes.
  - While the session is working or blocked, it shows a message instead.
  - New session opens `claude --model <m> --effort <e>` in a new tab.
  - Keys 1–4 apply a preset, or start a new session when there is no Claude session. Esc closes.
  - The palette also has a "New Claude session: <preset>" entry for each preset.
- **new-tab** (Cmd-T):
  - Keys 1–9 or a row's letter open that row. T is Terminal; an agent's letter is its first letter
    when no other row has it.
  - Up and Down move the highlight, Enter opens, Esc closes.
  - An agent row runs its `run` argv in the active space (`tab.new {space, argv}`). Terminal opens a
    plain tab.
  - The list shows at once from the shipped new-menu's cache (shared `new-menu.agents`). It shows
    Claude Code before the first check, and refreshes in the background with `knownAgents({on:
    machine})`.
  - The highlight starts on the last choice (shared `new-tab.last`).
- **reopen-tab** (Cmd-Shift-T, or the palette's "Reopen closed tab"): opens the most recently closed
  tab again, in its space and with its name. Pressed again, it goes one closed tab further back.
  - Nothing is shown; it closes itself at once.
  - A Claude tab resumes its session (`claude --resume <id>`) in the session's folder. A Claude tab
    nobody typed in gets a new `claude` there.
  - Another agent Herdr started runs its command again (`claude attach <id>` finds its background
    session). Anything else opens a shell in the terminal's last folder.
  - A tab with splits comes back with its terminals side by side.
  - When its space is gone, it opens as a new space. When no closed tab is left, the toast says "No
    closed tab to reopen".

## Built from

### Layout `layouts/danji.json`

```
root row (titlebar none, traffic_lights [12,16], terminal_padding [14,12], divider 1 border)
├─ sidebar column 280px (44–480)
│  ├─ sidebar-top     block sheet-side {part: "top"}    46px
│  ├─ sidebar-lists   column
│  │  ├─ spaces       block danji                       weight 2, min 120
│  │  └─ agents       block sheet-side {part: "agents"} weight 1, min 90
│  └─ sidebar-footer  block sheet-side {part: "foot"}   32px
└─ work column
   ├─ tabs            block danji-tabs                  46px
   ├─ work-body row   floating: assistant (mod assistant, edge right, align end, peek 58)
   │  ├─ main         block tab "active", pane header sheet-pane 32px, radius 10, gap 4, lone
   │  ├─ panel column 368px (280–900) hidden → panel-body stack: files, changes
   │  └─ side column 340px → prs (github-prs, weight 3), jira (jira, weight 2)
   └─ status-row row 28px → quickbar {bare: true} 380px, usage 640px, status (workspace-status) weight 1
```

- Options:
  - `agents_list` (switch, default on; off hides `agents`).
  - `work_panels` (switch, default on; off hides `side`).
- Preview: `layouts/danji.svg`.
- `keys.json`: `{"global": {"cmd-t": "mod.open:new-tab", "cmd-shift-t": "mod.open:reopen-tab", "cmd-ctrl-[": {"command": "tab.move", "args": {"by": -1}}, "cmd-ctrl-]": {"command": "tab.move", "args": {"by": 1}}}}`. Cmd-Ctrl-[ and ] move the shown tab one place left or right (wrapping); dragging a tab moves it too.
- Shipped mods used: `sheet-side`, `sheet-pane`, `files`, `changes`,
  `workspace-status`, and the new-menu's shared agent cache.

### Mods (each `place: "none"`)

#### danji

The building block, plus its own popups (opened with `openOverlay` and told apart by `props().menu`:
`"choices"` or `"floor"`).

- **Files**:

  | File | What it holds |
  |---|---|
  | `main.js` | the block, `BUILDING_OF`, commands |
  | `towns.js` | written by `tools/towns.py` |
  | `scene.js` | town band, sky layer, cars, trees, sun math |
  | `styles.js` | the twelve styles' wall bands and day, night and lit colors |
  | `shell.js` | walls, lintel, ledge, plate, ground, tree |
  | `building.js` | crown, storey, empty band, lobby |
  | `asia.js` | kapt, apartment, minka |
  | `hanok.js` | hanok (also Jeju's: a worn choga with a thatched roof under a rope net, earthen walls, salchang slat windows under straw awnings, a plank door under a pungchae, a batdam and the jeongnang) |
  | `west.js` | brownstone, terrace |
  | `vegas.js` | hotel |
  | `tonglau.js`, `haussmann.js`, `burgher.js`, `cycladic.js`, `tinhouse.js` | one style each: Hong Kong tong lau, Paris Haussmann, Prague burgher house, Santorini Cycladic house, Reykjavik tin house |
  | `props.js` | vending machines, bikes, recycling corner, `frontDoor` |
  | `rooms.js` | rooms, desks, beds |
  | `residents.js` | written by `tools/residents.py` |
  | `menus.js` | the two popups |
  | `assistant-floor.js` | the office floor |
  | `office.js` | a verbatim copy of `mods/assistant/office.js` |
  | `pixel.js` | rect/box helpers, `mix`, `hash`, the 3x5 digit font |
  | `mod-name.js` | `MOD = "danji"` |

- **`BUILDING_OF`**: seoul → kapt, koreancountry → hanok, tokyo → apartment, countryside → minka,
  lasvegas → hotel, newyork → brownstone, london → terrace (with a red K6 telephone box by the door), jeju → hanok, hongkong → tonglau,
  paris → haussmann, prague → burgher, santorini → cycladic, reykjavik → tinhouse.
- **Town data** (`towns.js`): key, title, `place` [lat, lon], street (`road`, `fields`, or `olle`: Jeju's earth lane between batdam, past a tangerine orchard),
  `keepLeft`, car colors, sky, ground and parts. Sky colors, as [top, bottom] for day, sunset and
  night:

  | Town (key) | place | Day | Sunset | Night |
  |---|---|---|---|---|
  | Seoul (`seoul`) | 37.57, 126.98 | `#87c0ec`, `#d8edfa` | `#5c6db0`, `#f7b489` | `#111a37`, `#2d3867` |
  | Countryside (KR) (`koreancountry`) | 35.82, 127.15 | `#78bdf0`, `#ddf0fb` | `#626aae`, `#ffb886` | `#0d1432`, `#2a3666` |
  | Tokyo (`tokyo`) | 35.68, 139.77 | `#92c5ec`, `#dcebf6` | `#6962a8`, `#ffab8a` | `#141936`, `#38355f` |
  | Countryside (JP) (`countryside`) | 36.3, 137.9 | `#7cc0f0`, `#e0f2fb` | `#6a6cae`, `#ffbf80` | `#0c1330`, `#283463` |
  | Las Vegas (`lasvegas`) | 36.17, -115.14 | `#6fb3ec`, `#f3e3c6` | `#5a4f9f`, `#ff9b6b` | `#140f2e`, `#3e2b5d` |
  | New York (`newyork`) | 40.71, -74.01 | `#8abbe0`, `#dde8f0` | `#5c6aa6`, `#f7b27e` | `#111a33`, `#33395e` |
  | London (`london`) | 51.51, -0.13 | `#8fb2d4`, `#d6e2ec` | `#6a6c9e`, `#f0b090` | `#141a30`, `#323a58` |
  | Jeju (`jeju`) | 33.5, 126.53 | `#7cc0ee`, `#dff1fb` | `#6168ad`, `#ffb684` | `#0d1533`, `#2a3768` |
  | Hong Kong (`hongkong`) | 22.28, 114.16 | `#8cc0e4`, `#e2edf2` | `#5e5ca6`, `#ffa98a` | `#0f1433`, `#3b2f62` |
  | Paris (`paris`) | 48.86, 2.35 | `#8fbde6`, `#e3edf5` | `#62649e`, `#f8b48e` | `#121935`, `#36365e` |
  | Prague (`prague`) | 50.09, 14.42 | `#8dbce6`, `#e0ebf2` | `#5f64a8`, `#f6b08a` | `#121933`, `#33385e` |
  | Santorini (`santorini`) | 36.42, 25.43 | `#5fa8ea`, `#dcefff` | `#41358a`, `#ff7e45` | `#0d1638`, `#2c3470` |
  | Reykjavik (`reykjavik`) | 64.15, -21.94 | `#9cc3df`, `#e4eef4` | `#5f6aa4`, `#f5b38e` | `#0b1230`, `#23315e` |

- **Sky layer**: `createScene` returns `{render, height, setAbove, skyLayer}`.
  - The body's content column has `min_h` equal to the block's height, so the building sits at the
    bottom.
  - Its first child is `skyLayer(u, W)`: absolute at the top, covering `above + 44u`.
  - Then comes a `flex_1` spacer whose `on_size_change` calls `setAbove(height)`, then the parts.
- **Shared keys**:
  - Writes `danji.building` (the building key, for the office's theme).
  - Adds `"danji"` to `assistant.hosts`, so the floating character stays hidden.
  - Reads `assistant.pet`, `assistant.unread` and `assistant.roomArt`.
  - Writes `assistant.floor` (the office rect in logical px), so the chat opens beside it.
- **Commands** (`danji.<name>` through `nextCommand()`): `menu`, `floor-menu` (the active space),
  `next-town`, `next-sky`, `next-season`, `toggle-empty`, and `set-town-<key>`, `set-sky-<key>` and
  `set-season-<key>`, which the choices popup sends.
- **herdr calls**:
  - Data: `spaces()`, `agents()`, `terminals()`, `theme()`, `settings().zoom`, `window().visible`,
    `home()`, `notify`.
  - Overlays and commands: `openOverlay`, `closeOverlay`, `run`.
  - Commands it runs: `space.select`, `pane.focus`, `pane.rename`, `space.rename`, `assistant.chat`,
    `assistant.start`, `assistant.bed`, `assistant.desk`, `assistant.table`, `assistant.menu`.
  - Programs: `exec open`, `exec sh -c 'printf … | pbcopy'`, and `exec gh browse` (with `on: machine`
    for remote spaces).
- **Art** (SVG; run the tools from anywhere):
  - `tools/towns.py` writes `icons/town-<town>-<part>-<day|night>.svg`, `icons/cloud.svg` (26x7),
    `sun.svg` (10x10), `moon.svg` (9x9) and `towns.js`. `--preview DIR` also draws whole bands.
  - `tools/building.py` writes the following into `art/`:
    - `kapt-roof-*` (46x22)
    - `apartment-roof-*` (36x18), each in `day`, `night` and `snow`
    - `lantern-*` (10x16, also with `snow`)
    - `palm-*` and `desert-bed-*` (`day` and `night`)
  - `tools/residents.py` writes `sprites/<kind>-<a|b|c|d>-<working|blocked|done|idle>.svg` (10 kinds
    × 4 × 4 = 160) and `residents.js`. That file holds `RESIDENT_W 16`, `RESIDENT_H 15`, `SHOULDER
    10` and `KIND_OF`, which maps Herdr agent keys or apps to a kind (claude-code → claude, codex-cli
    → codex, omp → pi …) and is a null-prototype object.
  - Everything else (walls, rooms, lobbies, props, vehicles, trees) is divs drawn in code from cell
    rectangles or character grids.
- **Measures**:
  - `TOWN_H 44`, `STREET_H 14`.
  - `ROW_H 30`, `SLOT_W 26`, `SLOT_GAP 2`.
  - `SLAB 3`, `LOBBY_H 34`, `GROUND_H 6`.
  - The lintel is `max(9, ceil(17 / u))`.
  - The office frame is 1.5 cells.

#### assistant

One mod, six roles told apart by `props()`:

- **engine** (no props): the floating block `assistant`. It renders an empty `div()` and runs:
  - the session, its timers and the notes;
  - the commands `chat`, `card`, `menu`, `brief`, `check`, `start`, `stop`, `feed-rice`,
    `feed-coffee`, `feed-snack`, `pat`, `sleep`, `bed`, `desk`, `table`;
  - the pet (`settlePet` every 1 s, `refreshPet` every 60 s);
  - the agent watch every 5 s.
- `{room: true}`: an office block of its own, about 112px tall, with a white plate and a 2px
  `#b8c2cf` frame. It is not used in this layout, where Danji draws the office.
- `{character: true}`: the frameless 52x42 window `assistant-character` (kept). It appears only in a
  layout with no office.
- `{menu: true}`: the right-click popup.
- `{card: true, notes}`: the card popup.
- `{bar: true}`: the chat's 30px bar. The chat itself is a window overlay with an inline layout: the
  bar block over `{terminal: <address>}`.

It also has these parts:

- **`office.js`**: `officeView({u, live, status, pet, unread, now, building, art, on: {bed, desk,
  table, person, menu}})` and `officeLabel(...)`. It imports nothing from `herdr`, so Danji keeps a
  verbatim copy.
- **`pet.js`**: `pet()`, `care.feed|meal|work|bed|pat|dress|sleep|wake`, `OUTFITS`, `FOODS`.
- **`home/`**: `CLAUDE.md` (who the secretary is, in Korean; it uses `memory.md`, `briefs/` and
  `state/seen.json`), `say`, and `.claude/settings.json`. The settings allow `./say`, `hc read/ls/get`,
  `gh search prs`, `gh pr list/view/checks`, and edits to `memory.md`, `briefs/**` and `state/**`.
- **Shared keys**: `assistant.chat`, `assistant.seen`, `assistant.stopped`, `assistant.unread`,
  `assistant.floor`, `assistant.pet`, `assistant.roomArt` (`sprites/room.json`, read by the engine),
  `assistant.hosts`, and it reads `danji.building`.
- **herdr calls**: `hc(["run" | "send" | "kill"])`, `terminals()`, `agents()`, `layout()`, `watchFolder`,
  `readTextFile` (`windows.json`, `window.json`, notes, `room.json`), `exec` (`/bin/mkdir`,
  `/bin/sh`, `open`), `notify`, `openOverlay` and `closeOverlay`.
- **Art** (`mods/assistant/sprites/`):
  - `secretary.py` draws `secretary-<outfit>-<idle|working|blocked|eat|sleep>.svg` (5 × 5, 24x18) from
    text grids, using the base face from `look.json` (default man) with the edits from `face.json` on
    top. It also writes `secretary.json` (the palette, outfits, faces, and each pose's grid before
    edits) for the face editor.
  - `room.py` imports `room/` (`base.py`, `walls.py`, `floors.py`, `beds.py`, `desks.py`,
    `tables.py`). Each piece is a draw function on a 116x40 canvas, and the wall clocks are drawn by
    `room.py` itself. It writes:
    - `room-wall-<key>.svg` (cells 0–115 × 0–32)
    - `room-floor-<key>.svg` (× 33–39)
    - `room-bed-<key>.svg` (0–35 × 16–39) plus `room-quilt-<key>.svg`
    - `room-desk-<key>.svg` (34–79 × 16–39)
    - `room-table-<key>.svg` (78–115 × 0–39) plus `room-tablefront-<key>.svg`
    - `room.json`: `walls`, `floors`, `beds` (sleeper, quilt, hit), `desks`, `tables` (seat, food,
      front, hit), and `themes`, keyed by building.
    - The newer towns' rooms each live in `room/town_<key>.py` (jeju, tonglau, haussmann, burgher,
      cycladic, tinhouse): `KEY`, `THEME`, and their own `WALLS`/`FLOORS`/`BEDS`/`DESKS`/`TABLES`/`CLOCKS`,
      which `room.py` merges in. Jeju's building is the hanok, but Danji's `assistant-floor.js` passes
      the room key `jeju` there, so it gets its own room.

    It removes any `room-*.svg` it didn't write.
  - `care.py` draws `food-rice`, `food-coffee` and `food-snack` (8x8) and `heart.svg` (7x6).
  - Every SVG's width and height are 8× its viewBox, with `shape-rendering="crispEdges"`, and the file
    ends with `</svg>\n`.

#### face-editor

A dialog overlay (640x510), opened by `mod.open {name: "face-editor"}` from the palette's "Secretary:
edit face" or the secretary menu's Edit. It calls `readTextFile` and `writeTextFile` (with the
expected old text) on `mods/assistant/sprites/{face.json, look.json, secretary.json,
secretary-*.svg}`, and `exec python3 secretary.py` (cwd: that folder, 60 s timeout). It reads shared
`assistant.pet` for the outfit.

#### github-prs

Runs `exec gh api graphql`: two searches, `is:pr is:open author:@me archived:false sort:updated-desc`
(first 40) and the same with `is:merged` (first 15). It asks for the number, title, url, draft state,
review decision, head branch, repo and the last commit's `statusCheckRollup`. It publishes `prs.jira`
(PRs by Jira key) and reads `jira.host`. The panel's block id must be `prs`.

#### jira

- `exec bash mods/jira/fetch.sh '<json>'` runs `POST https://$JIRA_HOST/rest/api/3/search/jql`. Its
  output is the host on line 1, then the body, then the HTTP status.
- `JIRA_HOST`, `JIRA_EMAIL` and `JIRA_API_TOKEN` come from the environment, or else from
  `zsh -ic typeset -p`.
- The token goes to curl on stdin (`-K -`).
- It publishes `jira.host` and reads `prs.jira`. The panel's block id must be `jira`.

#### quickbar (`{bare: true}`)

- Reads `~/.local/state/herdr-claude/<terminal>.json`, or `session-<id>.json` for a tab running
  `claude attach <id>` (found through `hc get`, `ps` and `ls`). Those files are written by
  `mods/quickbar/claude-status.sh`, which must be set as Claude Code's `statusLine` command in
  `~/.claude/settings.json`. The script prints nothing, so Claude Code shows no status line.
- Reads `~/.local/state/herdr-worktree-cleanup/state.json` for the Worktrees button.
- Sends with `hc send --if idle`.

#### usage

- `exec /bin/bash mods/usage/usage.sh`:
  - Reads the Keychain item "Claude Code-credentials" with `security find-generic-password` (5 s
    limit), first for the current user's account, then any account.
  - Extracts `claudeAiOauth.accessToken` with `plutil`.
  - Runs `curl -K -` (token on stdin) to `GET https://api.anthropic.com/api/oauth/usage` with
    `anthropic-beta: oauth-2025-04-20`.
  - Prints the body, then the HTTP status. It exits 3 with `NO_TOKEN` when there is no login.
- The mod reads `five_hour` and `seven_day` (`utilization`, `resets_at`) and shares `usage.claude` =
  `{fiveHour: {pct, resetsAt}, sevenDay: {pct, resetsAt}, at}`. It starts from that shared value on
  reload.
- `exec /bin/bash mods/usage/codex.sh`:
  - Finds `codex` on the PATH, or in `/opt/homebrew/bin`, `/usr/local/bin` or `~/.local/bin`. It
    exits 3 with `NO_CODEX` when there is none, and the Codex group is not shown.
  - Starts Codex's own app server (`codex app-server`, JSON-RPC over stdio) with `perl`'s `open2`,
    sends `initialize`, `initialized` and `account/rateLimits/read`, prints the answer's line and
    stops the server. 20 s limit. Codex signs in with its own login (`~/.codex`); no token passes
    through the script.
- The mod reads `rateLimitsByLimitId.codex` (else `rateLimits`): `primary` and `secondary`
  (`usedPercent`, `windowDurationMins`, `resetsAt` in seconds). The tags come from the window length
  (300 minutes is "5h", 10080 is "7d"). It shares `usage.codex` in the same shape as `usage.claude`.
- Palette: "Usage: refresh".

#### model-presets

A 460x384 dialog. `PRESETS` in `main.js` holds the four presets. It runs `hc send --if idle` and
`tab.new {argv}`. "applied" (by terminal address) is kept in localStorage.

#### new-tab

A 260px dialog. It uses `knownAgents({on})`, `spaces()`, `run("tab.new", {space, argv?})`, shared
`new-menu.agents` (read only) and `new-tab.last`.

#### danji-tabs

`mod.clone` of the shipped `sheet-tabs` (it records `cloned_from`), so a Herdr update leaves it alone.
Only the reordering differs:

- A press selects the tab at once (a double-press still renames) and remembers where it began.
- `on_window_mouse_move` on the row: past 5px the tab is dragged. Its offset is clamped to the row,
  and its landing index counts the other tabs whose center lies left of its center (widths from
  each slot's `on_size_change`, positions divided by `settings().zoom`).
- While dragging, its slot stays as an empty spacer of the same width, and the tab itself is drawn
  absolutely in the non-scrolling wrapper at its left minus the scroll offset, so it sits above
  its neighbours. The tabs it has passed shift by its width with `left` and a 160ms ease-out
  `transition`, which is dropped when the drag ends so they don't slide twice.
- `on_window_mouse_up("left")` anywhere runs `tab.move {id, index: landing + 1}` (1 is first).

#### reopen-tab

A 1×1 popup with `frame: "none"` that renders an empty `div`. `init` does the work in `cx.spawn`
and then calls `closeOverlay(props().overlay)`.

- **Finding the tab**: herdr-core keeps finished terminals with their labels, last `cwd`,
  `created_ms` and `finished_ms`.
  - `hc ls --all --json` lists them. `hc get <t> --json` reads each one.
  - It keeps those with a `herdr.tab` label, no `parent` and no `herdr.reopened`, whose tab is no
    longer in `spaces()`.
  - It groups them by tab. The tab whose last terminal finished latest wins.
  - After a reopen it sets `herdr.reopened=1` on that tab's terminals.
- **What each terminal runs**:
  - With a `claude.session` label: `["claude", "--resume", <id>]` in `claude.cwd`. When no
    `~/.claude/projects/*/<id>.jsonl` exists, it runs `["claude"]` instead.
  - When its argv is Herdr's agent wrapper (`<shell> -lic '"$@"; exec "$0" -li' <shell> <agent…>`):
    the agent part again.
  - Otherwise: no argv, only the folder.
- **Opening it**:
  - The first terminal opens with `tab.new {space, name, folder, argv?}`. The name comes from the
    `where` label (`<space> / <tab>`), and a bare number means the tab had no name.
  - When the space is gone, it uses `space.new {folder, argv?}` instead.
  - The rest open with `terminal.open {folder, argv?, place: "right"}`.
- **`claude-session-label.sh`**: a Claude Code `SessionStart` and `SessionEnd` hook in
  `~/.claude/settings.json`. It needs `jq`.
  - It works only inside a Herdr terminal (`HC_TERMINAL_ID`).
  - On start it runs `hc label $HC_TERMINAL_ID claude.session=<id> claude.cwd=<cwd>`.
  - On an end with reason `prompt_input_exit` or `logout`, it removes both labels.
  - It labels only when exactly one `claude` process is between it and herdr-core.

### Scripts

- `install.sh` (prints Korean). Flags: `--switch`, `--yes`, `--dry-run`. It needs
  `~/.config/herdr-app` (or `HERDR_APP_HOME`) and `rsync`.
  1. `rsync -a --delete` each `mods/*` into the Herdr home. It excludes `*.d.ts`, `jsconfig.json`,
     `__pycache__`, `.DS_Store` and `.draft.json`, and keeps an existing `sprites/face.json` and
     `sprites/look.json`. A changed mod is first copied to `backups/herdr-layout-danji-<stamp>/`.
  2. Rerun `secretary.py` when `look.json` or `face.json` exists.
  3. Copy `layouts/danji.json` and `danji.svg`, backing them up if they differ.
  4. Merge `keys.json` with `python3`, asking before replacing a key bound to something else.
  5. Run `herdr-app check` for each mod.
  6. With `--switch`, run `layout.switch --name danji`.
  7. List what is still missing: `claude`, `gh auth`, the Jira variables, `python3`, the
     `statusLine` entry, the reopen-tab hooks.
- `sync.sh` copies the ten mods back from the Herdr home into the repo, excluding the same files
  plus `.input.json`, `face.json` and `look.json`.

## Watch out

### What reaches out

The recipe and any installer must tell the person:

- **Network**:
  - usage calls `api.anthropic.com` with Claude Code's own OAuth token, and asks Codex's app server
    for the Codex limits (Codex calls OpenAI with its own login).
  - jira calls the person's Jira site.
  - github-prs calls GitHub through `gh`, and so does Danji's "Open on GitHub".
  - The secretary is a live Claude Code session. Its CLAUDE.md asks it to check calendar, Jira, PRs
    and Slack, but only tools allowed in its settings run without asking.
- **Secrets**:
  - usage reads the macOS Keychain. The first read may raise a Keychain prompt, which `usage.sh`
    gives 5 s.
  - jira reads `JIRA_*` from `~/.zshrc` through an interactive zsh.
  - In both, the token goes to curl on stdin only, never on a command line, and is never printed or
    written to a file.
- **Programs run**:

  | Mod | Programs |
  |---|---|
  | danji | `open`, `sh`/`pbcopy`, `gh` |
  | assistant | `hc` (run, send, kill), `/bin/zsh -lic claude`, `/bin/sh`, `/bin/mkdir`, `open` |
  | face-editor | `python3` |
  | github-prs | `gh`, `open` |
  | jira | `bash`, `zsh`, `curl`, `pbcopy`, `open` |
  | quickbar | `hc`, `ps`, `ls`, `/bin/mkdir`, `/bin/kill -0` |
  | usage | `bash`, `perl`, `security`, `plutil`, `curl`, `codex` (when installed) |
  | model-presets | `hc` |
  | reopen-tab | `hc` (ls, get, label), `/bin/sh`; its hook `jq`, `ps`, `hc label` |

- **Files outside a mod's own folder**:
  - assistant writes `~/.config/herdr-app/assistant/` and reads `~/.local/state/herdr-assistant/`,
    `~/.claude/projects/` and the Herdr home's `windows.json` and `window.json`.
  - face-editor writes `mods/assistant/sprites/` (`face.json`, `look.json`, the redrawn SVGs).
  - quickbar reads `~/.local/state/herdr-claude/` and `~/.local/state/herdr-worktree-cleanup/`.
    `claude-status.sh` writes `~/.local/state/herdr-claude/`.
  - reopen-tab checks whether `~/.claude/projects/*/<session>.jsonl` exists. It sets labels on
    herdr-core terminals, and so does its hook.
  - install.sh writes the Herdr home's `mods/`, `layouts/`, `keys.json` and `backups/`.
- **macOS only**: the Keychain, `pbcopy` and `open`.

### What a fresh build gets wrong

- **The office in two places**: `mods/danji/office.js` must stay a byte-for-byte copy of
  `mods/assistant/office.js` (a mod can't import another's files), so copy it again after any change.
  The office needs:
  - the engine running (the floating `assistant` block) to share `assistant.roomArt`. Without it,
    the office shows only a plain wall `#e6e0d4` and a plain floor `#c49a6c`;
  - Danji to share `danji.building`, or the room falls back to the kapt theme;
  - Danji to add itself to `assistant.hosts`, or the floating character shows as well.
- **room.json and its themes**: `room.py` fails if a theme names a piece that doesn't exist. Every
  wall needs its clock face at least 4 cells out from (67, 9), so the hands fit.
- **Sky layer timing**: the spare sky height is only known during layout, where nothing can be
  redrawn. `setAbove` wakes a task that calls `cx.notify()`. Don't redraw from `on_size_change`
  directly.
- **The street under the roof**: `shell.js`'s `underStreet` repeats `scene.js`'s ground and paddy
  colors, so the corners under a hipped or swept roof show the street, not the sky. Keep them in step.
- **Popups and localStorage**: a popup has its own localStorage. That is why the choices menu sends
  `danji.set-*` commands instead of storing the choice, and the assistant shares `seen` and `stopped`.
- **`init` and props**: `init`'s first argument doesn't carry a window's props, so read `props()`.
- **`nextCommand()`** gives only the command's name. That is why each food is its own command and
  Danji's set commands carry their value in the name.
- **`pane.focus`** can't reach a terminal inside a window overlay ("no such pane"), so the chat
  doesn't focus its terminal.
- **SVGs**:
  - Herdr renders an SVG crisp only when its width and height are 8× the viewBox.
  - Anything after `</svg>` (even a literal `\n` text) makes it silently fail to draw.
  - Every write in a mod folder reloads the mod, which is why `towns.py` writes only files that
    changed.
- **Panel ids**: the PR and Jira blocks need the ids `prs` and `jira` for the palette toggles,
  quickbar and × buttons.
- **The chat's position** comes from `assistant.floor`, which is saved when the pointer moves over the
  office. Before that, the chat opens at about (0, 250).
- **Reopening a closed tab**:
  - The process of a closed terminal is gone, and so is Claude's `~/.claude/sessions/<pid>.json`.
    The session id has to be on the terminal before the tab closes, which is why the hook exists.
  - A `claude -p` run from inside a session inherits `HC_TERMINAL_ID`. Without the one-`claude`
    check, it would replace the label with its own session.
  - Closing a tab also ends its Claude session, with reason `other`. Clearing the labels on every
    `SessionEnd` would lose exactly the sessions it is meant to keep.
  - Claude writes no transcript for a session nobody typed in. `--resume` on one prints "No
    conversation found" and leaves a shell.
  - `hc ls --json` is `{terminals: [...]}` without labels or `finished_ms`, so each finished
    terminal needs its own `hc get`.
- **Wide sidebars**: `u` tops out at 4px a cell.
- **Narrow sidebars**:
  - kapt: the ramp gets a switchback only with 16+ cells left of the landing, one straight run with
    8–15, and none below that.
  - Front-door things that would leave the block are dropped, though the bikes first close up.
- **Leftover comment**: `scene.js`'s header comment still describes a far-sky layer that drifts at a
  share of the scroll. The code has no such parallax: the sky layer scrolls with the content.
- **Setup it assumes**:
  - `claude` installed and logged in.
  - `gh auth login`.
  - `JIRA_HOST`, `JIRA_EMAIL` and `JIRA_API_TOKEN` exported in `~/.zshrc`.
  - `python3` for the face editor and the art tools.
  - The quickbar's `statusLine` set.
  - For reopen-tab to resume Claude sessions, `claude-session-label.sh` as `SessionStart` and
    `SessionEnd` hooks in `~/.claude/settings.json`, and `jq`.
  - For more morning-briefing sources, MCP tools added to `assistant/.claude/settings.json`.
  - Worktrees needs a separate `worktree-cleanup` mod, which this repo doesn't include.
- **Editing `keys.json`**: any edit, even one key, makes the file the person's own, so later Herdr
  releases no longer add new default shortcuts to it.

## Done when

- `herdr-app check` passes for all ten mods, and `herdr-app do layout.switch --name danji` shows
  the layout.
- **The building**:
  - The sidebar shows the town band, the roof, the office floor with `Secretary · Idle` (or another
    status), a floor per space with agents, "Empty floors · N" and the lobby.
  - At 280px the art is 2px a cell.
  - A working agent sits at a desk with a lit monitor. An idle one sleeps in a bed with a drifting
    `z`.
  - A blocked one shows the red "!" bubble, and its floor moves to the top.
  - Clicking a resident focuses its pane. Clicking a floor selects its space.
- **Choices and menus**:
  - `herdr-app do danji.set-town-koreancountry` turns the building into a hanok, with the gate,
    onggi pots and jindo, and the office into the hanok room with a soban, futon and octagon clock.
  - `danji.set-town-lasvegas` gives the hotel with CASINO and HOTEL signs and the hotel room.
  - `danji.set-sky-night` lights the windows, shows the moon and stars, and fills the spare sky above
    the building with more stars.
  - `danji.set-season-winter` lays snow on the roof, ledges and ground.
  - Right-clicking a resident shows Rename session, Rename floor, Open folder, Copy path, Open on
    GitHub and Show empty floors. Rename floor lets you rename the space.
- **The secretary**:
  - A click on the secretary in the office opens the 640x540 chat beside the building. A press
    outside closes it.
  - `herdr-app do assistant.table`: it walks to the table, eats with hearts for 6 s, and the plate
    shows `· Eating`.
  - `assistant.desk`: `Secretary · Working` and the blue monitor for 6 s.
  - `assistant.bed`: it goes to bed and the office dims. Running it again wakes it.
  - While its session works, it wears the dark sunglasses.
  - Right-clicking the secretary shows Edit and Notes and care. Edit opens the face editor.
  - Picking Cat under Base face redraws the secretary as a cat within a few seconds, everywhere it's
    drawn.
  - Painting hair and saving shows it on the secretary. Deleting `face.json` and `look.json` and
    running `python3 secretary.py` brings back the plain man.
  - With a layout that has no office (no Danji and no `{room: true}` block), the floating character
    appears instead and opens the same chat.
- **Panels and bars**:
  - The PR panel lists your open and merged PRs. A Jira chip opens the issue on your Jira site.
  - The Jira panel lists your issues with PR badges.
  - The quickbar shows the focused Claude session's model and effort (after `claude-status.sh` is
    set), and changing effort types `/effort <level>` into the idle session.
  - The usage meter shows `5h` and `7d` percentages with reset times for Claude, and for Codex when
    it is installed. A click refreshes it, but not twice within 60 s.
  - Cmd-T opens "New tab" with your installed agents and Terminal, and `T` opens a plain tab.
  - In a Claude tab, send one message and close the tab. Cmd-Shift-T opens it again at the end of
    its space, running `claude --resume <id>` and showing that message. Pressed again, it opens the
    tab closed before that one.
