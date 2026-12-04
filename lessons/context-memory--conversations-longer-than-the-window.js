let A=[];const R=e=>(A.push(e),e);
const P=(s,x,y,o={})=>{const g=R(pill(svg,s,o));S(g,{x,y});g._p=[x,y];return g};
const T=(x,y,s,fs=13.5,o={})=>R(txt(svg,x,y,s,{fs,a:"middle",fill:MUTE,...o}));
const G=()=>R(mk("g",{},svg));
const CARD=(x,y,w,h,title,icon,head)=>{const g=G();panel(g,x,y,w,h,title,icon,head?{head}:{});return g};
const ROW=(g,x,y,w,fill,s,o={})=>{mk("rect",{x,y:y-16,width:w,height:26,rx:6,fill,"fill-opacity":.9},g);return txt(g,x+10,y+2,s,{fs:13,wt:600,...o})};
const BAR=(g,x,y,w,h,frac,col)=>{mk("rect",{x,y,width:w,height:h,rx:5,fill:"#e8dfd2",stroke:EDGE,"stroke-width":1.2},g);return mk("rect",{x,y,width:Math.max(0,w*frac),height:h,rx:5,fill:col},g)};
const SH=(tl,l,at=.4,gap=.3)=>l.forEach((e,i)=>inn(tl,e,at+i*gap,{x:e._p?e._p[0]:0,y0:e._p?e._p[1]:0}));
const OK={fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD},BADP={fill:AMBER,stroke:BAD,tc:BAD,ic:BAD},MOD={fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"},INP={fill:AMBER,stroke:"#b4561c",tc:"#7a3410",ic:"#7a3410"},PRC={fill:BLUE,stroke:"#2f4f9e",tc:"#1e3a8a",ic:"#1e3a8a"};
let L=[];const EX={};
const mkSteps=n=>Array.from({length:n},(_,i)=>tl=>{if(i)out(tl,L[i-1],0,.4);SH(tl,L[i],i?.5:.3,.35);if(EX[i])EX[i](tl)});
/* Running example: a 60-turn support chat about a broken laptop. In turn 3 the user says "X-200, bought in March". Window size and token counts are examples. */
const GR=(g,x0,y0,fn)=>{for(let i=0;i<60;i++){const r=Math.floor(i/20),c=i%20,f=fn(i);if(!f)continue;mk("rect",{x:x0+c*26,y:y0+r*30,width:22,height:22,rx:4,fill:f[0],"fill-opacity":f[1],stroke:f[2]||EDGE,"stroke-width":1.2,"stroke-dasharray":f[3]||""},g)}};
const KEY=(i)=>i===2;
function buildWorld(){resetWorld();A=[];L=[];
/* 0 problem */
const t0=T(300,58,"60 turns so far. The window holds the last 20 (example).",13,{wt:600});
const g0=G();GR(g0,40,76,i=>KEY(i)?["#e0b052",1]:i>=40?["#cfe5b4",1]:["#e8dfd2",.6]);
const k0=P("turn 3: laptop X-200, bought in March",300,230,{fs:13.5,icon:"laptop",...INP});
const q0=P("Which laptop model did I say?",300,300,{fs:14.5,icon:"message-square",...INP});
const r0=P("I do not know.",300,360,{fs:14.5,icon:"x",...BADP});
const n0=T(300,430,"The grey turns no longer fit, so the model cannot see turn 3.");const n0b=T(300,454,"How do we keep long chats useful?");
L[0]=[t0,g0,k0,q0,r0,n0,n0b];
/* 1 trimming */
const t1=T(300,58,"Trimming: drop the oldest turns, keep the latest 20",13,{wt:600});
const g1=G();GR(g1,40,76,i=>i>=40?["#cfe5b4",1]:KEY(i)?["#fde9d6",.6,BAD,"3 2"]:null);
mk("line",{x1:40,y1:112,x2:556,y2:112,stroke:BAD,"stroke-width":0},g1);
const d1=P("dropped: turns 1 to 40",300,196,{fs:13.5,icon:"trash-2",...BADP});
const k1=P("kept: pinned instructions",150,250,{fs:13,icon:"pin",...OK});const k1b=P("kept: latest 20 turns",440,250,{fs:13,icon:"check",...OK});
const x1=P("turn 3 is gone: model name lost",300,310,{fs:13.5,icon:"x",...BADP});
const n1=T(300,390,"Simple and free: no extra model call. But anything said early,");const n1b=T(300,414,"such as the laptop model, is lost for good.");
L[1]=[t1,g1,d1,k1,k1b,x1,n1,n1b];
/* 2 summary */
const t2=T(300,58,"Summary: replace old turns with a short note",13,{wt:600});
const g2=G();mk("rect",{x:40,y:76,width:516,height:52,rx:8,fill:"#fff3cf",stroke:EDGE,"stroke-width":1.6},g2);
txt(g2,52,98,"Summary of turns 1 to 40 (about 300 tokens, example)",{fs:12.5,wt:700});txt(g2,52,118,"Laptop X-200, bought in March, will not start. Tried charger.",{fs:12});
GR(g2,40,80,i=>i>=40?["#cfe5b4",1]:null);
const p2=P("a model call writes the summary",300,230,{fs:13.5,icon:"brain",...MOD});
const k2=P("keeps the gist of all 40 turns",300,290,{fs:13.5,icon:"check",...OK});
const x2=P("but details can be lost or changed",300,340,{fs:13.5,icon:"triangle-alert",...BADP});
const n2=T(300,410,"40 turns shrink to a short paragraph. The summary is written");const n2b=T(300,434,"by a model, so it can leave out or distort a detail.");
L[2]=[t2,g2,p2,k2,x2,n2,n2b];
/* 3 retrieval */
const q3=P("Which laptop model did I say?",300,50,{fs:14.5,icon:"message-square",...INP});
const a3=R(arrow(svg,300,78,300,108));
const c3=CARD(40,112,520,200,"Old turns, searchable","database","#dbe7ff");
[["turn 3: X-200, bought in March",.86,1],["turn 9: tried a different charger",.22,0],["turn 17: battery at 40 percent",.18,0]].forEach((r,i)=>{const y=182+i*46;ROW(c3,56,y,300,r[2]?"#cfe5b4":"#e8dfd2",r[0],{fs:12.5});BAR(c3,376,y-10,110,14,r[1],r[2]?"#3f7a22":"#bdb3a4");txt(c3,540,y+2,r[1].toFixed(2),{fs:12.5,wt:700,a:"end"})});
const a3b=R(arrow(svg,300,314,300,350));
const p3=P("matching turn is added to the window",300,378,{fs:13.5,icon:"layers",...OK});
const n3=T(300,440,"All turns sit in an index (see Semantic search). Each new");const n3b=T(300,464,"question fetches the few old turns it needs. Scores are examples.");
L[3]=[q3,a3,c3,a3b,p3,n3,n3b];
/* 4 compare */
const tb=G();box(tb,30,60,540,300);["Method","Keeps","Risk"].forEach((h,i)=>txt(tb,[46,170,360][i],92,h,{fs:12,fill:MUTE,wt:600}));
[["Trim","latest turns only","old facts are lost","#fde9d6"],["Summarise","gist of all turns","details can be lost","#fff3cf"],["Retrieve","exact old turns","may miss the right one","#dbe7ff"]].forEach((r,i)=>{const y=145+i*70;mk("rect",{x:42,y:y-30,width:516,height:58,rx:8,fill:r[3],"fill-opacity":.9,stroke:EDGE,"stroke-width":1.3},tb);txt(tb,56,y+4,r[0],{fs:15,wt:700});txt(tb,170,y+4,r[1],{fs:12.5});txt(tb,360,y+4,r[2],{fs:12.5})});
const n4=T(300,410,"Trimming costs nothing, summaries cost a model call, retrieval");const n4b=T(300,434,"needs an index and a search. Many systems combine all three.");
L[4]=[tb,n4,n4b];
/* 5 solved */
const w5=G();txt(w5,50,60,"The window for this call (example tokens)",{fs:12.5,fill:MUTE,wt:600});
const SG=[["Instructions","1,000","#fde9d6",1000],["Summary of turns 1-40","300","#fff3cf",300],["Retrieved: turn 3","200","#cfe5b4",200],["Latest 20 turns","6,000","#e8dfd2",6000]];
let x=50;SG.forEach((s,i)=>{const w=Math.max(s[3]/7500*500,14);mk("rect",{x,y:76,width:w,height:34,fill:s[2],stroke:EDGE,"stroke-width":1.5},w5);x+=w;const y=160+i*30;mk("rect",{x:60,y:y-12,width:14,height:14,fill:s[2],stroke:EDGE,"stroke-width":1.3},w5);txt(w5,86,y,s[0],{fs:13.5,wt:600});txt(w5,540,y,s[1],{fs:13.5,wt:700,a:"end"})});
txt(w5,540,300,"total 7,500 tokens",{fs:13.5,wt:700,a:"end",fill:GOOD});
const q5=P("Which laptop model did I say?",300,350,{fs:14.5,icon:"message-square",...INP});
const r5=P("You said X-200, bought in March.",300,410,{fs:14.5,icon:"circle-check",...OK});
const n5=T(300,480,"Pinned instructions, a summary, retrieved turns and recent turns");const n5b=T(300,504,"together keep the whole chat useful inside a small window.");
L[5]=[w5,q5,r5,n5,n5b];
hid(...A);}
const STEPS=mkSteps(6);
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What happens when a chat grows past the window?",h:"Early turns fall out of view",b:`<p>A support chat about a broken laptop reaches 60 turns, but our example window holds only the last 20. In turn 3 the user said "X-200, bought in March".</p><p>Now they ask "Which laptop model did I say?" and the model cannot see turn 3.</p>`,k:"A model sees only what fits. Older turns need a plan.",f:"Window size and token counts are examples."},
{t:"Trimming",tag:"STEP 1",q:"What is the simplest fix?",h:"Trim: drop the oldest turns",b:`<p><b>Trimming</b> keeps only the latest turns and drops the rest. The instructions stay pinned, so they are never cut.</p><p>It is free and fast, but the laptop model is lost for good.</p>`,k:"Trimming is simple but forgets early facts."},
{t:"Summaries",tag:"STEP 2",q:"Can we keep the gist of the old turns?",h:"Summarise the old turns",b:`<p>A model call writes a short <b>summary</b> of turns 1 to 40: which laptop, what is wrong, what was tried. The summary replaces those turns in the window.</p><p>The gist survives, but the summary is written by a model, so a detail can be left out or changed.</p>`,k:"A summary trades detail for space.",f:"The next lesson, Compaction, covers summarising in agents."},
{t:"Retrieval",tag:"STEP 3",q:"How do we get one exact old detail back?",h:"Retrieve only the relevant old turns",b:`<p>Keep every old turn in a searchable index. For each new question, search it and add the best matching turns to the window.</p><p>The question about the laptop finds turn 3, word for word.</p>`,k:"Retrieval brings back exact old turns, only when needed.",f:"Scores are examples."},
{t:"Compare",tag:"STEP 4",q:"Which one should I use?",h:"Each method has a different weakness",b:`<p>Trimming loses old facts. Summaries lose detail. Retrieval can miss the right turn if the search is poor.</p><p>Cost differs too: nothing, one model call, or an index plus a search.</p>`,k:"Choose by what you can afford to forget."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"What does the window look like now?",h:"Combine them",b:`<p>Many systems pin the instructions, add a summary of old turns, retrieve any exact turns the question needs, and keep the latest turns as they are.</p><p>Now the model answers "X-200, bought in March" from a window of only 7,500 tokens.</p>`,k:"Pin, summarise, retrieve, keep recent: together they cover a long chat.",f:"Numbers are examples."}];
const LEARN=["Why long chats lose early turns","How trimming works","How a summary works","How retrieval of old turns works","How the methods compare"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["Retrieve the matching old turn from an index and add it to the window",1,"Right. Retrieval brings back the exact detail only when it is needed."],["Trim the chat to the last 20 turns",0,"No. Trimming is what lost turn 3 in the first place."],["Always send all 60 turns",0,"No. They may not fit, and they cost more on every call."]];
