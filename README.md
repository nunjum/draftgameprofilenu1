# RISK: High Tech

A pass-and-play tabletop strategy game about the global technology supply chain. At the start, **each player rolls a die**: faces 1–6 are six world actors (a development bank, a chip giant, a small state, a miner, a shipper, a watchdog). Each player then privately receives their **full profile**, a **secret ultimate goal** and a **redline**. Over several rounds, the players deal with **forecasts**, **hazards**, **wild cards** and **negotiation**. An **AI agent (ORACLE)** gives private advice.

> **Live:** open `index.html` directly in a browser, or turn on GitHub Pages (Settings → Pages → Deploy from branch → `main` / root).

---

## 1. Concept

**One-liner:** *Risk* meets a crisis simulation. Each player defines "winning" differently, and every disaster in the game really happened.

| Design question from brainstorm | How the game answers it |
|---|---|
| Players have goals unknown to others | Each actor has two possible objectives. One is dealt secretly. |
| Cards (e.g. a tsunami impacts the supply chain) | Hazard deck: tsunami, drought, grid failure, floods, heatwave, fab fire |
| Randomly assign a wild card | Each round, one random player is hit by a geopolitical or labor shock |
| Predict weather / forecast: will you take the risk? | Each round opens with a forecast (±15 error). Players choose Hedge, Hold or Bet. |
| Development banks instead of countries | Meridian Development Bank is a playable actor, alongside a state, firms and an NGO |
| Diversity of objectives (bank vs. for-profit) | Bank: systemic stability. Chip CEO: capital and influence. NGO: trust and audits. |
| What does winning mean? | You win only by meeting *your own* objective, so several players or nobody can win |
| React in the game, debrief later | Wild cards force an immediate in-game choice. A structured debrief follows. |
| Integrate an AI agent | ORACLE gives persona-aware private advice. It's rule-based now, with an LLM hook. |
| Choose any world actor | Six archetypes now. A custom-actor builder is in the backlog. |
| Develop a persona (objective, personality) | Character dossiers cover personality, negotiating style, motivation and what winning means |
| Redline and negotiating style | Each actor has a redline. Breaking it costs −4 Reputation and −2 Influence, and the table is told. |

**Design principles:** fictional actors in play, real backstory in the debrief, mature visuals, and no install needed (one HTML file).

**Learning goals:** decision-making under uncertainty, conflicting institutional incentives, the cost of principles, and critical use of AI advice.

---

## 2. Specification (v1, as built)

### Resources
- **Per player:** Capital, Influence, Reputation, plus per-round income.
- **Shared world meters (0–100):** Supply-chain stability, Climate resilience, Global trust.

### Actors (all fictional)
| Actor | Archetype | Redline (secret) | Objective A / B (one dealt secretly) |
|---|---|---|---|
| Meridian Development Bank | Multilateral development bank | No loans or co-investment with partners whose Rep < 6 | Supply ≥ 60 & Trust ≥ 55 / fund 3 deals & Rep ≥ 14 |
| Helix Semiconductor | Chip giant, founder-CEO | Never transfers core tech | Capital ≥ 34 / Influence ≥ 20 & Supply ≥ 50 |
| Republic of Valdora | Chip-dependent island state | Never accepts a loan | Influence ≥ 22 / Climate ≥ 60 & Capital ≥ 12 |
| Kestrel Mining Group | Critical-minerals miner | Never pledges a labor audit | Capital ≥ 30 / Rep ≥ 12 & Capital ≥ 20 |
| Tidewater Logistics | Shipping & ports | Never guarantees supply for a fee below 3 | Supply ≥ 62 / Capital ≥ 28 |
| Lumen Watch | Labor & climate NGO | No money from partners whose Rep < 8 | Trust ≥ 65 / 2 audits made & Rep ≥ 16 |

Each actor also has an **exposure profile** (climate / supply / geo / labor) that scales how much damage it takes.

### Round loop
1. **Forecast:** a hazard is announced with a stated probability. The true probability is the stated one ±15, shifted up as Climate resilience falls. Players choose Hedge (−1 Capital, ×0.5 damage), Hold (×1) or Bet (+2 if calm, ×1.5 damage).
2. **Hazard:** a roll against the true probability. Damage = base × exposure × stance.
3. **Wild card:** a random player is targeted, and everyone takes damage in line with their exposure. The target picks one of three responses, each with different Capital, Influence, Reputation and world effects.
4. **Negotiate:** any number of deals: Loan, Joint investment, Supply guarantee, Tech transfer, Labor-audit pledge. The recipient accepts in private. A redline warning is shown only to the player whose redline it is.

### Endgame and debrief
The debrief reveals every hidden objective, shows achieved or missed with a progress %, counts redlines broken, shows the **real-world backstory** for every card drawn, and lists six discussion questions.

### Card ↔ real backstory
| Card | Real event |
|---|---|
| Tsunami strikes a coastal fab cluster | 2011 Tōhoku earthquake and tsunami, Renesas Naka plant |
| Drought rations water to fabs | 2021 Taiwan drought |
| Winter storm collapses the grid | February 2021 Texas storm, Austin fabs |
| Monsoon floods drown industrial estates | 2011 Thailand floods, HDD shortage |
| Heatwave overwhelms data-center cooling | July 2022 London data-center outages |
| Clean-room fire | March 2021 Renesas Naka fire |
| Export controls on advanced chips | October 2022 US controls |
| Critical-mineral export licensing | 2023 China gallium/germanium licensing |
| War cuts off specialty-gas supply | 2022 Ukrainian neon producers halt |
| Megaship blocks canal | 2021 Ever Given, Suez |
| Shipping-lane attacks | Red Sea attacks, late 2023 onward |
| Forced-labor import ban | US Uyghur Forced Labor Prevention Act (2022) |
| Child labor exposé | Amnesty International, DRC cobalt (2016) |
| Deepfake executive | 2024 Arup deepfake fraud (~US$25M) |

*Verify the backstory wording against primary sources before class use.*

### AI agent integration
`askOracle(p)` in `index.html` is a rule-based agent. It reads the forecast, the player's exposure, objective progress and redline, then gives persona-flavoured advice. `oracleContext(p)` already builds a clean JSON context. To swap in an LLM, replace `askOracle` with a `fetch` to **your own small backend** that calls the model (never put API keys in a public GitHub Pages file). See the professor's agentic-framework repo for the agent loop pattern.

### Tech
- `index.html` + `characters.html` + `data.js`: vanilla JS and CSS, no build step. It works offline and on GitHub Pages.
- The game board is a fixed 1280×800 table, scaled to fit any screen (best on a laptop or projector).
- Negotiation uses a hand of five deal cards. Pick whose hand is in play, choose a card, click another player's seat, and set the terms. Each actor's power card is raised in the hand.
- Hidden information uses a **private gate** ("pass the device to X, others look away").
- Card data lives in `ACTORS`, `HAZARDS`, `WILDS` and `DEALS` in `data.js`, so you can add cards there without touching the logic.

---

## 3. Plan

| Phase | Goal | Output |
|---|---|---|
| **0. Done** | Playable v1 prototype | `index.html`: 6 actors, 6 hazards, 8 wild cards, ORACLE, debrief |
| **1. Playtest (week 1)** | Run 2–3 tables of 4 players | Notes on balance: who wins too often or never, and pacing (target 45–60 min) |
| **2. Balance & content (week 2)** | Tune numbers, add cards | Objective thresholds tuned, 4+ new cards, card text checked against sources |
| **3. AI agent (week 3)** | Real LLM agent | Backend proxy, ORACLE via LLM, optional AI-controlled player |
| **4. Polish & class run (week 4)** | Classroom-ready | Projector mode, facilitator guide, printable dossiers, final in-class session |

---

## 4. Backlog

**P0: needed before class**
- [ ] Playtest and rebalance objective thresholds. In the automated test run nobody won without deals, which may be intended.
- [ ] Facilitator mode: a timer per phase, and a "discussion pause" after each wild card
- [ ] Fact-check all backstory text and add a source link to each card
- [ ] Mobile layout check (phones as private screens)

**P1: core features**
- [ ] **Variant NGO deck in play** (Tracewell, Common Thread, Tidemark, Fair Standard, Open Circuit are profiled on characters.html), with their special abilities
- [ ] **Custom actor builder:** "choose any world actor". Pick a name, an archetype and exposure, then write a persona and redline.
- [ ] **LLM ORACLE** through a serverless proxy (Cloudflare Worker / Vercel), with a persona-specific system prompt
- [ ] **AI player:** the agent plays one actor by itself, negotiates using its persona's style, and explains its reasoning in the debrief
- [ ] Secret wild-card powers (e.g. "see the true forecast", "veto one deal")
- [ ] Multi-party deals (3+ actors) and conditional deals ("if the hazard hits, I pay")
- [ ] Persona-driven negotiation scripts: opening line and fallback position per negotiating style

**P2: depth**
- [ ] Regions map (fabs, ports, mines) where hazards hit specific nodes
- [ ] Delayed consequences: loans come due and audits can find problems later
- [ ] Optional real-data mode: pull company and trade-network data (e.g. Sayari) for a "real map" debrief tab
- [ ] Save/export the game log as JSON or PDF for grading and reflection papers
- [ ] Online multiplayer (each player on their own device)

**P3: nice to have**
- [ ] Sound and animation for hazard hits
- [ ] Accessibility pass (keyboard navigation, screen-reader labels, colour-blind meter states)
- [ ] Localisation

---

## 5. Repo layout
```
/index.html        ← the game (main feature): tabletop layout, dice roll, rounds, deal cards, debrief
/characters.html   ← character profiles: the six dice characters + variant NGO deck
/data.js           ← shared data: characters, cards, deals, backstories (edit content here)
/README.md         ← this file
```
All three files must sit in the same folder. No build step and no dependencies (Inter loads from Google Fonts, with a system fallback).

### Dice → character
| Die | Character |
|---|---|
| 1 | Meridian Development Bank |
| 2 | Helix Semiconductor |
| 3 | Republic of Valdora |
| 4 | Kestrel Mining Group |
| 5 | Tidewater Logistics |
| 6 | Lumen Watch |

If a player rolls a character already taken, they roll again. After two misses, they can take a free character at random.

## 6. Credits
Built for the Ethical Tech CoLab final gamified experience. All in-game actors are fictional, and every resemblance is to a *type* of institution.
