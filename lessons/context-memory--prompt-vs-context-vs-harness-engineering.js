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
/* Running example: a support assistant asked "Where is my order 1042?" Order data and token counts are made up. */
function buildWorld(){resetWorld();A=[];L=[];
/* 0 problem */
const u=P("Where is my order 1042?",300,70,{fs:16,icon:"message-square",...INP});
const a1=R(arrow(svg,300,98,300,200));
const m=P("Model + polished prompt",300,230,{fs:15,icon:"brain",...MOD});
const a2=R(arrow(svg,300,258,300,340));
const r=P("I cannot see any order.",300,370,{fs:15,icon:"x",...BADP});
const n1=T(300,450,"The prompt is well written. The model never saw the order,");const n2=T(300,474,"so it cannot answer. What did we really give it?");
L[0]=[u,a1,m,a2,r,n1,n2];
/* 1 prompt */
const c1=CARD(50,70,500,200,"Prompt: the wording of instructions","message-square",AMBER);
ROW(c1,66,140,468,"#fde9d6","You are a polite support assistant.");
ROW(c1,66,176,468,"#fde9d6","Answer in two short sentences.");
ROW(c1,66,212,468,"#fde9d6","Never promise a date you do not know.");
const g1=P("fixes: tone, format, rules",150,330,{fs:13.5,icon:"check",...OK});
const b1=P("cannot add: the order record",445,330,{fs:13.5,icon:"x",...BADP});
const n3=T(300,410,"Prompt engineering is writing and organising the");const n4=T(300,434,"instructions you give the model. It is one part of the input.");
L[1]=[c1,g1,b1,n3,n4];
/* 2 context */
const c2=CARD(40,50,520,330,"Context: everything the model sees in one call","layers");
const CX=[["Instructions (the prompt)","~120","#fde9d6"],["Tool list: lookup_order","~80","#dbe7ff"],["Order 1042: shipped Tue, due Fri","~60","#cfe5b4"],["Conversation so far","~200","#e8dfd2"],["User question","~10","#fde68a"]];
CX.forEach((r,i)=>{const y=118+i*46;ROW(c2,56,y,488,r[2],r[0],{fs:14});txt(c2,530,y+2,r[1],{fs:13,a:"end",fill:MUTE})});
txt(c2,56,362,"token counts are examples",{fs:12,fill:MUTE});
const ar=P("added by the lookup tool",400,404,{fs:12.5,icon:"arrow-up",...OK});
const ans=P("Order 1042 shipped Tuesday, due Friday.",300,450,{fs:15,icon:"circle-check",...OK});
const n5=T(300,505,"Context engineering is choosing which tokens go in, and which stay out.");
L[2]=[c2,ar,ans,n5];
/* 3 harness */
const us=P("user question",300,48,{fs:13.5,icon:"message-square",...INP});
const hp=CARD(30,90,540,300,"Harness: the code around the model","cog");
const h1=P("1 build the context",170,170,{fs:13,...PRC});
const h2=P("2 call the model",430,170,{fs:13,icon:"brain",...MOD});
const h3=P("3 run the tool it asks for",160,260,{fs:13,icon:"wrench",...PRC});
const h4=P("4 check, retry and log",450,260,{fs:13,icon:"activity",...PRC});
const k1=R(arrow(svg,266,170,350,170)),k2=R(arrow(svg,430,192,250,240)),k3=R(arrow(svg,282,260,340,260));
const hn=txt(hp,56,330,"It decides when the model runs, which tools",{fs:12.5,fill:MUTE});const hn2=txt(hp,56,352,"it may use, and when to stop.",{fs:12.5,fill:MUTE});
const n6=T(300,430,"The harness is ordinary code, not a prompt. How to design one");const n7=T(300,454,"is covered in Harness engineering, later in this course.");
L[3]=[us,hp,h1,h2,k1,h3,k2,h4,k3,n6,n7];
/* 4 nested */
const nest=G();
mk("rect",{x:30,y:60,width:540,height:400,rx:14,fill:BLUE,"fill-opacity":.55,stroke:EDGE,"stroke-width":1.8},nest);txt(nest,48,88,"Harness: runtime around the model",{fs:14,wt:700,fill:"#1e3a8a"});
mk("rect",{x:80,y:112,width:440,height:310,rx:12,fill:"#e6f1dc","fill-opacity":.8,stroke:EDGE,"stroke-width":1.8},nest);txt(nest,98,140,"Context: all tokens the model sees",{fs:14,wt:700,fill:"#2c4a17"});
mk("rect",{x:130,y:164,width:340,height:230,rx:10,fill:AMBER,stroke:EDGE,"stroke-width":1.8},nest);txt(nest,148,192,"Prompt: your instruction wording",{fs:13.5,wt:700,fill:"#7a3410"});
["You are a polite support","assistant. Answer in two","short sentences."].forEach((s,i)=>txt(nest,148,232+i*28,s,{fs:14}));
txt(nest,148,350,"Context adds the order record and chat.",{fs:12,fill:MUTE});txt(nest,148,372,"Harness fetched them and ran the loop.",{fs:12,fill:MUTE});
const n8=T(300,500,"Each layer contains the one inside it. These are informal labels,");const n9=T(300,524,"and people draw the borders a little differently.");
L[4]=[nest,n8,n9];
/* 5 which to fix */
const tb=G();box(tb,40,70,520,330);txt(tb,60,100,"Symptom",{fs:12,fill:MUTE,wt:600});txt(tb,400,100,"Fix first",{fs:12,fill:MUTE,wt:600});
[["Right facts, wrong tone or format","Prompt","#fde9d6"],["Facts missing, stale or too many","Context","#cfe5b4"],["Tool fails, endless loop, no logs","Harness","#dbe7ff"]].forEach((r,i)=>{const y=150+i*80;mk("rect",{x:56,y:y-26,width:488,height:62,rx:8,fill:r[2],"fill-opacity":.85,stroke:EDGE,"stroke-width":1.4},tb);txt(tb,70,y+6,r[0],{fs:13.5,wt:600});txt(tb,400,y+6,r[1],{fs:17,wt:700})});
const n10=T(300,450,"Start with the symptom. Rewording the prompt cannot fix");const n11=T(300,474,"a fact the model was never shown.");
L[5]=[tb,n10,n11];
/* 6 solved */
const u2=P("Where is my order 1042?",300,50,{fs:15,icon:"message-square",...INP});
const q1=P("prompt: polite, two sentences",300,130,{fs:13.5,icon:"message-square",...INP});
const q2=P("context: order 1042 record",300,180,{fs:13.5,icon:"layers",...OK});
const q3=P("harness: lookup tool ran",300,230,{fs:13.5,icon:"cog",...PRC});
const a3=R(arrow(svg,300,252,300,320));
const r2=P("Order 1042 shipped Tuesday and is due Friday.",300,350,{fs:14.5,icon:"circle-check",...OK});
const n12=T(300,430,"Same question, same model. The fix was giving it the order");const n13=T(300,454,"(context) and a loop that fetched it (harness), not more wording.");
L[6]=[u2,q1,q2,q3,a3,r2,n12,n13];
hid(...A);}
const STEPS=mkSteps(7);
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why can a well-written prompt still give a useless answer?",h:"The model never saw the order",b:`<p>A customer asks our support assistant <b>"Where is my order 1042?"</b>. The prompt is polite and clear, yet the reply is "I cannot see any order".</p><p>The model can only use what is in front of it. So what exactly did we put in front of it?</p>`,k:"A model can only answer from what it is shown."},
{t:"Prompt",tag:"STEP 1",q:"What does the prompt control?",h:"Prompt engineering: the wording",b:`<p>The <b>prompt</b> is the instruction text you write: who the assistant is, how to answer, what to avoid.</p><p>Better wording fixes tone, format and rules. It cannot supply a fact that is nowhere in the input.</p>`,k:"Prompt engineering shapes how the model answers, not what it knows."},
{t:"Context",tag:"STEP 2",q:"So what else does the model see?",h:"Context engineering: what is in the window",b:`<p>The <b>context</b> is every token sent to the model in one call: the prompt, tool descriptions, retrieved data, the chat so far and the question.</p><p>Here a tool looked up order 1042 and its record was added. Choosing what goes in, and what stays out, is <b>context engineering</b>.</p>`,k:"Context = everything the model sees. Curate it on purpose.",f:"Token counts are examples."},
{t:"Harness",tag:"STEP 3",q:"Who put the order record there?",h:"Harness engineering: the runtime",b:`<p>The <b>harness</b> is the ordinary program around the model. It builds the context, calls the model, runs the tool the model asks for, then checks, retries and logs.</p><p>Without it, the model would never call the lookup in the first place.</p>`,k:"The harness is code that runs the model in a loop and manages its tools.",f:"Designing a harness is covered in Harness engineering, later in this course."},
{t:"Layers",tag:"STEP 4",q:"How do the three fit together?",h:"Harness holds context, context holds prompt",b:`<p>The harness assembles the context. The prompt is one piece inside that context.</p><p>So the three are layers, from the smallest (wording) to the largest (the whole runtime).</p>`,k:"Prompt inside context inside harness.",f:"These terms are informal. Teams and vendors draw the borders slightly differently."},
{t:"Which to fix",tag:"STEP 5",q:"When something goes wrong, what do I change first?",h:"Match the symptom to the layer",b:`<p>Right facts but the wrong tone? Fix the <b>prompt</b>. Facts missing, stale or buried in noise? Fix the <b>context</b>. Tool errors, endless loops or no logs? Fix the <b>harness</b>.</p><p>Changing the wrong layer wastes days.</p>`,k:"Diagnose the layer before you edit anything."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what fixed order 1042?",h:"All three layers worked together",b:`<p>The prompt set the tone, the harness ran the lookup tool, and the context carried the order record. The model could now answer.</p><p>The next lessons look at the middle layer in detail: how to manage context, memory and long tasks.</p>`,k:"Prompt, context and harness each solve a different failure."}];
const LEARN=["Why a good prompt is not enough","What prompt engineering is","What context is","What a harness is","How the layers nest","How to pick what to fix"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Context engineering: the record was never in the model's input",1,"Right. Wording cannot add a missing fact; the context must carry it."],["Prompt engineering: write a more polite prompt",0,"No. Tone is a prompt matter, but the missing fact is a context matter."],["Nothing: the model is just bad at orders",0,"No. The same model answers once the record is in its context."]];
