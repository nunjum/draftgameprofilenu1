/* =========================================================
   RISK: HIGH TECH — Supply Chain Edition · shared game data
   Used by index.html (the board game) and characters.html.
   All characters and companies are fictional. Real events
   appear only as backstory in the debrief.
   ========================================================= */
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const r=(v,t)=>clamp(v/t,0,1);
const avg=(...a)=>a.reduce((x,y)=>x+y,0)/a.length;

/* ---------- Colour sets = stages of the supply chain ---------- */
const SETS = {
 mine:    {name:'Mines',          color:'#b07a4a', stage:'Raw materials are dug up'},
 refine:  {name:'Refining',       color:'#5bc0eb', stage:'Ores and gases are purified'},
 mat:     {name:'Materials',      color:'#e86ab0', stage:'Silicon, wafers and chemicals are made'},
 asm:     {name:'Assembly',       color:'#ff9f40', stage:'Parts are packaged and assembled'},
 fab:     {name:'Chip fabs',      color:'#e5534b', stage:'Chips are manufactured'},
 lead:    {name:'Leading edge',   color:'#ffd84d', stage:'The most advanced chips and tools'},
 compute: {name:'Compute',        color:'#3ddc97', stage:'Chips power data centers and AI'},
 consumer:{name:'Consumer',       color:'#8c9bff', stage:'Devices reach your pocket'},
 lane:    {name:'Shipping lanes', color:'#eaf4ff', stage:'Everything moves by sea'},
 util:    {name:'Utilities',      color:'#9cc3e6', stage:'Power and water keep fabs running'}
};

/* ---------- The board: 40 spaces, clockwise from the start ---------- */
/* t: go | prop | lane | util | forecast | wild | tax | hold | free | sanction */
const BOARD = [
 {t:'go',       name:'Port of Origin', note:'Collect income each time you pass.'},
 {t:'prop',set:'mine',   name:'Artisanal Cobalt Pit',  price:4,  toll:1},
 {t:'forecast', name:'Forecast'},
 {t:'prop',set:'mine',   name:'Lithium Brine Field',   price:5,  toll:1},
 {t:'tax',      name:'Carbon Tax', amt:2, note:'Pay 2. Climate +1.'},
 {t:'lane',set:'lane',   name:'Malacca Lane',          price:8,  toll:2},
 {t:'prop',set:'refine', name:'Gallium Refinery',      price:6,  toll:2},
 {t:'wild',     name:'Wild card'},
 {t:'prop',set:'refine', name:'Germanium Refinery',    price:6,  toll:2},
 {t:'prop',set:'refine', name:'Neon Gas Plant',        price:7,  toll:2},
 {t:'hold',     name:'Customs Hold', note:'Just inspecting, unless you were sanctioned.'},
 {t:'prop',set:'mat',    name:'Polysilicon Works',     price:7,  toll:2},
 {t:'util',set:'util',   name:'Power Grid',            price:7,  toll:0},
 {t:'prop',set:'mat',    name:'Wafer Plant',           price:7,  toll:2},
 {t:'prop',set:'mat',    name:'Photoresist Works',     price:8,  toll:3},
 {t:'lane',set:'lane',   name:'Suez Canal',            price:8,  toll:2},
 {t:'prop',set:'asm',    name:'Substrate Factory',     price:9,  toll:3},
 {t:'forecast', name:'Forecast'},
 {t:'prop',set:'asm',    name:'Test & Packaging Hub',  price:9,  toll:3},
 {t:'prop',set:'asm',    name:'Contract Assembly Park',price:10, toll:3},
 {t:'free',     name:'Free Trade Zone', note:'A quiet port. Gain +1 Influence.'},
 {t:'prop',set:'fab',    name:'Mature-node Fab',       price:11, toll:3},
 {t:'wild',     name:'Wild card'},
 {t:'prop',set:'fab',    name:'Automotive Chip Fab',   price:11, toll:3},
 {t:'prop',set:'fab',    name:'Memory Fab',            price:12, toll:4},
 {t:'lane',set:'lane',   name:'Red Sea Lane',          price:8,  toll:2},
 {t:'prop',set:'lead',   name:'Advanced Packaging Fab',price:13, toll:4},
 {t:'prop',set:'lead',   name:'Leading-edge Fab',      price:14, toll:5},
 {t:'util',set:'util',   name:'Water Utility',         price:7,  toll:0},
 {t:'prop',set:'lead',   name:'EUV Toolmaker',         price:15, toll:5},
 {t:'sanction', name:'Sanctioned!', note:'Go straight to Customs Hold. Do not collect income.'},
 {t:'prop',set:'compute',name:'Hyperscale Data Center',price:15, toll:5},
 {t:'prop',set:'compute',name:'AI Training Cluster',   price:16, toll:5},
 {t:'forecast', name:'Forecast'},
 {t:'prop',set:'compute',name:'Cloud Region',          price:16, toll:6},
 {t:'lane',set:'lane',   name:'Panama Canal',          price:8,  toll:2},
 {t:'wild',     name:'Wild card'},
 {t:'prop',set:'consumer',name:'Smartphone Brand HQ',  price:18, toll:6},
 {t:'tax',      name:'Tariff', amt:3, note:'Pay 3. Supply −1.'},
 {t:'prop',set:'consumer',name:'Flagship Phone Launch',price:20, toll:7}
];
const LANE_TOLL=[0,2,3,5,7];   // by number of lanes the owner holds
const STAMP_TOLL=2;            // each audit stamp adds this to a toll
const MAX_STAMPS=2;

/* ---------- The six characters (die faces 1–6) ---------- */
const ACTORS = [
 { die:1, id:'bank', name:'Meridian Development Bank', short:'MDB', kind:'Multilateral development bank', color:'#5b9bd5',
   tagline:'Patient capital for a fragile world.',
   story:'Founded after a regional debt crisis to lend where markets would not. Meridian funds ports, power grids and chip-skills programmes, always with strings attached: environmental and labor standards.',
   persona:{ personality:'Cautious, technocratic, consensus-seeking. Thinks in decades, not quarters.',
             style:'Collaborative: builds coalitions and trades money for commitments.',
             motivation:'Development outcomes and systemic stability, not profit.' },
   winning:'The system is still standing, and people trust it.',
   strengths:['Large starting Capital','High Reputation opens doors','Cheaper purchases'],
   weak:['Small income each lap','Slow, rule-bound','Its redline rules out the partners who need it most'],
   ability:{name:'Concessional finance', text:'Every space you buy costs 1 Capital less.'},
   home:['lane','util'],
   redline:{ text:'Will not trade with any player whose Reputation is below 6.',
             trade:(self,other)=>other.rep<6, audit:false },
   start:{cap:36,inf:12,rep:14}, income:3,
   script:['We can fund this, if the terms hold up in public.','Smaller deal, stricter conditions.','No deal with anyone whose reputation would sink ours.'],
   objectives:[
    { text:'End with World Supply ≥ 60 AND Global Trust ≥ 55.',
      test:(p,w)=>w.supply>=60&&w.trust>=55, progress:(p,w)=>avg(r(w.supply,60),r(w.trust,55)),
      tip:'Buy spaces (each raises Supply) and back audit stamps (each raises Trust).' },
    { text:'Own at least 2 shipping lanes AND keep Reputation ≥ 14.',
      test:(p,w,S)=>countSet(S,p,'lane')>=2&&p.rep>=14, progress:(p,w,S)=>avg(r(countSet(S,p,'lane'),2),r(p.rep,14)),
      tip:'Lanes cost 8. Buy them early, or trade for them.' } ] },

 { die:2, id:'chip', name:'Helix Semiconductor', short:'HLX', kind:'Chip design & foundry giant', color:'#e8a33d',
   tagline:'Whoever controls compute controls the century.',
   story:'Helix grew from a garage design shop into the company whose chips power most of the world’s AI. Its founder-CEO still signs off on every new fab, and every government wants one.',
   persona:{ personality:'Visionary, impatient and charismatic. A founder-CEO who sees every crisis as an opening.',
             style:'Hard bargainer: anchors high and walks away from bad deals.',
             motivation:'Market dominance and the next generation of chips.' },
   winning:'The biggest balance sheet and a seat at every table.',
   strengths:['Highest starting Capital','Strong income each lap','Higher tolls on chip fabs'],
   weak:['Its fabs are hit by most disasters','Middling Reputation','Its redline locks up its best deeds'],
   ability:{name:'Premium pricing', text:'Your Chip fab and Leading-edge spaces charge +1 toll.'},
   home:['fab','lead'],
   redline:{ text:'Will never give away a Leading-edge space (core technology).',
             trade:(self,other,gives)=>gives.some(i=>BOARD[i].set==='lead'), audit:false },
   start:{cap:39,inf:14,rep:10}, income:4,
   script:['Our chips are the scarce thing at this table. Price accordingly.','We’ll trade, at a premium.','Our technology isn’t for sale. Next.'],
   objectives:[
    { text:'End with Capital ≥ 45.', test:p=>p.cap>=45, progress:p=>r(p.cap,45),
      tip:'Buy fabs and collect premium tolls.' },
    { text:'Own a complete set: all Chip fabs OR all Leading-edge spaces.',
      test:(p,w,S)=>hasSet(S,p,'fab')||hasSet(S,p,'lead'), progress:(p,w,S)=>Math.max(r(countSet(S,p,'fab'),3),r(countSet(S,p,'lead'),3)),
      tip:'Trade hard for the last fab you need. A full set doubles your tolls.' } ] },

 { die:3, id:'state', name:'Republic of Valdora', short:'VAL', kind:'Chip-dependent island state', color:'#4fb477',
   tagline:'Small island, outsized leverage.',
   story:'Valdora hosts the world’s most advanced fabs on an island exposed to typhoons, drought and rising seas. Its security depends on being too important to abandon.',
   persona:{ personality:'Proud, strategic and watchful. Survives by being indispensable.',
             style:'Plays rivals against each other. Slow to commit, quick to remember.',
             motivation:'Sovereignty, security and climate survival.' },
   winning:'Stay indispensable, and stay above water.',
   strengths:['Pays no toll on Chip fabs','High Influence','Steady income'],
   weak:['Exposed to every climate disaster','Less Capital','Its redline means it never sells a fab'],
   ability:{name:'Host nation', text:'You pay no toll on Chip fab spaces.'},
   home:['fab','lead'],
   redline:{ text:'Will never give up a Chip fab or Leading-edge space.',
             trade:(self,other,gives)=>gives.some(i=>['fab','lead'].includes(BOARD[i].set)), audit:false },
   start:{cap:26,inf:14,rep:11}, income:3,
   script:['Everyone at this table needs our island. Let’s talk about what that’s worth.','Help us build resilience and we stay your partner.','Our fabs are not for sale. Ever.'],
   objectives:[
    { text:'Own 4 or more Chip fab and Leading-edge spaces combined.',
      test:(p,w,S)=>countSet(S,p,'fab')+countSet(S,p,'lead')>=4, progress:(p,w,S)=>r(countSet(S,p,'fab')+countSet(S,p,'lead'),4),
      tip:'Buy every fab you land on, then trade for the rest.' },
    { text:'End with Climate Resilience ≥ 60 AND Capital ≥ 12.',
      test:(p,w)=>w.climate>=60&&p.cap>=12, progress:(p,w)=>avg(r(w.climate,60),r(p.cap,12)),
      tip:'Hedge every forecast. Climate rises when players pay the carbon tax and choose green responses.' } ] },

 { die:4, id:'mine', name:'Kestrel Mining Group', short:'KMG', kind:'Critical-minerals miner', color:'#c77dd6',
   tagline:'Everything digital starts in the ground.',
   story:'Kestrel runs industrial mines and buys from informal ones across three continents. Its ore ends up in every phone, and its name ends up in investigators’ reports.',
   persona:{ personality:'Pragmatic and defensive. Has seen boom and bust.',
             style:'Transactional: price first, principles later. Stonewalls on scrutiny.',
             motivation:'Volume, margins and keeping its licence to operate.' },
   winning:'Profit without losing the licence to operate.',
   strengths:['Strong income each lap','Higher tolls upstream','Cheap mines to start with'],
   weak:['Lowest Reputation','Labor scandals hit it hardest','Its redline blocks audits'],
   ability:{name:'Upstream control', text:'Your Mines and Refining spaces charge +1 toll.'},
   home:['mine','refine'],
   redline:{ text:'Will never accept an audit stamp on its spaces.',
             trade:()=>false, audit:true },
   start:{cap:33,inf:8,rep:6}, income:4,
   script:['You want minerals, we have minerals. Let’s talk price.','We’ll deal. We don’t do auditors.','Nobody inspects our sites.'],
   objectives:[
    { text:'End with Capital ≥ 40.', test:p=>p.cap>=40, progress:p=>r(p.cap,40),
      tip:'Own the start of the board. Everyone passes your mines.' },
    { text:'Own both Mines AND end with Reputation ≥ 10 (a clean-up story).',
      test:(p,w,S)=>hasSet(S,p,'mine')&&p.rep>=10, progress:(p,w,S)=>avg(r(countSet(S,p,'mine'),2),r(p.rep,10)),
      tip:'Your reputation starts low. Choose the responsible wild-card options, or break your redline.' } ] },

 { die:5, id:'ship', name:'Tidewater Logistics', short:'TWL', kind:'Global shipping & ports operator', color:'#4ec3c3',
   tagline:'Nothing moves unless we move it.',
   story:'Tidewater operates container fleets and port terminals on every major trade lane. When a canal closes or a sea lane turns dangerous, its maps decide what arrives and what doesn’t.',
   persona:{ personality:'Operational, unflappable and literal. Hates surprises.',
             style:'Methodical: wants terms in writing and a fair price per unit.',
             motivation:'Throughput, uptime and predictable routes.' },
   winning:'The lanes stay open, and they keep paying.',
   strengths:['Free passage on all lanes','Higher lane tolls','Balanced stats'],
   weak:['Lanes are hit by shipping shocks','Lane tolls are small alone','Its price floor scares off poorer partners'],
   ability:{name:'Lane operator', text:'You pay no toll on shipping lanes, and your lanes charge +1.'},
   home:['lane'],
   redline:{ text:'Will never trade away a shipping lane for less than 8 Capital each.',
             trade:(self,other,gives,gets,capIn)=>{const n=gives.filter(i=>BOARD[i].set==='lane').length;return n>0&&capIn<8*n}, audit:false },
   start:{cap:30,inf:10,rep:10}, income:3,
   script:['We move it, you pay per box. Simple.','Eight a lane is our floor.','Below our price, the ship sails empty.'],
   objectives:[
    { text:'Own 3 or more shipping lanes.', test:(p,w,S)=>countSet(S,p,'lane')>=3, progress:(p,w,S)=>r(countSet(S,p,'lane'),3),
      tip:'Buy every lane you land on. Trade for the rest.' },
    { text:'End with World Supply ≥ 60 AND Capital ≥ 25.',
      test:(p,w)=>w.supply>=60&&p.cap>=25, progress:(p,w)=>avg(r(w.supply,60),r(p.cap,25)),
      tip:'Encourage others to buy and complete sets. That raises Supply.' } ] },

 { die:6, id:'ngo', name:'Lumen Watch', short:'LUM', kind:'Labor-rights & climate watchdog', color:'#ffd84d',
   tagline:'Sunlight is the best disinfectant.',
   story:'Lumen started as a small team of researchers who traced minerals from informal mines into consumer electronics. A report naming three brands made headlines, and since then companies take its calls and also fear them. It is funded by donors and foundations, never by the companies it watches.',
   persona:{ personality:'Principled, relentless and media-savvy. Small budget, loud voice.',
             style:'Moral leverage: names and shames, then offers a way back.',
             motivation:'Workers’ rights, transparency and climate justice.' },
   winning:'The powerful behave better, whether or not Lumen gets the credit.',
   strengths:['Highest Reputation','Can demand an audit instead of paying a toll','Owns little, so disasters barely touch it'],
   weak:['Very little Capital','Can only afford cheap spaces','Its redline rules out money from low-reputation players'],
   ability:{name:'Spotlight', text:'When you land on someone’s space, you can demand an audit instead of paying the toll.'},
   home:[],
   redline:{ text:'Will not take Capital from any player whose Reputation is below 8.',
             trade:(self,other,gives,gets,capIn)=>capIn>0&&other.rep<8, audit:false },
   start:{cap:12,inf:10,rep:16}, income:2,
   script:['We’re publishing next round. You can be in the report as the problem or as the company that fixed it.','Accept one audit stamp, and we’ll call it progress.','Money from you? Not at your reputation.'],
   objectives:[
    { text:'End with Global Trust ≥ 65.', test:(p,w)=>w.trust>=65, progress:(p,w)=>r(w.trust,65),
      tip:'Demand audits everywhere you land. Each stamp raises Trust.' },
    { text:'At least 4 audit stamps on the board AND your Reputation ≥ 16.',
      test:(p,w,S)=>totalStamps(S)>=4&&p.rep>=16, progress:(p,w,S)=>avg(r(totalStamps(S),4),r(p.rep,16)),
      tip:'Target owners whose reputation is slipping. They need your approval.' } ] }
];

/* helpers used by goals (S = game state) */
function countSet(S,p,set){return BOARD.reduce((n,s,i)=>n+(s.set===set&&S.owner[i]===S.players.indexOf(p)?1:0),0)}
function hasSet(S,p,set){const ids=BOARD.map((s,i)=>s.set===set?i:-1).filter(i=>i>=0);return ids.every(i=>S.owner[i]===S.players.indexOf(p))}
function totalStamps(S){return Object.values(S.stamps).reduce((a,b)=>a+b,0)}

/* ---------- Forecast deck (drawn on Forecast spaces) ---------- */
const HAZARDS = [
 { id:'tsunami', title:'Tsunami strikes a coastal fab cluster', set:'fab', base:3, world:{supply:-6,climate:-3},
   backstory:'2011 Tōhoku earthquake and tsunami (Japan). Damage to Renesas Electronics’ Naka plant and other suppliers disrupted automotive chip supply worldwide for months.' },
 { id:'drought', title:'Drought rations water to advanced fabs', set:'lead', base:3, world:{supply:-4,climate:-4},
   backstory:'2021 Taiwan drought, the island’s worst in decades. Reservoirs ran low and chipmakers trucked in water to keep their fabs running.' },
 { id:'storm', title:'Winter storm collapses the power grid', set:'util', base:3, world:{supply:-5,climate:-2},
   backstory:'February 2021 Texas winter storm. Power cuts shut down Samsung, NXP and Infineon fabs in Austin and made the global chip shortage worse.' },
 { id:'flood', title:'Monsoon floods drown assembly estates', set:'asm', base:3, world:{supply:-5,climate:-3},
   backstory:'2011 Thailand floods. Industrial estates north of Bangkok were under water, hard-disk-drive production was knocked out, and global HDD prices spiked.' },
 { id:'heat', title:'Heatwave overwhelms data-center cooling', set:'compute', base:3, world:{climate:-5,trust:-2},
   backstory:'July 2022 UK heatwave. Cooling failures took parts of Google’s and Oracle’s London data centers offline.' },
 { id:'fire', title:'Grid surge sparks a clean-room fire', set:'fab', base:3, world:{supply:-4},
   backstory:'March 2021 Renesas Naka fab fire (Japan). A clean-room fire stopped a key automotive chip line for about a month, during the chip shortage.' }
];

/* ---------- Wild-card deck (drawn on Wild card spaces) ---------- */
const WILDS = [
 { id:'export', title:'Export controls on advanced chips', set:'lead', world:{trust:-3,supply:-3},
   text:'A major power restricts sales of advanced chips and chipmaking tools to its rival.',
   backstory:'October 2022 US export controls on advanced computing chips and semiconductor equipment to China, expanded in 2023 and since.',
   options:[{label:'Comply fully and write off the sales', fx:{cap:-3,rep:2}},{label:'Lobby for licences and carve-outs', fx:{cap:-1,inf:2,rep:-1}},{label:'Quietly re-route through third countries', fx:{cap:3,rep:-4}, world:{trust:-3}}] },
 { id:'minerals', title:'Critical-mineral export licensing', set:'refine', world:{supply:-4},
   text:'The dominant refiner of two chip-critical metals now requires export licences.',
   backstory:'August 2023: China introduced export licensing for gallium and germanium, minerals used in chips and electronics, and has added other minerals since.',
   options:[{label:'Stockpile at any price', fx:{cap:-3,inf:1}},{label:'Co-fund a new refinery with partners', fx:{cap:-2,rep:1}, world:{supply:3}},{label:'Accept delays and pass on the costs', fx:{rep:-2,inf:-1}}] },
 { id:'neon', title:'War cuts off specialty-gas supply', set:'refine', world:{supply:-5,trust:-2},
   text:'Fighting shuts down the region that purifies much of the world’s chip-grade neon.',
   backstory:'2022 Russian invasion of Ukraine. The Ukrainian neon purifiers Ingas and Cryoin, which supplied a large share of chip-grade neon, halted production.',
   options:[{label:'Pay for emergency suppliers', fx:{cap:-3}},{label:'Invest in gas recycling', fx:{cap:-2,rep:1}, world:{climate:2}},{label:'Ration and prioritise your biggest customers', fx:{cap:1,rep:-2}}] },
 { id:'canal', title:'Megaship blocks a key canal', set:'lane', world:{supply:-6},
   text:'A grounded container ship blocks a canal that carries a large share of world trade.',
   backstory:'March 2021: the Ever Given blocked the Suez Canal for six days and held up billions of dollars of trade every day.',
   options:[{label:'Wait it out', fx:{cap:-2}},{label:'Pay for air freight on critical parts', fx:{cap:-3,inf:1}},{label:'Reroute and add surcharges for customers', fx:{cap:2,rep:-2}}] },
 { id:'redsea', title:'Attacks on a shipping lane force reroutes', set:'lane', world:{supply:-5,trust:-2},
   text:'Armed attacks on merchant ships push carriers onto a route weeks longer.',
   backstory:'From late 2023, attacks on ships in the Red Sea led major carriers to sail around the Cape of Good Hope instead.',
   options:[{label:'Reroute the long way', fx:{cap:-2}},{label:'Pay for armed escort and war-risk insurance', fx:{cap:-3,inf:1}},{label:'Push a diplomatic initiative', fx:{inf:-2,rep:2}, world:{trust:2}}] },
 { id:'uflpa', title:'Forced-labor import ban', set:'asm', world:{trust:2},
   text:'A major market presumes goods from one region are made with forced labor unless proven otherwise.',
   backstory:'The US Uyghur Forced Labor Prevention Act took effect in June 2022. Goods linked to Xinjiang are presumed to be made with forced labor unless importers prove otherwise.',
   options:[{label:'Map your full supply chain and publish it', fx:{cap:-3,rep:3}, world:{trust:2}},{label:'Swap suppliers quietly', fx:{cap:-1}},{label:'Contest the evidence', fx:{inf:1,rep:-3}}] },
 { id:'cobalt', title:'Exposé: children in the mineral supply chain', set:'mine', world:{trust:-4},
   text:'Investigators trace minerals in consumer devices back to child labor at informal mines.',
   backstory:'Amnesty International’s 2016 report on artisanal cobalt mining in the Democratic Republic of the Congo documented child labor and traced the cobalt into major electronics supply chains.',
   options:[{label:'Fund remediation and schooling', fx:{cap:-3,rep:3}, world:{trust:3}},{label:'Suspend the suppliers involved', fx:{cap:-2,rep:1}},{label:'Issue a statement and move on', fx:{rep:-3}}] },
 { id:'deepfake', title:'Deepfake executive authorises a transfer', set:'compute', world:{trust:-3},
   text:'A finance officer joins a video call with a deepfake of the CEO and wires millions to fraudsters.',
   backstory:'In 2024 the engineering firm Arup confirmed that an employee in Hong Kong sent about US$25 million to fraudsters after a video call with deepfaked colleagues.',
   options:[{label:'Disclose publicly and overhaul controls', fx:{cap:-2,rep:2}},{label:'Absorb the loss silently', fx:{cap:-3}},{label:'Turn it into an industry AI-safety push', fx:{cap:-1,inf:2}, world:{trust:2}}] }
];

const DEBRIEF_QS = [
 'What did "winning" mean for your character, and how did it clash with other players’ definitions?',
 'Which stage of the supply chain turned out to be the most powerful to own? Why?',
 'When a disaster hit one stage, how did it spread to the rest of the board?',
 'Who broke a redline, and was it worth it? What would make a real organisation do the same?',
 'Did audit stamps pay off? What does that say about the real cost of labor standards?',
 'How did ORACLE, the AI advisor, shape your choices? When did you ignore it, and was that right?',
 'Which real backstory surprised you most? Who in the real events actually paid the cost?'
];

/* ---------- Variant deck: alternative NGOs (profiles page) ---------- */
const NGO_VARIANTS = [
 {name:'Tracewell',k:'#4fd1c5',type:'Investigative supply-chain research group',analog:'Global Witness, C4ADS',tag:'Follow the shipment.',
  personality:'Quiet, forensic and data-driven.',style:'Trades information, not money.',winning:'The hidden network is exposed.',
  redline:'Never sits on evidence or delays a report for money.',objA:'Global Trust ≥ 60',objB:'Influence ≥ 18',stats:[10,12,15],ability:'Leak: look at the next Wild card before anyone lands on it.',tension:'Truth vs. timing'},
 {name:'Common Thread Federation',k:'#ff7a59',type:'Global trade-union federation',analog:'ITUC, IndustriALL',tag:'Nothing about us without us.',
  personality:'Collective, militant but pragmatic, long memory.',style:'Collective bargaining: all of us or none of us.',winning:'Workers gain power that lasts.',
  redline:'Never signs a trade that excludes the workers it affects.',objA:'5+ audit stamps on the board',objB:'Influence ≥ 20 and Reputation ≥ 14',stats:[14,14,12],ability:'Strike: once per game, freeze all tolls on one colour set for a round.',tension:'Members’ jobs vs. their rights'},
 {name:'Tidemark Climate Law',k:'#7aa7ff',type:'Climate litigation charity',analog:'ClientEarth, Urgenda',tag:'See you in court.',
  personality:'Strategic, patient, precise.',style:'Threatens to sue, then settles on public terms.',winning:'The law forces change.',
  redline:'Never settles in secret.',objA:'Climate Resilience ≥ 62',objB:'Influence ≥ 18 and Capital ≥ 10',stats:[12,12,14],ability:'Injunction: once per game, block one trade.',tension:'Winning in court vs. in public'},
 {name:'Fair Standard Initiative',k:'#9be15d',type:'Industry certification body',analog:'Fair Labor Association, RBA',tag:'Trust, verified.',
  personality:'Diplomatic, moderate, a convener.',style:'Brokers compromises and helps companies save face.',winning:'Its standards are adopted industry-wide.',
  redline:'Never certifies without an audit.',objA:'Every company owns a space with an audit stamp',objB:'Capital ≥ 18 and Reputation ≥ 14',stats:[18,12,11],ability:'Seal: audit stamps you broker cost the owner nothing.',tension:'Corporate funding vs. independence'},
 {name:'Open Circuit',k:'#c58bff',type:'Digital-rights and AI-accountability group',analog:'Access Now, AlgorithmWatch',tag:'Accountability is a feature.',
  personality:'Technical, sharp, sceptical of hype.',style:'Pushes for transparency and safeguards.',winning:'AI is governed, not just shipped.',
  redline:'Never endorses AI that hasn’t been independently tested.',objA:'2+ audit stamps on Compute spaces',objB:'Influence ≥ 20',stats:[12,13,14],ability:'Audit ORACLE: read the AI’s advice to another player.',tension:'Innovation vs. precaution'}
];
