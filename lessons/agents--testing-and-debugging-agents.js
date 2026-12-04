let A=[],G=[];const R=e=>(A.push(e),e);
const P=(s,x,y,o={})=>{const g=R(pill(svg,s,o));S(g,{x,y});g._x=x;g._y=y;return g};
const T=(x,y,s,fs=13.5,o={})=>R(txt(svg,x,y,s,{fs,a:"middle",fill:MUTE,...o}));
const IC=(n,x,y,sz=20,c)=>{const e=iconEl(n,sz);e.setAttribute("x",x);e.setAttribute("y",y);e.setAttribute("color",c||TXT);svg.appendChild(e);return R(e)};
const AR=(x1,y1,x2,y2,o)=>R(arrow(svg,x1,y1,x2,y2,o));
const BX=(x,y,w,h,o={})=>R(box(svg,x,y,w,h,{flat:1,...o}));
const IN=(tl,e,at,d)=>inn(tl,e,at,{x:e._x||0,y0:e._y||0,d});
const MK=(G,X={})=>G.map((g,i)=>tl=>{const p=i?G[i-1]:[];const gone=p.filter(e=>!g.some(a=>a[0]===e[0])).map(a=>a[0]);if(gone.length)out(tl,gone,0,.4);g.forEach(a=>{if(a[2]!=='x'&&!p.some(b=>b[0]===a[0]))IN(tl,a[0],.6+a[1])});if(X[i])X[i](tl)});
const DK={fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"},AM={fill:AMBER,stroke:"#b4561c"},BL={fill:BLUE,stroke:EDGE},OK={fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD},NO={fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD};
const LZ=(n,X)=>Array.from({length:n},(_,i)=>tl=>MK(G,X||{})[i](tl));
const ROW=(x,y,w,h,label,num,o={})=>{const g=R(mk("g",{},svg));box(g,x,y,w,h,{flat:1,fill:o.fill||PAPER,stroke:o.stroke||EDGE});if(num!=null){mk("circle",{cx:x+24,cy:y+h/2,r:13,fill:o.nf||"#e8dfd2",stroke:EDGE,"stroke-width":1.5},g);txt(g,x+24,y+h/2+5,String(num),{fs:13,wt:700,a:"middle"})}g.t=txt(g,x+(num!=null?50:16),y+h/2+5,label,{fs:o.fs||14,wt:600,fill:o.tc||TXT});return g};
/* Running example: a refund agent that sometimes refunds twice. Runs, timings and pass counts are examples. */
function buildWorld(){resetWorld();A=[];G=[];
/* 0 */
const h0=P("Customer report: I got two refunds",300,45,{fs:13.5,icon:"mail",...AM});
const r0=[["Monday's run","one refund",OK],["Tuesday's run","two refunds",NO]].map((r,i)=>{const g=ROW(50,95+i*62,500,50,r[0],null,{fill:r[2].fill,stroke:r[2].stroke,fs:14});txt(g,534,95+i*62+30,r[1],{fs:13,a:"end",fill:r[2].tc||"#2c4a17",wt:700});return g});
const p0=R(panel(svg,50,240,500,120,"What the log shows","file-text"));
const l0=R(txt(svg,76,305,"Final reply: Your refund is on its way.",{fs:14,wt:600}));
const l1=R(txt(svg,76,333,"Nothing about the steps in between.",{fs:13,fill:MUTE}));
const n01=T(300,410,"The agent chose its own steps, so the code has no fixed path to read.",13.5,{wt:600,fill:TXT});
const n02=T(300,436,"The last message looks fine. The mistake happened earlier.");
const n03=T(300,460,"We need to see inside the run, and to test it.");
G[0]=[[h0,0],...r0.map((r,i)=>[r,.8+i*.8]),[p0,3],[l0,3.6],[l1,4.2],[n01,5.4],[n02,6],[n03,6.6]];
/* 1 tracing */
const h1=P("Tracing: record every step",300,45,{fs:13.5,icon:"activity",...BL});
const p1=R(panel(svg,30,85,540,310,"Trace of Tuesday's run (example)","activity"));
const tr=[["model","decide next step","1.2 s"],["tool","lookup_order(1042)","0.3 s"],["model","decide next step","1.1 s"],["tool","issue_refund(1042)","0.4 s"],["tool","issue_refund(1042)","0.4 s"],["model","write the reply","0.9 s"]];
const t1=tr.map((r,i)=>{const g=R(mk("g",{},svg));const y=152+i*38;const bad=i===4;box(g,44,y-20,512,32,{flat:1,fill:bad?"#fde9d6":"transparent",stroke:bad?BAD:"transparent",sw:1.4});txt(g,58,y,String(i+1),{fs:13,wt:700,fill:MUTE});const k=mk("rect",{x:84,y:y-14,width:58,height:22,rx:6,fill:r[0]==="model"?"#dbe7ff":"#fff1d6",stroke:EDGE,"stroke-width":1.2},g);txt(g,113,y+2,r[0],{fs:12.5,wt:700,a:"middle"});txt(g,160,y+1,r[1],{fs:13.5,wt:600,fill:bad?BAD:TXT});txt(g,540,y+1,r[2],{fs:13,a:"end",fill:MUTE,wt:600});return g});
const sm=R(txt(svg,540,385,"total 4.3 s",{fs:13,a:"end",wt:700}));
const n11=T(300,435,"A trace lists each model call and tool call, in order.",14,{wt:600,fill:TXT});
const n12=T(300,461,"Now the fault is visible: issue_refund ran twice.");
const n13=T(300,485,"Tracing tools are covered in Tracing. Times are examples.",12.5);
G[1]=[[h1,0],[p1,.6],...t1.map((t,i)=>[t,1.2+i*.6]),[sm,5],[n11,5.8],[n12,6.4],[n13,7]];
/* 2 eval set */
const h2=P("A task set with expected outcomes (example)",300,45,{fs:13.5,icon:"list-checks",...BL});
const p2=R(panel(svg,30,85,540,290,"Task set","gauge"));
const hd=[R(txt(svg,50,142,"task",{fs:12.5,fill:MUTE,wt:700})),R(txt(svg,290,142,"expected",{fs:12.5,fill:MUTE,wt:700}))];
const ts=[["Duplicate charge","refund one charge",0],["Single charge, wants refund","no refund, explain",1],["Order not found","ask for order number",1],["No details given","ask for details",1]];
const t2=ts.map((t,i)=>{const g=R(mk("g",{},svg));const y=190+i*46;txt(g,50,y,t[0],{fs:13,wt:600});txt(g,290,y,t[1],{fs:13,wt:600,fill:MUTE});const p=pill(g,t[2]?"pass":"fail",{fs:12,icon:t[2]?"check":"x",...(t[2]?OK:NO)});S(p,{x:520,y:y-4});return g});
const n21=T(300,425,"A task set is a list of example tasks and what should happen.",14,{wt:600,fill:TXT});
const n22=T(300,451,"Run the agent on all of them: 3 of 4 pass, and the failure is known.");
const n23=T(300,475,"Building good sets is covered in Golden datasets.",12.5);
G[2]=[[h2,0],[p2,.6],...hd.map((h,i)=>[h,1]),...t2.map((t,i)=>[t,1.6+i*.8]),[n21,5.4],[n22,6],[n23,6.6]];
/* 3 repeat */
const h3=P("Same task, five runs (example)",300,45,{fs:13.5,icon:"repeat",...BL});
const sq=[1,1,0,1,1].map((ok,i)=>{const g=R(mk("g",{},svg));const x=50+i*105;box(g,x,100,90,90,{flat:1,fill:ok?"#e6f1dc":"#fde9d6",stroke:ok?GOOD:BAD});txt(g,x+45,130,"run "+(i+1),{fs:13,a:"middle",wt:700});const p=pill(g,ok?"pass":"fail",{fs:12,icon:ok?"check":"x",...(ok?OK:NO)});S(p,{x:x+45,y:164});return g});
const pr=R(mk("g",{},svg));txt(pr,50,245,"Pass rate",{fs:14,wt:700});mk("rect",{x:50,y:256,width:500,height:30,rx:8,fill:PAPER,stroke:EDGE,"stroke-width":1.4},pr);mk("rect",{x:50,y:256,width:400,height:30,rx:8,fill:"#e6f1dc",stroke:GOOD,"stroke-width":1.6},pr);txt(pr,62,276,"4 of 5 runs passed = 80%",{fs:12.5,wt:600});
const n31=T(300,335,"A model's output varies, so one pass proves little.",14,{wt:600,fill:TXT});
const n32=T(300,361,"Run each task several times and count how often it passes.");
const n33=T(300,385,"tau-bench measures this with a metric called pass^k.",12.5);
G[3]=[[h3,0],...sq.map((s,i)=>[s,.8+i*.7]),[pr,4.6],[n31,5.6],[n32,6.2],[n33,6.8]];
/* 4 replay */
const h4=P("Replay the failing run",300,45,{fs:13.5,icon:"play",...BL});
const ch=[["user message","message-square",110],["tool results","database",300],["prompt v1","file-text",490]].map(c=>P(c[0],c[2],110,{fs:12.5,icon:c[1],fill:PAPER,stroke:EDGE}));
const ca=ch.map(c=>AR(300+(c._x-300)*.4,134,300+(c._x-300)*.3,188));
const rp=P("Replay with prompt v2",300,215,{fs:13.5,icon:"play",...DK});
const a4=AR(300,240,300,290);
const rs=P("This time: one refund",300,315,{fs:13.5,icon:"check",...OK});
const a5=AR(300,340,300,372);
const ad=P("Add this case to the task set",300,397,{fs:13.5,icon:"plus",...AM});
const n41=T(300,455,"Saved inputs and tool results let you run the same case again.",14,{wt:600,fill:TXT});
const n42=T(300,481,"Change one thing, replay, and see if the failure is gone.");
G[4]=[[h4,0],...ch.map((c,i)=>[c,.8+i*.4]),...ca.map((a,i)=>[a,2+i*.2]),[rp,2.6],[a4,3.6],[rs,4],[a5,5],[ad,5.4],[n41,6.4],[n42,7]];
/* 5 solved */
const h5=P("The double refund, fixed",300,45,{fs:13.5,icon:"circle-check",...OK});
const sv=[["Found","trace shows issue_refund ran twice",NO],["Fixed","check refund status before refunding",BL],["Kept","case added to the task set",OK]].map((r,i)=>{const g=ROW(50,90+i*62,500,50,r[0],null,{fill:r[2].fill,stroke:r[2].stroke,fs:14});txt(g,534,90+i*62+30,r[1],{fs:12.5,a:"end",fill:MUTE,wt:600});return g});
const bs=[["Before the fix",4,"#fde9d6",BAD,"4 of 5 runs passed"],["After the fix",5,"#e6f1dc",GOOD,"5 of 5 runs passed"]].map((b,i)=>{const g=R(mk("g",{},svg));const y=300+i*62;txt(g,50,y,b[0],{fs:13.5,wt:700});mk("rect",{x:50,y:y+10,width:500,height:30,rx:8,fill:PAPER,stroke:EDGE,"stroke-width":1.4},g);mk("rect",{x:50,y:y+10,width:100*b[1],height:30,rx:8,fill:b[2],stroke:b[3],"stroke-width":1.6},g);txt(g,62,y+30,b[4],{fs:12.5,wt:600});return g});
const n51=T(300,450,"Trace, test, replay, fix, and keep the test.",14,{wt:600,fill:TXT});
const n52=T(300,476,"Five runs is a small sample; use more in real checks.",12.5);
G[5]=[[h5,0],...sv.map((s,i)=>[s,.8+i*.8]),...bs.map((b,i)=>[b,3.4+i*1]),[n51,5.8],[n52,6.4]];
hid(...A);}
const STEPS=LZ(6);
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"How do you debug an agent that sometimes goes wrong?",h:"Two refunds, no clue why",b:`<p>A customer reports two refunds. Monday's run refunded once, Tuesday's twice, and the log shows only the final reply.</p><p>The agent picked its own steps, so there is no fixed path to read.</p>`,k:"With only the final output, you cannot see where a run went wrong."},
{t:"Tracing",tag:"STEP 1",q:"How do we see inside a run?",h:"Trace every step",b:`<p>A <b>trace</b> records each model call and each tool call in order, with its input, output and time.</p><p>Tuesday's trace shows issue_refund ran twice. That is the bug.</p>`,k:"Trace: a step-by-step record of one run.",f:"Times are examples."},
{t:"Task set",tag:"STEP 2",q:"How do we catch it before customers do?",h:"A task set",b:`<p>Write a list of example tasks and what should happen in each. Run the agent on all of them.</p><p>Here 3 of 4 pass, and the failing task is the duplicate charge.</p>`,k:"Task set: example tasks with expected outcomes.",f:"The four tasks are examples."},
{t:"Repeat runs",tag:"STEP 3",q:"Is one pass enough?",h:"Run each task several times",b:`<p>A model's output varies. The same task passed four times and failed once.</p><p>So run each task several times and count the pass rate.</p>`,k:"Reliability means passing repeatedly, not once.",f:"The five runs are an example. The tau-bench paper defines pass^k for this."},
{t:"Replay",tag:"STEP 4",q:"How do we test a fix?",h:"Replay the failure",b:`<p>Keep the failing run's inputs and tool results. Replay it with a changed prompt and see whether it now refunds once.</p><p>Then add the case to the task set so it stays fixed.</p>`,k:"Replay a saved failure to test a change on the exact case."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what happened to the double refund?",h:"Found, fixed, kept",b:`<p>The trace showed the duplicate call. We changed the agent to check refund status first, and the task now passes in all five runs.</p><p>The case stays in the task set to catch it if it returns.</p>`,k:"Trace to find it, tests to catch it, replay to fix it.",f:"Pass counts are examples."}];
const LEARN=["Why agent bugs hide","Tracing","Task sets","Repeat runs","Replay"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["Look at the trace of the failing run, then add the case to the task set",1,"Right. Trace to find it and test to keep it fixed."],["Read only the final reply",0,"No. The mistake happened in a step before it."],["Run it once and assume it is fine",0,"No. Outputs vary, so repeat runs."]];
