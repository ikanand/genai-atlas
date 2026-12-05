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
/* Running example: a chat feature served by copies (replicas) of one model. All traffic numbers are examples. */
const REP=(g,x,y,w,label,o={})=>{RC(g,x-w/2,y-28,w,56,o.fill||"#4b4339",{stroke:EDGE,sw:2,rx:10});txt(g,x,y+5,label,{fs:14,wt:700,a:"middle",fill:o.tc||"#fffaf3"})};
const DEM=[20,30,60,110,150,120,70,40],CAP=[40,40,40,80,120,160,120,80],K=1.3,BX=70,BW=44;
function buildWorld(){resetWorld();
/* 0 problem: one replica */
W.cl=PL(300,60,"1,000 users chatting at once",{fs:15,icon:"users",...INP});
W.q=G();for(let i=0;i<12;i++)RC(W.q,60+i*40,170,32,32,"#fde68a",{stroke:EDGE,sw:1.5,rx:5});txt(W.q,60,150,"waiting requests (queue)",{fs:13,fill:MUTE,wt:600});
W.r1=G();REP(W.r1,300,300,200,"one replica");
W.a0=G();LN(W.a0,300,90,300,142,"#5c5248",{arrow:1});LN(W.a0,300,208,300,262,"#5c5248",{arrow:1});
W.w0=PL(300,400,"slow answers, then timeouts",{fs:14,icon:"x",...BADP});
W.t0=TX(300,460,"A replica is one running copy of the model. It can only serve so many",{fs:13.5});W.t0b=TX(300,482,"requests at a time, so the rest wait.",{fs:13.5});
/* 1 across deployments */
W.lb=PL(300,70,"load balancer",{fs:15,icon:"split",fill:"#dbe7ff",stroke:EDGE});
const xs=[110,300,490];W.rp=xs.map((x,i)=>{const g=G();REP(g,x,230,150,"replica "+"ABC"[i]);return g});
W.la=G();xs.forEach(x=>LN(W.la,300,98,x,200,"#5c5248",{arrow:1}));
W.bars=xs.map((x,i)=>{const g=G();RC(g,x-60,300,120,16,"#e8dfd2",{rx:4});const b=RC(g,x-60,300,0,16,"#c2410c",{rx:4});const t=txt(g,x,338,"0 waiting",{fs:13,wt:700,a:"middle"});return{g,b,t}});
W.m1=TX(300,385,"Round robin: take turns, A, B, C, A, B, C.",{fs:14,fill:TXT,wt:600});
W.m2=TX(300,410,"But answers differ in length, so one replica gets stuck with long ones.",{fs:13.5});
W.m3=TX(300,450,"Least busy: send each request to the replica with the shortest queue.",{fs:14,fill:GOOD,wt:700});
W.m4=TX(300,474,"Waiting counts are examples.",{fs:12.5});
/* 2 regions */
W.pr=[[40,"Region 1 (near)",0],[320,"Region 2 (far)",1]].map(r=>{const g=PN(r[0],150,240,200,r[1],"globe");[0,1,2].forEach(i=>{const rr=G();RC(g,r[0]+25+i*65,230,56,44,i<2||r[2]?"#4b4339":"#4b4339",{stroke:EDGE,sw:2,rx:8});txt(g,r[0]+53+i*65,258,"R",{fs:15,wt:700,a:"middle",fill:"#fffaf3"})});return g});
W.cl2=PL(300,70,"users",{fs:15,icon:"users",...INP});
W.ra1=G();LN(W.ra1,260,98,160,148,"#5c5248",{arrow:1});W.l1=TX(170,120,"20 ms",{fs:13,wt:700,fill:GOOD});
W.full=PL(160,330,"all busy",{fs:14,icon:"x",...BADP});
W.ra2=G();LN(W.ra2,340,98,440,148,"#5c5248",{arrow:1,dash:1});W.l2=TX(440,120,"+90 ms",{fs:13,wt:700,fill:"#b45309"});
W.rg1=TX(300,420,"Send each request to the nearest region with room.",{fs:14,fill:TXT,wt:600});
W.rg2=TX(300,444,"If it is full or down, the next region takes over, a bit slower.",{fs:13.5});
W.rg3=TX(300,468,"Delays are examples. Some data may not be allowed to leave a country.",{fs:12.5});
/* 3 autoscaling chart */
W.ch=PN(30,40,540,400,"One day of traffic (example)","chart-line");
W.cb=DEM.map((d,i)=>{const g=G();const h=CAP[i]*K;RC(g,BX+i*56,360-h,BW,h,"#cfe5b4",{stroke:GOOD,sw:1.5,rx:4});txt(g,BX+i*56+BW/2,376,String(CAP[i]/40),{fs:13,wt:700,a:"middle"});return g});
W.cd=G();const pts=DEM.map((d,i)=>[BX+i*56+BW/2,360-d*K]);const pth=mk("path",{d:"M"+pts.map(p=>p.join(",")).join(" L"),fill:"none",stroke:"#c2410c","stroke-width":3.5,"stroke-linejoin":"round"},W.cd);W.cdp=pth;
pts.forEach(p=>mk("circle",{cx:p[0],cy:p[1],r:4.5,fill:"#c2410c"},W.cd));
W.sh=[2,3,4].map(i=>{const g=G();mk("rect",{x:BX+i*56-2,y:360-DEM[i]*K-2,width:BW+4,height:DEM[i]*K-CAP[i]*K+4,fill:"none",stroke:BAD,"stroke-width":2.5,"stroke-dasharray":"4 3",rx:3},g);return g});
W.c1=TX(300,400,"Green bars: replicas running, as capacity. Red line: demand.",{fs:13,fill:TXT,wt:600});
W.c2=TX(300,420,"Number under each bar: replicas. Red boxes: demand beat capacity.",{fs:12.5});
W.c3=TX(300,466,"Autoscaler: add replicas as load rises, remove as it falls.",{fs:13.5,fill:TXT,wt:600});
W.c4=TX(300,490,"A new replica needs minutes to load the model, so it is late.",{fs:13});
/* 4 scale to zero */
W.z1=PN(30,70,255,300,"Keep one warm","flame");W.z2=PN(315,70,255,300,"Scale to zero","moon");
W.z1t=G();txt(W.z1t,157,160,"night, no users",{fs:13,fill:MUTE,a:"middle"});RC(W.z1t,97,185,120,50,"#4b4339",{stroke:EDGE,sw:2,rx:10});txt(W.z1t,157,216,"idle replica",{fs:13.5,wt:700,a:"middle",fill:"#fffaf3"});txt(W.z1t,157,275,"pays all night",{fs:15,wt:700,a:"middle",fill:BAD});txt(W.z1t,157,320,"first user: instant",{fs:15,wt:700,a:"middle",fill:GOOD});
W.z2t=G();txt(W.z2t,442,160,"night, no users",{fs:13,fill:MUTE,a:"middle"});RC(W.z2t,382,185,120,50,"#ece4d6",{stroke:"#b9ad9b",sw:2,rx:10});txt(W.z2t,442,216,"0 replicas",{fs:13.5,wt:700,a:"middle",fill:MUTE});txt(W.z2t,442,275,"pays nothing",{fs:15,wt:700,a:"middle",fill:GOOD});W.z2w=txt(W.z2t,442,320,"first user waits 0 s",{fs:15,wt:700,a:"middle",fill:BAD});
W.z3=TX(300,420,"Scale to zero suits tools used a few times a day.",{fs:14,fill:TXT,wt:600});W.z4=TX(300,444,"The wait is a cold start: loading the model (example: 120 s).",{fs:13.5});W.z5=TX(300,468,"A busy chat feature usually keeps a minimum of one or two replicas.",{fs:13.5});
/* 5 recap */
W.s=[["users arrive","users",INP],["load balancer: least busy","split",{fill:"#dbe7ff",stroke:EDGE}],["regions: nearest with room","globe",{fill:"#dbe7ff",stroke:EDGE}],["autoscaler: replicas follow demand","trending-up",{fill:"#dbe7ff",stroke:EDGE}],["night: scale to zero, cold start","moon",{fill:"#dbe7ff",stroke:EDGE}],["no queue, no idle bill","check",OKP]].map((r,i)=>PL(300,70+i*70,r[0],{fs:14.5,icon:r[1],...r[2]}));
fin()}
const STEPS=[
tl=>{show(tl,W.cl,.3);tl.to(W.q,{autoAlpha:1,duration:.4},.8);W.q.childNodes.forEach((c,i)=>{if(i>0)tl.fromTo(c,{opacity:0},{opacity:1,duration:.15},1+i*.15)});tl.to(W.r1,{autoAlpha:1,duration:.4},.8);tl.to(W.a0,{autoAlpha:1,duration:.4},1.2);show(tl,W.w0,3.6);show(tl,W.t0,4.6);show(tl,W.t0b,5)},
tl=>{clear(tl,[W.lb,W.rp,W.la,W.bars.map(b=>b.g),W.m1,W.m2,W.m3,W.m4]);show(tl,W.lb,.3);W.rp.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.4},.6+i*.15));tl.to(W.la,{autoAlpha:1,duration:.4},1.1);
const rr=[8,3,2],ll=[4,4,5];W.bars.forEach((b,i)=>{tl.to(b.g,{autoAlpha:1,duration:.3},1.6);tl.to(b.b,{attr:{width:rr[i]*12},duration:.6},2);count(tl,b.t,0,rr[i],2,.6,v=>Math.round(v)+" waiting");tl.to(b.b,{attr:{width:ll[i]*12,fill:"#3f7a22"},duration:.6},5.4);count(tl,b.t,rr[i],ll[i],5.4,.6,v=>Math.round(v)+" waiting")});
show(tl,W.m1,1.8);show(tl,W.m2,3);show(tl,W.m3,5);show(tl,W.m4,5.8)},
tl=>{clear(tl,[W.cl2,W.pr,W.ra1,W.l1,W.full,W.ra2,W.l2,W.rg1,W.rg2,W.rg3]);show(tl,W.cl2,.3);W.pr.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.5},.6+i*.2));tl.to(W.ra1,{autoAlpha:1,duration:.4},1.4);show(tl,W.l1,1.6);show(tl,W.full,3);tl.to(W.ra2,{autoAlpha:1,duration:.4},3.8);show(tl,W.l2,4);show(tl,W.rg1,2);show(tl,W.rg2,4.6);show(tl,W.rg3,5.4)},
tl=>{clear(tl,[W.ch,W.cb,W.cd,W.sh,W.c1,W.c2,W.c3,W.c4]);tl.to(W.ch,{autoAlpha:1,duration:.5},.3);W.cb.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.3},.8+i*.25));tl.to(W.cd,{autoAlpha:1,duration:.1},3);draw(tl,W.cdp,3,1.6);W.sh.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.3},5+i*.3));show(tl,W.c1,3.6);show(tl,W.c2,4.2);show(tl,W.c3,5.8);show(tl,W.c4,6.6)},
tl=>{clear(tl,[W.z1,W.z2,W.z1t,W.z2t,W.z3,W.z4,W.z5]);tl.to([W.z1,W.z2],{autoAlpha:1,duration:.5},.3);tl.to([W.z1t,W.z2t],{autoAlpha:1,duration:.5},.8);count(tl,W.z2w,0,120,2.4,1.4,v=>"first user waits "+Math.round(v)+" s");[W.z3,W.z4,W.z5].forEach((e,i)=>show(tl,e,3.2+i*.9))},
tl=>{clear(tl);W.s.forEach((e,i)=>show(tl,e,.4+i*.8))}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What happens when 1,000 users hit one copy of the model?",h:"One replica cannot serve everyone",b:`<p>Our chat feature runs on one <b>replica</b>, one running copy of the model. It serves only so many requests at a time.</p><p>The others join a queue, so answers get slow and then time out.</p>`,k:"A single replica is a ceiling on traffic.",f:"Real capacity depends on the model, the GPU and the answer length."},
{t:"Balance",tag:"STEP 1",q:"With three replicas, who gets which request?",h:"A load balancer spreads the requests",b:`<p>A <b>load balancer</b> sits in front of the replicas and picks one for each request. Round robin takes turns, but answers differ in length, so one replica can be stuck with the long ones.</p><p>Sending each request to the replica with the shortest queue keeps the waiting even.</p>`,k:"Balance by how busy a replica is, not just by turns.",f:"Queue lengths shown are examples."},
{t:"Regions",tag:"STEP 2",q:"What if a whole data centre is full or down?",h:"Spread across regions too",b:`<p>A <b>region</b> is a data-centre area. Users go to the nearest region with spare room, for the lowest delay.</p><p>If it is full or fails, the next region takes over, a little slower. Check first that your data may legally be processed there.</p>`,k:"Nearest region first, another region as the safety net.",f:"The delays shown are examples."},
{t:"Autoscale",tag:"STEP 3",q:"Traffic changes through the day. How many replicas?",h:"Add and remove replicas with demand",b:`<p><b>Autoscaling</b> watches a signal such as queue length or utilisation and adds replicas when it rises, removes them when it falls.</p><p>A new replica must first load the model, which can take minutes, so there are short gaps where demand beats capacity.</p>`,k:"Replicas follow demand, with a delay.",f:"Demand and replica counts are example numbers; one replica is assumed to serve 40 requests."},
{t:"Zero",tag:"STEP 4",q:"What about nights with no users at all?",h:"Scale to zero, and pay the cold start",b:`<p>With <b>scale to zero</b> the last replica is removed when nobody is using the service, so you pay nothing.</p><p>The next user triggers a <b>cold start</b>: the model loads before the first answer. That suits rarely used tools, not busy chat.</p>`,k:"Scale to zero trades money for a first-request wait.",f:"The 120 second cold start is an example."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how do 1,000 users get answers all day?",h:"Balanced, spread and sized to demand",b:`<p>The load balancer sends each request to a replica with room, in the nearest region. The autoscaler keeps enough replicas running for the current load.</p><p>At night the service shrinks to the minimum you chose.</p>`,k:"Balance across copies, regions and time."}];
const LEARN=["Why one replica is not enough","How a load balancer picks","Why regions matter","How autoscaling follows demand","What scale to zero costs"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["Replicas take minutes to load the model, so a spike can briefly beat capacity",1,"Right. That is why you keep a minimum and scale early."],["Autoscaling is instant, so there is never a gap",0,"No. New replicas must load the model first."],["The load balancer makes the model faster",0,"No. It only spreads requests across copies."]];
