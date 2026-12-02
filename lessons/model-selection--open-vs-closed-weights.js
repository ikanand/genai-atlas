/* Running example: Orbit, a small team adding a reply-drafting feature. Volumes, prices and costs are made-up examples. */
const DK="#4b4339",CR="#fffaf3";
function ok(p,t,x,y,o={}){const g=pill(p,t,{fs:o.fs||13.5,icon:o.bad?"x":"check",fill:o.bad?"#fde9d6":GREENBG,stroke:o.bad?BAD:GOOD,tc:o.bad?BAD:"#2c4a17",ic:o.bad?BAD:GOOD});S(g,{x,y});return g}
function buildWorld(){resetWorld();
/* 0 problem */
W.app=pill(svg,"Orbit's app",{fs:16,icon:"app-window",fill:"#cfe0ff",stroke:EDGE});S(W.app,{x:80,y:300});
W.c1=mk("g",{},svg);box(W.c1,190,90,380,190);txt(W.c1,210,125,"Door 1: call a managed model",{fs:15,wt:700});txt(W.c1,210,160,"The provider runs the model.",{fs:13.5,fill:MUTE});txt(W.c1,210,184,"We send requests over the internet",{fs:13.5,fill:MUTE});txt(W.c1,210,208,"and pay per token.",{fs:13.5,fill:MUTE});W.c1i=iconEl("cloud",22);
W.c2=mk("g",{},svg);box(W.c2,190,320,380,190);txt(W.c2,210,355,"Door 2: run open weights ourselves",{fs:15,wt:700});txt(W.c2,210,390,"We download the model's weights",{fs:13.5,fill:MUTE});txt(W.c2,210,414,"and run them on our own servers.",{fs:13.5,fill:MUTE});txt(W.c2,210,438,"We pay for the machines.",{fs:13.5,fill:MUTE});
W.a1=arrow(svg,150,285,188,200);W.a2=arrow(svg,150,315,188,400);
W.q0=txt(svg,300,560,"Same feature, two very different ways to get a model.",{fs:13.5,fill:MUTE,a:"middle"});
/* 1 managed */
W.m_app=pill(svg,"Orbit's app",{fs:15,icon:"app-window",fill:"#cfe0ff",stroke:EDGE});S(W.m_app,{x:80,y:230});
W.m_p=panel(svg,230,110,330,240,"Provider's servers","cloud");
W.m_box=mk("g",{},svg);box(W.m_box,270,190,250,110,{fill:DK});txt(W.m_box,395,238,"closed model",{fs:16,wt:700,a:"middle",fill:CR});txt(W.m_box,395,264,"weights never leave",{fs:13,a:"middle",fill:"#d9cfc1"});
W.m_ar=arrow(svg,152,230,228,230);W.m_pk=dot(svg);
W.m_n=[ok(svg,"no servers to run",150,410,{fs:14}),ok(svg,"pay per token",400,410,{fs:14}),ok(svg,"provider upgrades it",160,462,{fs:14}),ok(svg,"cannot inspect weights",410,462,{fs:14,bad:1})];
W.m_t=txt(svg,300,530,"We only see the API, a request in and an answer out.",{fs:13.5,fill:MUTE,a:"middle"});
/* 2 self-host */
W.s_p=panel(svg,30,100,540,250,"Our own network","server");
W.s_app=pill(svg,"Orbit's app",{fs:15,icon:"app-window",fill:"#cfe0ff",stroke:EDGE});S(W.s_app,{x:115,y:230});
W.s_gpu=mk("g",{},svg);box(W.s_gpu,300,170,230,120,{fill:"#e4f0d4"});txt(W.s_gpu,415,208,"GPU server",{fs:16,wt:700,a:"middle"});const wf=pill(W.s_gpu,"weights file",{fs:14,icon:"file-box",fill:PAPER,stroke:EDGE});S(wf,{x:415,y:248});
W.s_ar=arrow(svg,192,230,298,230);
W.s_n=[ok(svg,"data stays inside",150,410,{fs:14}),ok(svg,"we choose the version",420,410,{fs:14}),ok(svg,"we can change the model",165,462,{fs:14}),ok(svg,"we pay for GPUs and staff",420,462,{fs:14,bad:1})];
W.s_t=txt(svg,300,530,"Scaling, updates and monitoring are now our job.",{fs:13.5,fill:MUTE,a:"middle"});
/* 3 cost chart */
W.ch=panel(svg,40,100,520,330,"Monthly cost by volume (example prices)","line-chart");
const X0=100,X1=520,Y0=380,Y1=170,xs=r=>X0+(X1-X0)*r/4,ys=d=>Y0-(Y0-Y1)*d/8000;
mk("line",{x1:X0,y1:Y0,x2:X1,y2:Y0,stroke:EDGE,"stroke-width":1.8},W.ch);mk("line",{x1:X0,y1:Y0,x2:X0,y2:Y1-10,stroke:EDGE,"stroke-width":1.8},W.ch);
txt(W.ch,X1,Y0+36,"requests per month (millions)",{fs:12,fill:MUTE,a:"end"});txt(W.ch,X0+8,Y1-14,"cost per month",{fs:12,fill:MUTE});
[0,1,2,3,4].forEach(r=>txt(W.ch,xs(r),Y0+16,String(r),{fs:12,fill:MUTE,a:"middle"}));
W.l1=mk("path",{d:`M${xs(0)} ${ys(0)} L${xs(4)} ${ys(8000)}`,stroke:"#4b6cb7","stroke-width":4,fill:"none"},svg);
W.ol=mk("line",{x1:xs(.2),y1:Y0,x2:xs(.2),y2:276,stroke:EDGE,"stroke-width":1.5,"stroke-dasharray":"4 3"},svg);
W.l2=mk("path",{d:`M${xs(0)} ${ys(3000)} L${xs(4)} ${ys(3000)}`,stroke:"#3f7a22","stroke-width":4,fill:"none"},svg);
W.lb1=txt(svg,xs(2.9),ys(5800)-14,"managed API",{fs:13,wt:700,a:"end",fill:"#4b6cb7"});
W.lb2=txt(svg,xs(4)-6,ys(3000)+20,"self-host",{fs:13,wt:700,a:"end",fill:"#3f7a22"});
W.x=pill(svg,"break-even ≈ 1.5M",{fs:12.5,icon:"git-commit-horizontal",fill:AMBER,stroke:"#b4561c",tc:"#7a3410",ic:"#7a3410"});S(W.x,{x:300,y:336});
W.or=pill(svg,"Orbit: 0.2M",{fs:12.5,icon:"map-pin",fill:"#cfe0ff",stroke:EDGE});S(W.or,{x:176,y:262});
W.cn=txt(svg,300,462,"API: $2 per 1,000 requests. Self-host: $3,000 a month, any volume.",{fs:12.5,fill:MUTE,a:"middle"});
W.cn2=txt(svg,300,486,"Staff time to run it is not in the green line.",{fs:12.5,fill:MUTE,a:"middle"});
/* 4 licence */
W.lp=panel(svg,40,100,520,330,"What \"open\" can mean","scale");
const LR=[["Open weights","The weights file can be downloaded.",1],["Open training data","Often not shared, even when weights are.",0],["Licence","Sets what you may do. Read it.",1]];
W.lr=LR.map((r,i)=>{const y=170+i*84;const e=mk("g",{},W.lp);mk("rect",{x:56,y:y-8,width:488,height:70,rx:8,fill:i==2?AMBER:"#efe7da","fill-opacity":.8},e);txt(e,72,y+16,r[0],{fs:15,wt:700});txt(e,72,y+42,r[1],{fs:13,fill:MUTE});return e});
W.ln=txt(svg,300,462,"Some licences limit commercial use, set caps on users or ask for credit.",{fs:13,fill:MUTE,a:"middle"});
W.ln2=txt(svg,300,486,"\"Open weights\" is not the same as \"free to do anything\".",{fs:13,fill:MUTE,a:"middle"});
/* 5 customisation */
W.cp=panel(svg,40,100,250,330,"Open weights","unlock");W.cq=panel(svg,310,100,250,330,"Managed API","lock");
const CA=[["can fine-tune freely",1],["can inspect and test",1],["version pinned for years",1]],CB=[["tuning only if offered",0],["weights stay hidden",0],["versions can be retired",0]];
W.ca=CA.map((r,i)=>ok(svg,r[0],165,185+i*66,{fs:13}));W.cb=CB.map((r,i)=>ok(svg,r[0],435,185+i*66,{fs:13,bad:1}));
W.cn5=txt(svg,300,462,"Fine-tuning changes the weights (covered in When to fine-tune).",{fs:13,fill:MUTE,a:"middle"});
W.cn6=txt(svg,300,486,"With a closed model the provider decides what you may change.",{fs:13,fill:MUTE,a:"middle"});
/* 6 solved */
W.v=panel(svg,40,100,520,250,"Orbit's decision","check-circle",{head:"#cfe5b4"});
txt(W.v,60,176,"Today: 200,000 requests a month",{fs:15,wt:700});txt(W.v,60,204,"Managed API: about $400. Self-host: $3,000.",{fs:14});
mk("line",{x1:56,y1:224,x2:544,y2:224,stroke:EDGE,"stroke-width":1.2},W.v);txt(W.v,60,252,"Re-check when:",{fs:14,wt:700});
["volume nears break-even","data may no longer leave our network","we need to change the model"].forEach((s,i)=>txt(W.v,76,282+i*24,"→ "+s,{fs:13.5}));
W.vp=pill(svg,"Start with the managed API",{fs:17,icon:"badge-check",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.vp,{x:300,y:410});
W.vn=txt(svg,300,462,"The choice is not forever. Orbit keeps its model call behind one function,",{fs:12.5,fill:MUTE,a:"middle"});
W.vn2=txt(svg,300,484,"so switching to open weights later changes one place.",{fs:12.5,fill:MUTE,a:"middle"});
hid(W.app,W.c1,W.c2,W.a1,W.a2,W.q0,W.m_app,W.m_p,W.m_box,W.m_ar,W.m_pk,...W.m_n,W.m_t,W.s_p,W.s_app,W.s_gpu,W.s_ar,...W.s_n,W.s_t,W.ch,W.l1,W.l2,W.lb1,W.lb2,W.x,W.or,W.ol,W.cn,W.cn2,W.lp,W.ln,W.ln2,W.cp,W.cq,...W.ca,...W.cb,W.cn5,W.cn6,W.v,W.vp,W.vn,W.vn2);
S(W.lr,{autoAlpha:0});
}
const ALL0=()=>[W.app,W.c1,W.c2,W.a1,W.a2,W.q0];
const STEPS=[
tl=>{inn(tl,W.app,.3,{x:80,y0:300});inn(tl,W.c1,1.2);inn(tl,W.c2,2);draw(tl,W.a1,1,.5);draw(tl,W.a2,1.8,.5);inn(tl,W.q0,3.2)},
tl=>{out(tl,ALL0(),0,.4);inn(tl,W.m_app,.5,{x:80,y0:230});tl.to([W.m_p,W.m_box],{autoAlpha:1,duration:.5},.8);draw(tl,W.m_ar,1.4,.5);travel(tl,W.m_pk,152,230,215,230,2,.6);tl.to(W.m_ar,{autoAlpha:1},2);W.m_n.forEach((p,i)=>inn(tl,p,3+i*.5,{x:[150,400,160,410][i],y0:[410,410,462,462][i]}));inn(tl,W.m_t,5.2)},
tl=>{out(tl,[W.m_app,W.m_p,W.m_box,W.m_ar,...W.m_n,W.m_t],0,.4);tl.to(W.s_p,{autoAlpha:1,duration:.5},.5);inn(tl,W.s_app,.8,{x:115,y0:230});tl.to(W.s_gpu,{autoAlpha:1,duration:.5},1.1);draw(tl,W.s_ar,1.6,.5);W.s_n.forEach((p,i)=>inn(tl,p,2.6+i*.5,{x:[150,420,165,420][i],y0:[410,410,462,462][i]}));inn(tl,W.s_t,4.8)},
tl=>{out(tl,[W.s_p,W.s_app,W.s_gpu,W.s_ar,...W.s_n,W.s_t],0,.4);tl.to(W.ch,{autoAlpha:1,duration:.5},.5);draw(tl,W.l1,1.2,1.2);inn(tl,W.lb1,2.2);draw(tl,W.l2,2.6,.8);inn(tl,W.lb2,3.2);inn(tl,W.x,4,{x:300,y0:336});inn(tl,W.or,4.8,{x:176,y0:262});tl.to(W.ol,{autoAlpha:1,duration:.4},4.8);inn(tl,W.cn,5.6);inn(tl,W.cn2,6)},
tl=>{out(tl,[W.ch,W.l1,W.l2,W.lb1,W.lb2,W.x,W.or,W.ol,W.cn,W.cn2],0,.4);tl.to(W.lp,{autoAlpha:1,duration:.5},.5);tl.to(W.lr,{autoAlpha:1,duration:.4,stagger:.7},1.2);inn(tl,W.ln,3.6);inn(tl,W.ln2,4.1)},
tl=>{out(tl,[W.lp,W.lr,W.ln,W.ln2],0,.4);tl.to([W.cp,W.cq],{autoAlpha:1,duration:.5},.5);W.ca.forEach((p,i)=>inn(tl,p,1.2+i*.5,{x:165,y0:185+i*66}));W.cb.forEach((p,i)=>inn(tl,p,1.4+i*.5,{x:435,y0:185+i*66}));inn(tl,W.cn5,3.6);inn(tl,W.cn6,4.1)},
tl=>{out(tl,[W.cp,W.cq,...W.ca,...W.cb,W.cn5,W.cn6],0,.4);tl.to(W.v,{autoAlpha:1,duration:.5},.5);inn(tl,W.vp,1.8,{x:300,y0:410});inn(tl,W.vn,2.6);inn(tl,W.vn2,3)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Orbit wants a reply-drafting feature. Where does the model come from?",h:"Two ways to get a model",b:`<p>Orbit is a small team adding a feature that drafts replies. They can call a model that a provider runs, or run a model on their own servers.</p><p>The model's <b>weights</b> are its learned numbers, stored in a file. Who holds that file changes almost everything.</p>`,k:"Closed weights: the provider holds the file. Open weights: you can download it."},
{t:"Managed API",tag:"STEP 1",q:"What does calling a managed model look like?",h:"The provider runs it",b:`<p>Orbit's app sends a request over the internet and gets an answer back. There are no servers to run, and the provider handles upgrades.</p><p>In return, Orbit cannot see the weights, and the provider decides when a model version changes or retires.</p>`,k:"Managed API: easy to start, pay per token, less control."},
{t:"Self-hosting",tag:"STEP 2",q:"And running it ourselves?",h:"Open weights on our own servers",b:`<p>Orbit downloads an open-weights model and runs it on its own GPU server. Data never leaves its network, and it chooses the version.</p><p>But it now pays for GPUs and does the scaling, updates and monitoring itself.</p>`,k:"Self-hosting: more control and privacy, more work and fixed cost.",f:"Not every managed provider is closed, and some run open models for you. This lesson compares the two extremes."},
{t:"Cost",tag:"STEP 3",q:"Which is cheaper?",h:"It depends on volume",b:`<p>A managed API charges per request, so cost grows with volume. A GPU server costs the same each month, busy or idle.</p><p>At low volume the API wins. Past a <b>break-even</b> volume, self-hosting costs less per request.</p>`,k:"Pay per use is cheap when small. Fixed cost wins when busy.",f:"Prices and volumes are made-up. The green line leaves out the staff time needed to run the servers."},
{t:"Licences",tag:"STEP 4",q:"Is an open model free to use?",h:"Open weights still have a licence",b:`<p>Open weights means the file can be downloaded. The <b>licence</b> says what you may do with it, and the training data is often not shared.</p><p>Some licences limit commercial use, cap the number of users or require credit. Read the terms before you build on one.</p>`,k:"Check the licence. Open weights is not the same as no limits.",f:"Licence terms differ for each model. This lesson does not describe any one licence."},
{t:"Customising",tag:"STEP 5",q:"What can we change?",h:"Control over the model itself",b:`<p>With the weights in hand, Orbit can fine-tune the model, inspect it and keep one exact version for years.</p><p>With a closed model, the provider decides. Some offer fine-tuning, some do not, and old versions can be retired.</p>`,k:"Open weights give you the controls. Closed models give you convenience.",f:"Fine-tuning is covered in When to fine-tune."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what does Orbit choose?",h:"Start managed, re-check later",b:`<p>Orbit sends 200,000 requests a month. At the example prices, the API costs about $400 and self-hosting $3,000.</p><p>They start with the API and re-check when volume, privacy rules or the need to customise change.</p>`,k:"Choose by volume, data rules and control needed, and keep the option to switch.",f:"All numbers are examples."}];
const LEARN=["What weights are and who holds them","Managed API: ease and less control","Self-hosting: control and more work","Where cost breaks even","What a licence limits","What open weights let you change"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Volume, data rules, control needed and licence terms",1,"Right. Those decide which side fits, and the answer can change over time."],["Open models are always cheaper",0,"No. GPUs and staff cost money, and at low volume an API can be cheaper."],["Open weights mean no licence applies",0,"No. Open weights still come with a licence, and some limit use."]];
