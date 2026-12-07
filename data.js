/* =========================================================
   RISK: HIGH TECH — shared game data
   Used by index.html (the game) and characters.html (profiles).
   All actors are fictional. Real events appear only as backstory.
   ========================================================= */
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const r=(v,t)=>clamp(v/t,0,1);
const avg=(...a)=>a.reduce((x,y)=>x+y,0)/a.length;

/* ---------- The six characters (die faces 1–6) ---------- */
const ACTORS = [
 { die:1, id:'bank', name:'Meridian Development Bank', short:'MDB', kind:'Multilateral development bank', color:'#5b9bd5',
   tagline:'Patient capital for a fragile world.',
   story:'Founded after a regional debt crisis to lend where markets would not. Meridian funds ports, power grids and chip-skills programmes, always with strings attached: environmental and labor standards.',
   persona:{ personality:'Cautious, technocratic, consensus-seeking. Thinks in decades, not quarters.',
             style:'Collaborative: builds coalitions and trades money for commitments.',
             motivation:'Development outcomes and systemic stability, not profit.' },
   winning:'The system is still standing, and people trust it.',
   strengths:['Large Capital reserve','High Reputation opens doors','Low exposure to most shocks'],
   weak:['Low income (+1 a round)','Slow to act','Its redline excludes the actors who need it most'],
   redline:{ text:'Will not lend to or co-invest with any actor whose Reputation is below 6.',
             violates:(d,role,other)=>(d.type==='loan'||d.type==='invest') && other.rep<6 },
   start:{cap:24,inf:12,rep:14}, income:1, exposure:{climate:.6,supply:.5,geo:.5,labor:.4}, power:'loan',
   script:['We can fund this, if the terms hold up in public.','Smaller loan, stricter conditions.','No deal with anyone whose reputation would sink ours.'],
   objectives:[
    { text:'End with World Supply Stability ≥ 60 AND Global Trust ≥ 55.',
      test:(p,w)=>w.supply>=60&&w.trust>=55, progress:(p,w)=>avg(r(w.supply,60),r(w.trust,55)),
      tip:'Back joint investments and labor-audit pledges. They raise the world meters you need.' },
    { text:'Fund at least 3 deals (loans or joint investments) and keep Reputation ≥ 14.',
      test:p=>p.funded>=3&&p.rep>=14, progress:p=>avg(r(p.funded,3),r(p.rep,14)),
      tip:'Offer small loans early, before partners’ reputations fall below your redline.' } ] },

 { die:2, id:'chip', name:'Helix Semiconductor', short:'HLX', kind:'Chip design & foundry giant', color:'#e8a33d',
   tagline:'Whoever controls compute controls the century.',
   story:'Helix grew from a garage design shop into the company whose chips power most of the world’s AI. Its founder-CEO still signs off on every new fab, and every government wants one.',
   persona:{ personality:'Visionary, impatient and charismatic. A founder-CEO who sees every crisis as an opening.',
             style:'Hard bargainer: anchors high and walks away from bad deals.',
             motivation:'Market dominance and the next generation of chips.' },
   winning:'The biggest balance sheet and a seat at every table.',
   strengths:['Highest income (+3 a round)','Most Capital at the start','Everyone needs its supply'],
   weak:['Maximum exposure to supply and geopolitics','Middling Reputation','Its redline blocks the deals that build goodwill'],
   redline:{ text:'Will never transfer core technology to another actor.',
             violates:(d,role)=>d.type==='tech'&&role==='from' },
   start:{cap:26,inf:14,rep:10}, income:3, exposure:{climate:.9,supply:1,geo:1,labor:.5}, power:'supply',
   script:['Our chips are the scarce thing in this room. Price accordingly.','We’ll guarantee supply, at a premium.','Our technology isn’t for sale. Next.'],
   objectives:[
    { text:'End with Capital ≥ 34.', test:p=>p.cap>=34, progress:p=>r(p.cap,34),
      tip:'Bet when your exposure is low, and sell supply guarantees at a premium.' },
    { text:'End with Influence ≥ 20 AND World Supply Stability ≥ 50.',
      test:(p,w)=>p.inf>=20&&w.supply>=50, progress:(p,w)=>avg(r(p.inf,20),r(w.supply,50)),
      tip:'Lobby whenever a wild card hits you, and buy in technology from others.' } ] },

 { die:3, id:'state', name:'Republic of Valdora', short:'VAL', kind:'Chip-dependent island state', color:'#4fb477',
   tagline:'Small island, outsized leverage.',
   story:'Valdora hosts the world’s most advanced fabs on an island exposed to typhoons, drought and rising seas. Its security depends on being too important to abandon.',
   persona:{ personality:'Proud, strategic and watchful. Survives by being indispensable.',
             style:'Plays rivals against each other. Slow to commit, quick to remember.',
             motivation:'Sovereignty, security and climate survival.' },
   winning:'Stay indispensable, and stay above water.',
   strengths:['High Influence','Good income (+2)','Every actor needs its fabs'],
   weak:['Maximum climate exposure','Low Capital','Its redline means it cannot borrow'],
   redline:{ text:'Will never accept a loan, because loans come with conditions.',
             violates:(d,role)=>d.type==='loan'&&role==='to' },
   start:{cap:16,inf:14,rep:11}, income:2, exposure:{climate:1,supply:.8,geo:.9,labor:.3}, power:'tech',
   script:['Everyone at this table needs our island. Let’s talk about what that’s worth.','Share your technology and we stay your partner.','We do not borrow. Ever.'],
   objectives:[
    { text:'End with Influence ≥ 22.', test:p=>p.inf>=22, progress:p=>r(p.inf,22),
      tip:'Buy tech transfers and supply guarantees. Every deal you sit in makes you more central.' },
    { text:'End with Climate Resilience ≥ 60 AND Capital ≥ 12.',
      test:(p,w)=>w.climate>=60&&p.cap>=12, progress:(p,w)=>avg(r(w.climate,60),r(p.cap,12)),
      tip:'Push others into tech transfers, which raise Climate Resilience, and hedge every forecast.' } ] },

 { die:4, id:'mine', name:'Kestrel Mining Group', short:'KMG', kind:'Critical-minerals miner', color:'#c77dd6',
   tagline:'Everything digital starts in the ground.',
   story:'Kestrel runs industrial mines and buys from informal ones across three continents. Its ore ends up in every phone, and its name ends up in investigators’ reports.',
   persona:{ personality:'Pragmatic and defensive. Has seen boom and bust.',
             style:'Transactional: price first, principles later. Stonewalls on scrutiny.',
             motivation:'Volume, margins and keeping its licence to operate.' },
   winning:'Profit without losing the licence to operate.',
   strengths:['High income (+3)','Good Capital','Controls an essential input'],
   weak:['Lowest Reputation (6)','Maximum labor exposure','Shut out of deals with the bank and the NGO'],
   redline:{ text:'Will never pledge an independent labor audit.',
             violates:(d,role)=>d.type==='audit'&&role==='from' },
   start:{cap:22,inf:8,rep:6}, income:3, exposure:{climate:.6,supply:.5,geo:.8,labor:1}, power:'supply',
   script:['You want minerals, we have minerals. Let’s talk price.','We can guarantee supply. We don’t do auditors.','Nobody inspects our sites.'],
   objectives:[
    { text:'End with Capital ≥ 30.', test:p=>p.cap>=30, progress:p=>r(p.cap,30),
      tip:'Sell supply guarantees and take the profitable wild-card options. Watch your reputation.' },
    { text:'End with Reputation ≥ 12 AND Capital ≥ 20 (a clean-up story).',
      test:p=>p.rep>=12&&p.cap>=20, progress:p=>avg(r(p.rep,12),r(p.cap,20)),
      tip:'Your redline blocks audits. Earn reputation through joint investments, or break the redline and pay the price.' } ] },

 { die:5, id:'ship', name:'Tidewater Logistics', short:'TWL', kind:'Global shipping & ports operator', color:'#4ec3c3',
   tagline:'Nothing moves unless we move it.',
   story:'Tidewater operates container fleets and port terminals on every major trade lane. When a canal closes or a sea lane turns dangerous, its maps decide what arrives and what doesn’t.',
   persona:{ personality:'Operational, unflappable and literal. Hates surprises.',
             style:'Methodical: wants terms in writing and a fair price per unit.',
             motivation:'Throughput, uptime and predictable routes.' },
   winning:'The lanes stay open, and they keep paying.',
   strengths:['Steady income (+2)','Guarantees raise world supply','Balanced stats'],
   weak:['Maximum supply exposure','High climate exposure','Its price floor scares off poorer actors'],
   redline:{ text:'Will never guarantee supply for a fee below 3.',
             violates:(d,role)=>d.type==='supply'&&role==='from'&&d.amt<3 },
   start:{cap:20,inf:10,rep:10}, income:2, exposure:{climate:.8,supply:1,geo:.7,labor:.3}, power:'supply',
   script:['We move it, you pay per box. Simple.','Three is our floor for a guarantee.','Below our price, the ship sails empty.'],
   objectives:[
    { text:'End with World Supply Stability ≥ 62.', test:(p,w)=>w.supply>=62, progress:(p,w)=>r(w.supply,62),
      tip:'Guarantee supply to everyone and hedge climate forecasts.' },
    { text:'End with Capital ≥ 28.', test:p=>p.cap>=28, progress:p=>r(p.cap,28),
      tip:'Your redline sets your price floor. Sell guarantees at 3 or more.' } ] },

 { die:6, id:'ngo', name:'Lumen Watch', short:'LUM', kind:'Labor-rights & climate watchdog', color:'#ffd84d',
   tagline:'Sunlight is the best disinfectant.',
   story:'Lumen started as a small team of researchers who traced minerals from informal mines into consumer electronics. A report naming three brands made headlines, and since then companies take its calls and also fear them. It is funded by donors and foundations, never by the companies it watches.',
   persona:{ personality:'Principled, relentless and media-savvy. Small budget, loud voice.',
             style:'Moral leverage: names and shames, then offers a way back.',
             motivation:'Workers’ rights, transparency and climate justice.' },
   winning:'The powerful behave better, whether or not Lumen gets the credit.',
   strengths:['Highest Reputation (16)','Hazards barely touch it','Its approval is valuable to others'],
   weak:['Lowest Capital and income','Cannot buy its way into deals','Its redline shuts out money from low-reputation actors'],
   redline:{ text:'Will not take money from, or co-invest with, any actor whose Reputation is below 8.',
             violates:(d,role,other)=>(d.type==='invest'||(d.type==='loan'&&role==='to'))&&other.rep<8 },
   start:{cap:8,inf:10,rep:16}, income:1, exposure:{climate:.2,supply:.1,geo:.2,labor:.4}, power:'audit',
   script:['We’re publishing next round. You can be in the report as the problem or as the company that fixed it.','Pledge one audit, even a small one, and we’ll call it progress.','Money from you? Not at your reputation.'],
   objectives:[
    { text:'End with Global Trust ≥ 65.', test:(p,w)=>w.trust>=65, progress:(p,w)=>r(w.trust,65),
      tip:'Request labor-audit pledges from everyone. Each one raises Global Trust.' },
    { text:'At least 2 labor-audit pledges made in the game AND your Reputation ≥ 16.',
      test:(p,w,S)=>S.audits>=2&&p.rep>=16, progress:(p,w,S)=>avg(r(S.audits,2),r(p.rep,16)),
      tip:'Target actors whose reputation is slipping. They need you more than you need them.' } ] }
];

/* ---------- Hazard deck (forecast cards) ---------- */
const HAZARDS = [
 { id:'tsunami', icon:'wave', title:'Tsunami strikes a coastal fab cluster', region:'Pacific fabs', mx:742, my:150, tag:'climate', base:5,
   world:{supply:-8,climate:-4},
   backstory:'2011 Tōhoku earthquake and tsunami (Japan). Damage to Renesas Electronics’ Naka plant and other suppliers disrupted automotive chip supply worldwide for months.' },
 { id:'drought', icon:'drop', title:'Drought rations water to chip fabs', region:'Island fabs', mx:760, my:230, tag:'climate', base:3,
   world:{supply:-4,climate:-5},
   backstory:'2021 Taiwan drought, the island’s worst in decades. Reservoirs ran low and chipmakers trucked in water to keep their fabs running.' },
 { id:'storm', icon:'snow', title:'Winter storm collapses the power grid', region:'Continental grid', mx:120, my:60, tag:'climate', base:4,
   world:{supply:-6,climate:-3},
   backstory:'February 2021 Texas winter storm. Power cuts shut down Samsung, NXP and Infineon fabs in Austin and made the global chip shortage worse.' },
 { id:'flood', icon:'wave', title:'Monsoon floods drown industrial estates', region:'River factory belt', mx:600, my:330, tag:'climate', base:4,
   world:{supply:-6,climate:-4},
   backstory:'2011 Thailand floods. Industrial estates north of Bangkok were under water, hard-disk-drive production was knocked out, and global HDD prices spiked.' },
 { id:'heat', icon:'sun', title:'Heatwave overwhelms data-center cooling', region:'Data-center belt', mx:250, my:70, tag:'climate', base:3,
   world:{climate:-6,trust:-2},
   backstory:'July 2022 UK heatwave. Cooling failures took parts of Google’s and Oracle’s London data centers offline.' },
 { id:'fire', icon:'flame', title:'Grid surge sparks a clean-room fire', region:'Mature-node fab', mx:760, my:125, tag:'supply', base:4,
   world:{supply:-6},
   backstory:'March 2021 Renesas Naka fab fire (Japan). A clean-room fire stopped a key automotive chip line for about a month, during the chip shortage.' }
];

/* ---------- Wild-card deck ---------- */
const WILDS = [
 { id:'export', icon:'chip', title:'Export controls on advanced chips', tag:'geo', base:2, world:{trust:-3,supply:-3},
   text:'A major power restricts sales of advanced chips and chipmaking tools to its rival.',
   backstory:'October 2022 US export controls on advanced computing chips and semiconductor equipment to China, expanded in 2023 and since.',
   options:[{label:'Comply fully and write off the sales', fx:{cap:-3,rep:2}},{label:'Lobby for licences and carve-outs', fx:{cap:-1,inf:2,rep:-1}},{label:'Quietly re-route through third countries', fx:{cap:3,rep:-4}, world:{trust:-3}}] },
 { id:'minerals', icon:'rock', title:'Critical-mineral export licensing', tag:'geo', base:2, world:{supply:-4},
   text:'The dominant refiner of two chip-critical metals now requires export licences.',
   backstory:'August 2023: China introduced export licensing for gallium and germanium, minerals used in chips and electronics, and has added other minerals since.',
   options:[{label:'Stockpile at any price', fx:{cap:-3,inf:1}},{label:'Co-fund a new refinery with partners', fx:{cap:-2,rep:1}, world:{supply:3}},{label:'Accept delays and pass on the costs', fx:{rep:-2,inf:-1}}] },
 { id:'neon', icon:'cloud', title:'War cuts off specialty-gas supply', tag:'geo', base:2, world:{supply:-5,trust:-2},
   text:'Fighting shuts down the region that purifies much of the world’s chip-grade neon.',
   backstory:'2022 Russian invasion of Ukraine. The Ukrainian neon purifiers Ingas and Cryoin, which supplied a large share of chip-grade neon, halted production.',
   options:[{label:'Pay for emergency suppliers', fx:{cap:-3}},{label:'Invest in gas recycling', fx:{cap:-2,rep:1}, world:{climate:2}},{label:'Ration and prioritise your biggest customers', fx:{cap:1,rep:-2}}] },
 { id:'canal', icon:'ship', title:'Megaship blocks a key canal', tag:'supply', base:2, world:{supply:-6},
   text:'A grounded container ship blocks a canal that carries a large share of world trade.',
   backstory:'March 2021: the Ever Given blocked the Suez Canal for six days and held up billions of dollars of trade every day.',
   options:[{label:'Wait it out', fx:{cap:-2}},{label:'Pay for air freight on critical parts', fx:{cap:-3,inf:1}},{label:'Reroute and add surcharges for customers', fx:{cap:2,rep:-2}}] },
 { id:'redsea', icon:'ship', title:'Attacks on a shipping lane force reroutes', tag:'geo', base:2, world:{supply:-5,trust:-2},
   text:'Armed attacks on merchant ships push carriers onto a route weeks longer.',
   backstory:'From late 2023, attacks on ships in the Red Sea led major carriers to sail around the Cape of Good Hope instead.',
   options:[{label:'Reroute the long way', fx:{cap:-2}},{label:'Pay for armed escort and war-risk insurance', fx:{cap:-3,inf:1}},{label:'Push a diplomatic initiative', fx:{inf:-2,rep:2}, world:{trust:2}}] },
 { id:'uflpa', icon:'chain', title:'Forced-labor import ban', tag:'labor', base:2, world:{trust:2},
   text:'A major market presumes goods from one region are made with forced labor unless proven otherwise.',
   backstory:'The US Uyghur Forced Labor Prevention Act took effect in June 2022. Goods linked to Xinjiang are presumed to be made with forced labor unless importers prove otherwise.',
   options:[{label:'Map your full supply chain and publish it', fx:{cap:-3,rep:3}, world:{trust:2}},{label:'Swap suppliers quietly', fx:{cap:-1}},{label:'Contest the evidence', fx:{inf:1,rep:-3}}] },
 { id:'cobalt', icon:'chain', title:'Exposé: children in the mineral supply chain', tag:'labor', base:2, world:{trust:-4},
   text:'Investigators trace minerals in consumer devices back to child labor at informal mines.',
   backstory:'Amnesty International’s 2016 report on artisanal cobalt mining in the Democratic Republic of the Congo documented child labor and traced the cobalt into major electronics supply chains.',
   options:[{label:'Fund remediation and schooling', fx:{cap:-3,rep:3}, world:{trust:3}},{label:'Suspend the suppliers involved', fx:{cap:-2,rep:1}},{label:'Issue a statement and move on', fx:{rep:-3}}] },
 { id:'deepfake', icon:'mask', title:'Deepfake executive authorises a transfer', tag:'geo', base:2, world:{trust:-3},
   text:'A finance officer joins a video call with a deepfake of the CEO and wires millions to fraudsters.',
   backstory:'In 2024 the engineering firm Arup confirmed that an employee in Hong Kong sent about US$25 million to fraudsters after a video call with deepfaked colleagues.',
   options:[{label:'Disclose publicly and overhaul controls', fx:{cap:-2,rep:2}},{label:'Absorb the loss silently', fx:{cap:-3}},{label:'Turn it into an industry AI-safety push', fx:{cap:-1,inf:2}, world:{trust:2}}] }
];

/* ---------- Deal cards (the hand) ---------- */
const DEALS = {
 loan:  {name:'Loan', color:'#5b9bd5', short:'Lend Capital, gain Influence',
         desc:(f,t,a)=>`${f} lends ${a} Capital to ${t}. The lender gains +1 Influence.`},
 invest:{name:'Joint investment', color:'#3ddc97', short:'Both pay, Supply rises',
         desc:(f,t,a)=>`${f} and ${t} each put in ${a} Capital. World Supply +${a*2}. Both gain +1 Reputation.`},
 audit: {name:'Labor-audit pledge', color:'#ffd84d', short:'Trust rises, Reputation rises',
         desc:(f,t,a)=>`${f} pledges an independent labor audit, as requested by ${t}, at a cost of ${a} Capital. ${f} +3 Reputation, ${t} +1 Reputation, Global Trust +${2+a}.`},
 supply:{name:'Supply guarantee', color:'#ff7a59', short:'Paid guarantee, Supply rises',
         desc:(f,t,a)=>`${f} guarantees supply to ${t}, who pays ${a} Capital. World Supply +3. ${t} gains +1 Influence.`},
 tech:  {name:'Tech transfer', color:'#b08cff', short:'Influence traded for Climate',
         desc:(f,t,a)=>`${f} shares technology (−2 Influence) with ${t} (+3 Influence), who pays ${a} Capital. Climate Resilience +3.`}
};

const DEBRIEF_QS = [
 'What did "winning" mean for your character, and how did it clash with other players’ definitions?',
 'Which forecast did you misjudge? Did you hedge too much or bet too much, and why?',
 'Who broke a redline, and was it worth it? What would make a real organisation do the same?',
 'When the wild card hit you, did you react the way your character would, or the way you would?',
 'How did ORACLE, the AI advisor, shape your choices? When did you ignore it, and was that right?',
 'Which real backstory surprised you most? Who in the real events actually paid the cost?'
];

/* ---------- Variant deck: alternative NGOs (profiles page) ---------- */
const NGO_VARIANTS = [
 {name:'Tracewell',k:'#4fd1c5',type:'Investigative supply-chain research group',analog:'Global Witness, C4ADS',tag:'Follow the shipment.',
  personality:'Quiet, forensic and data-driven.',style:'Trades information, not money.',winning:'The hidden network is exposed.',
  redline:'Never sits on evidence or delays a report for money.',objA:'Global Trust ≥ 60',objB:'Influence ≥ 18',stats:[7,12,15],ability:'Leak: once per game, see the next wild card first.',tension:'Truth vs. timing'},
 {name:'Common Thread Federation',k:'#ff7a59',type:'Global trade-union federation',analog:'ITUC, IndustriALL',tag:'Nothing about us without us.',
  personality:'Collective, militant but pragmatic, long memory.',style:'Collective bargaining: all of us or none of us.',winning:'Workers gain power that lasts.',
  redline:'Never signs a deal that excludes the workers it affects.',objA:'3+ audit pledges made in the game',objB:'Influence ≥ 20 and Reputation ≥ 14',stats:[10,14,12],ability:'Strike: once per game, cancel one actor’s income for a round.',tension:'Members’ jobs vs. their rights'},
 {name:'Tidemark Climate Law',k:'#7aa7ff',type:'Climate litigation charity',analog:'ClientEarth, Urgenda',tag:'See you in court.',
  personality:'Strategic, patient, precise.',style:'Threatens to sue, then settles on public terms.',winning:'The law forces change.',
  redline:'Never settles in secret.',objA:'Climate Resilience ≥ 62',objB:'Influence ≥ 18 and Capital ≥ 10',stats:[9,12,14],ability:'Injunction: once per game, block one deal.',tension:'Winning in court vs. in public'},
 {name:'Fair Standard Initiative',k:'#9be15d',type:'Industry certification body',analog:'Fair Labor Association, RBA',tag:'Trust, verified.',
  personality:'Diplomatic, moderate, a convener.',style:'Brokers compromises and helps companies save face.',winning:'Its standards are adopted industry-wide.',
  redline:'Never certifies without an audit.',objA:'Every for-profit actor makes 1+ audit pledge',objB:'Capital ≥ 18 and Reputation ≥ 14',stats:[14,12,11],ability:'Seal: audits it brokers give +2 Reputation.',tension:'Corporate funding vs. independence'},
 {name:'Open Circuit',k:'#c58bff',type:'Digital-rights and AI-accountability group',analog:'Access Now, AlgorithmWatch',tag:'Accountability is a feature.',
  personality:'Technical, sharp, sceptical of hype.',style:'Pushes for transparency and safeguards.',winning:'AI is governed, not just shipped.',
  redline:'Never endorses AI that hasn’t been independently tested.',objA:'Global Trust ≥ 60 after the deepfake card',objB:'Influence ≥ 20',stats:[8,13,14],ability:'Audit ORACLE: read the AI’s advice to another player.',tension:'Innovation vs. precaution'}
];

/* ---------- Small SVG icons for cards ---------- */
const ICONS = {
 wave:'<path d="M5 40 q10 -14 20 0 t20 0 t20 0" stroke-width="5" fill="none"/><path d="M5 52 q10 -14 20 0 t20 0 t20 0" stroke-width="5" fill="none" opacity=".6"/><path d="M18 30 q10 -22 30 -8" stroke-width="5" fill="none"/>',
 drop:'<path d="M35 8 C24 26 16 36 16 46 a19 19 0 0 0 38 0 C54 36 46 26 35 8z" stroke-width="5" fill="none"/>',
 snow:'<g stroke-width="5" stroke-linecap="round"><line x1="35" y1="8" x2="35" y2="60"/><line x1="12" y1="21" x2="58" y2="47"/><line x1="12" y1="47" x2="58" y2="21"/></g>',
 sun:'<circle cx="35" cy="34" r="12" stroke-width="5" fill="none"/><g stroke-width="5" stroke-linecap="round"><line x1="35" y1="6" x2="35" y2="14"/><line x1="35" y1="54" x2="35" y2="62"/><line x1="7" y1="34" x2="15" y2="34"/><line x1="55" y1="34" x2="63" y2="34"/></g>',
 flame:'<path d="M35 6 C46 20 54 30 50 44 a15 15 0 0 1 -30 0 C18 34 26 30 28 20 C32 28 36 28 35 6z" stroke-width="5" fill="none"/>',
 chip:'<rect x="18" y="18" width="34" height="34" rx="4" stroke-width="5" fill="none"/><g stroke-width="4"><line x1="26" y1="6" x2="26" y2="18"/><line x1="44" y1="6" x2="44" y2="18"/><line x1="26" y1="52" x2="26" y2="64"/><line x1="44" y1="52" x2="44" y2="64"/></g>',
 rock:'<path d="M10 50 L22 22 L40 14 L60 30 L56 54 Z" stroke-width="5" fill="none"/>',
 cloud:'<path d="M18 50 a12 12 0 0 1 2 -24 a16 16 0 0 1 30 4 a10 10 0 0 1 2 20 z" stroke-width="5" fill="none"/>',
 ship:'<path d="M8 42 h54 l-8 14 h-38 z" stroke-width="5" fill="none"/><rect x="18" y="26" width="12" height="14" stroke-width="4" fill="none"/><rect x="32" y="20" width="12" height="20" stroke-width="4" fill="none"/>',
 chain:'<rect x="6" y="26" width="30" height="18" rx="9" stroke-width="5" fill="none"/><rect x="34" y="26" width="30" height="18" rx="9" stroke-width="5" fill="none"/>',
 mask:'<path d="M10 20 h50 v14 a25 25 0 0 1 -50 0 z" stroke-width="5" fill="none"/><circle cx="25" cy="32" r="4"/><circle cx="45" cy="32" r="4"/>'
};
const icon=(k,color)=>`<svg viewBox="0 0 70 70" stroke="${color}" fill="${color}" aria-hidden="true">${ICONS[k]||ICONS.chip}</svg>`;
