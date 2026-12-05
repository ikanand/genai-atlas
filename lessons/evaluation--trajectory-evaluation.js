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
/* Running example: a refund agent. Run A skips the policy check; Run B repeats a lookup. All runs and counts are examples. */
function buildWorld(){resetWorld();A=[];G=[];
const OKP={fill:"#e6f1dc",stroke:GOOD},BDP={fill:"#fde9d6",stroke:BAD};
const mark=(g,x,y,ok)=>{const p=pill(g,ok?"match":"miss",{fs:11.5,icon:ok?"check":"x",...(ok?OK:NO)});S(p,{x,y})};
/* 0 */
const h0=P("Two runs of the refund agent (example)",300,45,{fs:13.5,icon:"bot",...AM});
const cr=(x,t)=>{const p=R(panel(svg,x,90,255,200,t,"bot"));const a=R(txt(svg,x+16,150,"Final reply:",{fs:12.5,fill:MUTE,wt:600}));const b=P("Refund of $12.50 issued.",x+127,190,{fs:12.5,icon:"check",...OK});const c=R(txt(svg,x+16,245,"Steps taken: not shown",{fs:12.5,fill:MUTE}));return [p,a,b,c]};
const A0=cr(30,"Run A"),B0=cr(315,"Run B");
const n01=T(300,335,"Both final replies look the same.",14,{wt:600,fill:TXT});
const n02=T(300,361,"But did both follow the rule: check the refund policy first?");
const n03=T(300,385,"The final message cannot tell us.");
G[0]=[[h0,0],...A0.map((e,i)=>[e,.8+i*.4]),...B0.map((e,i)=>[e,3+i*.4]),[n01,5.4],[n02,6],[n03,6.6]];
/* 1 trajectory */
const h1=P("A trajectory: every step of one run",300,45,{fs:13.5,icon:"footprints",...BL});
const tj=[["model","decide next step"],["tool","lookup_order(1042)"],["tool","check_policy(1042)"],["tool","issue_refund(1042, 12.50)"],["reply","Refund of $12.50 issued."]];
const t1=tj.map((r,i)=>{const g=R(mk("g",{},svg));const y=85+i*58;box(g,80,y,440,44,{flat:1,fill:i===4?"#cfe5b4":PAPER});mk("rect",{x:92,y:y+11,width:58,height:22,rx:6,fill:r[0]==="model"?"#dbe7ff":r[0]==="tool"?"#fff1d6":"#e6f1dc",stroke:EDGE,"stroke-width":1.2},g);txt(g,121,y+27,r[0],{fs:12.5,wt:700,a:"middle"});txt(g,165,y+28,r[1],{fs:13.5,wt:600});return g});
const a1=[0,1,2,3].map(i=>AR(300,85+i*58+45,300,85+(i+1)*58-1,{sw:1.8}));
const n11=T(300,400,"The trajectory is the ordered list of everything the agent did:",14,{wt:600,fill:TXT});
const n12=T(300,426,"model decisions, tool calls with their inputs, and the reply.");
const n13=T(300,450,"This example run checks the policy before refunding.",12.5);
G[1]=[[h1,0],...t1.map((t,i)=>[t,.8+i*.7]),...a1.map((a,i)=>[a,1.3+i*.7]),[n11,5],[n12,5.6],[n13,6.2]];
/* 2 outcome vs trajectory */
const h2=P("Run A, graded two ways",300,45,{fs:13.5,icon:"gauge",...BL});
const ca=(x,t,icon,q,l2,pass)=>{const p=R(panel(svg,x,90,255,230,t,icon,{head:pass?"#e6f1dc":"#fde9d6"}));const a=R(txt(svg,x+16,150,q,{fs:13,wt:700}));const b=R(txt(svg,x+16,182,l2[0],{fs:12.5,wt:600}));const c=R(txt(svg,x+16,206,l2[1],{fs:12.5,wt:600}));const v=P(pass?"pass":"fail",x+127,268,{fs:14,icon:pass?"check":"x",...(pass?OK:NO)});return [p,a,b,c,v]};
const o2=ca(30,"Outcome check","target","Is the end state right?",["Refund of $12.50 is","recorded for order 1042."],1);
const j2=ca(315,"Trajectory check","footprints","Was the path right?",["Policy checked before","the refund? No."],0);
const n21=T(300,365,"The outcome check looks at where the task ended.",14,{wt:600,fill:TXT});
const n22=T(300,391,"The trajectory check looks at how it got there.");
const n23=T(300,415,"Run A passes the first and fails the second.");
G[2]=[[h2,0],...o2.map((e,i)=>[e,.8+i*.4]),...j2.map((e,i)=>[e,3.2+i*.4]),[n21,5.6],[n22,6.2],[n23,6.8]];
/* 3 step-level */
const h3=P("Step-level grading against a reference",300,45,{fs:13.5,icon:"list-checks",...BL});
const hd=[R(txt(svg,165,100,"Reference path",{fs:13,a:"middle",wt:700,fill:MUTE})),R(txt(svg,435,100,"Run A's path",{fs:13,a:"middle",wt:700,fill:MUTE}))];
const rf=["lookup_order","check_policy","issue_refund","reply"],ac=["lookup_order",null,"issue_refund","reply"];
const r3=rf.map((s,i)=>{const g=R(mk("g",{},svg));const y=115+i*58;box(g,40,y,250,44,{flat:1,fill:PAPER});txt(g,58,y+28,`${i+1}. ${s}`,{fs:13.5,wt:600});const miss=ac[i]===null;box(g,310,y,200,44,{flat:1,fill:miss?"#fde9d6":"#e6f1dc",stroke:miss?BAD:GOOD});txt(g,326,y+28,miss?"(missing)":ac[i],{fs:13.5,wt:600,fill:miss?BAD:TXT});const p=pill(g,"",{fs:11,icon:miss?"x":"check",w:0,...(miss?NO:OK)});S(p,{x:545,y:y+22});return g});
const sc=P("3 of 4 steps match the reference",300,375,{fs:13.5,icon:"gauge",...AM});
const n31=T(300,430,"Compare each step with a reference trajectory written by people.",13.5,{wt:600,fill:TXT});
const n32=T(300,456,"The missing check_policy step is exactly the failure.");
const n33=T(300,480,"People or an LLM judge can do the grading (covered in LLM-as-judge).",12.5);
G[3]=[[h3,0],...hd.map((h,i)=>[h,.6]),...r3.map((r,i)=>[r,1+i*.8]),[sc,4.6],[n31,5.6],[n32,6.2],[n33,6.8]];
/* 4 rules */
const h4=P("Rules, because more than one path can be right",300,45,{fs:13.5,icon:"shield-check",...BL});
const pv=R(panel(svg,40,85,520,120,"Two valid paths","footprints"));
const pl=[R(txt(svg,66,150,"Path 1: lookup, check policy, refund",{fs:13,wt:600})),R(txt(svg,66,180,"Path 2: check policy, lookup, refund",{fs:13,wt:600}))];
const ru=[["check_policy comes before issue_refund","must",OK],["issue_refund runs at most once","must",OK],["every other step: any order","free",{fill:PAPER,stroke:EDGE}]].map((r,i)=>{const g=ROW(40,225+i*58,520,46,r[0],null,{fill:r[2].fill,stroke:r[2].stroke,fs:13});const p=pill(g,r[1],{fs:12,fill:PAPER,stroke:EDGE});S(p,{x:520,y:225+i*58+23});return g});
const n41=T(300,415,"Exact matching would mark Path 2 wrong.",14,{wt:600,fill:TXT});
const n42=T(300,441,"Rules for order-sensitive steps accept every valid path.");
const n43=T(300,465,"Run A breaks the first rule, so it is flagged.");
G[4]=[[h4,0],[pv,.8],...pl.map((l,i)=>[l,1.4+i*.5]),...ru.map((r,i)=>[r,2.8+i*.8]),[n41,5.6],[n42,6.2],[n43,6.8]];
/* 5 tool call */
const h5=P("Is each tool call correct?",300,45,{fs:13.5,icon:"wrench",...BL});
const ck=["right tool","right order id","right amount"];
const hh=ck.map((c,i)=>R(txt(svg,300+i*95+30,112,c,{fs:12,a:"middle",wt:700,fill:MUTE})));
const cl=[["issue_refund(1042, 12.50)",[1,1,1]],["issue_refund(1024, 12.50)",[1,0,1]]].map((r,i)=>{const g=R(mk("g",{},svg));const y=130+i*86;box(g,30,y,540,64,{flat:1,fill:r[1].every(Boolean)?"#e6f1dc":"#fde9d6",stroke:r[1].every(Boolean)?GOOD:BAD});txt(g,46,y+38,r[0],{fs:13,wt:700});r[1].forEach((k,j)=>{const p=pill(g,"",{fs:11,icon:k?"check":"x",w:0,...(k?OK:NO)});S(p,{x:330+j*95,y:y+32})});return g});
const n51=T(300,330,"Check each call: the right tool, with the right arguments.",14,{wt:600,fill:TXT});
const n52=T(300,356,"The second call has two digits swapped: another customer");
const n53=T(300,378,"would be refunded.");
const n54=T(300,412,"Scoring tool calls is covered in Tool call accuracy.",12.5);
G[5]=[[h5,0],...hh.map((h,i)=>[h,.6]),...cl.map((c,i)=>[c,1+i*1.2]),[n51,4],[n52,4.6],[n53,4.8],[n54,5.6]];
/* 6 efficiency */
const h6=P("Efficiency: how many steps did it take?",300,45,{fs:13.5,icon:"coins",...BL});
const eb=[["Reference path",4,"#dbe7ff",EDGE],["Run A",4,"#fde9d6",BAD],["Run B",9,"#fff1d6","#b4561c"]].map((b,i)=>{const g=R(mk("g",{},svg));const y=95+i*72;txt(g,50,y+4,b[0],{fs:13.5,wt:700});mk("rect",{x:50,y:y+14,width:500,height:32,rx:8,fill:PAPER,stroke:EDGE,"stroke-width":1.4},g);mk("rect",{x:50,y:y+14,width:b[1]*50,height:32,rx:8,fill:b[2],stroke:b[3],"stroke-width":1.6},g);txt(g,b[1]>6?64:60+b[1]*50,y+35,`${b[1]} steps`,{fs:12.5,wt:700});return g});
const rp=P("Run B called lookup_order 6 times",300,340,{fs:13,icon:"repeat",...AM});
const n61=T(300,395,"Extra steps and repeated calls cost time and money.",14,{wt:600,fill:TXT});
const n62=T(300,421,"Run B is correct and safe, but 9 steps is more than twice 4.");
const n63=T(300,445,"Step counts also reveal loops early. Counts are examples.",12.5);
G[6]=[[h6,0],...eb.map((b,i)=>[b,.8+i*.9]),[rp,4],[n61,5],[n62,5.6],[n63,6.2]];
/* 7 solved */
const h7=P("Grading both runs",300,45,{fs:13.5,icon:"circle-check",...OK});
const cols=["Outcome","Path","Efficiency"];
const ch=cols.map((c,i)=>R(txt(svg,300+i*95,110,c,{fs:12.5,a:"middle",wt:700,fill:MUTE})));
const gr=[["Run A",[1,0,1],"Flag: skipped the policy check"],["Run B",[1,1,0],"Safe, but slow: review the loop"]].map((r,i)=>{const g=R(mk("g",{},svg));const y=130+i*100;box(g,30,y,540,80,{flat:1,fill:PAPER});txt(g,46,y+34,r[0],{fs:15,wt:700});r[1].forEach((k,j)=>{const p=pill(g,"",{fs:11,icon:k?"check":"x",w:0,...(k?OK:NO)});S(p,{x:300+j*95,y:y+30})});txt(g,46,y+62,r[2],{fs:12.5,fill:MUTE,wt:600});return g});
const n71=T(300,370,"Run A has the right outcome and still fails: it did not pass.",14,{wt:600,fill:TXT});
const n72=T(300,396,"Grade the outcome, the path and the efficiency together.");
const n73=T(300,420,"Both runs and all counts are examples.",12.5);
G[7]=[[h7,0],...ch.map((c,i)=>[c,.6]),...gr.map((g,i)=>[g,1+i*1.2]),[n71,4],[n72,4.6],[n73,5.2]];
hid(...A);}
const STEPS=LZ(8);
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Is a correct final answer enough?",h:"Two runs, one reply",b:`<p>Two runs of the refund agent end with the same message: <b>"Refund of $12.50 issued."</b></p><p>The rule is to check the refund policy first. The final message cannot show who followed it.</p>`,k:"A final answer hides the path the agent took.",f:"The runs are made-up examples."},
{t:"Trajectory",tag:"STEP 1",q:"What can we look at instead?",h:"The trajectory",b:`<p>A <b>trajectory</b> is the ordered list of everything the agent did: model decisions, tool calls with their inputs and results, and the final reply.</p><p>Debugging traces (covered in Testing and debugging agents) record exactly this.</p>`,k:"Trajectory: the whole path, not only the last message."},
{t:"Outcome vs path",tag:"STEP 2",q:"So what do we grade?",h:"Outcome and trajectory",b:`<p>The <b>outcome check</b> asks whether the end state is right: the refund is recorded.</p><p>The <b>trajectory check</b> asks whether the path was right. Run A passes the first and fails the second.</p>`,k:"Grade the end state and the path.",f:"Benchmarks such as tau-bench compare the final database state with a goal state."},
{t:"Step grading",tag:"STEP 3",q:"How do we grade the path?",h:"Step-level grading",b:`<p>One way is to compare each step with a <b>reference trajectory</b>, a path people wrote down as correct.</p><p>Run A matches three of four steps. The missing step is check_policy.</p>`,k:"Step-level grading finds which step went wrong.",f:"A reference path is written by people and can be wrong or out of date."},
{t:"Rules",tag:"STEP 4",q:"What if several paths are valid?",h:"Rules instead of one path",b:`<p>Exact matching would punish a good run that swaps two harmless steps.</p><p>So write rules for the steps that must be ordered, such as the policy check before the refund, and leave the rest free.</p>`,k:"Use rules for what must happen; allow freedom elsewhere."},
{t:"Tool calls",tag:"STEP 5",q:"Is calling the right tool enough?",h:"Tool call correctness",b:`<p>Check each call: the right tool, and the right arguments. A refund to order 1024 instead of 1042 is a real error even though the tool is right.</p><p>Scoring calls this way is covered in Tool call accuracy.</p>`,k:"Check both which tool was called and with what arguments."},
{t:"Efficiency",tag:"STEP 6",q:"What about a right answer reached slowly?",h:"Efficiency",b:`<p>Count the steps. The reference needs 4. Run B reached the right result in 9, because it repeated one lookup.</p><p>Extra steps cost time and money, and a rising count can show a loop starting.</p>`,k:"Score efficiency too: steps, repeated calls, cost.",f:"Step counts are examples."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So did the run that skipped the check pass?",h:"No, it is flagged",b:`<p>Run A had the right outcome but skipped a required safety check, so it fails the path check and is flagged.</p><p>Run B is safe but slow, so the loop gets reviewed.</p>`,k:"A right answer by a risky path is a pass that will fail later.",f:"Both runs are examples."}];
const LEARN=["Why the final answer is not enough","Trajectory","Outcome and path","Step-level grading","Rules over exact paths","Tool call correctness","Efficiency"];
const LMAP=[0,1,2,3,4,5,6,7];
const MQ=[["No. The path broke a required rule, so the run fails",1,"Right. A correct outcome does not excuse a skipped safety check."],["Yes. Only the final answer counts",0,"No. The path matters, especially for safety checks."],["Yes, if it was fast",0,"No. Speed does not replace required checks."]];
