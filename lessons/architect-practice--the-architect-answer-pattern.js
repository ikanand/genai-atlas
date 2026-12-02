/* Running example: "Design an assistant that answers staff questions from our own documents." Wording of options is illustrative. */
const PARTS=["What","How","With what","Why","Risks"];
function buildWorld(){resetWorld();
/* question card (always shown after step 0 starts) */
W.q=panel(svg,40,20,520,92,"The question","message-square",{head:"#fde9d6"});txt(W.q,60,76,"Design an assistant that answers staff",{fs:15,wt:700});txt(W.q,60,98,"questions from our own documents.",{fs:15,wt:700});
/* step 0: weak answer */
W.weak=panel(svg,40,150,520,150,"A weak answer","message-circle",{head:"#e8dfd2"});txt(W.weak,60,220,"“We would use an AI model",{fs:17,wt:600});txt(W.weak,60,246,"and a database.”",{fs:17,wt:600});txt(W.weak,60,282,"Which model? Doing what with the database?",{fs:12.5,fill:MUTE}).textContent="No steps, no reasons, no limits.";
W.wx=pill(svg,"nothing to check",{fs:15,icon:"x",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD});S(W.wx,{x:300,y:350});
W.wn=txt(svg,300,400,"The listener cannot tell if you understand",{fs:14,fill:MUTE,a:"middle"});W.wn2=txt(svg,300,424,"how it works. They can only guess.",{fs:14,fill:MUTE,a:"middle"});
W.wn3=pill(svg,"fix: always answer in the same five parts",{fs:14,icon:"list-checks",fill:AMBER,stroke:"#b4561c",tc:"#7a3410",ic:"#7a3410"});S(W.wn3,{x:300,y:480});
/* tracker */
W.tr=PARTS.map((p,i)=>{const g=pill(svg,p,{fs:13.5,fill:PAPER});S(g,{x:[62,170,290,412,528][i],y:562});return g});
/* step 1: what */
W.p1=panel(svg,40,140,520,230,"What: one line","target",{head:BLUE});
txt(W.p1,62,214,"A chat assistant that answers",{fs:19,wt:700});txt(W.p1,62,242,"staff questions from our own",{fs:19,wt:700});txt(W.p1,62,270,"documents, with sources.",{fs:19,wt:700});
W.wc=txt(W.p1,62,330,"0",{fs:26,wt:700,fill:GOOD});txt(W.p1,100,330,"words (aim for 20 or fewer)",{fs:14,fill:MUTE});
W.p1n=txt(svg,300,410,"Plain words. Say what it is for, not how.",{fs:14,fill:MUTE,a:"middle"});
/* step 2: how */
const BX=[["1 Find","search",["Search our files","for passages","that match the","question."]],["2 Give","package",["Hand the best","passages and the","question to the","model."]],["3 Write","pen-line",["The model writes","an answer and","names the passage","it used."]]];
W.hw=BX.map((b,i)=>{const g=panel(svg,40+i*185,140,150,190,b[0],b[1],{head:i==0?AMBER:i==1?BLUE:GREENBG});b[2].forEach((s,j)=>txt(g,52+i*185,206+j*24,s,{fs:12}));return g});
W.ha=[0,1].map(i=>arrow(svg,193+i*185,235,222+i*185,235));
W.pk=dot(svg,9);
W.hq=pill(svg,"a passage is a short piece of a document",{fs:13,fill:PAPER});S(W.hq,{x:300,y:375});
W.hn=txt(svg,300,425,"Example question: “How many days of leave do I get?”",{fs:13,fill:MUTE,a:"middle"});
W.hn2=pill(svg,"the How is the part that shows understanding",{fs:14,icon:"lightbulb",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.hn2,{x:300,y:480});
/* step 3: with what */
W.t3=panel(svg,40,140,520,290,"With what (examples only)","wrench",{head:AMBER});
const TW=[["Find","a search index over the documents"],["Write","a language model, hosted or self-run"],["Protect","a login, so people see only their files"]];
W.tw=TW.map((r,i)=>{const g=mk("g",{},svg);const y=222+i*68;const p=pill(g,r[0],{fs:15,fill:"#dbe7ff"});S(p,{x:112,y:y});txt(g,176,y+5,r[1],{fs:13.5,wt:600});return g});
W.t3n=txt(svg,300,470,"Name the kind of tool first, then one example.",{fs:14,fill:MUTE,a:"middle"});W.t3n2=txt(svg,300,494,"Product names are examples, not advice.",{fs:13,fill:MUTE,a:"middle"});
/* step 4: why */
W.t4=panel(svg,40,130,520,320,"Why this option","scale",{head:"#e4dcf7"});
W.cA=pill(svg,"Search first",{fs:13,fill:GREENBG,stroke:GOOD,tc:"#2c4a17"});S(W.cA,{x:340,y:215});
W.cB=pill(svg,"Retrain",{fs:13,fill:"#fde9d6",stroke:"#b4561c",tc:"#7a3410"});S(W.cB,{x:486,y:215});
W.cA2=txt(svg,340,194,"CHOSEN",{fs:11.5,fill:GOOD,wt:700,a:"middle"});W.cB2=txt(svg,486,194,"NOT CHOSEN",{fs:11.5,fill:"#b4561c",wt:700,a:"middle"});
const WR=[["A file changes","re-index it","train again"],["Show the source","yes","hard"],["Effort to start","lower","higher"]];
W.wr=WR.map((r,i)=>{const g=mk("g",{},svg);const y=262+i*58;txt(g,60,y,r[0],{fs:13.5,wt:700});mk("rect",{x:278,y:y-22,width:124,height:34,rx:8,fill:GREENBG,stroke:GOOD,"stroke-width":1.4},g);txt(g,340,y,r[1],{fs:13,a:"middle"});mk("rect",{x:424,y:y-22,width:124,height:34,rx:8,fill:"#fde9d6",stroke:"#b4561c","stroke-width":1.4},g);txt(g,486,y,r[2],{fs:13,a:"middle"});return g});
W.t4n=txt(svg,300,490,"Say which option you did not choose, and why.",{fs:14,fill:MUTE,a:"middle",wt:600});W.t4n2=txt(svg,300,514,"General tendencies; your case may differ.",{fs:12.5,fill:MUTE,a:"middle"});
/* step 5: risks */
const RK=[["wrong answers","show sources, test questions"],["old documents","re-index when files change"],["private data leaks","filter by who is asking"],["cost grows","track cost per request"]];
W.rk=RK.map((r,i)=>{const g=mk("g",{},svg);const y=186+i*76;const a=pill(g,r[0],{fs:13.5,icon:"triangle-alert",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD});S(a,{x:40+a.pw/2,y});arrow(g,50+a.pw,y,282,y);const b=pill(g,r[1],{fs:13.5,fill:GREENBG,stroke:GOOD,tc:"#2c4a17"});S(b,{x:292+b.pw/2,y});return g});
W.rkh=txt(svg,50,142,"RISK",{fs:12,fill:MUTE,wt:700});W.rkh2=txt(svg,292,142,"HOW WE LIMIT OR WATCH IT",{fs:12,fill:MUTE,wt:700});
W.rkn=txt(svg,300,510,"Operations means watching it after launch.",{fs:14,fill:MUTE,a:"middle"});
/* step 6: recap */
W.rc=panel(svg,30,130,540,330,"Our answer in five lines","check-check",{head:GREENBG});
const RC=[["What","Chat assistant over our documents"],["How","find passages, give, write with source"],["With what","search index + language model + login"],["Why","search keeps answers fresh; no retraining"],["Risks","wrong answers, old files, leaks, cost"]];
W.rcr=RC.map((r,i)=>{const g=mk("g",{},svg);const y=204+i*50;txt(g,52,y,r[0],{fs:14,wt:700,fill:GOOD});txt(g,160,y,r[1],{fs:12.5});if(i<4)mk("line",{x1:50,y1:y+18,x2:550,y2:y+18,stroke:"#e8dfd2","stroke-width":1.5},g);return g});
W.rcp=pill(svg,"five parts, about a minute spoken",{fs:15,icon:"timer",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.rcp,{x:300,y:502});
hid(W.q,W.weak,W.wx,W.wn,W.wn2,W.wn3,...W.tr,W.p1,W.p1n,...W.hw,...W.ha,W.pk,W.hq,W.hn,W.hn2,W.t3,...W.tw,W.t3n,W.t3n2,W.t4,W.cA,W.cB,W.cA2,W.cB2,...W.wr,W.t4n,W.t4n2,...W.rk,W.rkh,W.rkh2,W.rkn,W.rc,...W.rcr,W.rcp);
}
const lit=(tl,i,at)=>{tl.to(W.tr[i].firstChild,{attr:{fill:"#cfe5b4",stroke:GOOD},duration:.4},at)};
const STEPS=[
tl=>{inn(tl,W.q,.3,{y0:0});inn(tl,W.weak,1.2);inn(tl,W.wx,2.8,{x:300,y0:350});inn(tl,W.wn,3.8);inn(tl,W.wn2,4.1);inn(tl,W.wn3,5.4,{x:300,y0:480})},
tl=>{out(tl,[W.weak,W.wx,W.wn,W.wn2,W.wn3],0,.4);tl.to(W.tr,{autoAlpha:1,duration:.5},.4);tl.to(W.p1,{autoAlpha:1,duration:.5},.8);count(tl,W.wc,0,13,1.8,1.2,v=>Math.round(v));lit(tl,0,3.2);inn(tl,W.p1n,3.4)},
tl=>{out(tl,[W.p1,W.p1n],0,.4);tl.set(W.tr[0].firstChild,{attr:{fill:"#cfe5b4",stroke:GOOD}},0);W.hw.forEach((g,i)=>inn(tl,g,.6+i*.9));W.ha.forEach((a,i)=>tl.to(a,{autoAlpha:1,duration:.4},1.2+i*.9));
tl.set(W.pk,{x:70,y:235,autoAlpha:1},3.6);tl.to(W.pk,{x:300,y:235,duration:.9,ease:"power2.inOut"},3.6);tl.to(W.pk,{x:520,y:235,duration:.9,ease:"power2.inOut"},4.6);tl.to(W.pk,{autoAlpha:0,duration:.2},5.5);
inn(tl,W.hq,3.4,{x:300,y0:375});inn(tl,W.hn,5.3);inn(tl,W.hn2,6.2,{x:300,y0:480});lit(tl,1,6.4)},
tl=>{out(tl,[...W.hw,...W.ha,W.hq,W.hn,W.hn2,W.pk],0,.4);tl.set(W.tr.slice(0,2).map(g=>g.firstChild),{attr:{fill:"#cfe5b4",stroke:GOOD}},0);tl.to(W.t3,{autoAlpha:1,duration:.5},.6);W.tw.forEach((g,i)=>inn(tl,g,1.2+i*.8));inn(tl,W.t3n,4.2);inn(tl,W.t3n2,4.6);lit(tl,2,3.8)},
tl=>{out(tl,[W.t3,...W.tw,W.t3n,W.t3n2],0,.4);tl.set(W.tr.slice(0,3).map(g=>g.firstChild),{attr:{fill:"#cfe5b4",stroke:GOOD}},0);tl.to(W.t4,{autoAlpha:1,duration:.5},.6);inn(tl,W.cA,1.2,{x:340,y0:215});inn(tl,W.cB,1.6,{x:486,y0:215});inn(tl,W.cA2,1.2);inn(tl,W.cB2,1.6);W.wr.forEach((g,i)=>inn(tl,g,2.4+i*.9));inn(tl,W.t4n,5.6);inn(tl,W.t4n2,6.0);lit(tl,3,5.8)},
tl=>{out(tl,[W.t4,W.cA,W.cB,W.cA2,W.cB2,...W.wr,W.t4n,W.t4n2],0,.4);tl.set(W.tr.slice(0,4).map(g=>g.firstChild),{attr:{fill:"#cfe5b4",stroke:GOOD}},0);inn(tl,W.rkh,.6);inn(tl,W.rkh2,.6);W.rk.forEach((g,i)=>inn(tl,g,1.0+i*1.0));inn(tl,W.rkn,5.4);lit(tl,4,5.6)},
tl=>{out(tl,[...W.rk,W.rkh,W.rkh2,W.rkn],0,.4);tl.set(W.tr.map(g=>g.firstChild),{attr:{fill:"#cfe5b4",stroke:GOOD}},0);tl.to(W.rc,{autoAlpha:1,duration:.5},.6);W.rcr.forEach((g,i)=>inn(tl,g,1.2+i*.7));inn(tl,W.rcp,5.2,{x:300,y0:502})}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What goes wrong with a vague answer?",h:"“Use an AI model and a database”",b:`<p>Imagine you are asked to <b>design an assistant that answers staff questions from our own documents</b>. A common first answer is to name a model and a database.</p><p>The listener cannot tell whether you understand how it works. What should you say instead?</p>`,k:"Naming tools is not an answer. Show the steps, the reasons and the limits."},
{t:"What",tag:"STEP 1",q:"What comes first in the answer?",h:"What: one plain line",b:`<p>Open with <b>What</b>: one sentence that says what the system is for, with no jargon.</p><p>Ours is 13 words: a chat assistant that answers staff questions from our own documents, with sources.</p>`,k:"Say what it is for, in one line."},
{t:"How",tag:"STEP 2",q:"How does it actually work?",h:"How: the mechanism, step by step",b:`<p>Now open the box. First <b>find</b> passages (short pieces of a document) that match the question. Then <b>give</b> the best ones, with the question, to the model. Then the model <b>writes</b> the answer and names its source.</p>`,k:"The How shows real understanding. Do not skip it.",f:"Simplified to three steps; real systems add more. This pattern is covered in RAG end to end."},
{t:"With what",tag:"STEP 3",q:"Which tools do the steps use?",h:"With what: a tool for each step",b:`<p>For each step in the How, name the kind of tool: a <b>search index</b> to find passages, a <b>language model</b> to write, a <b>login</b> so people only see their own files.</p><p>Give one example product if asked, but say what it does first.</p>`,k:"Kind of tool first, then one example."},
{t:"Why",tag:"STEP 4",q:"Why this design and not another?",h:"Why: the option you did not choose",b:`<p>Compare with one other way: <b>retraining the model</b> on our documents. When a file changes, search only needs to re-index it, and it can name the source.</p><p>Retraining is slower and harder to trace. Say that trade-off out loud.</p>`,k:"Every choice gives something up. Name it.",f:"These are general tendencies, not rules. Fine-tuning is covered in When to fine-tune."},
{t:"Risks",tag:"STEP 5",q:"What can go wrong after launch?",h:"Risks and operations",b:`<p>List what can fail and how you would limit it: <b>wrong answers</b>, <b>old documents</b>, <b>private data leaking</b> and <b>cost growing</b>.</p><p><b>Operations</b> means how you watch the system once people use it.</p>`,k:"Every design has risks. Name them and your guard for each."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what is the answer to the first question?",h:"Five lines instead of a vague guess",b:`<p>Same question, now answered in five parts: <b>What, How, With what, Why, Risks</b>.</p><p>The listener can check each part, so they can trust the whole. Use the same five parts for any design question.</p>`,k:"What, How, With what, Why, Risks and operations."}];
const LEARN=["Why vague answers fail","What: one line","How: the mechanism","With what: tools","Why: the other option","Risks and operations"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["How: the steps of the mechanism",1,"Right. Explaining the steps shows you understand, not only that you know tool names."],["With what: the list of tools",0,"Not quite. Tool names alone can be memorised; the steps of the How cannot."],["What: the one-line summary",0,"Not quite. The What is short and plain; the How is where understanding shows."]];
