/* Running example: a support bot whose prompt is about 6,000 tokens of instructions and documents plus a 20 token question.
   Token counts and the 10% cached rate are examples. 3 requests: no cache 3 x 6,020 = 18,060; with cache 6,020 + 2 x (600 + 20) = 7,260. */
const CB="#dbe7ff",CG="#cfe5b4",CY="#fde68a";
function strip(y,parts,lab){const g=mk("g",{},svg);txt(g,40,y-8,lab,{fs:12,fill:MUTE,wt:600});let x=40;parts.forEach(p=>{const h=44;mk("rect",{x,y,width:p[0],height:h,rx:8,fill:p[1],stroke:p[2]||EDGE,"stroke-width":1.8},g);txt(g,x+p[0]/2,y+h/2+5,p[3],{fs:12.5,wt:600,a:"middle"});x+=p[0]+10});return g}
const PRE="instructions + documents";
function buildWorld(){resetWorld();
/* step 0 */
W.h0=txt(svg,300,84,"Three requests to the same support bot",{fs:15,wt:700,a:"middle"});
W.r0=[0,1,2].map(i=>strip(130+i*80,[[380,CB,EDGE,PRE+", 6,000"],[130,CY,EDGE,"question, 20"]],"request "+(i+1)));
W.t0=txt(svg,300,386,"Every request is processed from scratch.",{fs:14,fill:MUTE,a:"middle",wt:600});
W.t0b=txt(svg,300,420,"0 tokens in total",{fs:20,wt:700,a:"middle",fill:BAD});
W.t0c=txt(svg,300,456,"Only the question changes. The 6,000 tokens are the same each time.",{fs:13,fill:MUTE,a:"middle"});
/* step 1 */
W.a1=strip(130,[[380,CB,EDGE,PRE+", 6,000"],[130,CY,EDGE,"question, 20"]],"request 1: processed in full");
W.sv=pill(svg,"provider saves the processed prefix",{fs:13,icon:"database",fill:"#e6f1dc",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.sv,{x:210,y:236});
W.sva=arrow(svg,210,178,210,208);
W.b1=strip(290,[[380,CG,GOOD,"reused from cache"],[130,CY,EDGE,"new question"]],"request 2: same start, so the saved work is reused");
W.n1a=txt(svg,300,382,"Request 2 begins with exactly the same tokens.",{fs:14,fill:MUTE,a:"middle",wt:600});
W.n1b=txt(svg,300,410,"Only the new question needs processing.",{fs:13.5,fill:MUTE,a:"middle"});
W.n1c=txt(svg,300,444,"The saved work is the model's working state for those",{fs:12.5,fill:MUTE,a:"middle"});
W.n1d=txt(svg,300,464,"tokens (covered in KV cache).",{fs:12.5,fill:MUTE,a:"middle"});
/* step 2 */
W.pc=panel(svg,40,90,520,230,"Cost of 3 requests (example)","coins");
txt(W.pc,60,176,"No cache",{fs:15,wt:700});mk("rect",{x:60,y:188,width:340,height:22,rx:6,fill:"#e8dfd2"},W.pc);W.f1=mk("rect",{x:60,y:188,width:0,height:22,rx:6,fill:"#b45309"},W.pc);W.v1=txt(W.pc,540,176,"0",{fs:16,wt:700,a:"end"});
txt(W.pc,60,254,"With cache",{fs:15,wt:700});mk("rect",{x:60,y:266,width:340,height:22,rx:6,fill:"#e8dfd2"},W.pc);W.f2=mk("rect",{x:60,y:266,width:0,height:22,rx:6,fill:GOOD},W.pc);W.v2=txt(W.pc,540,254,"0",{fs:16,wt:700,a:"end"});
W.n2a=txt(svg,300,358,"Request 1 pays full price: 6,020.",{fs:13.5,fill:MUTE,a:"middle"});
W.n2b=txt(svg,300,382,"Requests 2 and 3 pay 600 + 20 each.",{fs:13.5,fill:MUTE,a:"middle"});
W.n2c=txt(svg,300,414,"Cached tokens are billed at a lower rate, 10% here (example).",{fs:13,fill:MUTE,a:"middle",wt:600});
W.n2d=txt(svg,300,438,"They are usually processed faster too.",{fs:13,fill:MUTE,a:"middle"});
W.n2e=txt(svg,300,466,"Numbers are in full-price token equivalents.",{fs:12.5,fill:MUTE,a:"middle"});
/* step 3 layouts */
W.l3a=txt(svg,40,48,"Question first",{fs:14,wt:700});
W.bad=[strip(80,[[130,AMBER,BAD,"question A"],[380,CB,EDGE,PRE]],"request 1"),strip(146,[[130,AMBER,BAD,"question B"],[380,CB,EDGE,PRE]],"request 2")];
W.badp=pill(svg,"miss: the very first tokens differ",{fs:13,icon:"x",fill:AMBER,stroke:BAD,tc:BAD,ic:BAD});S(W.badp,{x:300,y:222});
W.l3b=txt(svg,40,274,"Stable parts first, question last",{fs:14,wt:700});
W.good=[strip(306,[[380,CB,EDGE,PRE],[130,CY,EDGE,"question A"]],"request 1"),strip(372,[[380,CG,GOOD,PRE+" (reused)"],[130,CY,EDGE,"question B"]],"request 2")];
W.goodp=pill(svg,"hit: the long start is identical",{fs:13,icon:"check",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.goodp,{x:300,y:448});
W.n3=txt(svg,300,500,"Put what never changes first. Put what changes last.",{fs:14,fill:MUTE,a:"middle",wt:600});
W.n3b=txt(svg,300,524,"A timestamp or user name near the top breaks the match too.",{fs:12.5,fill:MUTE,a:"middle"});
/* step 4 timeline */
W.tlg=mk("g",{},svg);mk("line",{x1:50,y1:210,x2:550,y2:210,stroke:EDGE,"stroke-width":2.2},W.tlg);mk("line",{x1:380,y1:210,x2:480,y2:210,stroke:"#f4efe6","stroke-width":5},W.tlg);mk("line",{x1:380,y1:210,x2:480,y2:210,stroke:MUTE,"stroke-width":2.2,"stroke-dasharray":"3 6"},W.tlg);
const TN=[[90,"minute 0","miss","prefix saved","full price",0],[230,"minute 2","hit","prefix reused","lower price",1],[370,"minute 4","hit","prefix reused","lower price",1],[510,"minute 40","miss","idle too long","cache expired",0]];
W.tn=TN.map(r=>{const g=mk("g",{},svg);txt(g,r[0],150,r[1],{fs:13,wt:700,a:"middle"});mk("circle",{cx:r[0],cy:210,r:9,fill:r[5]?"#cfe5b4":AMBER,stroke:r[5]?GOOD:BAD,"stroke-width":2.2},g);const p=pill(g,r[2],{fs:14,icon:r[5]?"check":"x",fill:r[5]?"#cfe5b4":AMBER,stroke:r[5]?GOOD:BAD,tc:r[5]?"#2c4a17":BAD,ic:r[5]?GOOD:BAD});S(p,{x:r[0],y:262});txt(g,r[0],308,r[3],{fs:12,fill:MUTE,a:"middle"});txt(g,r[0],326,r[4],{fs:12,fill:MUTE,a:"middle"});return g});
W.n4=txt(svg,300,392,"Saved prefixes are dropped after a period without use.",{fs:14,fill:MUTE,a:"middle",wt:600});
W.n4b=txt(svg,300,418,"Steady traffic keeps the cache warm. Times here are examples.",{fs:13,fill:MUTE,a:"middle"});
W.n4c=txt(svg,300,448,"Very short prompts are not cached. The minimum length and the",{fs:12.5,fill:MUTE,a:"middle"});
W.n4d=txt(svg,300,468,"lifetime depend on the provider and the model.",{fs:12.5,fill:MUTE,a:"middle"});
/* step 5 recap */
W.h5=txt(svg,300,84,"The same three requests, stable start first",{fs:15,wt:700,a:"middle"});
W.r5=[strip(130,[[380,CB,EDGE,PRE+", saved"],[130,CY,EDGE,"question, 20"]],"request 1"),strip(210,[[380,CG,GOOD,"reused from cache"],[130,CY,EDGE,"question, 20"]],"request 2"),strip(290,[[380,CG,GOOD,"reused from cache"],[130,CY,EDGE,"question, 20"]],"request 3")];
W.t5=txt(svg,300,392,"7,260 token equivalents",{fs:22,wt:700,a:"middle",fill:GOOD});
W.t5b=txt(svg,300,420,"instead of 18,060 (example numbers)",{fs:14,fill:MUTE,a:"middle"});
W.t5c=pill(svg,"about 60% fewer full-price tokens",{fs:14,icon:"coins",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.t5c,{x:300,y:470});
hid(W.h0,...W.r0,W.t0,W.t0b,W.t0c,W.a1,W.sv,W.sva,W.b1,W.n1a,W.n1b,W.n1c,W.n1d,W.pc,W.n2a,W.n2b,W.n2c,W.n2d,W.n2e,W.l3a,...W.bad,W.badp,W.l3b,...W.good,W.goodp,W.n3,W.n3b,W.tlg,...W.tn,W.n4,W.n4b,W.n4c,W.n4d,W.h5,...W.r5,W.t5,W.t5b,W.t5c);
}
const fmt=v=>Math.round(v).toLocaleString("en-US");
const STEPS=[
tl=>{inn(tl,W.h0,.3);W.r0.forEach((g,i)=>inn(tl,g,.8+i*.6));count(tl,W.t0b,0,18060,3.0,1.2,v=>fmt(v)+" tokens in total");inn(tl,W.t0,2.8);inn(tl,W.t0b,3.0);inn(tl,W.t0c,5.0)},
tl=>{out(tl,[W.h0,...W.r0,W.t0,W.t0b,W.t0c],0,.4);inn(tl,W.a1,.6);inn(tl,W.sva,1.8);inn(tl,W.sv,2.2,{x:210,y0:236});inn(tl,W.b1,3.4);inn(tl,W.n1a,4.8);inn(tl,W.n1b,5.4);inn(tl,W.n1c,6.2);inn(tl,W.n1d,6.5)},
tl=>{out(tl,[W.a1,W.sv,W.sva,W.b1,W.n1a,W.n1b,W.n1c,W.n1d],0,.4);tl.to(W.pc,{autoAlpha:1,duration:.5},.5);
tl.to(W.f1,{attr:{width:340},duration:.9},1.2);count(tl,W.v1,0,18060,1.2,.9,fmt);tl.to(W.f2,{attr:{width:340*7260/18060},duration:.9},2.4);count(tl,W.v2,0,7260,2.4,.9,fmt);
inn(tl,W.n2a,3.8);inn(tl,W.n2b,4.4);inn(tl,W.n2c,5.2);inn(tl,W.n2d,5.8);inn(tl,W.n2e,6.4)},
tl=>{out(tl,[W.pc,W.n2a,W.n2b,W.n2c,W.n2d,W.n2e],0,.4);inn(tl,W.l3a,.5);inn(tl,W.bad[0],.8);inn(tl,W.bad[1],1.4);inn(tl,W.badp,2.2,{x:300,y0:222});
inn(tl,W.l3b,3.2);inn(tl,W.good[0],3.5);inn(tl,W.good[1],4.1);inn(tl,W.goodp,4.9,{x:300,y0:448});inn(tl,W.n3,5.8);inn(tl,W.n3b,6.4)},
tl=>{out(tl,[W.l3a,...W.bad,W.badp,W.l3b,...W.good,W.goodp,W.n3,W.n3b],0,.4);tl.to(W.tlg,{autoAlpha:1,duration:.4},.5);W.tn.forEach((g,i)=>inn(tl,g,.9+i*.9));inn(tl,W.n4,4.8);inn(tl,W.n4b,5.4);inn(tl,W.n4c,6.2);inn(tl,W.n4d,6.5)},
tl=>{out(tl,[W.tlg,...W.tn,W.n4,W.n4b,W.n4c,W.n4d],0,.4);inn(tl,W.h5,.5);W.r5.forEach((g,i)=>inn(tl,g,.8+i*.6));inn(tl,W.t5,3.0);inn(tl,W.t5b,3.5);inn(tl,W.t5c,4.4,{x:300,y0:470})}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What do we pay for when the prompt barely changes?",h:"The same 6,000 tokens, again and again",b:`<p>Our support bot sends about 6,000 tokens of instructions and documents on every request, plus a 20 token question.</p><p>Each request is processed from scratch, so three requests cost 18,060 tokens of work.</p>`,k:"Most of each request is identical, yet we pay for it every time.",f:"Token counts are examples."},
{t:"Prefix reuse",tag:"STEP 1",q:"Can the provider remember work it already did?",h:"Save the processed prefix",b:`<p>The <b>prefix</b> is the start of the prompt. After processing it once, the provider can keep the result.</p><p>When request 2 starts with exactly the same tokens, the saved work is reused. Only the new question is processed.</p>`,k:"A cache hit needs the prefix to match exactly.",f:"Providers differ: some cache automatically, some need you to mark the prefix."},
{t:"Pricing",tag:"STEP 2",q:"What does a hit save?",h:"Cached tokens cost less",b:`<p>Tokens read from the cache are billed at a lower rate and are usually processed faster. At an example rate of 10%, requests 2 and 3 cost 600 + 20 tokens each.</p><p>The total is 7,260 full-price token equivalents, not 18,060.</p>`,k:"Hits cut both cost and waiting time.",f:"The 10% rate is an example. Real discounts differ by provider, and some charge extra to write the cache."},
{t:"Layout",tag:"STEP 3",q:"How do we make sure the prefix matches?",h:"Stable parts first, question last",b:`<p>Matching goes from the first token onward. If the question comes first, the very first tokens differ and nothing after them can be reused.</p><p>Put instructions and documents first and the question last.</p>`,k:"Put what never changes first and what changes last.",f:"Anything that changes near the top, like a timestamp, also breaks the match."},
{t:"Lifetime",tag:"STEP 4",q:"How long does the saved prefix last?",h:"The cache expires",b:`<p>A saved prefix is dropped after a period without use. If requests stop for too long, the next one is a miss and pays full price again.</p><p>Very short prompts are not cached at all.</p>`,k:"Steady traffic keeps the cache warm.",f:"Lifetime and minimum length depend on the provider and model, so read its documentation. The times shown are examples."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what did our three requests cost?",h:"7,260 instead of 18,060",b:`<p>With the stable start first, requests 2 and 3 reuse the saved 6,000 tokens. Our example cost drops by about 60 percent.</p><p>Check the usage data in each response to see your real hit rate.</p>`,k:"Stable prefix first, changing question last, keep traffic steady.",f:"Example numbers. Your savings depend on prompt length, hit rate and the provider's rates."}];
const LEARN=["Why repeated prompts waste work","What a cacheable prefix is","How hits change the price","How to lay out a prompt","Why caches expire"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["The match starts at the first token, so a changing question up front breaks it",1,"Right. Everything after the first difference misses the cache."],["Because models read the last words more carefully",0,"No. The reason is caching, not attention."],["Because questions are shorter than documents",0,"No. Length does not matter here. Where the first difference sits does."]];
