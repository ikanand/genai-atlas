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
/* Running example: our support agent asks a carrier's agent (another company) to rebook order 1042. Names, URL and booking id are examples. */
function buildWorld(){resetWorld();A=[];G=[];
/* 0 */
const h0=P("Task: rebook order 1042 for Friday",300,45,{fs:13.5,icon:"truck",...AM});
const ag=[["Support agent","Vendor A",110,120],["Carrier agent","Vendor B",490,120],["Refund agent","Vendor C",300,310]];
const ln=[[110,120,490,120],[110,120,300,310],[490,120,300,310]].map(l=>R(mk("line",{x1:l[0],y1:l[1],x2:l[2],y2:l[3],stroke:"#8b8378","stroke-width":1.8,"stroke-dasharray":"5 5"},svg)));
const a0=ag.map(a=>P(a[0],a[2],a[3],{fs:13,icon:"bot",...(a[1]==="Vendor A"?DK:{fill:PAPER,stroke:EDGE})}));
const v0=ag.map(a=>T(a[2],a[3]===310?a[3]+32:a[3]-26,a[1]+" (example)",12));
const g0=[[300,120],[205,215],[395,215]].map(p=>P("custom code",p[0],p[1],{fs:12,...NO}));
const n01=T(300,390,"Three agents from three companies, each built differently.",14,{wt:600,fill:TXT});
const n02=T(300,416,"Every pair needs its own custom wiring to talk.");
const n03=T(300,440,"A shared protocol removes that glue: A2A is one such protocol.");
G[0]=[[h0,0],...ln.map((l,i)=>[l,.8+i*.2]),...a0.map((a,i)=>[a,.8+i*.4]),...v0.map((v,i)=>[v,1.2+i*.3]),...g0.map((g,i)=>[g,3+i*.5]),[n01,5],[n02,5.6],[n03,6.2]];
/* 1 card */
const s1=P("Our support agent",300,55,{fs:13.5,icon:"bot",...DK});
const f1=AR(300,80,300,132);const fl=R(txt(svg,312,112,"fetch /.well-known/agent-card.json",{fs:12,fill:MUTE,wt:600}));
const p1=R(panel(svg,50,140,500,240,"Agent card from carrier.example (example)","file-text"));
const kv=[["name","Carrier agent"],["skills","rebook delivery, track parcel"],["address","https://carrier.example/a2a"],["sign-in","token required"]];
const k1=kv.map((k,i)=>{const g=R(mk("g",{},svg));const y=200+i*42;txt(g,76,y,k[0],{fs:13,wt:700,fill:MUTE});txt(g,170,y,k[1],{fs:13.5,wt:600});return g});
const n11=T(300,425,"An agent card is a public description of an agent.",14,{wt:600,fill:TXT});
const n12=T(300,451,"Our agent reads it to learn what the carrier agent can do,");
const n13=T(300,475,"where to reach it and how to sign in.");
G[1]=[[s1,0],[f1,.6],[fl,.8],[p1,1.6],...k1.map((k,i)=>[k,2.4+i*.6]),[n11,5.4],[n12,6],[n13,6.2]];
/* 2 tasks */
const ph=[["Our agent",130,"bot",DK],["Carrier agent",470,"bot",{fill:PAPER,stroke:EDGE}]].map(l=>P(l[0],l[1],60,{fs:12.5,icon:l[2],...l[3]}));
const ll=[130,470].map(x=>R(mk("line",{x1:x,y1:84,x2:x,y2:385,stroke:"#8b8378","stroke-width":1.6,"stroke-dasharray":"5 5"},svg)));
const ms=[[130,470,125,"Rebook order 1042 for Friday"],[470,130,195,"Which delivery address?"],[130,470,265,"Same address as before"],[470,130,335,"Done: booking B-17"]];
const m2=ms.map(m=>{const r=m[0]<m[1];const a=AR(m[0]+(r?8:-8),m[2],m[1]+(r?-8:8),m[2]);const t=T(300,m[2]-9,m[3],12,{fill:TXT});return [a,t]});
const ch=[["working",125,{icon:"loader",...BL}],["needs input",195,{icon:"circle-help",...AM}],["working",265,{icon:"loader",...BL}],["completed",335,{icon:"check",...OK}]].map(c=>P(c[0],538,c[1]+4,{fs:11.5,...c[2]}));
const n21=T(300,425,"The unit of work is a task, tracked by the remote agent.",14,{wt:600,fill:TXT});
const n22=T(300,451,"Messages carry the conversation. The task shows its state.");
const n23=T(300,475,"State names vary by version. Check the specification.",12.5);
G[2]=[...ph.map((p,i)=>[p,0+i*.2]),...ll.map((l,i)=>[l,.6+i*.2]),[m2[0][0],1.2],[m2[0][1],1.3],[ch[0],1.8],[m2[1][0],2.8],[m2[1][1],2.9],[ch[1],3.4],[m2[2][0],4.4],[m2[2][1],4.5],[ch[2],5],[m2[3][0],5.8],[m2[3][1],5.9],[ch[3],6.4],[n21,7.2],[n22,7.8],[n23,8.4]];
/* 3 vs MCP */
const hm=P("MCP: agent to tools",130,60,{fs:13,icon:"plug",...BL});
const ha=P("A2A: agent to agent",470,60,{fs:13,icon:"users",...AM});
const ctr=P("Our agent",270,260,{fs:15,icon:"bot",...DK});
const tls=[["order database",130,190],["refund API",130,330]].map(t=>P(t[0],t[1],t[2],{fs:12.5,icon:"database",fill:PAPER,stroke:EDGE}));
const ta=[AR(228,246,170,208),AR(228,274,170,314)];
const rm=P("Carrier agent",500,260,{fs:13,icon:"bot",fill:PAPER,stroke:EDGE});
const ra=[AR(335,250,428,250),AR(428,272,335,272)];
const n31=T(300,410,"MCP gives an agent its tools and data.",13.5,{wt:600,fill:TXT});
const n32=T(300,436,"A2A lets one agent work with another agent as a partner.");
const n33=T(300,460,"MCP is covered in What MCP is and why.",12.5);const n34=T(300,484,"The A2A project describes itself as complementing MCP.",12.5);
G[3]=[[hm,0],[ha,.3],[ctr,1],...tls.map((t,i)=>[t,1.6+i*.4]),...ta.map((a,i)=>[a,2+i*.4]),[rm,3.6],...ra.map((a,i)=>[a,4+i*.4]),[n31,5.4],[n32,6],[n33,6.6],[n34,7.2]];
/* 4 security */
const h4=P("Talking to another company's agent",300,50,{fs:13.5,icon:"shield",...BL});
const sc=[["lock","Authenticate","The card says which sign-in the agent expects."],["badge-check","Do not trust a card on its own","Check who published it before you use it."],["triangle-alert","Treat replies as untrusted","A remote agent's text could carry injected instructions."],["key","Share the minimum","Send only the data this task needs."]].map((c,i)=>{const g=R(mk("g",{},svg));const y=90+i*84;box(g,50,y,500,70,{flat:1,fill:PAPER});const ic=iconEl(c[0],24);ic.setAttribute("x",68);ic.setAttribute("y",y+23);g.appendChild(ic);txt(g,112,y+28,c[1],{fs:14.5,wt:700});txt(g,112,y+52,c[2],{fs:12.5,fill:MUTE});return g});
const n41=T(300,450,"A2A defines how agents talk. Trust is still your job.",14,{wt:600,fill:TXT});
const n42=T(300,476,"Prompt injection is covered in the Security chapter.",12.5);
G[4]=[[h4,0],...sc.map((c,i)=>[c,.8+i*.9]),[n41,5],[n42,5.6]];
/* 5 solved */
const h5=P("Rebook order 1042, across companies",300,50,{fs:13.5,icon:"circle-check",...OK});
const sv=[["Read the carrier agent's card","skill found",OK],["Send the rebooking message","task created",BL],["Answer its address question","task working",BL],["Receive the result","booking B-17 (example)",OK]].map((r,i)=>{const o=r[2];const g=ROW(60,95+i*66,480,52,r[0],i+1,{fill:o.fill,stroke:o.stroke,fs:13.5});txt(g,524,95+i*66+31,r[1],{fs:12.5,a:"end",fill:MUTE,wt:600});return g});
const n51=T(300,400,"No custom wiring between the two companies was needed.",14,{wt:600,fill:TXT});
const n52=T(300,426,"Discover with a card, work through a task, get a result.");
const n53=T(300,452,"Example names, address and booking id.",12.5);
G[5]=[[h5,0],...sv.map((s,i)=>[s,.8+i*.9]),[n51,5],[n52,5.6],[n53,6.2]];
hid(...A);}
const STEPS=LZ(6);
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"How do agents from different companies work together?",h:"Custom wiring for every pair",b:`<p>Our support agent must rebook order 1042 with a <b>carrier's agent</b> built by another company, on another framework.</p><p>Without a shared standard, every pair of agents needs its own custom code.</p>`,k:"A shared protocol replaces pair-by-pair glue.",f:"Vendor names are placeholders."},
{t:"Agent card",tag:"STEP 1",q:"How does our agent find out what the carrier agent can do?",h:"The agent card",b:`<p>An <b>agent card</b> is a small JSON description that an agent publishes: its name, skills, address and how to sign in. Our agent fetches it from a well-known path on the carrier's site.</p><p>Now it knows what to ask for and where to send it.</p>`,k:"Agent card: a public description used for discovery.",f:"A2A is still evolving. Field names and the exact path may differ by version; check the specification."},
{t:"Tasks",tag:"STEP 2",q:"How do they work on a request?",h:"Messages and tasks",b:`<p>Our agent sends a <b>message</b>. The carrier agent creates a <b>task</b>, the unit of work it tracks, and reports its state.</p><p>It may ask for more input, then finish with a result.</p>`,k:"Messages carry the conversation; the task carries the work and its state.",f:"State names and details vary between protocol versions."},
{t:"A2A vs MCP",tag:"STEP 3",q:"Is this the same as MCP?",h:"Tools versus partners",b:`<p><b>MCP</b> connects an agent to tools and data, such as a database. <b>A2A</b> connects an agent to another agent.</p><p>The A2A project describes itself as complementing MCP, so one agent can use both.</p>`,k:"MCP: agent to tools. A2A: agent to agent."},
{t:"Security",tag:"STEP 4",q:"Can we just trust the other agent?",h:"Trust is still your job",b:`<p>Authenticate, and do not trust a card just because it exists. Treat the other agent's replies as untrusted text, since they could carry injected instructions.</p><p>Share only the data the task needs.</p>`,k:"A protocol standardizes the conversation, not the trust.",f:"General good practice, not a feature list of the protocol."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how does the rebooking get done?",h:"Discover, ask, get a result",b:`<p>Our agent read the carrier agent's card, sent one message, answered one question and received the booking.</p><p>No custom code was written for this pair of companies.</p>`,k:"Card to find it, task to do the work, result to finish.",f:"Names and the booking id are examples."}];
const LEARN=["Why custom wiring hurts","Agent card","Messages and tasks","A2A versus MCP","Security"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["MCP connects an agent to tools; A2A connects an agent to another agent",1,"Right. They solve different connections."],["They are the same protocol with two names",0,"No. They address different links."],["A2A replaces the need to secure agents",0,"No. Authentication and untrusted replies still matter."]];
