/* Running example: a support agent that wants to refund order 1042. Amounts and rules are examples. */
let A=[];const R=e=>(A.push(e),e);
function buildWorld(){resetWorld();A=[];
const P=(s,x,y,o={})=>{const g=R(pill(svg,s,o));S(g,{x,y});return g};
const T=(x,y,s,fs=14,o={})=>R(txt(svg,x,y,s,{fs,a:"middle",...o}));
const BADP={fill:AMBER,stroke:BAD,tc:BAD,ic:BAD},OKP={fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD},DK={fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"};
/* step 1 */
W.ag=P("Agent",300,60,{fs:16,icon:"bot",fill:BLUE});
W.a1=R(arrow(svg,300,88,300,142));
W.call=P("refund(order 1042, $250)",300,170,{fs:14,icon:"wrench",fill:AMBER});
W.a2=R(arrow(svg,300,198,300,262));
W.pay=P("Payments system",300,290,{fs:15,icon:"coins",...DK});
W.a3=R(arrow(svg,300,318,300,372,{stroke:BAD}));
W.bad1=P("money sent to the wrong customer",300,400,{fs:14,icon:"x",...BADP});
W.bad2=P("it cannot be undone",300,450,{fs:14,icon:"x",...BADP});
W.n1=T(300,520,"Nobody was asked before the action ran.",14,{fill:MUTE});
/* step 2 */
W.tb=R(panel(svg,40,50,520,370,"Action policy (example)","scale"));
W.th=R(mk("g",{},svg));txt(W.th,60,106,"action",{fs:12,fill:MUTE,wt:600});txt(W.th,290,106,"kind",{fs:12,fill:MUTE,wt:600});txt(W.th,430,106,"rule",{fs:12,fill:MUTE,wt:600});
const RW=[["read order status","read",0],["draft a reply","write draft",0],["send reply to customer","write",1],["refund money","money",1],["delete an account","delete",1]];
W.rw=RW.map((r,i)=>{const g=R(mk("g",{},svg));const y=150+i*54;mk("rect",{x:54,y:y-22,width:492,height:44,rx:8,fill:r[2]?"#fde9d6":"#e6f1dc","fill-opacity":.7},g);txt(g,66,y+5,r[0],{fs:14.5,wt:600});txt(g,290,y+5,r[1],{fs:13,fill:MUTE});const c=pill(g,r[2]?"ask a human":"auto",{fs:13,fill:r[2]?AMBER:"#cfe5b4",stroke:r[2]?"#b4561c":GOOD,tc:r[2]?"#7a3410":"#2c4a17"});S(c,{x:482,y});return g});
W.n2=T(300,462,"The rule lives in your code, not in the model's judgement.",13.5,{fill:MUTE});
W.n3=T(300,488,"Reads are safe to repeat. Writes, money and deletes are hard to undo.",13,{fill:MUTE});
/* step 3: sequence */
const cx=[80,225,375,520],nm=[["Agent","bot",BLUE],["Gate","shield-check",GREENBG],["Human","user",AMBER],["Tool","wrench",BLUE]];
W.col=nm.map((c,i)=>{const g=P(c[0],cx[i],60,{fs:14,icon:c[1],fill:c[2]});return g});
W.ll=cx.map(x=>R(mk("line",{x1:x,y1:90,x2:x,y2:450,stroke:MUTE,"stroke-width":1.5,"stroke-dasharray":"5 5"},svg)));
const MS=[[0,1,150,"call: refund $250",0],[1,2,215,"approve refund?",0],[2,1,280,"approve",1],[1,3,345,"run refund",1],[3,0,410,"result: refunded",1]];
W.ms=MS.map(m=>{const g=R(mk("g",{},svg));const x1=cx[m[0]],x2=cx[m[1]];const d=x2>x1?-1:1;mk("line",{x1,y1:m[2],x2:x2+d*0,y2:m[2],stroke:m[4]?GOOD:"#5c5248","stroke-width":2.2,"marker-end":"url(#ar)"},g);txt(g,m[3]=="run refund"?300:(x1+x2)/2,m[2]-8,m[3],{fs:12,a:"middle",wt:600});return g});
W.n4=T(300,500,"The gate is your code. It stops the call and waits.",13.5,{fill:MUTE});
W.n5=T(300,524,"The model never runs the refund itself.",13.5,{fill:MUTE});
/* step 4: reject */
const bub=(x,y,who,msg,fill,stroke)=>{const g=R(mk("g",{},svg));box(g,x,y,400,70,{fill,stroke});txt(g,x+16,y+24,who,{fs:12,fill:MUTE,wt:600});txt(g,x+16,y+52,msg,{fs:14.5,wt:600});return g};
W.b1=bub(40,60,"Agent","I will refund $250 for order 1042.",BLUE,EDGE);
W.b2=bub(160,150,"Human","Reject: the customer asked for $25.",AMBER,BAD);
W.b3=bub(40,240,"Agent","Understood. Asking again for $25.",BLUE,EDGE);
W.b4=P("Human: approve",300,360,{fs:15,icon:"circle-check",...OKP});
W.b5=P("refund $25 runs",300,415,{fs:15,icon:"wrench",fill:BLUE});
W.n6=T(300,486,"The rejection goes back to the agent as the tool result,",13.5,{fill:MUTE});
W.n7=T(300,510,"so it can change its plan and try again.",13.5,{fill:MUTE});
/* step 5: review queue */
W.q=R(panel(svg,40,50,520,300,"Review queue (example)","list-checks",{head:AMBER}));
const QR=[["Reply: shipping update","no rule fired","sent",0],["Reply: legal threat","sensitive words","queued",1],["Refund $900","over the $100 limit","queued",1],["Answer: store hours","no rule fired","sent",0]];
W.qh=R(mk("g",{},svg));txt(W.qh,56,106,"item",{fs:12,fill:MUTE,wt:600});txt(W.qh,270,106,"why flagged",{fs:12,fill:MUTE,wt:600});txt(W.qh,448,106,"status",{fs:12,fill:MUTE,wt:600});
W.qr=QR.map((r,i)=>{const g=R(mk("g",{},svg));const y=150+i*50;mk("rect",{x:52,y:y-20,width:496,height:40,rx:8,fill:r[3]?"#fde9d6":"#e6f1dc","fill-opacity":.7},g);txt(g,60,y+5,r[0],{fs:13.5,wt:600});txt(g,270,y+5,r[1],{fs:12.5,fill:MUTE});const c=pill(g,r[2],{fs:13,fill:r[3]?AMBER:"#cfe5b4",stroke:r[3]?"#b4561c":GOOD,tc:r[3]?"#7a3410":"#2c4a17"});S(c,{x:505,y});return g});
W.rv=P("Reviewer opens the queue later",300,405,{fs:14,icon:"user",fill:AMBER});
W.n8=T(300,452,"They approve, edit or reject each queued item.",13.5,{fill:MUTE});
W.n9=T(300,478,"Nobody sits and waits, and the sure cases stay fast.",13.5,{fill:MUTE});
W.n10=T(300,504,"Flags come from rules or a checker you write (examples).",12.5,{fill:MUTE});
/* step 6: interrupt and resume */
W.s1=P("Running",90,110,{fs:15,icon:"play",fill:BLUE});W.s2=P("Paused, saved",300,110,{fs:15,icon:"pause",fill:AMBER});W.s3=P("Resumed",510,110,{fs:15,icon:"play",fill:"#cfe5b4",stroke:GOOD});
W.sa=R(arrow(svg,150,110,205,110));W.sb=R(arrow(svg,395,110,450,110));
W.t1=T(90,152,"Tue 10:02",13,{fill:MUTE});W.t1b=T(90,172,"asks for approval",12,{fill:MUTE});W.t3=T(510,152,"Wed 09:15",13,{fill:MUTE});W.t3b=T(510,172,"human approves",12,{fill:MUTE});
W.sc=R(mk("g",{},svg));box(W.sc,150,200,300,150);txt(W.sc,170,228,"Saved checkpoint",{fs:13,fill:MUTE,wt:700});txt(W.sc,170,258,"messages so far",{fs:14,wt:600});txt(W.sc,170,286,"pending: refund $250",{fs:14,wt:600});txt(W.sc,170,314,"step number: 4",{fs:14,wt:600});
W.sd=R(arrow(svg,300,136,300,196,{dash:1}));
W.n11=T(300,402,"While paused, nothing runs. The checkpoint is stored",13.5,{fill:MUTE});
W.n12=T(300,426,"outside the process, so it survives a restart.",13.5,{fill:MUTE});
W.n13=T(300,462,"On resume the agent loads it and continues at step 4.",13.5,{fill:MUTE,wt:700});
/* step 7: recap */
W.r1=P("Agent",90,90,{fs:14,icon:"bot",fill:BLUE});W.r2=P("Gate",230,90,{fs:14,icon:"shield-check",fill:GREENBG});W.r3=P("Human",370,90,{fs:14,icon:"user",fill:AMBER});W.r4=P("Payments",510,90,{fs:14,icon:"coins",...DK});
W.ra=[[120,92,198],[262,92,338],[408,92,478]].map(a=>R(arrow(svg,a[0]+14,90,a[2]-14,90)));
const L=[["1  asks to refund $250",BADP,"x"],["2  human rejects, says $25",{fill:AMBER,stroke:"#b4561c",tc:"#7a3410",ic:"#7a3410"},"corner-down-left"],["3  agent asks again for $25",{fill:BLUE},"bot"],["4  human approves, refund runs",OKP,"circle-check"]];
W.rl=L.map((l,i)=>P(l[0],300,170+i*58,{fs:14,icon:l[2],...l[1]}));
W.rc=P("right amount, right customer, a person decided",300,440,{fs:14,icon:"sparkles",...OKP});
W.n14=T(300,495,"Ask a human only where a mistake is costly,",13.5,{fill:MUTE});W.n15=T(300,519,"so safety does not cost speed everywhere.",13.5,{fill:MUTE});
hid(...A);
}
const STEPS=[
tl=>{inn(tl,W.ag,.3,{y0:60});draw(tl,W.a1,.9,.5);inn(tl,W.call,1.3,{y0:170});draw(tl,W.a2,2,.6);inn(tl,W.pay,2.6,{y0:290});draw(tl,W.a3,3.4,.6);inn(tl,W.bad1,4.1,{y0:400});inn(tl,W.bad2,4.7,{y0:450});inn(tl,W.n1,5.5)},
tl=>{out(tl,[W.ag,W.a1,W.call,W.a2,W.pay,W.a3,W.bad1,W.bad2,W.n1],0,.4);tl.to([W.tb,W.th],{autoAlpha:1,duration:.5},.5);W.rw.forEach((g,i)=>inn(tl,g,1+i*.55));inn(tl,W.n2,4.2);inn(tl,W.n3,4.8)},
tl=>{out(tl,[W.tb,W.th,...W.rw,W.n2,W.n3],0,.4);W.col.forEach((g,i)=>inn(tl,g,.5+i*.12,{y0:60}));tl.to(W.ll,{autoAlpha:1,duration:.4},.9);
[150,215,280,345,410].forEach((y,i)=>{tl.to(W.ms[i],{autoAlpha:1,duration:.5},1.4+i*1.0)});inn(tl,W.n4,6.6);inn(tl,W.n5,7.2)},
tl=>{out(tl,[...W.col,...W.ll,...W.ms,W.n4,W.n5],0,.4);inn(tl,W.b1,.6);inn(tl,W.b2,1.9);inn(tl,W.b3,3.4);inn(tl,W.b4,4.8,{y0:360});inn(tl,W.b5,5.6,{y0:415});inn(tl,W.n6,6.4);inn(tl,W.n7,6.9)},
tl=>{out(tl,[W.b1,W.b2,W.b3,W.b4,W.b5,W.n6,W.n7],0,.4);tl.to([W.q,W.qh],{autoAlpha:1,duration:.5},.5);W.qr.forEach((g,i)=>inn(tl,g,1+i*.5));inn(tl,W.rv,3.5,{y0:405});inn(tl,W.n8,4.3);inn(tl,W.n9,4.9);inn(tl,W.n10,5.5)},
tl=>{out(tl,[W.q,W.qh,...W.qr,W.rv,W.n8,W.n9,W.n10],0,.4);inn(tl,W.s1,.5,{y0:110});draw(tl,W.sa,1,.5);inn(tl,W.s2,1.5,{y0:110});inn(tl,W.t1,1.9);inn(tl,W.t1b,2.1);draw(tl,W.sd,2.6,.5);tl.to(W.sc,{autoAlpha:1,duration:.5},3.1);inn(tl,W.n11,4);inn(tl,W.n12,4.3);draw(tl,W.sb,5,.5);inn(tl,W.s3,5.5,{y0:110});inn(tl,W.t3,5.9);inn(tl,W.t3b,6.1);inn(tl,W.n13,6.8)},
tl=>{out(tl,[W.s1,W.s2,W.s3,W.sa,W.sb,W.sc,W.sd,W.t1,W.t1b,W.t3,W.t3b,W.n11,W.n12,W.n13],0,.4);[W.r1,W.r2,W.r3,W.r4].forEach((g,i)=>inn(tl,g,.5+i*.15,{y0:90}));W.ra.forEach((a,i)=>draw(tl,a,.9+i*.15,.4));W.rl.forEach((g,i)=>inn(tl,g,1.8+i*.9,{y0:170+i*58}));inn(tl,W.rc,5.6,{y0:440});inn(tl,W.n14,6.4);inn(tl,W.n15,6.8)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What goes wrong when an agent acts alone?",h:"The agent refunds the wrong amount",b:`<p>Our support agent decides to call the tool <b>refund(order 1042, $250)</b>. The tool runs at once and the money leaves.</p><p>The amount was wrong and cannot be taken back. Nobody was asked.</p>`,k:"Some actions are too costly to run without a person looking."},
{t:"Policy",tag:"STEP 1",q:"Which actions need a person?",h:"Decide by risk, in code",b:`<p>Sort every tool by what a mistake costs. Reading an order is safe to repeat, so it runs <b>automatically</b>. Sending, refunding and deleting <b>ask a human</b> first.</p><p>This rule is written in your code, so the model cannot talk its way past it.</p>`,k:"Read-only runs free. Writes, money and deletes need approval.",f:"The table is an example policy. Your own limits and tool names will differ."},
{t:"Approval gate",tag:"STEP 2",q:"Where does the check sit?",h:"A gate between the call and the tool",b:`<p>The model returns a tool call, as in the tool calling lesson. Before your code runs it, an <b>approval gate</b> checks the policy and, if needed, asks a human.</p><p>Only after "approve" does the tool run, and its result goes back to the agent.</p>`,k:"An approval gate pauses the tool call until a person says yes."},
{t:"Reject",tag:"STEP 3",q:"What if the human says no?",h:"A rejection is feedback",b:`<p>The human rejects and writes why: the customer asked for $25. That text goes back to the agent in place of the tool result.</p><p>The agent reads it, corrects the amount and asks again. This time the human approves.</p>`,k:"Reject with a reason, and the agent can fix its plan."},
{t:"Review queue",tag:"STEP 4",q:"Must a person watch every run live?",h:"Queue only the uncertain cases",b:`<p>No. Items that trip a rule go into a <b>review queue</b>, a waiting list for people. A reviewer works through it later and can approve, edit or reject.</p><p>Items with no flag go straight out, so most work stays fast.</p>`,k:"Queue the uncertain items. Let the sure ones through.",f:"Flags here come from simple rules. A model's own stated confidence can be unreliable, so prefer rules or a separate checker."},
{t:"Pause and resume",tag:"STEP 5",q:"What if the human answers tomorrow?",h:"Save the state, stop, continue later",b:`<p>When the agent asks, your code <b>interrupts</b> the loop: it saves a <b>checkpoint</b>, a copy of the messages and the pending call, and stops.</p><p>When the human answers, the agent loads the checkpoint and <b>resumes</b> at the same step.</p>`,k:"Interrupt and resume turn an hours-long wait into saved data, not a running process.",f:"Many agent frameworks offer this as a built-in feature. The times shown are examples."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what happens to the $250 refund now?",h:"The right refund, with a person's decision",b:`<p>The same agent asks for $250. The gate holds the call, the human rejects it, the agent asks for $25 and the human approves.</p><p>Only the risky step waited for a person. Everything else ran by itself.</p>`,k:"Put humans where mistakes are costly, and nowhere else."}];
const LEARN=["Why risky actions need approval","How to choose which actions ask","Where the approval gate sits","How rejection feedback works","What a review queue is","How interrupt and resume works"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Put approval only on actions that are costly or hard to undo",1,"Right. Reads run free; money, sends and deletes ask."],["Ask a human before every single tool call",0,"No. That makes the agent slow and people stop reading the prompts."],["Let the model decide on its own whether to ask",0,"No. The rule should live in code, so the model cannot skip it."]];
