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
/* Running example: a 4-step refund job (lookup, check, refund, reply) that crashes. Order and amounts are examples. */
function buildWorld(){resetWorld();A=[];G=[];
const X4=[130,250,370,490];const NM=["1 lookup","2 check","3 refund","4 reply"];
const sp=(i,y,o)=>P(NM[i],X4[i],y,{fs:12.5,...o});
const PL={fill:PAPER,stroke:EDGE};
/* 0 */
const h0=P("A 4-step refund job (example)",300,50,{fs:14,icon:"list-checks",...BL});
const rl=[R(txt(svg,20,120,"Run 1",{fs:13,wt:700})),R(txt(svg,20,230,"Restart",{fs:13,wt:700}))];
const r1=[0,1,2].map(i=>sp(i,115,{icon:"check",...OK}));const cr=P("crash",490,115,{fs:12.5,icon:"x",...NO});
const r2=[sp(0,225,{icon:"check",...OK}),sp(1,225,{icon:"check",...OK}),P("3 refund again",370,225,{fs:12.5,icon:"x",...NO}),sp(3,225,PL)];
const n01=T(300,310,"The job crashed after step 3, and the refund had already gone out.",14,{wt:600,fill:TXT});
const n02=T(300,336,"With no saved progress, the restart begins at step 1.");
const n03=T(300,360,"It repeats the work, including the refund.");
G[0]=[[h0,0],[rl[0],.6],...r1.map((r,i)=>[r,.8+i*.7]),[cr,3.4],[rl[1],4.6],...r2.map((r,i)=>[r,4.8+i*.6]),[n01,7.4],[n02,8],[n03,8.6]];
/* 1 state */
const h1=P("State: everything needed to carry on",300,50,{fs:13.5,icon:"history",...BL});
const p1=R(panel(svg,50,90,500,250,"Agent state after step 3 (example)","database",{head:"#e6f1dc"}));
const kv=[["messages","6 so far"],["plan step","3 of 4 done"],["order","1042"],["refund","$12.50 issued"],["tool results","2 saved"]];
const k1=kv.map((k,i)=>{const g=R(mk("g",{},svg));const y=150+i*38;txt(g,76,y,k[0],{fs:13.5,wt:700,fill:MUTE});txt(g,250,y,k[1],{fs:14,wt:600});return g});
const n11=T(300,390,"State is the data the agent needs to continue.",14,{wt:600,fill:TXT});
const n12=T(300,416,"It holds the history, where we are in the plan, and tool results.");
const n13=T(300,440,"Field names are an example. Real systems differ.",12.5);
G[1]=[[h1,0],[p1,.6],...k1.map((k,i)=>[k,1.4+i*.6]),[n11,5],[n12,5.6],[n13,6.2]];
/* 2 checkpoints */
const h2=P("Save a checkpoint after every step",300,50,{fs:13.5,icon:"save",...BL});
const s2=[0,1,2,3].map(i=>sp(i,115,{icon:"check",...OK}));
const cp=[0,1,2,3].map(i=>P(`saved #${i+1}`,X4[i],215,{fs:12,icon:"database",fill:"#e6f1dc",stroke:GOOD}));
const ca=[0,1,2,3].map(i=>AR(X4[i],138,X4[i],190));
const st=R(panel(svg,50,270,500,90,"Checkpoint store (example)","database"));
const stt=R(txt(svg,76,338,"run 7: checkpoints 1, 2, 3, 4 saved",{fs:13.5,wt:600}));
const n21=T(300,410,"A checkpoint is a saved copy of the state at one moment.",14,{wt:600,fill:TXT});
const n22=T(300,436,"Write it after each step to a store that survives a crash.");
const n23=T(300,460,"A file or a database both work.");
G[2]=[[h2,0],...s2.flatMap((s,i)=>[[s,.8+i*.5]]),...ca.map((a,i)=>[a,1+i*.8]),...cp.map((c,i)=>[c,1.2+i*.8]),[st,4.4],[stt,5],[n21,5.8],[n22,6.4],[n23,7]];
/* 3 resume */
const h3=P("Resume after a failure",300,50,{fs:13.5,icon:"refresh-cw",...BL});
const a3=[0,1,2].map(i=>sp(i,115,{icon:"check",...OK}));const c3=P("crash",490,115,{fs:12.5,icon:"x",...NO});
const b3=[P("Restart",110,215,{fs:13,icon:"play",...AM}),P("Load checkpoint 3",300,215,{fs:13,icon:"database",fill:"#e6f1dc",stroke:GOOD}),P("4 reply",490,215,{fs:13,icon:"check",...OK})];
const ba=[AR(160,215,208,215),AR(392,215,438,215)];
const d3=P("Steps 1 to 3 are not repeated: one refund only",300,295,{fs:13.5,icon:"circle-check",...OK});
const n31=T(300,350,"After a crash, load the latest checkpoint and carry on.",14,{wt:600,fill:TXT});
const n32=T(300,376,"The program restarts, but the state comes from the store.");
G[3]=[[h3,0],...a3.map((a,i)=>[a,.8+i*.5]),[c3,2.4],[b3[0],3.4],[ba[0],4],[b3[1],4.2],[ba[1],5],[b3[2],5.2],[d3,6.4],[n31,7.4],[n32,8]];
/* 4 time travel */
const h4=P("Time-travel debugging",300,50,{fs:13.5,icon:"history",...BL});
const rw=[0,1,2,3].map(i=>{const g=ROW(40,95+i*58,250,46,`checkpoint ${i+1}`,null,{fill:i===1?"#dbe7ff":PAPER,fs:13.5});return g});
const dp=R(panel(svg,320,95,250,170,"State at checkpoint 2","search"));
const dl=["plan step: 2 of 4","order: 1042","refund: none yet"].map((s,i)=>R(txt(svg,338,160+i*32,s,{fs:13,wt:600})));
const rp=P("Replay from here with a fix",430,330,{fs:13.5,icon:"play",...AM});
const ra=AR(445,267,445,303,{dash:1});
const n41=T(300,420,"Saved states let you open any past moment and look inside.",14,{wt:600,fill:TXT});
const n42=T(300,446,"You can also change the state and run forward from there.");
const n43=T(300,470,"Good for finding out why a run went wrong.");
G[4]=[[h4,0],...rw.map((r,i)=>[r,.8+i*.5]),[dp,3.2],...dl.map((d,i)=>[d,3.8+i*.5]),[ra,5.6],[rp,5.8],[n41,6.8],[n42,7.4],[n43,8]];
/* 5 caveat */
const h5=P("One catch: crash between action and save",300,50,{fs:13.5,icon:"circle-alert",...BL});
const q5=[P("Refund runs",110,115,{fs:13,icon:"wrench",...AM}),P("Crash",300,115,{fs:13,icon:"x",...NO}),P("No checkpoint 3",490,115,{fs:12.5,icon:"database",fill:PAPER,stroke:BAD,tc:BAD,ic:BAD})];
const qa=[AR(176,115,256,115),AR(344,115,412,115)];
const q6=P("Restart: step 3 runs a second time",300,200,{fs:13.5,icon:"repeat",...NO});
const q7=P("Fix: send an idempotency key with the refund",300,285,{fs:13,icon:"key",...OK});
const n51=T(300,340,"A key is a unique label on a request. The payment system",13.5,{wt:600,fill:TXT});
const n52=T(300,364,"ignores a repeat of a request with a label it has seen.",13.5,{wt:600,fill:TXT});
const n53=T(300,400,"Make risky steps safe to repeat (covered in Idempotency keys).");
G[5]=[[h5,0],...q5.map((q,i)=>[q,.8+i*.6]),...qa.map((a,i)=>[a,1+i*.6]),[q6,3.4],[q7,4.8],[n51,6],[n52,6.1],[n53,6.8]];
/* 6 solved */
const h6=P("Same job, with checkpoints",300,50,{fs:13.5,icon:"circle-check",...OK});
const sv=[["1 lookup","checkpoint 1 saved",OK],["2 check","checkpoint 2 saved",OK],["3 refund","checkpoint 3 saved",OK],["crash","process stops",NO],["restart","loads checkpoint 3","#dbe7ff"],["4 reply","done, one refund",OK]].map((r,i)=>{const o=r[2];const g=ROW(60,95+i*52,480,42,r[0],null,{fill:o.fill||o,stroke:o.stroke||EDGE});txt(g,524,95+i*52+26,r[1],{fs:12.5,a:"end",fill:MUTE,wt:600});return g});
const n61=T(300,430,"The job picked up at step 4 and refunded only once.",14,{wt:600,fill:TXT});
const n62=T(300,456,"Save state, resume from it, and make repeated steps safe.");
G[6]=[[h6,0],...sv.map((s,i)=>[s,.8+i*.7]),[n61,5.4],[n62,6]];
hid(...A);}
const STEPS=LZ(7);
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What happens if the agent crashes halfway?",h:"A restart that forgets",b:`<p>A refund job has four steps: lookup, check, refund, reply. The program crashes after step 3, once the refund is already sent.</p><p>With nothing saved, the restart begins at step 1 and refunds the customer again.</p>`,k:"An agent that keeps its progress only in memory loses it on a crash."},
{t:"State",tag:"STEP 1",q:"What would we need to save?",h:"What state holds",b:`<p><b>State</b> is everything the agent needs to carry on: the message history, which plan step it is on, and tool results so far.</p><p>If you saved this, you could rebuild the agent anywhere.</p>`,k:"State: the data needed to continue the run.",f:"The field names and values are examples."},
{t:"Checkpoint",tag:"STEP 2",q:"When do we save it?",h:"Checkpoint after each step",b:`<p>A <b>checkpoint</b> is a saved copy of the state at one moment. Write one after every step to storage that survives a crash, such as a database.</p><p>Now the store holds four snapshots of the run.</p>`,k:"Checkpoint: save the state after each step."},
{t:"Resume",tag:"STEP 3",q:"How does that fix the crash?",h:"Resume from the last checkpoint",b:`<p>After the crash, the restarted program loads checkpoint 3 and carries on from step 4.</p><p>Steps 1 to 3 are not repeated, so there is one refund.</p>`,k:"Resume: load the latest checkpoint, then continue."},
{t:"Debugging",tag:"STEP 4",q:"Is it useful beyond crashes?",h:"Time-travel debugging",b:`<p>Saved states let you open any past moment and see exactly what the agent knew.</p><p>You can also edit the state and replay forward from there to test a fix.</p>`,k:"Checkpoints turn a past run into something you can inspect and replay.",f:"Support for replay depends on the framework or storage you use."},
{t:"Catch",tag:"STEP 5",q:"Is anything still unsafe?",h:"A crash between action and save",b:`<p>If the program crashes right after the refund but before checkpoint 3 is saved, the restart runs step 3 again.</p><p>Fix this by making the action safe to repeat, for example with an <b>idempotency key</b>, a unique label the payment system uses to ignore repeats.</p>`,k:"Checkpoints do not make actions safe to repeat. Design for repeats too."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what happens to the refund job now?",h:"Resume at step 4",b:`<p>The job saved a checkpoint after each step, crashed, loaded checkpoint 3 and finished step 4.</p><p>The customer got one refund and one reply.</p>`,k:"Save state, resume from it, and make risky steps safe to repeat.",f:"All values are examples."}];
const LEARN=["Why a restart goes wrong","What state holds","Checkpoints","Resuming","Time-travel debugging","The repeat catch"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Load the latest checkpoint and continue from the next step",1,"Right. The saved state tells it where it was."],["Restart from step 1 every time",0,"No. That repeats work and can repeat side effects such as refunds."],["Ask the user to start over",0,"No. Saved state removes the need."]];
