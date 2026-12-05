/* Running example: one support question, its context chunk and the bot's answer. Example text and scores. */
const ic=(p,name,x,y,size,color)=>{const e=iconEl(name,size);e.setAttribute("x",x-size/2);e.setAttribute("y",y-size/2);e.setAttribute("color",color);p.appendChild(e);return e};
const G=[],KIDS=[];
const grp=()=>{const g=mk("g",{},svg);G.push(g);return g};
const kid=g=>{const k=mk("g",{},g);KIDS.push(k);return k};
const rowc=(p,x,y,w,h,s,o={})=>{const g=kid(p);mk("rect",{x,y,width:w,height:h,rx:8,fill:o.fill||"#fbf5ea",stroke:o.stroke||"#d6ccbb","stroke-width":1.4},g);txt(g,x+12,y+h/2+5,s,{fs:o.fs||13,wt:o.wt||600});if(o.icon)ic(g,o.icon,x+w-20,y+h/2,16,o.ic||TXT);return g};
const stage=(tl,i,kids=[],gap=.4)=>{out(tl,G.filter((_,j)=>j!==i),0,.35);tl.to(G[i],{autoAlpha:1,duration:.4},.35);kids.forEach((k,j)=>inn(tl,k,.9+j*gap))};
const tk=(p,x,y,s,o)=>{const k=kid(p);txt(k,x,y,s,o);return k};
const BADF="#f6d9d4",GOODF="#cfe5b4";
let K={};
function buildWorld(){resetWorld();G.length=0;KIDS.length=0;K={};
const q="Can I return a jacket after 40 days?",ctx="Returns accepted within 30 days if unused.";
/* 0 problem */
let g=grp();panel(g,30,90,540,330,"One question, one answer","message-square");
K.a=[rowc(g,46,140,508,40,"Question: "+q),rowc(g,46,192,508,40,"Context: "+ctx,{fs:12}),rowc(g,46,244,508,40,"Answer: Our return window is 30 days.",{fill:GOODF}),rowc(g,46,284,508,40,"We also refund shipping on all orders.",{fill:GOODF})];
K.a.push(tk(g,300,372,"It reads fluently. But is it a good answer?",{fs:14,wt:700,a:"middle"}));
/* 1 groundedness */
g=grp();panel(g,30,90,540,330,"Groundedness","search");
K.g=[rowc(g,46,140,508,40,"Context: "+ctx,{fs:12}),tk(g,46,214,"Claims in the answer",{fs:12.5,fill:MUTE,wt:600}),rowc(g,46,224,508,40,"1. The return window is 30 days",{fill:GOODF,icon:"check",ic:GOOD}),rowc(g,46,274,508,40,"2. Shipping is refunded on all orders",{fill:BADF,icon:"x",ic:BAD})];
const gs=kid(g);txt(gs,46,364,"supported claims / all claims",{fs:13,fill:MUTE});K.gv=txt(gs,554,372,"0.00",{fs:28,wt:700,a:"end"});txt(gs,46,388,"1 of 2 claims is in the context",{fs:12.5,fill:MUTE});K.g.push(gs);
/* 2 relevance */
g=grp();panel(g,30,90,540,330,"Relevance","target");
K.r=[rowc(g,46,140,508,40,"Question: "+q),rowc(g,46,192,508,40,"Answer: Our return window is 30 days. We also ..."),tk(g,46,264,"Judge rates how directly it answers, 1 to 5",{fs:13,fill:MUTE,wt:600})];
const sc=kid(g);K.r.push(sc);for(let i=0;i<5;i++){const on=i==2;mk("rect",{x:46+i*66,y:282,width:56,height:44,rx:8,fill:on?"#fde9d6":"#fbf5ea",stroke:on?"#b4561c":"#d6ccbb","stroke-width":on?2.4:1.4},sc);txt(sc,74+i*66,311,String(i+1),{fs:18,wt:700,a:"middle"})}
const rn=kid(g);K.r.push(rn);txt(rn,46,362,"Score 3: it gives the window but never says",{fs:13,wt:700});txt(rn,46,382,"whether 40 days is allowed.",{fs:13,wt:700});
/* 3 completeness */
g=grp();panel(g,30,90,540,330,"Completeness","list-ordered");
K.c=[tk(g,46,150,"Points a good answer needs (from the golden dataset)",{fs:12.5,fill:MUTE,wt:600}),rowc(g,46,162,508,40,"The window is 30 days",{fill:GOODF,icon:"check",ic:GOOD}),rowc(g,46,212,508,40,"40 days is past the window",{fill:BADF,icon:"x",ic:BAD}),rowc(g,46,262,508,40,"The item must be unused",{fill:BADF,icon:"x",ic:BAD})];
const cs=kid(g);txt(cs,46,348,"points included / points required",{fs:13,fill:MUTE});K.cv=txt(cs,554,356,"0.00",{fs:28,wt:700,a:"end"});txt(cs,46,372,"1 of 3 points covered",{fs:12.5,fill:MUTE});K.c.push(cs);
/* 4 tools */
g=grp();panel(g,30,90,540,330,"How each one is scored","table-2");
const T=[["Groundedness","Split the answer into claims,","a judge checks each against the context"],["Relevance","A judge rates the answer against","the question with a 1 to 5 rubric"],["Completeness","Compare with the required points","stored in the golden dataset"]];
K.t=T.map((r,i)=>{const k=kid(g),y=140+i*68;mk("rect",{x:46,y,width:508,height:58,rx:8,fill:i%2?"#f3ebdd":"#fbf5ea"},k);txt(k,58,y+34,r[0],{fs:14,wt:700});txt(k,200,y+25,r[1],{fs:12.5});txt(k,200,y+44,r[2],{fs:12.5});return k});
K.t.push(tk(g,300,376,"Libraries such as RAGAS package checks like these.",{fs:13,fill:MUTE,a:"middle"}));
/* 5 solved */
g=grp();panel(g,30,90,540,330,"Scorecard for the same question (example)","gauge");
const hd=[tk(g,190,148,"before",{fs:12,fill:MUTE,wt:600}),tk(g,400,148,"after prompt fix",{fs:12,fill:MUTE,wt:600})];
const SC=[["Groundedness",.5,1],["Relevance",.6,1],["Completeness",.33,1]];K.s=[...hd];K.sb=[];
SC.forEach((r,i)=>{const k=kid(g),y=170+i*70;K.s.push(k);txt(k,46,y+22,r[0],{fs:14,wt:700});
mk("rect",{x:190,y:y+6,width:150,height:22,rx:6,fill:"#f3ebdd"},k);K.sb.push([mk("rect",{x:190,y:y+6,width:0,height:22,rx:6,fill:"#c8bfae"},k),r[1]*150]);txt(k,190,y+48,r[1].toFixed(2),{fs:12.5,fill:MUTE});
mk("rect",{x:400,y:y+6,width:150,height:22,rx:6,fill:"#f3ebdd"},k);K.sb.push([mk("rect",{x:400,y:y+6,width:0,height:22,rx:6,fill:GOOD},k),r[2]*150]);txt(k,400,y+48,r[2].toFixed(2),{fs:12.5,fill:GOOD,wt:700})});
const sn=kid(g);K.s.push(sn);txt(sn,46,392,"New answer: No, 40 days is past the 30 day window, and the",{fs:12.5});txt(sn,46,410,"item must be unused.",{fs:12.5});
hid(G,KIDS);
}
const STEPS=[
tl=>stage(tl,0,K.a),
tl=>{stage(tl,1,K.g);count(tl,K.gv,0,.5,3.0,.7)},
tl=>stage(tl,2,K.r),
tl=>{stage(tl,3,K.c);count(tl,K.cv,0,1/3,3.2,.7)},
tl=>stage(tl,4,K.t),
tl=>{stage(tl,5,K.s);K.sb.forEach((b,i)=>tl.fromTo(b[0],{attr:{width:0}},{attr:{width:b[1]},duration:.7,ease:"power2.out"},1.3+(i>>1)*.5+(i&1)*.9))}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"The bot answered. Is the answer any good?",h:"A fluent answer can still be bad",b:`<p>A customer asks if a jacket can be returned after 40 days. The bot gives a smooth two-sentence answer.</p><p>Smooth is not the same as right, and one word like "good" cannot tell us what to fix.</p>`,k:"Score the answer on separate qualities, not one feeling.",f:"Question, context and answer are made-up examples."},
{t:"Groundedness",tag:"STEP 1",q:"Is everything the bot said backed by the context?",h:"Groundedness: is each claim supported?",b:`<p>A <b>claim</b> is one fact stated in the answer. <b>Groundedness</b> checks each claim against the context the bot was given.</p><p>The 30 day window is in the context. The shipping refund is not, so the score is 1 of 2, or 0.50.</p>`,k:"Groundedness = claims the context supports, divided by all claims.",f:"Splitting and checking is usually done by an LLM judge (covered in LLM-as-judge), so it can make mistakes."},
{t:"Relevance",tag:"STEP 2",q:"Does the answer address what was asked?",h:"Relevance: does it answer the question?",b:`<p>An answer can be fully supported and still miss the point. A judge rates how directly it answers on a 1 to 5 rubric.</p><p>This one states the window but never says yes or no for 40 days, so it gets 3.</p>`,k:"Relevance asks whether the answer is on topic and useful for this question.",f:"The rating scale and rubric are examples. Rubrics are covered in Pairwise comparison and rubric scoring."},
{t:"Completeness",tag:"STEP 3",q:"Did it include everything the user needs?",h:"Completeness: are all required points there?",b:`<p>The golden dataset lists the points a good answer must contain. Here there are three.</p><p>The answer has the window only, so completeness is 1 of 3, or 0.33.</p>`,k:"Completeness = required points included, divided by points required.",f:"The required points must be written by people in the golden dataset (covered in Golden datasets)."},
{t:"How scored",tag:"STEP 4",q:"How do we compute these automatically?",h:"Each metric has its own check",b:`<p>Groundedness splits the answer into claims and judges each. Relevance uses a rubric. Completeness compares with the stored required points.</p><p>Open-source libraries such as RAGAS package checks like these, so you do not write them from scratch.</p>`,k:"Three metrics, three different checks, one golden dataset.",f:"Exact definitions differ between libraries, so read the one you use."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what was wrong with the first answer?",h:"Three scores show what to fix",b:`<p>The first answer scored 0.50 on groundedness, 0.60 on relevance (3 of 5) and 0.33 on completeness. Each low score points to a different fix.</p><p>After the prompt says to answer only from the context and give a clear yes or no, all three reach 1.00.</p>`,k:"Report the metrics separately so each failure has a named fix.",f:"The after scores are an example, not a measurement of a real system."}];
const LEARN=["Why one score is not enough","What groundedness measures","What relevance measures","What completeness measures","How each is scored","How to read the three together"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Completeness, because required points are missing",1,"Right. Accurate but missing points means low completeness."],["Groundedness, because the claims are accurate",0,"No. Accurate claims that the context supports mean groundedness is fine."],["Relevance, because the answer is long",0,"No. Relevance is about answering the question, not length."]];
