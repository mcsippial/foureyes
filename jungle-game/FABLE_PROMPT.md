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
| **Art style** | Vibrant **flat pop-art jungle** — bold, saturated, silkscreen-poster shapes with strong outlines. Animals are painted in **non-naturalistic bold colors** so they **camouflage into the foliage**; spotting them is part of the game. Rendered in 3D via **flat/cel (toon) shading + outline post-processing**, not realistic lighting. (See reference images + palette below.) |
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
**Overall look: flat, bold, saturated pop-art jungle — like an animated silkscreen poster.** The attached reference images are the source of truth; match their palette, flat shapes, and composition over any words here.

- **Flat / cel (toon) shading, NOT realistic lighting.** Surfaces read as flat blocks of saturated color with crisp edges. Use an **outline / rim shader with THIN dark contour lines** (a hybrid look — subtle dark outlines, *not* heavy black cartoon borders) around foliage, animals, and objects to get the silkscreen-poster feel while keeping depth readable in a busy scene. Think Matisse cut-outs with a light graphic edge — *Tearaway* / *Genshin*-style toon rendering, not photoreal, and not a thick-black-outline cartoon.
- **Non-naturalistic animal colors → camouflage.** Animals are painted in bold, unexpected hues (a **magenta primate**, a **terracotta-red jaguar**, an **electric-purple beetle**) that echo the surrounding foliage palette, so predators and prey partially **blend into the busy jungle**. *Spotting* creatures in the layered color is a real part of play.
- **Layered, graphic vegetation.** Overlapping flat silhouettes of monstera leaves, fan palms, banana leaves, vines, and berries at multiple depths — forest floor, understory, and a high **canopy** — with a **river** running through. Big bold botanical shapes, not fine detail.
- **Loud where it counts:** spiky graphic suns, hot-pink flowers, orange trunks, cobalt and yellow accents. Trippy and psychedelic, but always *composed* — flat color blocks, clean shapes.
- Day–night shifts should re-tint the whole palette (saturated daytime → deep neon/indigo night) rather than adding realistic shadows.

### Palette (starting point — tune to the reference images)
- **Jungle base greens:** deep emerald `#0F5A32`, forest green `#1B7A3D`, lime/leaf `#7FC241`, olive/sage `#9DAE5C`
- **Trunks & structure:** electric orange `#F26522`, deep aubergine/near-black outline `#2A0E3A`
- **Animal & flower accents (the "camouflage pops"):** hot magenta `#E0218A`, electric purple `#7B2FBE`, tomato red `#E23B2E`, cobalt blue `#1E63C4`, golden yellow `#F5C518`, cream `#F4E9C1`
- **Sky / warm:** sky blue `#7EC8E3`, sun orange-red `#FF5A2C`
- Keep the count small per scene and let bold flat blocks do the work.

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

---

# STARTER PROMPT — PASS 1 (use this FIRST)

*Don't lead with the full prompt above — it asks a single generation to do too much. Give Fable this scoped Pass 1 first (with the reference images attached). Once it runs and looks right, expand toward the full spec.*

---

Build a **playable 3D scene that runs in a modern browser** using **Three.js / WebGL**, no install. This is Pass 1 of a jungle animal game — keep it **small, runnable, and good-looking** rather than feature-complete.

**Art style — match the attached reference images (this is the priority):**
- **Flat, bold, saturated pop-art jungle**, like an animated silkscreen poster. Use **cel / toon shading with THIN dark outline contours** (subtle graphic edges, *not* thick black cartoon borders, and *not* realistic lighting).
- Palette: deep emerald & lime jungle greens, electric-orange trunks, with hot-magenta, purple, tomato-red, cobalt, and golden-yellow accents. Hex targets: base greens `#0F5A32` `#1B7A3D` `#7FC241`; accents `#E0218A` `#7B2FBE` `#E23B2E` `#1E63C4` `#F5C518`; trunk orange `#F26522`; outline `#2A0E3A`.
- Layered flat botanical silhouettes — monstera leaves, fan palms, vines — at several depths for a lush jungle-poster feel.

**World:** one contained tropical-jungle area (forest floor + some tall trunks/canopy + a small river or water). Roamable, bounded, not a corridor. Fixed daytime for now.

**Playable animal:** just **one — a tiger** (or parrot if easier), painted in a **bold non-naturalistic color** so it partly blends into the palette. Third-person camera floating behind it, and a key (e.g. **V**) that **toggles to first-person**. Controls: WASD move, mouse look, Shift sprint, Space jump. Show a one-line control hint on start.

**Minimal systems:** the animal roams the world with smooth movement and collision against trees/ground. Add **two subtle fade-in meters** (health + hunger) in a corner that appear only when changing. Scatter a few AI ambient creatures that wander and flee when you approach. No missions, no death, no day/night yet.

**Deliver:** a single runnable browser build I can open and play immediately, plus one line on controls and what's stubbed. Prioritize getting the **flat pop-art toon look and smooth roaming** right above everything else.
