# Jungle Game — Fable Build Prompt

> Paste the section titled **"THE PROMPT"** into Fable to generate the game.
> Everything above it is the design brief the prompt is distilled from — keep it
> for your own reference and for tuning future iterations.
> Reference art images will be attached separately; when they are, drop them in
> alongside the prompt and tell Fable to match their palette and composition.

---

## Design decisions (locked)

| Area | Decision |
|---|---|
| **Build target** | Playable prototype that runs in the browser (Three.js / WebGL). Real, roamable, playable now — not a design doc. |
| **Fantasy** | "A day in the life" of a jungle animal. GTA-style open feel: roam a living 3D world and do what your animal does. |
| **Playable animals** | **Parrot** (aerial), **Tiger** (ground apex predator), **Rhino/Dung Beetle** (tiny-scale ground survival). One shared world, asymmetric roles. |
| **Core loop** | Blend of four pillars: **Survival** (hunger/thirst/stamina/health, real death), **Free-roam** (explore with no pressure), **Missions** (structured objectives), **Social** (interact with your own species). |
| **Camera** | Switchable first-person ⇄ third-person at any time. |
| **Art style** | Vibrant **pop-art jungle** — loud, trippy, saturated colors. Animals are **camouflaged / hidden** inside the busy foliage; spotting them is part of the game. (Reference images to follow.) |
| **World scope** | **One rich biome** for the prototype: rainforest floor + canopy layer + a river running through it. |
| **Multiplayer** | Single-player only. All other creatures are AI-driven. Offline-capable. |
| **Death** | Forgiving. Respawn at your den/nest/roost nearby; lose some progress (e.g. stored food, mission timer) but not everything. |
| **Time** | Day–night cycle that **drives gameplay** — different predators, prey, and dangers by day vs. night. Surviving the night is a real goal. |
| **HUD** | Light HUD. A few subtle meters that fade in only when relevant. No cluttered minimap. |

---

## The three animals (asymmetric roles in one shared jungle)

**🦜 Parrot — the aerial one**
- Movement: free flight (glide, flap, perch, dive). Third-person shines for cinematic flight; first-person for immersive canopy weaving.
- Verbs: fly, perch, forage fruit/nuts, mimic calls, evade hawks/snakes, flock with other parrots.
- Social: join a flock, call-and-response, court a mate, defend a nest hollow.
- Threats: birds of prey (hawks/eagles) by day, tree snakes and owls by night.
- Missions: migrate across the biome, feed chicks in the nest, warn the flock of a predator.

**🐅 Tiger — the ground apex predator**
- Movement: stalk, sprint, pounce, swim (tigers love water — use the river), climb low branches.
- Verbs: hunt (stealth + burst), drink, mark territory, roar, rest.
- Social: mostly solitary; territorial encounters with rival tigers, mating, occasionally protecting cubs.
- Threats: few real predators — the danger is starvation, injury, territorial fights, and humans/traps as a stretch threat.
- Missions: take down specific prey, defend territory from a rival, guide cubs to a safe den.

**🪲 Rhino/Dung Beetle — the tiny-scale survivor**
- Movement: crawl, climb blades of grass/bark, burrow, roll a dung ball; the world is enormous around you.
- Verbs: push/roll resources, bury the ball, dodge giant feet (tiger! human!), find mates, tunnel to safety.
- Social: rival beetles compete for dung balls and mates; a "tiny world feels huge" contrast is the whole draw.
- Threats: birds, rain/puddles (drowning at small scale), being crushed, ants.
- Missions: roll a ball to the burrow before a rival steals it, out-muscle a competitor, survive a rainstorm.

**Shared world:** all three occupy the same jungle at different scales/niches and may cross paths — e.g. the beetle scrambling under the tiger's paw, the parrot screeching a predator warning that scatters prey. Encounters between the playable species should be possible even though you only control one at a time.

---

# THE PROMPT

*(This is the text to give Fable. Attach reference art images with it.)*

---

Build a **playable 3D browser game** called **"Jungle Life"** (working title) using **Three.js / WebGL** — it should run in a modern browser with no install. This is a **"day in the life of a jungle animal"** open-world sandbox with GTA-style free roaming, at whatever fidelity the browser can deliver.

## Art direction (most important — match the attached reference images)
- **Vibrant pop-art jungle.** Loud, trippy, highly saturated colors — think psychedelic foliage, neon-tinged greens/magentas/oranges, bold shapes. Not photoreal; stylized and eye-popping.
- Animals are **camouflaged inside the busy jungle** — their coloring blends into the pop-art foliage so that *spotting* creatures (predators and prey) is a real part of play.
- Dense, layered vegetation: forest floor, mid-level shrubs, and a high **canopy**. A **river** runs through the biome. Atmospheric fog, god-rays through leaves, and dramatic lighting that shifts across the day.
- If reference images are attached, treat their palette, mood, and composition as the source of truth over these words.

## World
- **One rich biome**: a tropical rainforest with three vertical layers (floor, understory, canopy) and a river. Make it feel alive and roamable — a contained but detailed open area, not a corridor.
- **Day–night cycle that affects gameplay**: time passes visibly; the palette and lighting shift dramatically (pop-art day → trippy neon night). Which predators and prey are active changes between day and night. Surviving the night is a meaningful goal.
- Populate it with **AI-driven ambient wildlife** — prey, rivals, and predators — that roam, flee, hunt, and react to the player.

## Playable animals (pick one at start; single-player)
Three animals with **asymmetric movesets** sharing the same world:
1. **Parrot** — free **flight** (glide/flap/dive/perch), forage fruit, flock and mimic calls, evade aerial predators.
2. **Tiger** — ground apex predator: **stalk, sprint, pounce**, swim in the river, mark territory, roar, hunt prey.
3. **Dung beetle** — **tiny-scale** survival: crawl/climb/burrow, **roll and bury a dung ball**, dodge giant feet, out-compete rival beetles. The world should feel enormous at this scale.

Each animal must genuinely play differently (flight vs. stalking-predator vs. tiny-scavenger), not just be reskins.

## Core gameplay loop — blend all four pillars
- **Survival**: track **hunger, thirst, stamina, and health**. They drain over time and with activity; eat/drink/rest to recover. Reaching zero health = death.
- **Free-roam**: the player can ignore objectives and just explore and "be the animal" with no pressure.
- **Missions**: offer optional structured objectives suited to each animal (e.g. parrot: feed chicks / migrate; tiger: hunt a target / defend territory; beetle: roll a ball to the burrow before a rival steals it). Completing them gives rewards/progress.
- **Social**: let the player interact with their **own species** — flock/court/nest (parrot), territorial and mating encounters (tiger), competing for balls and mates (beetle) — via simple AI creatures.

## Death & respawn (forgiving)
- On death, **respawn nearby at the animal's den/nest/roost**. Keep most progress; apply a modest penalty (e.g. lose stored food or reset the current mission), so death stings but isn't punishing.

## Camera & controls
- **Switchable first-person ⇄ third-person** at any time (a key toggles). Third-person floats behind the animal (GTA-style); first-person sees through its eyes.
- Keyboard + mouse controls: WASD move, mouse look, space to jump/flap/fly-up, shift to sprint, plus per-animal action keys (pounce, roll, forage, call). Show a brief control hint on start.

## HUD (light)
- **Minimal, fade-in HUD**: subtle meters for health/hunger/thirst/stamina that appear only when relevant and fade out otherwise. A small objective prompt for the active mission. **No cluttered minimap** — use in-world cues (a glowing waypoint, a call sound) instead.

## Scope guidance for this first build
- Prioritize, in order: (1) one animal fully playable in the world with the survival loop and switchable camera; (2) the pop-art biome with day–night; (3) the other two animals; (4) missions and social AI. Ship something roamable and fun even if later pillars are stubbed.
- Keep it performant in a browser: instanced foliage, level-of-detail, and a bounded creature count. Favor the stylized pop-art look, which hides low geometry well, over expensive realism.

Deliver a single runnable browser build I can open and play, plus a short note on the controls and what's implemented vs. stubbed.

---

## Notes for iterating with Fable
- **Send reference images first**, then this prompt, and explicitly say *"match the palette and composition of these images."* Pop-art color is the signature of the whole game — get it locked before adding systems.
- Build in **passes**, not one shot. Suggested order:
  1. Biome + one animal (tiger or parrot) + switchable camera + basic survival meters.
  2. Day–night cycle affecting lighting and which AI creatures are active.
  3. Second and third animals.
  4. Missions, then social AI.
- If the browser build struggles, tell Fable to **reduce creature count and foliage density before sacrificing the art style** — the look is the point.
- Stretch goals to keep on a backlog (out of scope for the first prototype): more biomes, multiplayer, gamepad support, humans/poachers as a threat, permadeath mode.
