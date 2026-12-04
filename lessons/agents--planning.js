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
/* Running example: "Move my delivery to Friday and send me a confirmation." Steps, slots and results are examples. */
function buildWorld(){resetWorld();A=[];G=[];
const ask=(y)=>P("Task: move my delivery to Friday, then confirm by email",300,y,{fs:12.5,icon:"mail",...AM});
/* 0 */
const a0=ask(55);
const wd=[["look up the order","ok",PAPER,EDGE],["check the status page","not needed",AMBER,"#b4561c"],["look up the order again","repeated","#fde9d6",BAD],["reset password","unrelated","#fde9d6",BAD]];
const r0=wd.map((w,i)=>{const g=ROW(60,105+i*56,480,44,w[0],i+1,{fill:w[2],stroke:w[3]});const t=txt(g,524,105+i*56+27,w[1],{fs:12.5,fill:w[3]===EDGE?GOOD:BAD,a:"end",wt:700});return g});
const n01=T(300,370,"With no plan, the agent picks one step at a time.",14,{wt:600,fill:TXT});
const n02=T(300,396,"It can drift, repeat itself or forget part of the task.");
const n03=T(300,420,"Here the confirmation email is never sent. Example run.");
G[0]=[[a0,0],...r0.map((r,i)=>[r,1+i*1],),[n01,5],[n02,5.6],[n03,6.2]];
/* 1 plan */
const h1=P("Planner: one model call, no tools yet",300,55,{fs:13.5,icon:"clipboard-list",...BL});
const pn=["look up the order","find Friday delivery slots","book the Friday slot","send the confirmation email"];
const p1=R(panel(svg,60,95,480,252,"Plan, written before acting","list-checks"));
const r1=pn.map((s,i)=>ROW(80,145+i*48,440,40,s,i+1));
const n11=T(300,400,"The model first writes the whole list of steps.",14,{wt:600,fill:TXT});
const n12=T(300,426,"Nothing runs yet, so a person or program can read it.");
const n13=T(300,450,"This is plan then execute.");
G[1]=[[h1,0],[p1,.6],...r1.map((r,i)=>[r,1.4+i*.7]),[n11,4.8],[n12,5.4],[n13,6]];
/* 2 execute */
const h2=P("Executor: follows the plan, one step at a time",300,55,{fs:13.5,icon:"bot",...DK});
const res=["order 1042 found","Friday 9-12 is free","booked for Friday","email sent"];
const rw=[],wt=[],rn=[],dn=[],rs=[];
pn.forEach((s,i)=>{const y=95+i*66;const rr=ROW(40,y,520,56,s,i+1);rr.t.setAttribute("y",y+24);rw.push(rr);const pp=(t,o)=>P(t,490,y+28,{fs:12.5,...o});
wt.push(pp("waiting",{fill:PAPER,stroke:EDGE}));rn.push(pp("running",{icon:"loader",...BL}));dn.push(pp("done",{icon:"check",...OK}));
rs.push(R(txt(svg,90,y+44,res[i],{fs:12,fill:"#2c4a17",wt:600})))});
const g2=[[h2,0]];rw.forEach((r,i)=>g2.push([r,.8+i*.2],[wt[i],1+i*.2],[rn[i],0,'x'],[dn[i],0,'x'],[rs[i],0,'x']));
const n21=T(300,395,"Each step runs, and its result is kept next to it.",14,{wt:600,fill:TXT});
const n22=T(300,421,"The executor only does the next step on the list.");
const n23=T(300,445,"Results here are examples.",12.5);
G[2]=[...g2,[n21,6],[n22,6.6],[n23,7.2]];

/* 3 data */
const h3=P("A plan is data, not just prose",300,55,{fs:13.5,icon:"braces",...BL});
const p3=R(panel(svg,50,95,500,200,"plan.json (example)","file-text"));
const js=['{ "steps": [','  {"id":1,"do":"look_up_order","status":"done"},','  {"id":2,"do":"find_slots","status":"done"},','  {"id":3,"do":"book_slot","status":"next"},','  {"id":4,"do":"send_email","status":"todo"} ] }'];
const j3=js.map((l,i)=>R(txt(svg,70,145+i*30,l,{fs:13,wt:500})));
const us=[["Show the user","eye",120],["Save it","save",300],["Check rules","shield-check",480]].map(u=>P(u[0],u[2],370,{fs:13,icon:u[1],fill:PAPER,stroke:EDGE}));
const ua=us.map(u=>AR(300+(u._x-300)*.4,297,u._x,346,{dash:1}));
const n31=T(300,440,"A step list stored as data can be shown, saved and checked.",14,{wt:600,fill:TXT});
const n32=T(300,466,"The status field tells you where the run is, even after a restart.");
const n33=T(300,490,"Field names are our example; there is no standard format.",12.5);
G[3]=[[h3,0],[p3,.6],...j3.map((j,i)=>[j,1.4+i*.5]),...ua.map((a,i)=>[a,4.2+i*.3]),...us.map((u,i)=>[u,4.4+i*.3]),[n31,6],[n32,6.6],[n33,7.2]];
/* 4 replan */
const h4=P("Replanning when a step fails (example)",300,55,{fs:13.5,icon:"refresh-cw",...BL});
const q1=ROW(60,100,480,44,"look up the order",1,{fill:"#e6f1dc",stroke:GOOD});
const q2=ROW(60,162,480,44,"find Friday delivery slots",2,{fill:"#e6f1dc",stroke:GOOD});
const q3=ROW(60,224,480,44,"book the Friday slot",3,{fill:"#fde9d6",stroke:BAD});
const q3t=R(txt(svg,524,251,"Friday is full",{fs:12.5,fill:BAD,a:"end",wt:700}));
const q4=ROW(60,286,480,44,"send the confirmation email",4);
const q5=ROW(60,286,480,44,"book Saturday instead (new step)",null,{fill:"#dbe7ff",stroke:EDGE});
const bn=P("Planner sees the failure and edits the plan",300,425,{fs:13,icon:"pencil",...AM});
const n41=T(300,480,"A plan is a guess. Real results can break it.",14,{wt:600,fill:TXT});
const n42=T(300,506,"Replanning feeds the failure back so the model edits the steps left.");
G[4]=[[h4,0],[q1,.6],[q2,1.1],[q3,1.6],[q3t,2.2],[q4,1.8],[bn,3.6],[q5,5,'x'],[n41,6.4],[n42,7]];
/* 5 risks */
const h5=P("When planning costs more than it helps",300,55,{fs:13.5,icon:"scale",...BL});
const t5=T(300,100,"Simple task: Where is my order 1042?",14,{fill:TXT,wt:600});
const bars=[["Act directly",2,"#cfe5b4",GOOD],["Plan first",3,"#fde9d6","#b4561c"]];
const b5=bars.map((b,i)=>{const g=R(mk("g",{},svg));const y=125+i*66;txt(g,60,y+8,b[0],{fs:13.5,wt:700});mk("rect",{x:60,y:y+16,width:b[1]*150,height:30,rx:8,fill:b[2],stroke:b[3],"stroke-width":1.6},g);txt(g,72,y+36,`${b[1]} model calls (example)`,{fs:12.5,wt:600});return g});
const rk=[["Over-planning small tasks","gauge"],["Plans go stale as results arrive","history"],["The plan can be wrong from the start","circle-alert"]];
const k5=rk.map((r,i)=>{const g=R(mk("g",{},svg));const y=270+i*58;box(g,60,y,480,46,{flat:1,fill:PAPER});const ic=iconEl(r[1],22);ic.setAttribute("x",76);ic.setAttribute("y",y+12);g.appendChild(ic);txt(g,112,y+29,r[0],{fs:14,wt:600});return g});
const n51=T(300,470,"Add a plan step only when the task has several steps.",14,{wt:600,fill:TXT});
const n52=T(300,496,"Call counts are an example; real counts depend on the task.",12.5);
G[5]=[[h5,0],[t5,.6],...b5.map((b,i)=>[b,1.2+i*1]),...k5.map((k,i)=>[k,3.6+i*.8]),[n51,6.4],[n52,7]];
/* 6 solved */
const h6=P("Same task, now with a plan",300,55,{fs:13.5,icon:"circle-check",...OK});
const r6=[["look up the order","order 1042 found"],["find Friday delivery slots","Friday 9-12 free"],["book the Friday slot","booked"],["send the confirmation email","email sent"]].map((r,i)=>{const g=ROW(50,100+i*62,500,50,r[0],i+1,{fill:"#e6f1dc",stroke:GOOD});txt(g,534,100+i*62+30,r[1]+" (example)",{fs:12,a:"end",fill:"#2c4a17",wt:600});return g});
const n61=T(300,390,"Every part of the task was planned, run and confirmed.",14,{wt:600,fill:TXT});
const n62=T(300,416,"If a step had failed, the planner could have edited the list.");
G[6]=[[h6,0],...r6.map((r,i)=>[r,.8+i*.8]),[n61,4.8],[n62,5.4]];
hid(...A);
W.plan={wt,rn,dn,rw,rs};}
const X={2:tl=>{for(let i=0;i<4;i++){const t=2.4+i*1.2;tl.to(W.plan.wt[i],{autoAlpha:0,duration:.2},t);tl.to(W.plan.rn[i],{autoAlpha:1,duration:.2},t);tl.to(W.plan.rn[i],{autoAlpha:0,duration:.2},t+.8);tl.to(W.plan.dn[i],{autoAlpha:1,duration:.3},t+.8);tl.to(W.plan.rs[i],{autoAlpha:1,duration:.3},t+.8)}},
4:tl=>{tl.to(G[4][5][0],{y:62,duration:.5},4.2);tl.to(G[4][3][0],{autoAlpha:.5,duration:.3},4.2);tl.to(G[4][7][0],{autoAlpha:1,y:0,duration:.5},4.4)}};
const STEPS=LZ(7,X);
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What goes wrong when an agent just starts acting?",h:"Acting without a plan",b:`<p>The task is <b>"Move my delivery to Friday, then confirm by email."</b> An agent that picks one step at a time can drift.</p><p>In this example run it checked an unneeded page, repeated a lookup and never sent the email.</p>`,k:"Step-by-step choices can wander off the task.",f:"This is one made-up run. Not every agent drifts like this."},
{t:"Plan first",tag:"STEP 1",q:"What if the model thinks ahead?",h:"Plan, then execute",b:`<p>A <b>plan</b> is a list of steps written before any tool runs. The model makes one call just to write it.</p><p>Now the whole task is visible in four steps, including the email.</p>`,k:"Plan then execute: write the steps, then do them."},
{t:"Execute",tag:"STEP 2",q:"How is the plan carried out?",h:"One step at a time",b:`<p>An <b>executor</b> takes the first unfinished step, runs it with tools (see How tool calling works) and records the result.</p><p>Then it moves to the next step. It does not need to invent the task again.</p>`,k:"The plan is the to-do list; the executor ticks it off.",f:"Results are examples, not real data."},
{t:"Plans as data",tag:"STEP 3",q:"Where does the plan live?",h:"Plans as data",b:`<p>Keep the plan as <b>data</b>, such as a list of steps with a status for each. Then your code can show it to the user, save it, and check it against rules.</p><p>If the program restarts, the status shows what is already done.</p>`,k:"A plan stored as data can be shown, saved and checked.",f:"The field names are our own example. There is no standard format."},
{t:"Replan",tag:"STEP 4",q:"What if a step fails?",h:"Replanning",b:`<p>Friday is full, so step 3 fails. <b>Replanning</b> means giving the failure back to the model and letting it edit the steps that are left.</p><p>Here it adds a Saturday booking and keeps the email step.</p>`,k:"A plan is a guess. Replan when results disagree."},
{t:"Risks",tag:"STEP 5",q:"Is planning always worth it?",h:"When planning costs too much",b:`<p>For a simple question the plan is an extra model call. Plans can also go <b>stale</b>, meaning the real results no longer match them, or be wrong from the start.</p><p>Use a plan when the task has several steps.</p>`,k:"Plan when there are several steps. Skip it for a single lookup.",f:"The call counts are examples to show the idea."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how does our delivery task end?",h:"Every part gets done",b:`<p>With a plan, the email step was written down from the start, so it could not be forgotten.</p><p>The executor ran the four steps in order, and a failure would have triggered a replan.</p>`,k:"A visible plan keeps an agent on the task.",f:"Steps and results are examples."}];
const LEARN=["Why drifting happens","Plan then execute","Executing the plan","Plans as data","Replanning","When not to plan"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Give the failure back to the model so it edits the remaining steps",1,"Right. That is replanning."],["Ignore the failure and continue to the next step",0,"No. Later steps may depend on the failed one."],["Delete the plan and stop forever",0,"No. A failed step is a reason to adjust, not always to quit."]];
