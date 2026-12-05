/* helpers (local to this lesson) */
const reg=e=>{(W.all=W.all||[]).push(e);return e};
const G=()=>reg(mk("g",{},svg));
const PL=(x,y,t,o)=>{const g=reg(pill(svg,t,o));S(g,{x,y});return g};
const TX=(x,y,s,o={})=>reg(txt(svg,x,y,s,{a:"middle",fs:13.5,fill:MUTE,...o}));
const PN=(x,y,w,h,t,i,o)=>reg(panel(svg,x,y,w,h,t,i,o));
const show=(tl,g,at,o={})=>inn(tl,g,at,{x:gsap.getProperty(g,"x"),y0:gsap.getProperty(g,"y"),...o});
const clear=(tl,keep=[])=>out(tl,W.all.filter(e=>!keep.flat().includes(e)),0);
const fin=()=>hid(W.all);
const RC=(p,x,y,w,h,fill,o={})=>mk("rect",{x,y,width:w,height:h,rx:o.rx??5,fill,stroke:o.stroke||"none","stroke-width":o.sw||1.8,...(o.a?{"fill-opacity":o.a}:{})},p);
const LN=(p,x1,y1,x2,y2,c="#5c5248",o={})=>mk("line",{x1,y1,x2,y2,stroke:c,"stroke-width":o.sw||2,...(o.dash?{"stroke-dasharray":"5 4"}:{}),...(o.arrow?{"marker-end":"url(#ar)"}:{})},p);
const OKP={fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD},BADP={fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD},MDL={fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"},INP={fill:"#fde68a",stroke:"#b4561c"};
/* Running example: an assistant that drafts replies to customer complaints. Checklist items, roles and times are examples. */
const BUB=(g,x,y,w,h,f)=>RC(g,x,y,w,h,f||"#fffaf3",{stroke:EDGE,sw:2,rx:12});
function buildWorld(){resetWorld();
/* 0 problem */
W.t=PL(300,60,"team ships the complaint-reply assistant",{fs:14,icon:"rocket",...INP});
W.b=G();BUB(W.b,60,110,480,90,"#fde9d6");txt(W.b,84,150,"A drafted reply tells an upset customer",{fs:14,wt:600});txt(W.b,84,176,"\"that is not our problem\", and it is sent.",{fs:14,wt:600,fill:BAD});
W.x=[["nobody reviewed it first","eye-off"],["nobody owns the fix","user-x"],["no plan for what to do","clipboard-x"]].map((r,i)=>{const p=pill(svg,r[0],{fs:14,icon:r[1],...BADP});S(p,{x:300,y:250+i*52});return reg(p)});
W.p0=TX(300,430,"Fast launches without process fail in public, and at the worst time.",{fs:13.5,fill:TXT,wt:600});
/* 1 impact assessment */
W.ia=PN(40,50,520,310,"Impact assessment (before building)","clipboard-list");
[["Who is affected?","customers who complain, support staff"],["What could go wrong?","rude or wrong replies, leaked details"],["How bad, how likely?","medium impact, fairly likely"],["What reduces it?","staff review each draft, tone tests"],["Decision","go, with those conditions"]].forEach((r,i)=>{const y=118+i*48;txt(W.ia,60,y,r[0],{fs:12.5,fill:MUTE,wt:600});txt(W.ia,60,y+20,r[1],{fs:14,wt:700,fill:i==4?GOOD:TXT})});
W.i1=TX(300,405,"An impact assessment is a short written look at people affected and harms,",{fs:13,fill:TXT,wt:600});W.i2=TX(300,429,"done before the build. The risk tiers come from the earlier risk lesson.",{fs:13});
/* 2 checklist */
W.cl=PN(40,50,520,310,"Release checklist","list-checks");
W.ck=["owner named","tested on typical and difficult complaints","tested for unfair differences between groups","a person reviews drafts before sending","audit log switched on","kill switch and rollback ready"].map((t,i)=>{const g=G();const y=122+i*38;const bx=RC(g,62,y-14,20,20,"#fffaf3",{stroke:EDGE,sw:2,rx:4});const ck=txt(g,72,y+2,"✓",{fs:15,wt:700,a:"middle",fill:GOOD});txt(g,98,y+2,t,{fs:13.5,wt:600});return{g,ck,bx}});
W.cx=PL(300,395,"launch only when every box is ticked",{fs:14,icon:"shield-check",...OKP});
W.c1=TX(300,440,"A release checklist turns \"are we ready?\" into yes or no questions.",{fs:13.5,fill:TXT,wt:600});W.c2=TX(300,464,"One unticked box blocks the release.",{fs:13.5});
/* 3 review board */
W.rl=["product","engineering","privacy, legal","security","support"].map((t,i)=>{const p=pill(svg,t,{fs:13,fill:PAPER,stroke:EDGE});S(p,{x:i<3?[100,300,500][i]:[235,365][i-3],y:i<3?55:110});return reg(p)});
W.rb=PL(300,205,"review board",{fs:16,icon:"users",fill:"#dbe7ff",stroke:EDGE});
W.ra=G();[[100,77],[300,77],[500,77],[235,132],[365,132]].forEach(p=>LN(W.ra,p[0],p[1],300+(p[0]-300)*.25,182,"#5c5248",{arrow:1,sw:1.6}));
W.ro=[["approve","check",OKP,120],["approve with conditions","triangle-alert",{fill:"#fde68a",stroke:"#b45309"},300],["reject","x",BADP,490]].map(r=>{const p=pill(svg,r[0],{fs:13,icon:r[1],...r[2]});S(p,{x:r[3],y:310});return reg(p)});
W.rr=G();[[250,227,140,286],[300,231,300,286],[350,227,480,286]].forEach(l=>LN(W.rr,...l,"#5c5248",{arrow:1,sw:1.6}));
W.b1=TX(300,380,"A review board is a small group from different fields that decides on",{fs:13,fill:TXT,wt:600});W.b1b=TX(300,402,"higher-risk launches. Low-risk uses can skip it.",{fs:13,fill:TXT,wt:600});W.b2=TX(300,434,"Its decisions are written down, with owners for the conditions.",{fs:13});
/* 4 incident */
W.in=[["detect","a customer complains, an alert fires","radar",90],["contain","kill switch: drafts go to staff only","power",170],["investigate","use the audit log to see which replies","search",250],["fix","change the prompt or tests, then re-check","wrench",330],["learn and tell","inform those affected, update the checklist","book-open",410]].map((r,i)=>{const g=G();const p=pill(g,r[0],{fs:14,icon:r[2],fill:i==1?"#fde9d6":"#dbe7ff",stroke:i==1?BAD:EDGE});S(p,{x:120,y:r[3]});txt(g,230,r[3]+5,r[1],{fs:13,wt:600});if(i<4)LN(g,120,r[3]+22,120,r[3]+56,"#5c5248",{arrow:1,sw:1.6});return g});
W.n1=TX(300,480,"Decide the plan, and who is on call, before anything goes wrong.",{fs:13.5,fill:TXT,wt:600});
/* 5 recap */
W.r=[["impact assessment before building","clipboard-list",INP],["review board for the higher-risk launch","users",{fill:"#dbe7ff",stroke:EDGE}],["checklist ticked: owner, tests, review, logs, kill switch","list-checks",{fill:"#dbe7ff",stroke:EDGE}],["incident plan ready: detect, contain, learn","siren",{fill:"#dbe7ff",stroke:EDGE}],["a bad draft is caught by staff, not sent","check",OKP]].map((r,i)=>PL(300,80+i*80,r[0],{fs:13,icon:r[1],...r[2]}));
fin()}
const STEPS=[
tl=>{show(tl,W.t,.3);tl.to(W.b,{autoAlpha:1,duration:.5},1);W.x.forEach((e,i)=>show(tl,e,2+i*.6));show(tl,W.p0,4.2)},
tl=>{clear(tl,[W.ia,W.i1,W.i2]);tl.to(W.ia,{autoAlpha:1,duration:.5},.3);show(tl,W.i1,2);show(tl,W.i2,2.8)},
tl=>{clear(tl,[W.cl,W.ck.map(c=>c.g),W.cx,W.c1,W.c2]);tl.to(W.cl,{autoAlpha:1,duration:.5},.3);W.ck.forEach((c,i)=>{tl.to(c.g,{autoAlpha:1,duration:.3},.7+i*.35)});show(tl,W.cx,3.2);show(tl,W.c1,3.8);show(tl,W.c2,4.5)},
tl=>{clear(tl,[W.rl,W.rb,W.ra,W.ro,W.rr,W.b1,W.b1b,W.b2]);W.rl.forEach((e,i)=>show(tl,e,.3+i*.2));tl.to(W.ra,{autoAlpha:1,duration:.4},1.4);show(tl,W.rb,1.6);tl.to(W.rr,{autoAlpha:1,duration:.4},2.4);W.ro.forEach((e,i)=>show(tl,e,2.6+i*.3));[W.b1,W.b1b,W.b2].forEach((e,i)=>show(tl,e,3.8+i*.6))},
tl=>{clear(tl,[W.in,W.n1]);W.in.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.4},.4+i*.7));show(tl,W.n1,4.2)},
tl=>{clear(tl);W.r.forEach((e,i)=>show(tl,e,.4+i*.8))}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What happens when a team ships AI with no process?",h:"A bad reply goes out",b:`<p>Our assistant drafts replies to customer complaints. One draft tells an upset customer "that is not our problem", and it is sent.</p><p>Nobody reviewed it, nobody owns the fix, and there is no plan.</p>`,k:"Without process, mistakes reach customers first.",f:"The assistant and reply are examples."},
{t:"Impact",tag:"STEP 1",q:"What should we ask before building?",h:"An impact assessment",b:`<p>An <b>impact assessment</b> is a short written look, done before the build, at who is affected, what could go wrong, how bad and how likely it is, and what reduces the risk.</p><p>Ours ends in "go, with these conditions": staff review each draft and we test the tone.</p>`,k:"Think about people affected before writing code.",f:"This builds on the earlier AI risk assessment lesson."},
{t:"Checklist",tag:"STEP 2",q:"How do we know we are ready to launch?",h:"A release checklist",b:`<p>A <b>release checklist</b> turns "are we ready?" into yes-or-no questions: owner named, tests run, fairness checked, a person reviewing drafts, logs on, kill switch ready.</p><p>One unticked box blocks the launch.</p>`,k:"Ready means every item is ticked.",f:"The items are examples; build your list from your risk assessment."},
{t:"Board",tag:"STEP 3",q:"Who decides on the risky ones?",h:"A review board",b:`<p>A <b>review board</b> is a small group from product, engineering, privacy and legal, security and support. It reviews higher-risk launches and decides: approve, approve with conditions, or reject.</p><p>Decisions are written down, and each condition has an owner.</p>`,k:"Different viewpoints, one recorded decision.",f:"Low-risk uses can skip the board; set the threshold from your risk tiers."},
{t:"Incident",tag:"STEP 4",q:"What if it goes wrong anyway?",h:"An incident plan",b:`<p>Plan first: detect the problem, contain it with a kill switch, investigate with the audit log, fix it, then tell those affected and update the checklist.</p><p>Decide who is on call before you need them.</p>`,k:"Practise the response before the incident."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what happens to a bad draft now?",h:"Caught before it is sent",b:`<p>The assessment set the condition of human review, the board approved with conditions, and the checklist confirmed it was in place.</p><p>The rude draft is fixed by a staff member. If something slips through, the incident plan is ready.</p>`,k:"Assess, review, check, and be ready to respond."}];
const LEARN=["Why process matters","What an impact assessment asks","What a release checklist does","What a review board decides","How to respond to incidents"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["Assess impact first, use a checklist and review board, and have an incident plan ready",1,"Right. Prevent, gate, and respond."],["Test only after launch, based on complaints",0,"No. Customers would find the problems first."],["Every AI feature needs the full board",0,"No. Match the process to the risk tier."]];
