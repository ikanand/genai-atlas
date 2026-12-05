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
const CTX="X200 headphones: 1 year warranty.";
/* 0 */
let g=grp();panel(g,30,90,540,330,"A confident answer","message-square");
K.a=[rowc(g,46,140,508,40,"Q: What is the warranty on the X200 headphones?",{fs:12.5}),rowc(g,46,192,508,40,"Knowledge base: "+CTX,{fs:12.5}),rowc(g,46,244,508,40,"A: The X200 has a 2 year warranty. [doc 3]",{fill:BADF,fs:12.5}),tk(g,46,326,"Fluent, specific, confident, and wrong.",{fs:14,wt:700}),tk(g,46,352,"A hallucination is text the model states that the",{fs:12.5,fill:MUTE}),tk(g,46,370,"facts or the given sources do not support.",{fs:12.5,fill:MUTE})];
/* 1 groundedness */
g=grp();panel(g,30,90,540,330,"Signal 1: groundedness check","shield-check");
K.g=[rowc(g,46,140,508,40,"Context: "+CTX,{fs:12.5}),rowc(g,46,192,508,40,"Claim: The X200 has a 2 year warranty",{fs:12.5}),tk(g,46,262,"A judge asks: does the context support the claim?",{fs:12.5,fill:MUTE,wt:600}),rowc(g,46,276,508,40,"No. The context says 1 year, not 2.",{fill:BADF,icon:"x",ic:BAD}),tk(g,46,352,"Claim by claim, as in the faithfulness check.",{fs:12.5,fill:MUTE})];
/* 2 citation */
g=grp();panel(g,30,90,540,330,"Signal 2: citation check","link");
K.c=[rowc(g,46,140,508,40,"Answer cites [doc 3]",{fs:13}),rowc(g,46,192,508,40,"doc 3 says: Shipping takes 3 to 5 days.",{fs:12.5}),tk(g,46,262,"Two separate checks",{fs:12.5,fill:MUTE,wt:600}),rowc(g,46,274,508,38,"Does doc 3 exist in the retrieved list?",{fill:GOODF,icon:"check",ic:GOOD,fs:12.5}),rowc(g,46,320,508,38,"Does doc 3 support the claim?",{fill:BADF,icon:"x",ic:BAD,fs:12.5}),tk(g,46,388,"A real citation can still be the wrong one.",{fs:13,wt:700})];
/* 3 logprobs */
g=grp();panel(g,30,90,540,330,"Signal 3: low token probabilities","chart-column");
const pl=tk(g,46,152,"Next word after \"The X200 has a\" (example)",{fs:12.5,fill:MUTE,wt:600});
const P=[["2",.42],["1",.38],["3",.12],["no",.08]];K.p=[];K.pb=[];
P.forEach((r,i)=>{const k=kid(g),y=170+i*46;K.p.push(k);txt(k,46,y+20,r[0],{fs:15,wt:700});mk("rect",{x:90,y:y+4,width:300,height:24,rx:6,fill:"#f3ebdd"},k);K.pb.push([mk("rect",{x:90,y:y+4,width:0,height:24,rx:6,fill:i==0?"#e0b052":"#c8bfae"},k),r[1]*300]);txt(k,402,y+22,r[1].toFixed(2),{fs:14,wt:700})});
K.p.unshift(pl);
K.p.push(tk(g,46,372,"The top choice is only 0.42: the model is unsure.",{fs:13,wt:700}),tk(g,46,394,"Low confidence is a hint, not proof.",{fs:12.5,fill:MUTE}));
/* 4 consistency */
g=grp();panel(g,30,90,540,330,"Signal 4: do repeated answers agree?","copy");
const R=["2 years","1 year","2 years","3 years","1 year"];K.s=R.map((r,i)=>rowc(g,46,140+i*40,300,34,"Run "+(i+1)+": "+r,{fs:13}));
const ag=kid(g);box(ag,366,140,188,194,{flat:true});txt(ag,380,170,"agreement",{fs:12.5,fill:MUTE,wt:600});txt(ag,380,200,"2 years: 2",{fs:13});txt(ag,380,222,"1 year: 2",{fs:13});txt(ag,380,244,"3 years: 1",{fs:13});K.av=txt(ag,380,300,"0.00",{fs:28,wt:700});txt(ag,380,320,"top answer / runs",{fs:11.5,fill:MUTE});K.s.push(ag);
K.s.push(tk(g,46,364,"Same question asked 5 times with randomness on.",{fs:12.5,fill:MUTE}),tk(g,46,384,"Facts the model knows tend to repeat.",{fs:12.5,fill:MUTE}));
/* 5 human review */
g=grp();panel(g,30,90,540,330,"Signal 5: human review","user-check");
txt(g,46,152,"answer",{fs:11.5,fill:MUTE,wt:600});txt(g,320,152,"flags",{fs:11.5,fill:MUTE,wt:600});txt(g,430,152,"action",{fs:11.5,fill:MUTE,wt:600});
const Q=[["X200 warranty",4,"review",BADF],["Return window",0,"auto pass",GOODF],["Shipping cost",1,"sample",AMBER]];
K.q=Q.map((r,i)=>{const k=kid(g),y=162+i*52;mk("rect",{x:46,y,width:508,height:42,rx:8,fill:r[3],stroke:"#d6ccbb","stroke-width":1.4},k);txt(k,58,y+26,r[0],{fs:13.5,wt:700});txt(k,320,y+26,String(r[1]),{fs:14,wt:700});txt(k,430,y+26,r[2],{fs:13.5,wt:600});return k});
K.q.push(tk(g,46,352,"A person reads the answer, context and flags, then",{fs:12.5}),tk(g,46,372,"labels it. Labels feed the golden dataset.",{fs:12.5}),tk(g,46,396,"Slowest and costliest signal, so use it where flags pile up.",{fs:12.5,fill:MUTE}));
/* 6 solved */
g=grp();panel(g,30,90,540,330,"Combined for the X200 answer","gauge");
txt(g,46,152,"signal",{fs:11.5,fill:MUTE,wt:600});txt(g,250,152,"result",{fs:11.5,fill:MUTE,wt:600});txt(g,380,152,"cost",{fs:11.5,fill:MUTE,wt:600});
const S=[["Groundedness","flagged","one judge call"],["Citation","flagged","a lookup + judge"],["Token probability","uncertain","free if offered"],["Repeated answers","disagree","5x the calls"]];
K.z=S.map((r,i)=>{const k=kid(g),y=162+i*42;mk("rect",{x:46,y,width:508,height:36,rx:8,fill:i%2?"#f3ebdd":"#fbf5ea"},k);txt(k,58,y+23,r[0],{fs:13,wt:700});txt(k,250,y+23,r[1],{fs:13,wt:700,fill:BAD});txt(k,380,y+23,r[2],{fs:12});return k});
const gt=kid(g);K.z.push(gt);mk("rect",{x:46,y:340,width:508,height:62,rx:10,fill:GOODF,stroke:GOOD,"stroke-width":2},gt);txt(gt,60,364,"Blocked before the customer sees it. Regenerate from the",{fs:12.5,wt:700});txt(gt,60,384,"context: The X200 has a 1 year warranty.",{fs:12.5,wt:700});
hid(G,KIDS);
}
const STEPS=[
tl=>stage(tl,0,K.a),
tl=>stage(tl,1,K.g),
tl=>stage(tl,2,K.c),
tl=>{stage(tl,3,K.p,.3);K.pb.forEach((b,i)=>tl.fromTo(b[0],{attr:{width:0}},{attr:{width:b[1]},duration:.6,ease:"power2.out"},1.2+i*.3))},
tl=>{stage(tl,4,K.s,.3);count(tl,K.av,0,.4,3.2,.7)},
tl=>stage(tl,5,K.q),
tl=>stage(tl,6,K.z)
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"The bot sounded sure. How would we know it is wrong?",h:"A wrong answer can sound perfectly sure",b:`<p>A customer asks for the X200 warranty. The knowledge base says 1 year, but the bot answers 2 years and cites a document.</p><p>A <b>hallucination</b> is text the model states that the facts or given sources do not support.</p>`,k:"Fluent does not mean true. We need signals that catch it.",f:"Product, document and numbers are made-up examples."},
{t:"Groundedness",tag:"STEP 1",q:"Can we check the claim against what the bot was given?",h:"Check each claim against the context",b:`<p>A judge reads the context and one claim, and says whether the context supports it. Here the context says 1 year, so the claim is contradicted.</p><p>This is the faithfulness idea from RAG evaluation, used on live answers.</p>`,k:"A claim the context does not support is a hallucination flag.",f:"The judge is itself an LLM (covered in LLM-as-judge) and can be wrong."},
{t:"Citations",tag:"STEP 2",q:"The answer cited a document. Is the citation honest?",h:"Check that the cited source supports the claim",b:`<p>First check the cited document exists in what was retrieved. Then check it actually says what the answer claims.</p><p>Doc 3 exists but talks about shipping, so the citation does not support the warranty claim.</p>`,k:"A citation that exists but does not support the claim is still a flag.",f:"Models can also cite documents that were never retrieved, which the first check catches."},
{t:"Probabilities",tag:"STEP 3",q:"Did the model itself hesitate?",h:"Low token probabilities show uncertainty",b:`<p>For every next word the model gives each option a probability. A <b>logprob</b> is the logarithm of that probability, and many APIs can return it.</p><p>If the best word has a low probability, the model was unsure at that point.</p>`,k:"A low top probability on a key word is a warning sign.",f:"Probabilities are example numbers. A model can be confidently wrong, and some APIs do not return logprobs."},
{t:"Agreement",tag:"STEP 4",q:"What if we ask again?",h:"Repeated answers that disagree are suspect",b:`<p>Ask the same question several times with some randomness. Facts the model really knows tend to come out the same each time.</p><p>Here the top answer appears in only 2 of 5 runs, so agreement is 0.40.</p>`,k:"Disagreement between samples suggests the model is guessing.",f:"Run results are an example. Sampling costs several times more calls, as in SelfCheckGPT."},
{t:"Human review",tag:"STEP 5",q:"What do we do with the flagged answers?",h:"People review the flagged ones",b:`<p>Count the flags per answer. Answers with several flags go to a person, some single-flag answers are sampled, and clean ones pass.</p><p>The reviewer's verdict is a label you can add to the golden dataset (covered in Human labeling).</p>`,k:"Use cheap signals to decide where scarce human time goes.",f:"The thresholds here are examples. Choose yours from review capacity and risk."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what happens to the X200 answer?",h:"Several signals together catch it",b:`<p>The X200 answer is flagged by the claim check, the citation check, the probabilities and the repeated answers.</p><p>It is blocked, regenerated from the context and now says 1 year.</p>`,k:"No single signal is proof, but together they are a strong filter.",f:"Costs are rough: the more signals you run, the more latency and money each answer costs."}];
const LEARN=["What a hallucination is","Checking claims against context","Checking citations","Reading token probabilities","Comparing repeated answers","Using human review"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["The citation check: the document exists but does not support the claim",1,"Right. A citation can exist and still not back up the claim."],["The probability check, because documents have probabilities",0,"No. Token probabilities describe the model's word choices, not documents."],["Nothing: a real citation proves the claim",0,"No. The cited text must actually say what the answer claims."]];
