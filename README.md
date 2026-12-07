# RISK: High Tech · Supply Chain Edition

A Monopoly-style board game about the global technology supply chain, for 2–6 players sharing one screen. Players roll a die to become a world actor (a development bank, a chip giant, a small island state, a miner, a shipper or a watchdog). Then they move around a board that runs from a cobalt mine to a smartphone launch, buying stages of the chain, charging tolls, surviving disasters and negotiating trades. Each player has a **secret ultimate goal** and a **redline**.

> **Play:** open `index.html` in a browser, or turn on GitHub Pages (Settings → Pages → Deploy from a branch → `main` / root).

---

## 1. Concept

**One-liner:** Monopoly meets a supply-chain crisis simulation. Everyone defines "winning" differently, and every disaster in the game really happened.

| Idea from the brainstorm | How the game does it |
|---|---|
| Players with goals unknown to others | Each character has two possible goals. One is dealt secretly after the dice roll. |
| Cards, e.g. a tsunami hits and supply chains are impacted | Forecast spaces: a disaster may hit one colour set (one stage of the chain). |
| Randomly assign a wild card | Wild card spaces: a geopolitical or labor shock hits a colour set, and the player who landed there reacts. |
| Predict weather / forecast: will you take the risk? | Before rolling for a forecast, choose Hedge, Hold or Bet. The stated odds can be off by 15 points. |
| Development banks instead of countries | Meridian Development Bank is one of the six characters. |
| Bank vs. for-profit objectives | Every character has different goals: stability, profit, sovereignty, control of a stage, trust. |
| What does winning mean? | You win only by reaching *your own* goal, so several players, or nobody, can win. |
| React in the game, debrief later | Wild cards demand an instant choice. The debrief reveals goals and the real events behind every card. |
| Integrate an AI agent | ORACLE gives private, character-aware advice on every turn. |
| Choose any world actor | Six characters chosen by dice. A variant deck of five more NGOs is profiled. |
| Persona (objective, personality) | Full private profile: backstory, personality, negotiating style, ability, goal, redline. |
| Redline and negotiating style | Each character has a redline. Breaking it costs −4 Reputation and −2 Influence, and the table is told. |

**Design principles:** fictional characters and companies in play, real backstories in the debrief, mature visuals (dark navy blueprint), and accessible, one-step-at-a-time controls.

**Learning goals:** how shocks spread along a supply chain, how incentives conflict between institutions, what principles cost, and how to use AI advice critically.

---

## 2. Specification (as built)

### Board: 40 spaces, clockwise from Port of Origin
| Colour set | Stage | Spaces |
|---|---|---|
| Mines | Raw materials | Artisanal Cobalt Pit, Lithium Brine Field |
| Refining | Purification | Gallium Refinery, Germanium Refinery, Neon Gas Plant |
| Materials | Silicon and chemicals | Polysilicon Works, Wafer Plant, Photoresist Works |
| Assembly | Packaging and assembly | Substrate Factory, Test & Packaging Hub, Contract Assembly Park |
| Chip fabs | Manufacturing | Mature-node Fab, Automotive Chip Fab, Memory Fab |
| Leading edge | Advanced chips and tools | Advanced Packaging Fab, Leading-edge Fab, EUV Toolmaker |
| Compute | Data centers and AI | Hyperscale Data Center, AI Training Cluster, Cloud Region |
| Consumer | Devices | Smartphone Brand HQ, Flagship Phone Launch |
| Shipping lanes | "Railroads" | Malacca Lane, Suez Canal, Red Sea Lane, Panama Canal |
| Utilities | Power and water | Power Grid, Water Utility |

**Other spaces:** 3 Forecast spaces, 3 Wild card spaces, Carbon Tax (pay 2, Climate +1), Tariff (pay 3, Supply −1). The four corners are Port of Origin (income when you pass), Customs Hold (jail), Free Trade Zone (+1 Influence) and Sanctioned! (go to Customs Hold).

### Rules
- **Turn:** 1) Roll two dice and move. 2) Act on the space you land on. 3) End turn. You can trade, add audit stamps or ask ORACLE during your turn.
- **Buy or pay:** buy unowned spaces. Landing on another player's space means paying their toll.
- **Sets:** owning a full colour set doubles its tolls and raises World Supply by 3.
- **Lanes:** shipping-lane tolls are 2, 3, 5 or 7, depending on how many lanes the owner holds.
- **Utilities:** a utility's toll is half the dice roll, or the full roll if the owner holds both.
- **Audit stamps** are this game's houses. A stamp costs half the space's price and adds +2 toll, +1 Reputation for the owner, and +2 Global Trust. Each space holds up to 2.
- **Forecast spaces:** the card shows a probability that a disaster hits one set. You choose Hedge (pay 1, take half damage), Hold or Bet (+3 if calm, 1.5× damage). If it hits, every owner in that set loses Capital, and that set's tolls are frozen for a round.
- **Wild card spaces:** world effects apply, owners in the hit set lose 2 per space, and that set's tolls are halved for 2 rounds. The player who landed picks one of three reactions.
- **Customs Hold:** if you were sanctioned, pay 2 Capital or wait a turn.
- **Trades:** offer spaces and Capital to another player. They accept or decline in private, and the game checks both players' redlines.
- **End:** after 8, 12 or 16 rounds. The debrief shows every secret goal, who owned each stage, the real event behind every card and the discussion questions.

### Characters (die face → character)
| Die | Character | Ability | Redline |
|---|---|---|---|
| 1 | Meridian Development Bank | Spaces cost 1 less | No trades with players whose Reputation is below 6 |
| 2 | Helix Semiconductor | +1 toll on Chip fabs and Leading edge | Never gives away a Leading-edge space |
| 3 | Republic of Valdora | Pays no toll on Chip fabs | Never gives up a fab or Leading-edge space |
| 4 | Kestrel Mining Group | +1 toll on Mines and Refining | Never accepts an audit stamp |
| 5 | Tidewater Logistics | Free passage on lanes, and its lanes charge +1 | Never sells a lane for less than 8 |
| 6 | Lumen Watch | Can demand an audit instead of paying a toll | No Capital from players whose Reputation is below 8 |

### Card ↔ real backstory
| Card | Hits set | Real event |
|---|---|---|
| Tsunami strikes a coastal fab cluster | Chip fabs | 2011 Tōhoku earthquake and tsunami, Renesas Naka plant |
| Drought rations water to advanced fabs | Leading edge | 2021 Taiwan drought |
| Winter storm collapses the power grid | Utilities | February 2021 Texas storm, Austin fabs |
| Monsoon floods drown assembly estates | Assembly | 2011 Thailand floods, HDD shortage |
| Heatwave overwhelms data-center cooling | Compute | July 2022 London data-center outages |
| Clean-room fire | Chip fabs | March 2021 Renesas Naka fire |
| Export controls on advanced chips | Leading edge | October 2022 US controls |
| Critical-mineral export licensing | Refining | 2023 China gallium/germanium licensing |
| War cuts off specialty-gas supply | Refining | 2022 Ukrainian neon producers halt |
| Megaship blocks a key canal | Shipping lanes | 2021 Ever Given, Suez |
| Attacks on a shipping lane | Shipping lanes | Red Sea attacks, late 2023 onward |
| Forced-labor import ban | Assembly | US Uyghur Forced Labor Prevention Act (2022) |
| Child labor exposé | Mines | Amnesty International, DRC cobalt (2016) |
| Deepfake executive | Compute | 2024 Arup deepfake fraud (~US$25M) |

*Check the backstory wording against primary sources before using the game in class.*

### Accessibility
- **One main action at a time:** each step of the turn has one large button (Roll dice, then the action for the space, then End turn), and a step indicator shows where you are.
- **Clickable spaces:** every board space is a button with a full text label (name, set, price, owner, stamps, players there). Select it to open its details.
- **Keyboard:** <kbd>R</kbd> roll, <kbd>E</kbd> end turn, <kbd>T</kbd> trade, <kbd>Esc</kbd> closes a window. There's a skip link to the turn controls, and focus is always visible.
- **Screen readers:** game events are announced in a live region, and windows are labelled dialogs.
- **More than colour:** colour sets are also named in text.
- **Motion:** animations switch off when "reduce motion" is set.
- **Screen sizes:** the layout reflows from a projector down to a phone.

### AI agent integration
`askOracle()` in `index.html` is a rule-based advisor. It reads your goal, your redline, your Capital, the space you're on and the forecast odds. To swap in an LLM, replace that function with a `fetch` to **your own small backend** (never put an API key in a public GitHub Pages file).

### Tech
- `index.html` (game) + `characters.html` (profiles) + `data.js` (all content). Vanilla JS and CSS, no build step, and it works offline.
- Edit spaces, prices, cards, characters and backstories in `data.js` without touching the game code.

---

## 3. Plan

| Phase | Goal | Output |
|---|---|---|
| **0. Done** | Playable board edition | 40-space board, dice character roll, secret goals, tolls, audit stamps, forecasts, wild cards, trades, ORACLE, debrief |
| **1. Playtest (week 1)** | 2–3 tables of 4 players | Balance notes: prices, tolls, income, how often goals are reached (target 45–60 min) |
| **2. Balance & content (week 2)** | Tune and extend | Adjusted prices and goals, 4+ new cards, source links on every backstory |
| **3. AI agent (week 3)** | Real LLM advisor | Backend proxy, ORACLE via LLM, optional AI-controlled player |
| **4. Polish & class run (week 4)** | Classroom-ready | Facilitator mode, printable deeds and profiles, final in-class session |

---

## 4. Backlog

**P0: before class**
- [ ] Playtest and rebalance prices, tolls, income and goal thresholds
- [ ] Facilitator mode: a timer per turn, and a "pause and discuss" after each wild card
- [ ] Source link for each backstory card
- [ ] Accessibility review with a screen reader (VoiceOver or NVDA)

**P1: core features**
- [ ] Variant NGO deck in play (Tracewell, Common Thread, Tidemark, Fair Standard, Open Circuit), with their abilities
- [ ] Auctions when a player passes on a space
- [ ] Mortgages / emergency loans from the bank character
- [ ] LLM ORACLE through a serverless proxy, with a character-specific system prompt
- [ ] AI-controlled player that negotiates in character and explains itself in the debrief
- [ ] Save and resume a game (localStorage)

**P2: depth**
- [ ] Shocks that spread down the chain: a mine disruption raises tolls downstream
- [ ] Custom character builder ("choose any world actor")
- [ ] Optional real-data mode: Sayari trade data on the debrief board
- [ ] Export the game log for reflection papers
- [ ] Online multiplayer (each player on their own device)

---

## 5. Repo layout
```
/index.html        ← the board game (main page)
/characters.html   ← character profiles + variant NGO deck
/data.js           ← board, characters, cards and backstories (edit content here)
/README.md         ← this file
```
Keep all four files in the same folder.

## 6. Credits
Built for the Ethical Tech CoLab final gamified experience. All in-game characters and companies are fictional. Each one resembles only a *type* of institution.
