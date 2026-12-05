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
/* Running example: a travel assistant for a user planning a trip to Lisbon. The user and all facts are made up. */
function buildWorld(){resetWorld();A=[];L=[];
/* 0 problem */
const c0=CARD(25,60,265,230,"Monday chat","message-square","#e6f1dc");
ROW(c0,39,130,237,"#fde9d6","I am vegetarian.",{fs:13});ROW(c0,39,170,237,"#fde9d6","I like window seats.",{fs:13});ROW(c0,39,210,237,"#e8dfd2","Noted. Booking made.",{fs:13});
const c1=CARD(310,60,265,230,"New chat, next week","message-square","#fde9d6");
ROW(c1,324,130,237,"#fde9d6","Book me a dinner.",{fs:13});ROW(c1,324,170,237,"#e8dfd2","Any food preferences?",{fs:13});
const x0=P("asks again",442,235,{fs:13.5,icon:"x",...BADP});
const a0=R(arrow(svg,292,175,308,175));
const n0=T(300,350,"A model keeps nothing between calls: each chat starts empty");const n0b=T(300,374,"(see Stateless calls and conversation history).");
const n0c=T(300,420,"What should an assistant remember, and where?",14,{fill:TXT,wt:700});
L[0]=[c0,c1,a0,x0,n0,n0b,n0c];
/* 1 short-term */
const c2=CARD(50,60,500,200,"Short-term memory: the conversation in the window","message-square","#dbe7ff");
ROW(c2,66,130,468,"#fde9d6","user: I am vegetarian.",{fs:13.5});ROW(c2,66,166,468,"#fde9d6","user: I like window seats.",{fs:13.5});ROW(c2,66,202,468,"#e8dfd2","assistant: Noted. Booking made.",{fs:13.5});
const a2=R(arrow(svg,300,262,300,320));
const x2=P("chat ends: window cleared",300,350,{fs:14.5,icon:"x",...BADP});
const n2=T(300,420,"Short-term memory is the text of the current conversation.");const n2b=T(300,444,"It lasts only as long as the chat, and as long as it fits.");
L[1]=[c2,a2,x2,n2,n2b];
/* 2 long-term */
const m3=P("Monday chat",120,80,{fs:14,icon:"message-square",...INP});
const a3=R(arrow(svg,175,92,250,130));
const c3=CARD(210,110,360,190,"Long-term memory: kept facts","database","#cfe5b4");
ROW(c3,226,180,328,"#e6f1dc","diet: vegetarian",{fs:13.5});ROW(c3,226,218,328,"#e6f1dc","seat: window",{fs:13.5});ROW(c3,226,256,328,"#e6f1dc","budget: mid-range",{fs:13.5});
const a3b=R(arrow(svg,390,302,390,350));
const n3p=P("loaded into every future chat",390,380,{fs:14,icon:"history",...OK});
const n3=T(300,450,"Long-term memory holds facts about the user that survive");const n3b=T(300,474,"after the chat ends. How to build it is the next lesson.");
L[2]=[m3,a3,c3,a3b,n3p,n3,n3b];
/* 3 episodic */
const c4=CARD(40,60,520,280,"Episodic memory: what happened, with dates","calendar","#fde68a");
[["May 3","Booked Hotel A near the river"],["May 5","User said the room was too noisy"],["May 6","Rebooked Hotel B. User was happy"]].forEach((r,i)=>{const y=134+i*56;txt(c4,60,y+2,r[0],{fs:13.5,wt:700,fill:"#7a3410"});mk("circle",{cx:132,cy:y-3,r:6,fill:"#e0b052",stroke:EDGE,"stroke-width":1.4},c4);ROW(c4,148,y,396,"#fff3cf",r[1],{fs:13})});
mk("line",{x1:132,y1:128,x2:132,y2:240,stroke:EDGE,"stroke-width":1.4},c4);
txt(c4,60,312,"Later use: Do not pick a noisy hotel again.",{fs:13.5,wt:700,fill:GOOD});
const n4=T(300,390,"Episodic memory is a record of past events and how they went.");const n4b=T(300,414,"It lets the assistant learn from experience, not only from facts.");
L[3]=[c4,n4,n4b];
/* 4 semantic */
const q5=P("When do museums open?",170,70,{fs:14,icon:"search",...INP});
const c5=CARD(40,110,520,250,"Semantic memory: searchable knowledge","book-open","#dbe7ff");
[["Tram 28 runs through the old town",0],["Most museums close on Mondays",1],["Pastry shops open early",0],["Ticket booths take cards or cash",0]].forEach((r,i)=>ROW(c5,56,178+i*46,488,r[1]?"#cfe5b4":"#e8dfd2",r[0],{fs:13.5}));
const mt=P("best match by meaning",430,70,{fs:13.5,icon:"check",...OK});
const n5=T(300,410,"Semantic memory is general knowledge or documents, found by");const n5b=T(300,434,"meaning (semantic search, covered earlier), not by date or user.");
L[4]=[q5,mt,c5,n5,n5b];
/* 5 compare */
const tb=G();box(tb,30,60,540,330);["Type","Holds","Lasts"].forEach((h,i)=>txt(tb,[48,210,430][i],92,h,{fs:12,fill:MUTE,wt:600}));
[["Short-term","this conversation","one chat","#dbe7ff"],["Long-term","facts about the user","across chats","#cfe5b4"],["Episodic","past events","across chats","#fde68a"],["Semantic","searchable knowledge","until updated","#e4dcf7"]].forEach((r,i)=>{const y=140+i*60;mk("rect",{x:42,y:y-24,width:516,height:50,rx:8,fill:r[3],"fill-opacity":.85,stroke:EDGE,"stroke-width":1.3},tb);txt(tb,56,y+6,r[0],{fs:15,wt:700});txt(tb,210,y+6,r[1],{fs:13.5});txt(tb,430,y+6,r[2],{fs:13.5})});
const n6=T(300,440,"The words come from human psychology. Frameworks use them a");const n6b=T(300,464,"little differently, so check how a given tool defines them.");
L[5]=[tb,n6,n6b];
/* 6 solved */
const u6=P("Book me a dinner in Lisbon.",300,50,{fs:15,icon:"message-square",...INP});
const c6=CARD(40,90,520,260,"Context for this call","layers");
ROW(c6,56,160,488,"#dbe7ff","short-term: this chat so far",{fs:13.5});ROW(c6,56,200,488,"#cfe5b4","long-term: vegetarian, window seat",{fs:13.5});ROW(c6,56,240,488,"#fde68a","episodic: dislikes noisy places",{fs:13.5});ROW(c6,56,280,488,"#e4dcf7","semantic: guide to local restaurants",{fs:13.5});
const a6=R(arrow(svg,300,352,300,400));
const r6=P("A quiet vegetarian place, window table",300,430,{fs:14.5,icon:"circle-check",...OK});
const n7=T(300,500,"All four memories end up as text in the same window.");
L[6]=[u6,c6,a6,r6,n7];
hid(...A);}
const STEPS=mkSteps(7);
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why does the assistant ask the same things again?",h:"A new chat starts empty",b:`<p>On Monday our travel assistant learned that the user is <b>vegetarian</b> and likes <b>window seats</b>. Next week, in a new chat, it asks about food preferences again.</p><p>The model keeps nothing between chats on its own. Whatever it should remember has to be stored and put back in front of it.</p>`,k:"Memory is something we build around the model, not inside it.",f:"The user and all facts in this lesson are made up."},
{t:"Short-term",tag:"STEP 1",q:"What does the assistant remember inside one chat?",h:"Short-term memory: the conversation",b:`<p><b>Short-term memory</b> is the text of the current conversation, kept in the context window and sent again with each message.</p><p>It is lost when the chat ends, and trimmed if it grows too long for the window.</p>`,k:"Short-term memory = this conversation, in the window."},
{t:"Long-term",tag:"STEP 2",q:"How can a fact survive the end of the chat?",h:"Long-term memory: facts kept",b:`<p><b>Long-term memory</b> stores facts about the user in a database, outside the model: "diet: vegetarian", "seat: window".</p><p>At the start of a new chat, the relevant facts are loaded back into the window.</p>`,k:"Long-term memory = facts saved outside the model and reloaded.",f:"How facts are extracted and stored is covered in Building long-term memory."},
{t:"Episodic",tag:"STEP 3",q:"What about things that happened, not just facts?",h:"Episodic memory: past events",b:`<p><b>Episodic memory</b> records events with their time and outcome: booked Hotel A, the room was noisy, rebooked Hotel B.</p><p>The assistant can use it to learn from experience, such as avoiding a noisy hotel next time.</p>`,k:"Episodic memory = what happened and how it went."},
{t:"Semantic",tag:"STEP 4",q:"And knowledge that is not about this user?",h:"Semantic memory: searchable knowledge",b:`<p><b>Semantic memory</b> is general knowledge or documents the assistant can search, such as a Lisbon guide: "most museums close on Mondays".</p><p>It is found by meaning, using the semantic search idea covered earlier.</p>`,k:"Semantic memory = knowledge looked up by meaning."},
{t:"Compare",tag:"STEP 5",q:"How do I tell the four apart?",h:"Four memories, four jobs",b:`<p>Short-term holds this chat. Long-term holds facts about the user. Episodic holds events. Semantic holds searchable knowledge.</p><p>A real assistant often uses several at once.</p>`,k:"Pick the memory by what must be remembered and for how long.",f:"The names are borrowed from human psychology. Different frameworks define them slightly differently; for example, episodic and semantic memory are themselves kinds of long-term memory, and this lesson keeps user facts as a separate box for clarity."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"What happens in the new chat now?",h:"Memories become context",b:`<p>When the user asks for a dinner, the system adds the vegetarian and window-seat facts, the noisy-hotel event and a restaurant guide to the window.</p><p>The assistant answers without asking again. All memory reaches the model as text in the context window.</p>`,k:"Memory types differ in where they live. They all reach the model as context."}];
const LEARN=["Why a new chat starts empty","What short-term memory is","What long-term memory is","What episodic memory is","What semantic memory is","How the four compare"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Long-term memory: store the fact outside the model and reload it",1,"Right. Facts that must outlive a chat live in a store and return as context."],["Short-term memory: it lasts across chats",0,"No. Short-term memory is the current conversation only."],["The model remembers by itself between chats",0,"No. The model keeps nothing between calls."]];
