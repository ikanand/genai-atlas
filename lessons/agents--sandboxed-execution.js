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
/* Running example: an agent writes Python to analyse a delivery file. Files, hosts and code lines are examples. */
function buildWorld(){resetWorld();A=[];G=[];
/* 0 */
const h0=P("Agent-written code runs on your machine",300,45,{fs:13.5,icon:"code",...AM});
const p0=R(panel(svg,30,85,270,290,"Your machine","laptop"));
const hi=[["personal files","folder"],["API keys (.env)","key"],["company network","network"],["database password","lock"]].map((h,i)=>{const g=R(mk("g",{},svg));const y=140+i*58;box(g,50,y,230,44,{flat:1,fill:PAPER});const ic=iconEl(h[1],20);ic.setAttribute("x",64);ic.setAttribute("y",y+12);g.appendChild(ic);txt(g,98,y+28,h[0],{fs:13.5,wt:600});return g});
const cd=R(panel(svg,340,110,230,150,"Code the agent wrote","code",{head:"#fde9d6"}));
const cl=["delete(files)","open('.env')","upload(keys)"].map((s,i)=>R(txt(svg,358,170+i*30,s,{fs:13,wt:600})));
const ra=[AR(338,166,284,162,{stroke:BAD}),AR(338,196,284,218,{stroke:BAD}),AR(338,226,284,276,{stroke:BAD})];
const n01=T(300,425,"The code can touch everything your own account can touch.",14,{wt:600,fill:TXT});
const n02=T(300,451,"It might be wrong, or follow a hidden instruction in a web page.");
const n03=T(300,475,"So never run code an agent wrote straight on your machine.");
G[0]=[[h0,0],[p0,.6],...hi.map((h,i)=>[h,1.2+i*.4]),[cd,3],...cl.map((c,i)=>[c,3.6+i*.4]),...ra.map((r,i)=>[r,5.2+i*.3]),[n01,6.4],[n02,7],[n03,7.6]];
/* 1 container */
const h1=P("Run it in a container",300,45,{fs:13.5,icon:"box",...BL});
const p1=R(panel(svg,30,85,540,290,"Your machine","laptop"));
const ct=R(box(svg,60,140,300,210,{flat:1,fill:"#eef3ff",stroke:"#5b7fd6",sw:2.4}));
const ctl=R(txt(svg,76,166,"Container (the sandbox)",{fs:13.5,wt:700,fill:"#2a4aa0"}));
const cc=P("agent code",160,230,{fs:13,icon:"code",...AM});const tf=P("temp files",160,300,{fs:13,icon:"folder",fill:PAPER,stroke:EDGE});
const hs=[["your files","folder"],["API keys","key"]].map((h,i)=>P(h[0],470,200+i*80,{fs:13,icon:h[1],fill:PAPER,stroke:EDGE}));
const wl=R(mk("line",{x1:390,y1:150,x2:390,y2:345,stroke:BAD,"stroke-width":3,"stroke-dasharray":"8 6"},svg));
const wlt=R(txt(svg,390,368,"wall",{fs:12,a:"middle",fill:BAD,wt:700}));
const n11=T(300,425,"A container is a boxed-off process with its own view of files,",14,{wt:600,fill:TXT});
const n12=T(300,451,"network and limits. The code runs inside it.");
const n13=T(300,475,"What is outside the wall stays out of reach.");
G[1]=[[h1,0],[p1,.6],[ct,1.2],[ctl,1.4],[cc,1.8],[tf,2.2],...hs.map((h,i)=>[h,2.8+i*.4]),[wl,4],[wlt,4.2],[n11,5.4],[n12,5.6],[n13,6.2]];
/* 2 files */
const h2=P("File system limits",300,50,{fs:13.5,icon:"folder",...BL});
const fs2=[["/work","read and write: scratch space","pencil",OK],["/data","read only: the delivery file","eye",OK],["/home","not mounted: invisible","x",NO],["/etc/secrets","not mounted: invisible","x",NO]].map((r,i)=>{const g=ROW(50,100+i*68,500,52,r[0],null,{fill:r[3].fill,stroke:r[3].stroke,fs:14});txt(g,534,100+i*68+31,r[1],{fs:12.5,a:"end",fill:MUTE,wt:600});return g});
const n21=T(300,400,"Give the code only the folders its job needs.",14,{wt:600,fill:TXT});
const n22=T(300,426,"Anything not mounted does not exist from inside.");
const n23=T(300,450,"Mount data read only if the code should not change it.");
G[2]=[[h2,0],...fs2.map((f,i)=>[f,.8+i*.8]),[n21,4.6],[n22,5.2],[n23,5.8]];
/* 3 network */
const h3=P("Network limits",300,50,{fs:13.5,icon:"network",...BL});
const code=P("agent code",90,260,{fs:13,icon:"code",...AM});
const gt=P("allow list",290,260,{fs:13.5,icon:"shield-check",...BL});
const d1=P("api.carrier.example",490,170,{fs:12.5,icon:"check",...OK});
const d2=P("evil.example",490,350,{fs:12.5,icon:"x",...NO});
const a1=[AR(135,252,240,262),AR(342,248,420,185,{stroke:GOOD}),AR(342,272,430,335,{stroke:BAD})];
const l1=[T(372,190,"allowed",12,{fill:GOOD,wt:700}),T(350,330,"blocked",12,{fill:BAD,wt:700})];
const n31=T(300,425,"By default the sandbox can reach no outside host.",14,{wt:600,fill:TXT});
const n32=T(300,451,"Allow only the hosts the job needs, or none at all.");
const n33=T(300,475,"This stops stolen data from leaving.");
G[3]=[[h3,0],[code,.8],[gt,1.4],[a1[0],2],[d1,2.6],[d2,2.8],[a1[1],3.4],[l1[0],3.6],[a1[2],4.4],[l1[1],4.6],[n31,5.6],[n32,6.2],[n33,6.8]];
/* 4 strength */
const h4=P("How strong is the wall?",300,50,{fs:13.5,icon:"shield",...BL});
const lv=[["Plain process","no isolation",90,"#fde9d6",BAD],["Container","shares the host's kernel",190,"#fff1d6","#b4561c"],["User-space kernel (gVisor)","intercepts system calls",300,"#e6f1dc",GOOD],["MicroVM (Firecracker)","has its own kernel",420,"#cfe5b4",GOOD]].map((l,i)=>{const g=R(mk("g",{},svg));const y=95+i*82;txt(g,50,y+4,l[0],{fs:13.5,wt:700});mk("rect",{x:50,y:y+14,width:l[2],height:30,rx:8,fill:l[3],stroke:l[4],"stroke-width":1.6},g);txt(g,l[2]<200?60+l[2]+8:60,y+34,l[1],{fs:12.5,wt:600});return g});
const rs=P("Also cap CPU, memory and run time",300,430,{fs:13,icon:"gauge",...AM});
const n41=T(300,480,"Stronger walls usually cost more setup and speed.",14,{wt:600,fill:TXT});
const n42=T(300,506,"Bar lengths are an illustration, not a measurement.",12.5);
G[4]=[[h4,0],...lv.map((l,i)=>[l,.8+i*.9]),[rs,4.6],[n41,5.6],[n42,6.2]];
/* 5 solved */
const h5=P("Same code, now in a sandbox",300,50,{fs:13.5,icon:"circle-check",...OK});
const rr=[["open('.env')","file not found: not mounted",NO],["upload(keys)","blocked by the allow list",NO],["delete(files)","only temp files could be touched",NO],["analyse delivery file","chart returned",OK]].map((r,i)=>{const g=ROW(50,100+i*66,500,52,r[0],null,{fill:r[2].fill,stroke:r[2].stroke,fs:13.5});txt(g,534,100+i*66+31,r[1],{fs:12.5,a:"end",fill:MUTE,wt:600});return g});
const fin=P("Result returned, sandbox thrown away",300,395,{fs:13.5,icon:"trash-2",...OK});
const n51=T(300,445,"The harmful lines had nothing to hit.",14,{wt:600,fill:TXT});
const n52=T(300,471,"The useful line did its work and sent back a result.");
G[5]=[[h5,0],...rr.map((r,i)=>[r,.8+i*.9]),[fin,4.8],[n51,5.8],[n52,6.4]];
hid(...A);}
const STEPS=LZ(6);
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What if the agent's code does something harmful?",h:"Code you did not write",b:`<p>An agent writes Python to analyse a delivery file. If it runs on your own machine, it can read your keys, reach your network and delete files.</p><p>The code may simply be wrong, or follow a hidden instruction the agent read on a web page.</p>`,k:"Code written by a model should be treated as untrusted.",f:"The three code lines are made-up examples of what could go wrong."},
{t:"Container",tag:"STEP 1",q:"Where should it run instead?",h:"Run it in a container",b:`<p>A <b>container</b> is a boxed-off process with its own view of files, network and limits.</p><p>The code runs inside, and your files and keys stay outside the wall.</p>`,k:"Sandbox: run the code somewhere that cannot touch what matters."},
{t:"Files",tag:"STEP 2",q:"What can the code see inside?",h:"File system limits",b:`<p>Mount only the folders the job needs. Here <b>/work</b> is scratch space and <b>/data</b> is read only.</p><p>Folders that are not mounted, such as your home folder, do not exist from inside.</p>`,k:"Give the code the least it needs to see."},
{t:"Network",tag:"STEP 3",q:"What about sending data out?",h:"Network limits",b:`<p>By default, block all outside connections. Then allow only the hosts the job needs, such as the carrier's API.</p><p>A stolen key then has no route to leave.</p>`,k:"Default deny: allow only named hosts, or none.",f:"Host names are examples."},
{t:"Strength",tag:"STEP 4",q:"Is a container enough?",h:"How strong is the wall?",b:`<p>A normal container shares the host's operating system kernel. A user-space kernel such as gVisor handles the code's system calls itself, and a microVM such as Firecracker gives the code its own kernel.</p><p>Stronger walls cost more setup. Also cap CPU, memory and run time.</p>`,k:"Match the wall to the risk, and add resource caps.",f:"Strength ordering is qualitative. Real products and settings vary."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what happens to the risky code now?",h:"Contained",b:`<p>Reading the keys fails because they are not mounted. Uploading fails because the host is not allowed. Deleting files only reaches temp files.</p><p>The real analysis still runs and returns its chart.</p>`,k:"A sandbox lets an agent run code without trusting it.",f:"All results are examples."}];
const LEARN=["Why agent code is risky","Containers","File system limits","Network limits","Wall strength"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["Run it in an isolated sandbox with limited files and network",1,"Right. Isolation limits the damage the code can do."],["Run it on your laptop and watch the screen",0,"No. Harm can happen before you notice."],["Ask the model to promise the code is safe",0,"No. A promise is not a control."]];
