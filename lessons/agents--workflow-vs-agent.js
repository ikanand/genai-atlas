/* Running example: a support inbox with three example emails. */
const EM=[["Where is my order?","needs: look up order, write reply"],["I was charged twice.","needs: look up order, maybe refund, write reply"],["The site will not load.","needs: check status page, write reply"]];
const stat=(p,x,y,w,h,icon,title,tag,fill)=>{const g=mk("g",{},p);box(g,x,y,w,h,{flat:1,fill:fill||PAPER});const ic=iconEl(icon,24);ic.setAttribute("x",x+w/2-12);ic.setAttribute("y",y+12);ic.setAttribute("color",TXT);g.appendChild(ic);txt(g,x+w/2,y+58,title,{fs:13,wt:700,a:"middle"});txt(g,x+w/2,y+78,tag,{fs:12,fill:MUTE,a:"middle"});return g};
function buildWorld(){resetWorld();
/* step 0 */
W.em=EM.map((e,i)=>{const g=mk("g",{},svg);const y=90+i*100;box(g,50,y,500,80,{flat:1,fill:i===0?AMBER:PAPER});const ic=iconEl("mail",24);ic.setAttribute("x",68);ic.setAttribute("y",y+18);ic.setAttribute("color",TXT);g.appendChild(ic);txt(g,106,y+34,e[0],{fs:16,wt:700});txt(g,106,y+58,e[1],{fs:12.5,fill:MUTE});return g});
W.eh=txt(svg,300,60,"Support inbox (example emails)",{fs:13,fill:MUTE,a:"middle",wt:600});
W.e1=txt(svg,300,420,"Each email needs different steps.",{fs:14,a:"middle",wt:600});
W.e2=txt(svg,300,446,"Your code, or the model, could choose them.",{fs:13.5,fill:MUTE,a:"middle"});
/* step 1: workflow */
W.wh=pill(svg,"Workflow: your code fixes the order",{fs:14,icon:"workflow",fill:BLUE,stroke:EDGE});S(W.wh,{x:300,y:110});
const ST=[["mail","Read email","code",25,PAPER],["search","Look up order","code",170,PAPER],["brain","Draft reply","LLM call","315","#dbe7ff"],["send","Send reply","code",460,PAPER]];
W.st=ST.map(s=>stat(svg,25+[0,145,290,435][ST.indexOf(s)],200,115,100,s[0],s[1],s[2],s[4]));
W.sa=[0,1,2].map(i=>arrow(svg,25+i*145+118,250,25+(i+1)*145-3,250));
W.sp=pill(svg,"Where is my order?",{fs:12,fill:AMBER,stroke:"#b4561c"});
W.sw1=txt(svg,300,370,"The same four steps, in the same order, every time.",{fs:13.5,a:"middle",wt:600});
W.sw2=txt(svg,300,396,"Predictable, cheap and easy to test.",{fs:13.5,fill:MUTE,a:"middle"});
W.sw3=txt(svg,300,422,"The LLM only writes the reply; code runs the rest.",{fs:13.5,fill:MUTE,a:"middle"});
/* step 2: branching code */
W.cp=panel(svg,40,80,520,300,"Your code","code");
const CL=[["if the email is about an order","path A",150,"#cfe5b4"],["if the email is about a refund","path B",210,"#cfe5b4"],["if the email is about an outage","path C",270,"#cfe5b4"]];
W.cl=CL.map(c=>{const g=mk("g",{},svg);txt(g,62,c[2]+5,c[0],{fs:14,wt:600});const p=pill(g,c[1],{fs:13,fill:c[3],stroke:GOOD});S(p,{x:500,y:c[2]});return g});
W.cx=mk("g",{},svg);txt(W.cx,62,335,"any other email",{fs:14,wt:600});{const p=pill(W.cx,"no path",{fs:13,icon:"x",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD});S(p,{x:500,y:330})}
W.cn1=txt(svg,300,430,"Every new kind of email needs a new path,",{fs:13.5,a:"middle",wt:600});
W.cn2=txt(svg,300,456,"and each path has its own cases, such as refund or no refund.",{fs:13,fill:MUTE,a:"middle"});
W.cn3=txt(svg,300,482,"An email nobody planned for fails.",{fs:13,fill:MUTE,a:"middle"});
/* step 3: agent hub */
W.ah=pill(svg,"Agent: the model chooses the next step",{fs:14,icon:"bot",fill:AMBER,stroke:"#b4561c"});S(W.ah,{x:300,y:50});
W.aq=pill(svg,"I was charged twice.",{fs:13,icon:"mail",fill:AMBER,stroke:"#b4561c"});S(W.aq,{x:300,y:105});
W.hub=pill(svg,"LLM",{fs:20,w:60,icon:"brain",fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"});S(W.hub,{x:300,y:300});
const TP=[["lookup_order",150,210],["issue_refund",450,210],["check_status_page",150,430],["write_reply",450,430]];
W.tp=TP.map(t=>{const g=pill(svg,t[0],{fs:13,icon:"wrench",fill:PAPER,stroke:EDGE});S(g,{x:t[1],y:t[2]});return g});
W.tl=TP.map(t=>mk("line",{x1:300,y1:300,x2:t[1],y2:t[2],stroke:"#8b8378","stroke-width":1.6,"stroke-dasharray":"5 5"},svg));
W.tl.forEach(l=>svg.insertBefore(l,W.hub));
W.nb=[["1",0],["2",1],["3",3]].map(n=>{const g=mk("g",{},svg);mk("circle",{r:13,fill:"#cfe5b4",stroke:GOOD,"stroke-width":2},g);txt(g,0,5,n[0],{fs:13,wt:700,a:"middle"});const t=TP[n[1]];S(g,{x:t[1]-W.tp[n[1]].pw/2-6,y:t[2]-18});return g});
W.an1=txt(svg,300,500,"The model picked three tools, in this order, for this email.",{fs:13,a:"middle",wt:600});
W.an2=txt(svg,300,524,"check_status_page was not needed, so it was skipped.",{fs:12.5,fill:MUTE,a:"middle"});
/* step 4: bars */
W.bh=[["Workflow",170],["Agent",430]].map(h=>{const p=pill(svg,h[0],{fs:14,fill:h[0]==="Workflow"?BLUE:AMBER,stroke:EDGE});S(p,{x:h[1],y:60});return p});
const CR=[["Predictable path",0,"same every run"],["Cost and time",0,"fewer model calls"],["Easy to test",0,"few paths to check"],["Handles new cases",1,"the model adapts"],["Open-ended tasks",1,"the model picks steps"]];
W.cr=CR.map((c,i)=>{const g=mk("g",{},svg);const y=110+i*76;txt(g,60,y+4,c[0],{fs:13.5,wt:700});mk("rect",{x:60,y:y+14,width:236,height:34,rx:8,fill:"#e8dfd2"},g);mk("rect",{x:304,y:y+14,width:236,height:34,rx:8,fill:"#e8dfd2"},g);const wx=c[1]===0?60:304;const f=mk("rect",{x:wx,y:y+14,width:236,height:34,rx:8,fill:"#cfe5b4",stroke:GOOD,"stroke-width":1.6},g);txt(g,wx+118,y+36,c[2],{fs:13,wt:600,a:"middle",fill:"#2c4a17"});return g});
W.bn=txt(svg,300,520,"Green marks the stronger side. These are general tendencies, not measurements.",{fs:12,fill:MUTE,a:"middle"});
/* step 5: decision */
W.dr=pill(svg,"Steps stay the same every time",{fs:14,icon:"list-checks",fill:PAPER,stroke:EDGE});S(W.dr,{x:300,y:80});
W.dy=arrow(svg,240,100,160,196);W.dn=arrow(svg,360,100,440,196);
W.dyl=txt(svg,185,150,"yes",{fs:13,fill:GOOD,wt:700,a:"middle"});W.dnl=txt(svg,415,150,"no",{fs:13,fill:"#b4561c",wt:700,a:"middle"});
const cardk=(x,icon,title,ls,fill)=>{const g=mk("g",{},svg);box(g,x,200,255,150,{flat:1,fill});const ic=iconEl(icon,22);ic.setAttribute("x",x+14);ic.setAttribute("y",214);g.appendChild(ic);txt(g,x+44,231,title,{fs:16,wt:700});ls.forEach((l,i)=>txt(g,x+16,266+i*26,l,{fs:12.5,fill:MUTE}));return g};
W.dcw=cardk(30,"workflow","Workflow",["Code sets the order.","An LLM call does single steps.","Cheaper and easier to test."],"#dbe7ff");
W.dca=cardk(315,"bot","Agent",["The model chooses the steps.","Add limits so it cannot loop.","Costs more, harder to test."],"#fde9d6");
W.ds=pill(svg,"Start simple: one call, then a workflow, then an agent",{fs:13.5,icon:"footprints",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.ds,{x:300,y:410});
W.dm=txt(svg,300,462,"Mixing is common: a workflow can contain an agent step.",{fs:13,fill:MUTE,a:"middle"});
/* step 6: recap */
const RC=[["Where is my order?","Workflow","two fixed steps",0],["I was charged twice.","Agent","next step depends on the lookup",1],["The site will not load.","Workflow","check status page, write reply",0]];
W.rc=RC.map((r,i)=>{const g=mk("g",{},svg);const y=90+i*130;box(g,40,y,520,100,{flat:1,fill:PAPER});const ic=iconEl("mail",22);ic.setAttribute("x",56);ic.setAttribute("y",y+14);g.appendChild(ic);txt(g,90,y+31,r[0],{fs:15,wt:700});arrow(g,300,y+44,300,y+60,{sw:1.8});const p=pill(g,r[1],{fs:13.5,icon:r[3]?"bot":"workflow",fill:r[3]?AMBER:BLUE,stroke:EDGE});S(p,{x:130,y:y+74});txt(g,200,y+79,r[2],{fs:12.5,fill:MUTE});return g});
W.rf=txt(svg,300,500,"Each email gets the design that fits it.",{fs:14,a:"middle",wt:600});
W.rf2=txt(svg,300,526,"Choices are examples; real teams may choose differently.",{fs:12,fill:MUTE,a:"middle"});
hid(...W.em,W.eh,W.e1,W.e2,W.wh,...W.st,...W.sa,W.sp,W.sw1,W.sw2,W.sw3,W.cp,...W.cl,W.cx,W.cn1,W.cn2,W.cn3,W.ah,W.aq,W.hub,...W.tp,...W.tl,...W.nb,W.an1,W.an2,...W.bh,...W.cr,W.bn,W.dr,W.dy,W.dn,W.dyl,W.dnl,W.dcw,W.dca,W.ds,W.dm,...W.rc,W.rf,W.rf2);
}
const SX=[82,227,372,517];
const STEPS=[
tl=>{inn(tl,W.eh,.2);W.em.forEach((g,i)=>inn(tl,g,.8+i*1.2));inn(tl,W.e1,4.8);inn(tl,W.e2,5.4)},
tl=>{out(tl,[...W.em,W.eh,W.e1,W.e2],0,.4);inn(tl,W.wh,.6,{x:300,y0:110});W.st.forEach((g,i)=>{inn(tl,g,1.2+i*.5);if(i<3)tl.to(W.sa[i],{autoAlpha:1,duration:.3},1.5+i*.5)});
tl.set(W.sp,{x:20,y:250,autoAlpha:1},3.6);SX.forEach((x,i)=>tl.to(W.sp,{x:x,duration:.7,ease:"power1.inOut"},4.0+i*1.0));tl.to(W.sp,{autoAlpha:0,duration:.3},8.0);inn(tl,W.sw1,5.0);inn(tl,W.sw2,5.6);inn(tl,W.sw3,6.2)},
tl=>{out(tl,[W.wh,...W.st,...W.sa,W.sp,W.sw1,W.sw2,W.sw3],0,.4);tl.to(W.cp,{autoAlpha:1,duration:.5},.5);W.cl.forEach((g,i)=>inn(tl,g,1.2+i*.9));inn(tl,W.cx,4.2);inn(tl,W.cn1,5.4);inn(tl,W.cn2,6.0);inn(tl,W.cn3,6.6)},
tl=>{out(tl,[W.cp,...W.cl,W.cx,W.cn1,W.cn2,W.cn3],0,.4);inn(tl,W.ah,.6,{x:300,y0:50});inn(tl,W.aq,1.2,{x:300,y0:105});tl.to(W.hub,{autoAlpha:1,duration:.5},1.8);W.tp.forEach((g,i)=>{tl.to(W.tl[i],{autoAlpha:1,duration:.3},2.2+i*.2);tl.to(g,{autoAlpha:1,duration:.4},2.4+i*.2)});
W.nb.forEach((n,i)=>{tl.fromTo(n,{autoAlpha:0,scale:.5,svgOrigin:`${gsap.getProperty(n,"x")} ${gsap.getProperty(n,"y")}`},{autoAlpha:1,scale:1,duration:.4,ease:"back.out(2)"},4.0+i*1.1)});inn(tl,W.an1,7.4);inn(tl,W.an2,8.0)},
tl=>{out(tl,[W.ah,W.aq,W.hub,...W.tp,...W.tl,...W.nb,W.an1,W.an2],0,.4);W.bh.forEach(h=>tl.to(h,{autoAlpha:1,duration:.4},.6));W.cr.forEach((g,i)=>inn(tl,g,1.2+i*.9));inn(tl,W.bn,6.0)},
tl=>{out(tl,[...W.bh,...W.cr,W.bn],0,.4);inn(tl,W.dr,.6,{x:300,y0:80});tl.to([W.dy,W.dn,W.dyl,W.dnl],{autoAlpha:1,duration:.4},1.4);inn(tl,W.dcw,2.2);inn(tl,W.dca,3.6);inn(tl,W.ds,5.4,{x:300,y0:410});inn(tl,W.dm,6.2)},
tl=>{out(tl,[W.dr,W.dy,W.dn,W.dyl,W.dnl,W.dcw,W.dca,W.ds,W.dm],0,.4);W.rc.forEach((g,i)=>inn(tl,g,.8+i*1.2));inn(tl,W.rf,5.0);inn(tl,W.rf2,5.6)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Who should decide the steps?",h:"Three emails, three different jobs",b:`<p>A support inbox gets emails like <b>"Where is my order?"</b>, <b>"I was charged twice."</b> and <b>"The site will not load."</b> Each needs different steps.</p><p>We could let our code choose the steps, or let the model choose. Which is better?</p>`,k:"The design question: who chooses the next step."},
{t:"Workflow",tag:"STEP 1",q:"What if our code chooses?",h:"A workflow follows a fixed path",b:`<p>A <b>workflow</b> is code that runs steps along a path you wrote. For the order email: read it, look up the order, draft a reply with an LLM call, send it.</p><p>The model does one small job. Your code decides the order.</p>`,k:"Workflow: code defines the path, the model fills in single steps."},
{t:"Limits",tag:"STEP 2",q:"What goes wrong with a fixed path?",h:"Every new case needs new code",b:`<p>Each kind of email needs its own path: A for orders, B for refunds, C for outages. Each path has cases too, such as refund or no refund.</p><p>An email nobody planned for has no path, so it fails.</p>`,k:"Fixed paths are reliable but only for cases you planned."},
{t:"Agent",tag:"STEP 3",q:"What if the model chooses?",h:"An agent picks its own steps",b:`<p>An <b>agent</b> gets the email and a set of tools, and the <b>model chooses</b> which tool to use next. For "I was charged twice" it looked up the order, issued a refund, then wrote the reply.</p><p>It skipped the status-page tool because it did not need it.</p>`,k:"Agent: the model chooses the next step and tool, each turn.",f:"Tool names and the order shown are an example, not a fixed recipe."},
{t:"Trade-offs",tag:"STEP 4",q:"So which is better?",h:"Each wins somewhere",b:`<p>Workflows are more <b>predictable</b>, cheaper, faster and easier to test.</p><p>Agents handle new and open-ended cases, but use more model calls and follow a different path each run.</p>`,k:"More freedom for the model means less predictability.",f:"The bars show general tendencies, not measured numbers."},
{t:"Choosing",tag:"STEP 5",q:"How do I choose?",h:"Ask if the steps stay the same",b:`<p>If the steps stay the same every time, use a workflow. If the path depends on what the model finds along the way, use an agent with limits (covered in Loop control and limits).</p><p>Start simple, and add freedom only when it earns its cost.</p>`,k:"Use the simplest design that does the job.",f:"This is a rule of thumb. Many real systems put an agent step inside a workflow."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how do we handle our three emails?",h:"Match the design to the email",b:`<p>The order email has fixed steps, so a workflow fits. The double-charge email depends on what the lookup shows, so an agent fits. The outage email is two fixed steps, so a workflow fits.</p><p>Same inbox, each email gets the design it needs.</p>`,k:"Fixed steps: workflow. Steps that depend on findings: agent.",f:"These choices are examples; a team could reasonably decide differently."}];
const LEARN=["The three example emails","What a workflow is","Why fixed paths run out","What an agent is","The trade-offs","How to choose"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["When the steps are known in advance and stay the same",1,"Right. A workflow is cheaper and more predictable when the path is known."],["When the task is open-ended and the path is unknown",0,"No. That is where an agent fits better."],["Never, agents are always better",0,"No. Agents add cost, delay and risk that a fixed path avoids."]];
