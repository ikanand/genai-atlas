/* Running example: help-center search "refund policy for annual plans". Scores, versions and counts are examples. */
function tagP(p,t,x,y,fill,stroke,tc){const g=pill(p,t,{fs:12,fill:fill||PAPER,stroke:stroke||EDGE,tc:tc||TXT});S(g,{x,y});return g}
function buildWorld(){resetWorld();
W.q=pill(svg,"refund policy for annual plans",{fs:15,icon:"search"});S(W.q,{x:300,y:50});
/* 1 */
W.res=panel(svg,40,100,520,230,"Top 3 by meaning","search");
const R=[["0.91","Annual plans: refund within 14 days","2021 v1",1],["0.90","Annual plans: refund within 30 days","2024 v3",0],["0.88","Rückerstattung bei Jahresplänen","de v3",0]];
W.rr=R.map((r,i)=>{const y=160+i*54,g=mk("g",{},W.res);box(g,56,y,488,44,{flat:1,fill:r[3]?"#fde9d6":PAPER,stroke:r[3]?BAD:EDGE});txt(g,70,y+27,r[0],{fs:15,wt:700});txt(g,122,y+27,r[1],{fs:13});tagP(g,r[2],492,y+22);return g});
W.x1=pill(svg,"outdated, but still ranked first",{fs:13,icon:"x",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD});S(W.x1,{x:300,y:375});
W.n1=txt(svg,300,425,"Meaning is close in all three. The text itself",{fs:13.5,fill:MUTE,a:"middle"});W.n1b=txt(svg,300,447,"does not say which one is current or in English.",{fs:13.5,fill:MUTE,a:"middle"});
/* 2 */
W.rec=panel(svg,50,100,500,330,"One stored chunk","database",{head:"#cfe5b4"});
const F=[["text","Annual plans: refund within 30 days",0],["vector","[0.12, -0.40, 0.88, ...]",0],["source","help-center",1],["date","2024-03-01",1],["version","3",1],["language","en",1]];
W.fr=F.map((r,i)=>{const y=162+i*44,g=mk("g",{},W.rec);if(r[2])box(g,64,y-18,472,36,{flat:1,fill:"#dbe7ff"});txt(g,76,y+5,r[0],{fs:13,fill:MUTE,wt:700});txt(g,170,y+5,r[1],{fs:13.5,wt:600});return g});
W.mp=pill(svg,"blue rows are metadata",{fs:13,icon:"tag",fill:"#dbe7ff",stroke:"#1d4ed8",tc:"#1d3a8a",ic:"#1d4ed8"});S(W.mp,{x:300,y:470});
W.mn=txt(svg,300,515,"Store what you will filter or show:",{fs:13.5,fill:MUTE,a:"middle"});W.mn2=txt(svg,300,537,"source, date, version, language.",{fs:13.5,fill:MUTE,a:"middle"});
/* 3 */
W.fp=pill(svg,"version is 3 and language is en",{fs:14,icon:"filter",fill:"#dbe7ff",stroke:"#1d4ed8",tc:"#1d3a8a",ic:"#1d4ed8"});S(W.fp,{x:300,y:105});
W.tb=panel(svg,50,140,500,300,"Six chunks","table-2");
txt(W.tb,66,196,"chunk",{fs:12,fill:MUTE,wt:600});txt(W.tb,150,196,"version",{fs:12,fill:MUTE,wt:600});txt(W.tb,250,196,"language",{fs:12,fill:MUTE,wt:600});txt(W.tb,360,196,"starts with",{fs:12,fill:MUTE,wt:600});
const T=[["c1","1","en","Refund 14 days",0],["c2","3","en","Refund 30 days",1],["c3","3","de","Rückerstattung",0],["c4","3","en","Cancel anytime",1],["c5","2","en","Refund 21 days",0],["c6","3","en","Pause a plan",1]];
W.tr=T.map((r,i)=>{const y=222+i*34,g=mk("g",{},W.tb);const b=box(g,60,y-14,480,30,{flat:1,fill:r[4]?"#cfe5b4":PAPER,stroke:r[4]?GOOD:"#d8cdbd"});txt(g,66,y+5,r[0],{fs:14,wt:700});txt(g,160,y+5,r[1],{fs:14});txt(g,260,y+5,r[2],{fs:14});txt(g,360,y+5,r[3],{fs:14});g.ok=r[4];return g});
W.cn=pill(svg,"3 of 6 chunks pass",{fs:14,icon:"circle-check",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.cn,{x:300,y:482});
W.cn2=txt(svg,300,525,"Vector search then ranks only these three.",{fs:13.5,fill:MUTE,a:"middle"});
/* 4 */
function lane(y,title,a,b,c,res,good){const g=mk("g",{},svg);box(g,40,y,520,170);txt(g,58,y+28,title,{fs:15,wt:700});
const p1=pill(g,a,{fs:12.5});S(p1,{x:120,y:y+82});const p2=pill(g,b,{fs:12.5});S(p2,{x:300,y:y+82});const p3=pill(g,c,{fs:12.5});S(p3,{x:480,y:y+82});
arrow(g,184,y+82,232,y+82,{sw:1.8});arrow(g,368,y+82,418,y+82,{sw:1.8});
const r=pill(g,res,{fs:13.5,icon:good?"circle-check":"x",fill:good?GREENBG:"#fde9d6",stroke:good?GOOD:BAD,tc:good?"#2c4a17":BAD,ic:good?GOOD:BAD});S(r,{x:300,y:y+134});return g}
W.l1=lane(90,"Post-filter","search top 3","then filter","result","1 left: 2021 and German chunks removed",0);
W.l2=lane(280,"Pre-filter","filter first","then search","result","3 returned, all allowed",1);
W.l1x=txt(svg,300,490,"Post-filter can return fewer than you asked for.",{fs:13.5,fill:MUTE,a:"middle"});
W.l1y=txt(svg,300,512,"Pre-filter ranks only records that are allowed.",{fs:13.5,fill:MUTE,a:"middle"});
W.l1z=txt(svg,300,534,"Example counts for our top 3 request.",{fs:12.5,fill:MUTE,a:"middle"});
/* 5 */
W.pf=panel(svg,40,90,520,370,"How many chunks pass the filter","gauge");
const P=[["Loose filter",50,"Walk the index, skip chunks that do not match."],["Tight filter",5,"Check the filter during the walk, so it still finds enough."],["Very tight filter",0.1,"So few left that scanning just those exactly can be cheapest."]];
W.pr=P.map((r,i)=>{const y=150+i*100,g=mk("g",{},W.pf);txt(g,58,y,r[0],{fs:14,wt:700});mk("rect",{x:230,y:y-14,width:220,height:18,rx:5,fill:"#e8dfd2"},g);mk("rect",{x:230,y:y-14,width:Math.max(3,220*r[1]/50),height:18,rx:5,fill:i==0?GOOD:i==1?"#b45309":BAD},g);txt(g,540,y,r[1]+"%",{fs:14,wt:700,a:"end"});txt(g,58,y+30,r[2],{fs:12.5,fill:MUTE});return g});
W.pn=txt(svg,300,495,"Percentages and strategies are examples; engines differ.",{fs:12.5,fill:MUTE,a:"middle"});
W.pn2=txt(svg,300,520,"Index the fields you filter on, and test tight filters.",{fs:13.5,fill:MUTE,a:"middle",wt:600});
/* 6 */
W.fl=pill(svg,"version is 3 and language is en",{fs:14,icon:"filter",fill:"#dbe7ff",stroke:"#1d4ed8",tc:"#1d3a8a",ic:"#1d4ed8"});S(W.fl,{x:300,y:150});
W.fa=arrow(svg,300,78,300,122);W.fb=arrow(svg,300,178,300,222);
W.fr2=panel(svg,40,230,520,170,"Top results","circle-check",{head:"#cfe5b4"});
const G=[["0.90","Annual plans: refund within 30 days","2024 v3"],["0.84","Refunds go to the original payment","2024 v3"]];
W.fg=G.map((r,i)=>{const y=290+i*54,g=mk("g",{},W.fr2);box(g,56,y,488,44,{flat:1,fill:GREENBG,stroke:GOOD});txt(g,70,y+27,r[0],{fs:15,wt:700});txt(g,122,y+27,r[1],{fs:13});tagP(g,r[2],496,y+22);return g});
W.fn=txt(svg,300,445,"The 2021 version and the German text are never ranked.",{fs:13.5,fill:MUTE,a:"middle"});
W.fn2=pill(svg,"search by meaning, limited by metadata",{fs:13.5,icon:"sparkles",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.fn2,{x:300,y:500});
hid(W.q,W.res,W.x1,W.n1,W.n1b,W.rec,W.mp,W.mn,W.mn2,W.fp,W.tb,W.cn,W.cn2,W.l1,W.l2,W.l1x,W.l1y,W.l1z,W.pf,W.pn,W.pn2,W.fl,W.fa,W.fb,W.fr2,W.fn,W.fn2);
}
const STEPS=[
tl=>{inn(tl,W.q,.3,{y0:50});inn(tl,W.res,1.0);W.rr.forEach((g,i)=>inn(tl,g,1.6+i*.4));inn(tl,W.x1,3.4,{y0:375});inn(tl,W.n1,4.2);inn(tl,W.n1b,4.6)},
tl=>{out(tl,[W.q,W.res,W.x1,W.n1,W.n1b],0,.4);inn(tl,W.rec,.6);W.fr.forEach((g,i)=>inn(tl,g,1.1+i*.4));inn(tl,W.mp,3.8,{y0:470});inn(tl,W.mn,4.6);inn(tl,W.mn2,5.0)},
tl=>{out(tl,[W.rec,W.mp,W.mn,W.mn2],0,.4);inn(tl,W.tb,.6);W.tr.forEach((g,i)=>inn(tl,g,1.0+i*.2));inn(tl,W.fp,2.6,{y0:105});W.tr.forEach(g=>{if(!g.ok)tl.to(g,{opacity:.3,duration:.5},3.6)});inn(tl,W.cn,4.4,{y0:482});inn(tl,W.cn2,5.0)},
tl=>{out(tl,[W.tb,W.fp,W.cn,W.cn2],0,.4);tl.set(W.tr,{opacity:1},0);inn(tl,W.l1,.6);inn(tl,W.l2,2.2);inn(tl,W.l1x,4.2);inn(tl,W.l1y,4.6);inn(tl,W.l1z,5.0)},
tl=>{out(tl,[W.l1,W.l2,W.l1x,W.l1y,W.l1z],0,.4);inn(tl,W.pf,.6);W.pr.forEach((g,i)=>inn(tl,g,1.2+i*1.0));inn(tl,W.pn,4.6);inn(tl,W.pn2,5.2)},
tl=>{out(tl,[W.pf,W.pn,W.pn2],0,.4);inn(tl,W.q,.6,{y0:50});draw(tl,W.fa,1.2,.5);inn(tl,W.fl,1.6,{y0:150});draw(tl,W.fb,2.2,.5);inn(tl,W.fr2,2.6);W.fg.forEach((g,i)=>inn(tl,g,3.2+i*.5));inn(tl,W.fn,4.8);inn(tl,W.fn2,5.6,{y0:500})}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why does search return an old policy?",h:"Meaning does not tell which version is current",b:`<p>A help-center search for <b>"refund policy for annual plans"</b> returns three close matches. The first is a 2021 policy, now out of date. The third is in German.</p><p>The vectors capture meaning, not date, version or language.</p>`,k:"A vector knows what a text is about, not which copy is current."},
{t:"Metadata",tag:"STEP 1",q:"Where can that information live?",h:"Store plain fields next to each vector",b:`<p><b>Metadata</b> is a set of plain fields stored with each chunk of text: its source, date, version and language.</p><p>The vector is still used for meaning. The fields hold facts we can match exactly.</p>`,k:"Metadata is ordinary data stored beside the vector.",f:"Field names here are examples. Choose fields you will actually filter on."},
{t:"Filter",tag:"STEP 2",q:"How do the fields help the search?",h:"A filter keeps only matching records",b:`<p>A <b>filter</b> is a rule on the fields, like "version is 3 and language is en". Only chunks that pass the rule can be returned.</p><p>Here 3 of 6 chunks pass.</p>`,k:"Filter on exact facts, rank by meaning."},
{t:"Pre or post",tag:"STEP 3",q:"Should we filter before or after the search?",h:"Pre-filter keeps your result count",b:`<p><b>Post-filter</b> takes the top 3 by meaning, then removes chunks that fail. It can leave fewer than 3, even none.</p><p><b>Pre-filter</b> limits the search to allowed chunks first, so it still returns 3.</p>`,k:"Filter first, or during the search, not after.",f:"The counts are an example. How much a post-filter drops depends on your data."},
{t:"Speed",tag:"STEP 4",q:"Does filtering slow the search down?",h:"Tight filters need care",b:`<p>An index is built to find neighbours fast, and a filter removes some of them. A loose filter barely matters.</p><p>When almost nothing passes, engines may check the filter during the walk or scan the few records exactly. Index the fields you filter on.</p>`,k:"Test your tightest filter for speed and result quality.",f:"Strategies differ by engine, and the percentages are examples. Check your engine's documentation."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what does our search return now?",h:"Current English answers only",b:`<p>The same query now carries the filter "version is 3 and language is en". The 2021 text and the German text are never ranked.</p><p>The top result is the 30 day refund policy from 2024.</p>`,k:"Search by meaning, limited by metadata.",f:"Scores are examples."}];
const LEARN=["Why meaning is not enough","What metadata is","What a filter does","Pre-filter vs post-filter","Why tight filters need care"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["The search takes the top results first and then removes some, so fewer remain",1,"Right. The filter runs after the ranking, so the removed ones are not replaced."],["The vectors lose their meaning when filtered",0,"No. Vectors are unchanged; the problem is the order of the steps."],["Metadata is deleted by the filter",0,"No. A filter only hides records from this search."]];
