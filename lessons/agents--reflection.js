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
/* Running example: a reply to the email "I was charged twice." Reply text, amounts and dates are examples. */
function buildWorld(){resetWorld();A=[];G=[];
const em=(y)=>P("Customer email: I was charged twice.",300,y,{fs:13.5,icon:"mail",...AM});
const lines=(x,y,ls,fs=13)=>ls.map((l,i)=>R(txt(svg,x,y+i*28,l,{fs,wt:600})));
/* 0 */
const e0=em(55);
const p0=R(panel(svg,50,95,500,160,"Draft 1 (example)","pencil"));
const l0=lines(76,150,["Hi, sorry about that.","We are looking into it.","Thanks for your patience."]);
const bd=["no refund amount","no timeline","no next step"].map((s,i)=>P(s,130+i*170,300,{fs:12.5,icon:"x",...NO}));
const n01=T(300,360,"The first try sounds polite but does not help.",14,{wt:600,fill:TXT});
const n02=T(300,386,"A model rarely gets everything right on the first pass.");
const n03=T(300,410,"Can the model notice the gaps itself?");
G[0]=[[e0,0],[p0,.6],...l0.map((l,i)=>[l,1.4+i*.5]),...bd.map((b,i)=>[b,3.4+i*.5]),[n01,5.6],[n02,6.2],[n03,6.8]];
/* 1 critique */
const h1=P("Critic: the same model, a new prompt",300,55,{fs:13.5,icon:"scale",...DK});
const p1=R(panel(svg,50,95,500,190,"Checklist","list-checks"));
const ck=[["Does it say what will be refunded?",0],["Does it say when the money arrives?",0],["Is the tone polite?",1]];
const c1=ck.map((c,i)=>{const y=150+i*44;const t=R(txt(svg,76,y+5,c[0],{fs:13.5,wt:600}));const r=P(c[1]?"yes":"no",490,y,{fs:12.5,icon:c[1]?"check":"x",...(c[1]?OK:NO)});return [t,r]});
const fb=P("Feedback: add the amount and the timeline",300,335,{fs:13.5,icon:"message-square",...AM});
const n11=T(300,400,"Self-critique: the model reviews its own output.",14,{wt:600,fill:TXT});
const n12=T(300,426,"A second prompt asks it to check against clear questions.");
const n13=T(300,450,"The answer is feedback in plain text.");
G[1]=[[h1,0],[p1,.6],...c1.flatMap((c,i)=>[[c[0],1.4+i*1],[c[1],1.9+i*1]]),[fb,5],[n11,6],[n12,6.6],[n13,7.2]];
/* 2 retry */
const d1=P("Draft 1",150,70,{fs:13.5,icon:"pencil",fill:PAPER,stroke:EDGE});
const f2=P("Feedback",450,70,{fs:13.5,icon:"message-square",...AM});
const m2=P("Model, second try",300,160,{fs:14,icon:"brain",...DK});
const a2=[AR(190,92,265,140),AR(410,92,335,140)];
const a22=AR(300,184,300,222);
const p2=R(panel(svg,50,230,500,140,"Draft 2 (example)","pencil",{head:"#e6f1dc"}));
const l2=lines(76,285,["Hi, sorry about the double charge.","We refunded $12.50. It should show","in your account in 3 to 5 days."]);
const n21=T(300,420,"The first draft and the feedback go back to the model.",14,{wt:600,fill:TXT});
const n22=T(300,446,"It writes a new version that fixes each point.");
const n23=T(300,470,"Amount and days are examples.",12.5);
G[2]=[[d1,0],[f2,.4],...a2.map((a,i)=>[a,1.2]),[m2,1.5],[a22,2.4],[p2,2.8],...l2.map((l,i)=>[l,3.6+i*.5]),[n21,5.6],[n22,6.2],[n23,6.8]];
/* 3 rounds */
const h3=P("Stop when the checks pass, or at a limit",300,55,{fs:13.5,icon:"repeat",...BL});
const cd=[["Round 1","Draft 1","fails 2 of 3 checks",NO],["Round 2","Draft 2","passes all 3 checks",OK],["Round 3","not needed","limit is 3 rounds",{fill:PAPER,stroke:EDGE,tc:MUTE,ic:MUTE}]];
const r3=cd.map((c,i)=>{const g=R(mk("g",{},svg));const x=30+i*185;box(g,x,100,170,170,{flat:1,fill:PAPER});txt(g,x+85,135,c[0],{fs:15,wt:700,a:"middle"});txt(g,x+85,165,c[1],{fs:13,a:"middle",fill:MUTE});const p=pill(g,i===1?"pass":i===0?"fail":"skipped",{fs:12.5,icon:i===1?"check":i===0?"x":"minus",...c[3]});S(p,{x:x+85,y:205});txt(g,x+85,246,c[2],{fs:11.5,a:"middle",fill:MUTE});return g});
const n31=T(300,330,"Reflection needs a stop rule.",14,{wt:600,fill:TXT});
const n32=T(300,356,"Stop when the checks pass or the round limit is reached,");
const n33=T(300,378,"or the model could keep rewriting forever.");
G[3]=[[h3,0],...r3.map((r,i)=>[r,.8+i*1]),[n31,4.2],[n32,4.8],[n33,5]];
/* 4 cost */
const h4=P("What reflection costs (our example)",300,55,{fs:13.5,icon:"coins",...BL});
const rows=[["No reflection",["draft"]],["Reflection, 2 rounds",["draft","check","draft","check"]]];
const b4=rows.map((r,i)=>{const g=R(mk("g",{},svg));const y=110+i*110;txt(g,50,y,r[0],{fs:14,wt:700});r[1].forEach((b,j)=>{const x=50+j*128;mk("rect",{x,y:y+14,width:118,height:40,rx:8,fill:b==="draft"?"#dbe7ff":"#fde9d6",stroke:EDGE,"stroke-width":1.5},g);txt(g,x+59,y+39,b,{fs:13,wt:600,a:"middle"})});txt(g,50,y+78,`${r[1].length} model ${r[1].length===1?"call":"calls"}`,{fs:13,fill:MUTE});return g});
const n41=T(300,350,"Each round adds a draft call and a check call.",14,{wt:600,fill:TXT});
const n42=T(300,376,"Later calls also carry the earlier drafts in the history,");
const n43=T(300,398,"so they are longer and cost more than the first.");
G[4]=[[h4,0],...b4.map((b,i)=>[b,.8+i*1.4]),[n41,4.2],[n42,4.8],[n43,5]];
/* 5 limits */
const h5=P("Who does the checking matters",300,55,{fs:13.5,icon:"shield-check",...BL});
const cA=R(panel(svg,30,100,255,170,"The model checks itself","brain",{head:"#fde9d6"}));
const lA=lines(46,160,["Cheap and works anywhere.","Can miss its own mistakes.","Best with a clear checklist."],12.5);
const cB=R(panel(svg,315,100,255,170,"An outside check","wrench",{head:"#e6f1dc"}));
const lB=lines(331,160,["A test, rule or tool result.","Gives a signal the model","cannot argue with."],12.5);
const n51=T(300,330,"Research found models often cannot fix reasoning mistakes",13.5,{wt:600,fill:TXT});
const n52=T(300,354,"by themselves without outside feedback.");
const n53=T(300,380,"So prefer checks that come from outside the model when you can.");
G[5]=[[h5,0],[cA,.8],...lA.map((l,i)=>[l,1.4+i*.5]),[cB,3.4],...lB.map((l,i)=>[l,4+i*.5]),[n51,6],[n52,6.2],[n53,6.8]];
/* 6 solved */
const e6=em(55);
const a6=AR(300,82,300,112);
const r6p=R(panel(svg,50,120,500,160,"Final reply (example)","circle-check",{head:"#e6f1dc"}));
const l6=lines(76,175,["Hi, sorry about the double charge.","We refunded $12.50. It should show","in your account in 3 to 5 days."]);
const ck6=["amount","timeline","polite"].map((s,i)=>P(s,130+i*170,330,{fs:13,icon:"check",...OK}));
const n61=T(300,390,"Draft 1 failed two checks. Draft 2 passed all three.",14,{wt:600,fill:TXT});
const n62=T(300,416,"One extra round turned a vague reply into a useful one.");
const n63=T(300,442,"Same email, same loop: draft, check, improve, stop.",12.5);
G[6]=[[e6,0],[a6,.5],[r6p,.8],...l6.map((l,i)=>[l,1.4+i*.4]),...ck6.map((c,i)=>[c,3+i*.5]),[n61,5],[n62,5.6],[n63,6.2]];
hid(...A);}
const STEPS=LZ(7);
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What if the first answer is not good enough?",h:"A polite but empty reply",b:`<p>The email: <b>"I was charged twice."</b> The first draft says sorry and "we are looking into it", but gives no refund amount and no timeline.</p><p>Can the model spot these gaps itself?</p>`,k:"A first draft can sound fine and still miss the point.",f:"The draft text is a made-up example."},
{t:"Self-critique",tag:"STEP 1",q:"How does the model find the gaps?",h:"Self-critique",b:`<p>In <b>reflection</b>, the agent reviews its own output. A second prompt gives a short checklist: is the refund stated, is the timing stated, is the tone polite?</p><p>The result is <b>feedback</b>, plain text describing what to fix.</p>`,k:"Reflection: the model checks its own output against clear questions."},
{t:"Retry",tag:"STEP 2",q:"What happens with the feedback?",h:"Retry with feedback",b:`<p>The first draft and the feedback go back to the model, which writes a better second draft.</p><p>Now the reply states the refund and the days it takes.</p>`,k:"Feed the critique back in and ask for a new attempt.",f:"Amount and days are made-up examples."},
{t:"Stop rule",tag:"STEP 3",q:"When does it stop?",h:"Checks pass, or a limit",b:`<p>Round 1 failed two checks, round 2 passed all three, so round 3 never runs.</p><p>Always set a maximum number of rounds, in case the checks never pass.</p>`,k:"Stop when the checks pass or the round limit is hit."},
{t:"Cost",tag:"STEP 4",q:"Is it free?",h:"More calls, more tokens",b:`<p>One draft is one model call. Two rounds of draft and check are four calls, and later calls carry earlier drafts in the history.</p><p>Use reflection where quality matters more than speed or cost.</p>`,k:"Each round adds model calls and tokens.",f:"Counts come from the two-round example shown, not from a benchmark."},
{t:"Limits",tag:"STEP 5",q:"Can the model always judge itself?",h:"Outside checks are stronger",b:`<p>A model reviewing its own work can miss its own mistakes. Research found models often fail to fix reasoning errors without outside feedback.</p><p>If you can, check with something outside the model: a test, a rule, or a tool result.</p>`,k:"Prefer checks from outside the model when you have them.",f:"Based on the cited research on self-correction; results vary by task."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what happened to the double-charge reply?",h:"Draft, check, improve, stop",b:`<p>Draft 1 failed two checks. Draft 2 stated the refund and the timing and passed all three, so the loop stopped.</p><p>The customer gets an answer that actually helps.</p>`,k:"Reflection trades extra calls for a better answer.",f:"The reply is an example."}];
const LEARN=["Why first drafts fall short","Self-critique","Retry with feedback","Stop rules","Cost","Outside checks"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Set a maximum number of rounds and stop when checks pass",1,"Right. A stop rule prevents endless rewriting."],["Keep rewriting until the model says it is perfect",0,"No. The loop could run forever and cost a lot."],["Never check the result",0,"No. That removes the point of reflection."]];
