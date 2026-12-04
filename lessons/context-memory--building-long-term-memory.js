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
/* Running example: the Lisbon travel assistant from Memory types. Facts, dates and scores are made up examples. */
function buildWorld(){resetWorld();A=[];L=[];
const CH=[["Hi!",0],["I am vegetarian.",1],["Thanks!",0],["Window seats please.",1],["lol ok",0],["My trip is in June.",1]];
/* 0 problem */
const c0=CARD(30,60,300,300,"One chat transcript","message-square","#e6f1dc");
CH.forEach((r,i)=>ROW(c0,44,130+i*38,272,r[1]?"#fde9d6":"#e8dfd2",r[0],{fs:13}));
const x0=P("save it all",460,150,{fs:14.5,icon:"x",...BADP});
const t0=G();["Every chat added whole:","60 chats x 3,000 tokens","= 180,000 tokens (example)","mostly chatter"].forEach((s,i)=>txt(t0,360,200+i*24,s,{fs:12.5,fill:i?MUTE:TXT,wt:i?500:700}));
const n0=T(300,420,"Saving whole chats is large and noisy, and the facts that");const n0b=T(300,444,"matter are buried. What should we keep instead?");
L[0]=[c0,x0,t0,n0,n0b];
/* 1 extract */
const c1=CARD(20,60,270,300,"Chat","message-square","#e6f1dc");
CH.forEach((r,i)=>{const t=ROW(c1,32,130+i*38,246,r[1]?"#fde9d6":"#e8dfd2",r[0],{fs:13});if(!r[1])t.setAttribute("fill-opacity",.45)});
const a1=R(arrow(svg,292,210,318,210));
const c1b=CARD(320,60,260,300,"Extracted facts","list-checks","#cfe5b4");
["diet: vegetarian","seat: window","trip: June"].forEach((s,i)=>ROW(c1b,334,150+i*60,232,"#e6f1dc",s,{fs:13.5}));
const p1=P("extractor: a model call that lists facts",300,410,{fs:13.5,icon:"brain",...MOD});
const n1=T(300,470,"Only lasting, useful statements are kept. Greetings are dropped.");
L[1]=[c1,a1,c1b,p1,n1];
/* 2 store */
const c2=CARD(30,60,540,260,"Memory store (a database)","database","#cfe5b4");
["user","fact","saved","embedding"].forEach((h,i)=>txt(c2,[46,130,360,450][i],118,h,{fs:12,fill:MUTE,wt:600}));
[["u17","diet: vegetarian","Mar 2","[0.12, ...]"],["u17","seat: window","Mar 2","[0.40, ...]"],["u17","trip: June","Mar 2","[0.07, ...]"]].forEach((r,i)=>{const y=150+i*46;mk("rect",{x:42,y:y-18,width:516,height:34,rx:6,fill:"#e6f1dc","fill-opacity":.9},c2);[46,130,360,450].forEach((x,k)=>txt(c2,x+(k?0:4),y+4,r[k],{fs:13,wt:k===1?700:500}))});
txt(c2,46,300,"values are examples",{fs:12,fill:MUTE});
const p2=P("also store who, when and where it came from",300,375,{fs:13.5,icon:"tag",...PRC});
const n2=T(300,440,"Each fact gets an owner, a date and an embedding, so it can be");const n2b=T(300,464,"found by meaning later (covered in Embedding and Semantic search).");
L[2]=[c2,p2,n2,n2b];
/* 3 retrieve */
const q3=P("Find me a dinner in Lisbon",300,50,{fs:15,icon:"message-square",...INP});
const a3=R(arrow(svg,300,78,300,110));
const c3=CARD(40,115,520,230,"Search memory for this message","search","#dbe7ff");
const SC=[["diet: vegetarian",.82,1],["trip: June",.41,0],["seat: window",.30,0],["budget: mid-range",.55,1]];
SC.forEach((r,i)=>{const y=186+i*42;ROW(c3,56,y,250,r[2]?"#cfe5b4":"#e8dfd2",r[0],{fs:13});BAR(c3,330,y-10,160,14,r[1],r[2]?"#3f7a22":"#bdb3a4");txt(c3,540,y+2,r[1].toFixed(2),{fs:12.5,wt:700,a:"end"})});
const a3b=R(arrow(svg,300,347,300,385));
const p3=P("top 2 facts added to this call's context",300,412,{fs:13.5,icon:"layers",...OK});
const n3=T(300,480,"Retrieval runs every turn and returns only the few facts that");const n3b=T(300,504,"relate to the message. Scores are examples.");
L[3]=[q3,a3,c3,a3b,p3,n3,n3b];
/* 4 update and forget */
const c4=CARD(40,60,520,300,"Facts change over time","refresh-cw","#fde68a");
const o1=ROW(c4,56,140,300,"#e8dfd2","diet: vegetarian",{fs:13.5,fill:MUTE});mk("line",{x1:66,y1:139,x2:230,y2:139,stroke:BAD,"stroke-width":2},c4);
const pp1=P("replaced Sep 9",450,140,{fs:12.5,...BADP});
ROW(c4,56,190,300,"#cfe5b4","diet: eats fish too (Sep 9)",{fs:13.5});
const o2=ROW(c4,56,260,300,"#e8dfd2","trip: June",{fs:13.5,fill:MUTE});mk("line",{x1:66,y1:259,x2:140,y2:259,stroke:BAD,"stroke-width":2},c4);
const pp2=P("expired after trip",450,260,{fs:12.5,...BADP});
txt(c4,56,328,"New statements update old ones. Old, finished facts are removed.",{fs:12.5,fill:MUTE});
const p4=P("keep the date so the newest fact wins",300,410,{fs:13.5,icon:"calendar",...PRC});
const n4=T(300,470,"Without update and forget, memory fills with stale or");const n4b=T(300,494,"conflicting facts and the assistant gets things wrong.");
L[4]=[c4,pp1,pp2,p4,n4,n4b];
/* 5 control and privacy */
const c5=CARD(30,50,300,250,"What I remember about you","user","#e4dcf7");
["diet: eats fish too","seat: window","budget: mid-range"].forEach((s,i)=>{ROW(c5,42,120+i*50,276,"#efe9fb",s,{fs:12.5});});
const b5=G();[0,1,2].forEach(i=>{const e=pill(b5,"x",{fs:12,icon:"trash-2",w:0});S(e,{x:300,y:120+i*50-3})});
const c6=CARD(350,50,225,250,"Rules","shield-check","#cfe5b4");
["Store only what helps","Keep each user separate","No passwords or cards","Delete on request"].forEach((s,i)=>txt(c6,364,120+i*40,s,{fs:12.5,wt:600}));
const n5=T(300,350,"Let people view, correct and delete their memories.");const n5b=T(300,374,"Many privacy laws let people ask for their data to be erased.");
L[5]=[c5,b5,c6,n5,n5b];
/* 6 solved */
const st=G();[["1 extract facts","brain"],["2 store them","database"],["3 retrieve per turn","search"],["4 update and forget","refresh-cw"],["5 user control","user"]].forEach((s,i)=>{const e=pill(st,s[0],{fs:13.5,icon:s[1],...PRC});S(e,{x:150,y:80+i*60})});
const a6=R(arrow(svg,430,158,430,232));
const u6=P("Dinner in Lisbon",430,130,{fs:13,icon:"message-square",...INP});
const r6=P("Seafood, window table",430,260,{fs:13,icon:"circle-check",...OK});
const n6=T(300,420,"Facts from an old chat shaped a new answer: eats fish, likes window");const n6b=T(300,444,"seats. Memory worked because each of the five stages did its job.");
L[6]=[st,a6,u6,r6,n6,n6b];
hid(...A);}
const STEPS=mkSteps(7);
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why not save every chat and reload it?",h:"Whole chats are large and noisy",b:`<p>We want the Lisbon assistant to remember the user. The easy plan is to store each whole chat and paste old chats into new ones.</p><p>That is huge, and the three useful facts sit among greetings and filler.</p>`,k:"Long-term memory should hold facts, not transcripts.",f:"Token counts are examples."},
{t:"Extract",tag:"STEP 1",q:"How do we pull out the facts?",h:"Extract facts with a model",b:`<p>After a chat, a model call reads the conversation and writes down short, lasting facts: diet, seat, trip month. Greetings and filler are skipped.</p><p>This step is called <b>extraction</b>.</p>`,k:"A model turns a chat into a short list of facts."},
{t:"Store",tag:"STEP 2",q:"Where do the facts go?",h:"Save them with who, when and an embedding",b:`<p>Each fact is saved in a database with the user it belongs to, the date, and an <b>embedding</b> (a list of numbers for its meaning).</p><p>The embedding lets us find the fact later by meaning.</p>`,k:"Store facts with an owner, a date and a way to search them."},
{t:"Retrieve",tag:"STEP 3",q:"How do we use them in a new chat?",h:"Retrieve the relevant facts each turn",b:`<p>For each new message, the system searches the memory and ranks facts by how related they are. Only the top few are added to the context.</p><p>Asking for dinner pulls "vegetarian" and "budget", not everything we know.</p>`,k:"Retrieve a few relevant facts per turn instead of loading all.",f:"Scores are examples."},
{t:"Update",tag:"STEP 4",q:"What if the user changes their mind?",h:"Update and forget",b:`<p>On September 9 the user says they eat fish now. The new fact replaces the old one, and the date shows which is newest.</p><p>Facts that no longer apply, like a trip that already happened, are removed.</p>`,k:"Memory needs updating and forgetting, or it goes stale."},
{t:"User control",tag:"STEP 5",q:"Who is in charge of what is remembered?",h:"Let users see and delete",b:`<p>Show people what is stored and let them correct or delete it. Keep each user's memory separate, store only what helps, and never save passwords or card numbers.</p><p>Many privacy laws also let people ask for their data to be erased.</p>`,k:"Memory holds personal data, so users and privacy rules come first.",f:"Legal requirements differ by country; check the rules that apply to you."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how does the whole loop run?",h:"Five stages, one working memory",b:`<p>Extract facts, store them, retrieve the relevant ones each turn, update and forget, and keep users in control.</p><p>Now the new chat gets a seafood place with a window table, with no repeated questions.</p>`,k:"Extract, store, retrieve, update, and let the user control it."}];
const LEARN=["Why whole chats are the wrong unit","How facts are extracted","What is stored with each fact","How retrieval works per turn","Why facts must update and expire","How users stay in control"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Retrieve only the few facts related to the current message",1,"Right. Retrieval keeps the context small and relevant."],["Paste every stored fact into every call",0,"No. That recreates the noise and cost memory should avoid."],["Never delete facts so nothing is lost",0,"No. Stale facts mislead the model, and users may need deletion."]];
