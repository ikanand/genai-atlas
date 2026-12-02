/* Running example: support question "Where is my order 1042?" Order data, parcel number and status are examples. */
let A=[];const R=e=>(A.push(e),e);
function buildWorld(){resetWorld();A=[];
const P=(s,x,y,o={})=>{const g=R(pill(svg,s,o));S(g,{x,y});return g};
const T=(x,y,s,fs=13.5,o={})=>R(txt(svg,x,y,s,{fs,a:"middle",fill:MUTE,...o}));
const BADP={fill:AMBER,stroke:BAD,tc:BAD,ic:BAD};
/* step 0: one call, no data */
W.q=P("Where is my order 1042?",300,60,{fs:15,icon:"message-square",fill:AMBER,stroke:"#b4561c"});
W.a1=R(arrow(svg,300,88,300,172));
W.llm=P("LLM, one call",300,200,{fs:16,icon:"brain",fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"});
W.a2=R(arrow(svg,300,228,300,312));
W.guess=P("Your order is on its way.",300,340,{fs:15,icon:"x",...BADP});
W.n1=T(300,410,"With one call the model has no order data,");
W.n2=T(300,434,"so it makes up an answer that sounds right.");
/* history panel */
W.hp=R(panel(svg,30,90,540,340,"History: sent to the model every turn","history"));
const RW=[["user","Where is my order 1042?",AMBER],["model","call lookup_order(1042)",BLUE],["tool","shipped, parcel P-77 (example)","#e6f1dc"],["model","call track_parcel(P-77)",BLUE],["tool","out for delivery today (example)","#e6f1dc"],["model","Your order arrives today.","#cfe5b4"]];
W.rows=RW.map((r,i)=>{const y=140+i*46,g=R(mk("g",{},svg));box(g,46,y,508,38,{flat:1,fill:r[2]});txt(g,60,y+24,r[0],{fs:12,wt:700,fill:MUTE});txt(g,128,y+24,r[1],{fs:13.5,wt:600});return g});
/* loop pills */
const LPD=[["Observe","eye",110],["Decide","brain",300],["Act","wrench",490]];
W.lp=LPD.map(d=>P(d[0],d[2],480,{fs:15,icon:d[1]}));
W.la=[R(arrow(svg,170,480,246,480)),R(arrow(svg,356,480,452,480))];
W.rep=P("repeat until the model answers",300,534,{fs:14,icon:"repeat",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD});
W.stop=P("no tool requested, so the loop stops",300,534,{fs:14,icon:"flag",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});
/* failures */
const FC=[["repeat","Repeats itself","Asks for the same lookup again and again.","Fix: a turn limit, and spot repeated calls"],["wrench","Picks the wrong tool","Calls track_parcel before it has a parcel number.","Fix: clear tool names and descriptions"],["flag","Never decides it is done","Keeps searching for detail nobody needs.","Fix: say in the instructions when to stop"]];
W.fc=FC.map((c,i)=>{const y=100+i*125,g=R(mk("g",{},svg));box(g,40,y,520,105,{flat:1,fill:PAPER,stroke:BAD});const ic=iconEl(c[0],24);ic.setAttribute("x",56);ic.setAttribute("y",y+14);ic.setAttribute("color",BAD);g.appendChild(ic);txt(g,92,y+32,c[1],{fs:16,wt:700});txt(g,56,y+62,c[2],{fs:13.5,fill:MUTE});txt(g,56,y+90,c[3],{fs:13.5,wt:600,fill:GOOD});return g});
W.fn=T(300,490,"Limits are covered in Loop control and limits.",13);
W.res=P("3 model calls and 2 tool runs",300,470,{fs:15,icon:"check",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD});
W.rc=T(300,520,"The model chose each step. Its answer ended the loop.",13.5,{wt:600});
hid(...A);
W.LPX=[110,300,490];
}
const hi=(tl,k,at)=>W.lp.forEach((g,i)=>tl.to(g.querySelector("rect"),{fill:i===k?"#fde68a":PAPER,duration:.3},at));
const ROWS=(tl,from,to,at,gap=1.4)=>{for(let i=from;i<=to;i++)inn(tl,W.rows[i],at+(i-from)*gap)};
const LOOPIN=(tl,at)=>{W.lp.forEach((g,i)=>inn(tl,g,at+i*.3,{x:W.LPX[i],y0:480}));W.la.forEach((a,i)=>tl.to(a,{autoAlpha:1,duration:.3},at+.4+i*.3))};
const STEPS=[
tl=>{inn(tl,W.q,.3,{x:300,y0:60});tl.to(W.a1,{autoAlpha:1,duration:.4},1.0);inn(tl,W.llm,1.4,{x:300,y0:200});tl.to(W.a2,{autoAlpha:1,duration:.4},2.4);inn(tl,W.guess,2.8,{x:300,y0:340});inn(tl,W.n1,4.4);inn(tl,W.n2,5.0)},
tl=>{out(tl,[W.q,W.a1,W.llm,W.a2,W.guess,W.n1,W.n2],0);tl.to(W.hp,{autoAlpha:1,duration:.5},.5);inn(tl,W.rows[0],1.2);LOOPIN(tl,2.4);hi(tl,0,3.6)},
tl=>{hi(tl,1,.4);inn(tl,W.rows[1],.6);hi(tl,2,2.4);inn(tl,W.rows[2],2.8);hi(tl,0,5.0)},
tl=>{hi(tl,1,.4);inn(tl,W.rows[3],.6);hi(tl,2,2.4);inn(tl,W.rows[4],2.8);hi(tl,0,5.0);inn(tl,W.rep,5.4,{x:300,y0:534})},
tl=>{hi(tl,1,.4);inn(tl,W.rows[5],.6);out(tl,[W.rep],2.0);inn(tl,W.stop,2.6,{x:300,y0:534})},
tl=>{out(tl,[W.hp,...W.rows,...W.lp,...W.la,W.rep,W.stop],0);W.fc.forEach((c,i)=>inn(tl,c,.6+i*1.4));inn(tl,W.fn,5.2)},
tl=>{out(tl,[...W.fc,W.fn],0);tl.to(W.hp,{autoAlpha:1,duration:.5},.5);ROWS(tl,0,5,1.0,.7);inn(tl,W.res,5.6,{x:300,y0:470});inn(tl,W.rc,6.4)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why is one model call not enough?",h:"One call cannot look anything up",b:`<p>A customer asks <b>"Where is my order 1042?"</b> One model call only has the question, not the order data.</p><p>It writes an answer that sounds right but is made up.</p>`,k:"To answer from real data, the model must be able to ask for it and then read it."},
{t:"Observe",tag:"STEP 1",q:"What does the model look at each turn?",h:"Observe: read the whole history",b:`<p>The <b>history</b> is the list of every message so far: the question, any tool requests and any tool results.</p><p>On each <b>turn</b> (one model call) the model reads all of it. This is the <b>observe</b> part of the loop.</p>`,k:"The model has no memory of its own. The history is its memory."},
{t:"Decide and act",tag:"STEP 2",q:"What does the model do with what it sees?",h:"Decide, act, and add the result",b:`<p>To <b>decide</b>, the model either writes a final answer or asks for a tool. Here it asks for lookup_order for 1042.</p><p>To <b>act</b>, your code runs the tool and adds the result to the history. Nothing happens inside the model between turns.</p>`,k:"The model only asks. Your code runs the tool and writes the result into the history.",f:"Order data, the parcel number and the status are examples. How a tool request is written is covered in How tool calling works."},
{t:"Go round again",tag:"STEP 3",q:"What if one tool result is not enough?",h:"The new history triggers a new turn",b:`<p>The model now sees the parcel number, so it asks for track_parcel. Your code runs it and adds the result.</p><p>Each lap through observe, decide, act uses a longer history than the last.</p>`,k:"The loop repeats until the model has what it needs."},
{t:"Stop",tag:"STEP 4",q:"When does the loop end?",h:"The stop condition",b:`<p>On this turn the model sees the delivery status and asks for no tool. It writes the final answer instead.</p><p>That is the stop condition: <b>a reply with no tool request ends the loop</b>. Your code should also add a hard limit on turns.</p>`,k:"A reply with no tool request ends the loop. A turn limit is the safety net."},
{t:"Why loops fail",tag:"STEP 5",q:"What can go wrong?",h:"Three common failures",b:`<p>The model may repeat the same call, pick the wrong tool, or never decide it is done.</p><p>Each failure costs more turns, and each turn is a paid model call that gets slower as the history grows.</p>`,k:"Every turn costs time and money, so guard the loop.",f:"Fixes shown are typical ones. Limits are covered in Loop control and limits."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how did order 1042 get answered?",h:"Three model calls, two tool runs",b:`<p>Turn 1 asked for lookup_order, turn 2 asked for track_parcel, and turn 3 answered from real data.</p><p>The same loop works for any task: observe the history, decide, act, repeat until the model answers.</p>`,k:"Observe, decide, act, repeat, stop."}];
const LEARN=["Why one call is not enough","Observe: the history","Decide and act","Repeat and stop","Why loops fail"];
const LMAP=[0,1,2,3,4,5,5];
const MQ=[["It calls the model again with the tool result added to the history",1,"Right. Each lap adds the result and asks the model again."],["The model runs the tool itself, inside the model",0,"No. The model only asks. Your code runs the tool."],["It stops after exactly one tool call",0,"No. It stops when the model replies with no tool request, or at the turn limit."]];
