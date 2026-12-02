/* Running example: the "Hi" call from the previous lesson. Hostnames and keys are made up. */
function card(p,x,y,w,title,icon,lines,o={}){const lh=o.lh||18,fs=o.fs||12.5,h=38+lines.length*lh+18;const g=mk("g",{},p);panel(g,x,y,w,h,title,icon,{head:o.head});
const els=lines.map((l,i)=>{const s=Array.isArray(l)?l:[l];const t=txt(g,x+16,y+38+10+lh*(i+.75),s[0],{fs,fill:s[1]||TXT});t.style.whiteSpace="pre";return t});
g.els=els;g.h=h;g.band=(i0,i1,fill)=>{const r=mk("rect",{x:x+6,y:y+38+8+lh*i0,width:w-12,height:lh*(i1-i0+1),rx:4,fill},g);g.insertBefore(r,els[0]);return r};return g}
const show=(tl,e,at,d=.5)=>tl.to(e,{autoAlpha:1,duration:d},at);
const AM="#fde9d6",BL="#dbe7ff",IB="#1d4ed8",DK="#4b4339";
const gp=(t,o={})=>pill(svg,t,{fs:o.fs||14,icon:"circle-check",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD});
const nt=(t,y,w)=>txt(svg,300,y,t,{fs:13,fill:MUTE,a:"middle",wt:w||500});
function buildWorld(){resetWorld();
/* 0 problem */
W.cl=[["Your app",110],["Someone else",200],["Someone else",290]].map(c=>{const p=pill(svg,c[0],{fs:15,icon:"user",fill:c[0]=="Your app"?BL:"#eee6d8"});S(p,{x:100,y:c[1]});return p});
W.srv=mk("g",{},svg);box(W.srv,380,110,190,190);{const i=iconEl("cloud",26);i.setAttribute("x",462);i.setAttribute("y",130);W.srv.appendChild(i)}txt(W.srv,475,190,"Model provider",{fs:14,wt:700,a:"middle"});txt(W.srv,475,215,"sends answers,",{fs:12.5,fill:MUTE,a:"middle"});txt(W.srv,475,235,"charges for use",{fs:12.5,fill:MUTE,a:"middle"});
W.ca=[110,200,290].map(y=>arrow(svg,170,y,376,y>200?230:y<200?150:205));
W.p0=pill(svg,"anyone could send calls",{fs:14,icon:"x",fill:AM,stroke:BAD,tc:BAD,ic:BAD});S(W.p0,{x:300,y:380});
W.p0b=pill(svg,"the provider cannot tell who to charge",{fs:14,icon:"x",fill:AM,stroke:BAD,tc:BAD,ic:BAD});S(W.p0b,{x:300,y:430});
W.n0=nt("The server needs to know who is calling.",490);
/* 1 url */
const SG=[["https://api.provider-a.example",40,262,"#fde68a","host: which provider"],["/v1",310,62,BL,"API version"],["/chat/completions",380,180,"#cfe5b4","path: which operation"]];
W.sg=SG.map(s=>{const g=mk("g",{},svg);box(g,s[1],120,s[2],46,{fill:s[3]});txt(g,s[1]+s[2]/2,149,s[0],{fs:13,wt:600,a:"middle"});return g});
W.sgl=SG.map(s=>txt(svg,s[1]+s[2]/2,192,s[4],{fs:12,fill:MUTE,a:"middle"}));
W.br=mk("g",{},svg);mk("path",{d:"M40 215 V228 H372 V215",fill:"none",stroke:EDGE,"stroke-width":1.8},W.br);txt(W.br,206,252,"base URL",{fs:15,wt:700,a:"middle"});
mk("path",{d:"M40 280 V293 H560 V280",fill:"none",stroke:EDGE,"stroke-width":1.8},W.br);txt(W.br,300,317,"endpoint: the full address a call is sent to",{fs:14,wt:700,a:"middle"});
W.n1=nt("You usually set the base URL once. Your SDK adds the path.",385);
W.n1b=nt("Example address. Each provider publishes its own.",410,500);
/* 2 key header */
W.rq=card(svg,40,90,520,"The request","file-text",[["POST /v1/chat/completions",IB],"Host: api.provider-a.example","Authorization: Bearer sk-example-1234","Content-Type: application/json","",'{"model": "model-name", "messages": [...]}']);
W.rqb=W.rq.band(2,2,"#fde68a");
W.k1=pill(svg,"API key",{fs:14,icon:"key-round",fill:"#fde68a"});S(W.k1,{x:110,y:330});
W.k2=pill(svg,"your account",{fs:14,icon:"user",fill:BL});S(W.k2,{x:300,y:330});
W.k3=pill(svg,"the bill",{fs:14,icon:"coins",fill:GREENBG});S(W.k3,{x:480,y:330});
W.ka=[[168,226],[374,424]].map(a=>arrow(svg,a[0],330,a[1],330));
W.n2=nt("The key travels in a header, a labelled line sent before the body.",400);
W.n2b=nt("The provider looks the key up, finds the account and bills it.",424);
/* 3 wrong key */
W.r3=card(svg,40,60,520,"Request with a wrong key","file-text",["POST /v1/chat/completions","Authorization: Bearer sk-wrong-0000"]);
W.a3=arrow(svg,300,168,300,210);
W.p3=card(svg,40,212,520,"Response","triangle-alert",[["HTTP/1.1 401 Unauthorized",BAD],'{"error": {"message": "Invalid API key",','   "code": "invalid_api_key"}}'],{head:AM});
W.n3=nt("Status 401 means: the server does not accept who you say you are.",390);
W.n3b=nt("Example shape. Wording and fields differ between providers.",414,500);
/* 4 server side */
const BX=[["Browser or phone app","laptop",20,150],["Your backend","server",215,170],["Model provider","cloud",430,150]];
W.bx=BX.map(b=>{const g=mk("g",{},svg);box(g,b[2],100,b[3],110);const i=iconEl(b[1],24);i.setAttribute("x",b[2]+b[3]/2-12);i.setAttribute("y",116);g.appendChild(i);const w=b[0].split(" ");txt(g,b[2]+b[3]/2,168,b[0].length>14?w.slice(0,2).join(" "):b[0],{fs:12.5,wt:700,a:"middle"});if(b[0].length>14)txt(g,b[2]+b[3]/2,186,w.slice(2).join(" "),{fs:12.5,wt:700,a:"middle"});return g});
W.ky=pill(svg,"key",{fs:13,icon:"key-round",fill:"#fde68a"});S(W.ky,{x:300,y:238});
W.ar4=[arrow(svg,172,155,213,155),arrow(svg,387,155,428,155)];
W.t4=txt(svg,300,278,"kept in a secret store on the server",{fs:12,fill:MUTE,a:"middle"});
W.bad4=pill(svg,"key in front-end code: anyone can copy it",{fs:13.5,icon:"x",fill:AM,stroke:BAD,tc:BAD,ic:BAD});S(W.bad4,{x:300,y:330});
W.good4=gp("key stays on your server",{fs:13.5});S(W.good4,{x:300,y:380});
W.n4=nt("Never commit keys to a code repository. Rotate a key that leaks.",440);
W.n4b=nt("The browser asks your backend; your backend calls the provider.",464);
/* 5 identities */
const LN=[["Your service",100],["Identity service",300],["Model endpoint",500]];
W.ln=LN.map(l=>{const g=mk("g",{},svg);mk("line",{x1:l[1],y1:90,x2:l[1],y2:410,stroke:"#b9ad9b","stroke-width":2,"stroke-dasharray":"5 5"},g);const p=pill(g,l[0],{fs:13,fill:l[0]=="Your service"?BL:l[0]=="Model endpoint"?"#cfe5b4":"#fde68a"});S(p,{x:l[1],y:70});return g});
const MS=[[100,300,150,"1 show identity"],[300,100,215,"2 short-lived token"],[100,500,280,"3 call with token"],[500,100,345,"4 answer"]];
W.ms=MS.map(m=>{const g=mk("g",{},svg);arrow(g,m[0],m[2],m[1],m[2]);txt(g,(m[0]+m[1])/2,m[2]-8,m[3],{fs:12.5,wt:600,a:"middle"});return g});
W.g5=gp("no key stored; the token expires",{fs:14});S(W.g5,{x:300,y:460});
W.n5=nt("Each cloud has its own name for this:",505);W.n5b=nt("managed identity, service role or workload identity.",527);
/* 6 solved */
W.s1=card(svg,30,60,540,"Our call, now complete","file-text",[["POST https://api.provider-a.example/v1/chat/completions",IB],"Authorization: Bearer $API_KEY","Content-Type: application/json","",'{"model": "model-name", "messages": [...]}']);
W.s1.band(0,0,"#bcd3ff");W.s1.band(1,1,"#fde68a");
W.s1n=txt(svg,300,228,"$API_KEY is read from a secret store on the server",{fs:12.5,fill:MUTE,a:"middle"});
W.a6=arrow(svg,300,242,300,276);
W.s2=card(svg,30,278,540,"Response","circle-check",[["HTTP/1.1 200 OK",GOOD],'{"choices": [ ... ]}'],{head:"#cfe5b4"});
W.g6=gp("address, key and body: the provider knows who called",{fs:13.5});S(W.g6,{x:300,y:430});
W.n6=nt("The body of the answer is covered in Response anatomy.",480);
W.ALL=[...W.cl,W.srv,...W.ca,W.p0,W.p0b,W.n0,...W.sg,...W.sgl,W.br,W.n1,W.n1b,W.rq,W.k1,W.k2,W.k3,...W.ka,W.n2,W.n2b,W.r3,W.a3,W.p3,W.n3,W.n3b,...W.bx,W.ky,...W.ar4,W.t4,W.bad4,W.good4,W.n4,W.n4b,...W.ln,...W.ms,W.g5,W.n5,W.n5b,W.s1,W.s1n,W.a6,W.s2,W.g6,W.n6];
hid(W.ALL);
}
const keep=(...k)=>W.ALL.filter(e=>!k.flat().includes(e));
const STEPS=[
tl=>{W.cl.forEach((p,i)=>show(tl,p,.3+i*.2));show(tl,W.srv,1);W.ca.forEach((a,i)=>show(tl,a,1.6+i*.4));inn(tl,W.p0,3.4,{x:300,y0:380});inn(tl,W.p0b,4.4,{x:300,y0:430});inn(tl,W.n0,5.6)},
tl=>{out(tl,keep(W.sg,W.sgl,W.br,W.n1,W.n1b),0);W.sg.forEach((g,i)=>{show(tl,g,.6+i*.6);show(tl,W.sgl[i],.8+i*.6)});show(tl,W.br,3);inn(tl,W.n1,5);inn(tl,W.n1b,5.4)},
tl=>{out(tl,keep(W.rq,W.k1,W.k2,W.k3,W.ka,W.n2,W.n2b),0);show(tl,W.rq,.6);tl.set(W.rqb,{autoAlpha:0},0);show(tl,W.rqb,1.8);show(tl,W.k1,3);show(tl,W.ka[0],3.5);show(tl,W.k2,3.8);show(tl,W.ka[1],4.4);show(tl,W.k3,4.7);inn(tl,W.n2,5.6);inn(tl,W.n2b,6)},
tl=>{out(tl,keep(W.r3,W.a3,W.p3,W.n3,W.n3b),0);show(tl,W.r3,.6);show(tl,W.a3,1.6);show(tl,W.p3,2);inn(tl,W.n3,3.8);inn(tl,W.n3b,4.2)},
tl=>{out(tl,keep(W.bx,W.ky,W.ar4,W.t4,W.bad4,W.good4,W.n4,W.n4b),0);W.bx.forEach((g,i)=>show(tl,g,.5+i*.3));show(tl,W.ar4[0],1.6);show(tl,W.ar4[1],2.2);show(tl,W.ky,2.6);show(tl,W.t4,2.9);inn(tl,W.bad4,4,{x:300,y0:330});inn(tl,W.good4,5,{x:300,y0:380});inn(tl,W.n4,6);inn(tl,W.n4b,6.4)},
tl=>{out(tl,keep(W.ln,W.ms,W.g5,W.n5,W.n5b),0);W.ln.forEach((g,i)=>show(tl,g,.4+i*.2));W.ms.forEach((g,i)=>show(tl,g,1.4+i*1.1));inn(tl,W.g5,6,{x:300,y0:460});inn(tl,W.n5,6.6);inn(tl,W.n5b,7)},
tl=>{out(tl,keep(W.s1,W.s1n,W.a6,W.s2,W.g6,W.n6),0);show(tl,W.s1,.6);show(tl,W.s1n,1.6);show(tl,W.a6,2.4);show(tl,W.s2,2.8);inn(tl,W.g6,4.2,{x:300,y0:430});inn(tl,W.n6,5)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"How does the provider know the call is yours?",h:"The server cannot tell callers apart",b:`<p>Our <b>"Hi"</b> call goes over the internet to a model provider. The provider charges for every call it answers.</p><p>If anyone can send calls, it cannot tell who to charge, or who to let in.</p>`,k:"A model provider must know who is calling."},
{t:"Endpoint",tag:"STEP 1",q:"Where exactly does the call go?",h:"The endpoint is an address",b:`<p>The <b>base URL</b> names the provider and the API version. Adding a path such as <b>/chat/completions</b> gives the <b>endpoint</b>, the full address a call is sent to.</p><p>You usually set the base URL once and your SDK adds the path.</p>`,k:"Base URL plus path is the endpoint.",f:"The address is made up. Each provider publishes its own."},
{t:"API key",tag:"STEP 2",q:"How do you prove who you are?",h:"An API key in a header",b:`<p>An <b>API key</b> is a long secret string tied to your account. The call carries it in a <b>header</b>, a labelled line sent before the body: <b>Authorization: Bearer</b> and the key.</p><p>The provider looks the key up, finds your account and bills it.</p>`,k:"The key says who you are, so keep it secret.",f:"The key is a made-up example."},
{t:"Wrong key",tag:"STEP 3",q:"What if the key is wrong?",h:"The call is refused",b:`<p>A missing or wrong key gets an error response with status <b>401</b>, which means the server does not know who you are.</p><p>The model never runs, and nothing is billed for that call.</p>`,k:"No valid key, no answer.",f:"Error wording and fields differ between providers. Billing for refused calls is the provider's policy."},
{t:"Server side",tag:"STEP 4",q:"Where should the key live?",h:"Keep keys on the server",b:`<p>Anyone who copies your key can make calls that you pay for. A key in browser or phone code can be read by every user.</p><p>Keep it in a secret store on your backend. The app asks your backend, and the backend calls the provider.</p>`,k:"Never put an API key in front-end code or a code repository."},
{t:"Identities",tag:"STEP 5",q:"Can we avoid keys altogether?",h:"Cloud identities",b:`<p>On a cloud, your service can be given an <b>identity</b> by the platform. It shows that identity to an identity service and gets a <b>token</b>, a short-lived proof, to send with the call.</p><p>Nothing long-lived is stored, and a stolen token soon expires.</p>`,k:"Short-lived tokens beat long-lived keys where the platform supports them.",f:"Names and steps differ per cloud; this is the general pattern."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how does our call get through?",h:"Address, key and body",b:`<p>The <b>"Hi"</b> call now has an endpoint to go to and a key in its header, read from a secret store on the server.</p><p>The provider knows who called, runs the model and replies with <b>200 OK</b>.</p>`,k:"Endpoint says where, the key says who, the body says what."}];
const LEARN=["Why a provider must know the caller","What base URL and endpoint mean","How an API key is sent","What a refused call looks like","Why keys stay on the server","How cloud identities replace keys"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["In a secret store on your backend server",1,"Right. The browser asks your backend, which holds the key."],["In the JavaScript of your web page",0,"No. Every visitor can read that code and copy the key."],["In your public code repository",0,"No. Repositories get shared and keys leak that way."]];
