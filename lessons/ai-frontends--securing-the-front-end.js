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
/* Running example: a chat web app that calls a model provider. The key, user and dollar amounts are made up. */
const BUB=(g,x,y,w,h,f)=>RC(g,x,y,w,h,f||"#fffaf3",{stroke:EDGE,sw:2,rx:12});
function buildWorld(){resetWorld();
/* 0 problem */
W.br=PN(40,50,520,150,"Browser: the page's code (anyone can read it)","globe");
txt(W.br,60,128,"const API_KEY = \"KEY-EXAMPLE-123\";",{fs:14,wt:700,fill:BAD});txt(W.br,60,156,"callModel(API_KEY, userMessage);",{fs:14});
W.at=PL(130,260,"stranger opens dev tools",{fs:13.5,icon:"eye",...BADP});W.cp=PL(430,260,"copies the key",{fs:13.5,icon:"copy",...BADP});
W.bl=G();BUB(W.bl,150,300,300,70,"#fde9d6");W.blt=txt(W.bl,300,345,"$0",{fs:26,wt:700,a:"middle",fill:BAD});txt(W.bl,300,320,"your bill (example)",{fs:12,a:"middle",fill:MUTE});
W.p0=TX(300,415,"Everything the browser downloads can be read by the user.",{fs:13.5,fill:TXT,wt:600});W.p1=TX(300,439,"A key in the page is a key given away.",{fs:13.5,fill:TXT,wt:600});
/* 1 zones */
W.z1=PN(30,50,240,230,"Browser: public","globe");W.z2=PN(330,50,240,230,"Your server: private","server");
W.zt1=G();["page code","user's messages","anything you send it"].forEach((t,i)=>txt(W.zt1,150,130+i*34,t,{fs:13.5,a:"middle"}));txt(W.zt1,150,246,"the user can read all of it",{fs:12.5,a:"middle",fill:BAD,wt:700});
W.key=PL(450,150,"API key",{fs:15,icon:"key-round",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});txt(W.z2,450,200,"kept in a secret store,",{fs:12.5,a:"middle",fill:MUTE});txt(W.z2,450,220,"never in the code sent out",{fs:12.5,a:"middle",fill:MUTE});
W.no=PL(150,320,"hiding or scrambling the key in the page does not help",{fs:12.5,icon:"x",...BADP});S(W.no,{x:300,y:320});
W.k1=TX(300,385,"Keys and secrets live on your server only.",{fs:14,fill:TXT,wt:600});W.k2=TX(300,409,"If a key ever reached a browser, treat it as leaked and replace it.",{fs:13.5});
/* 2 sign-in */
W.sd=[["user","user",INP,110],["your server","server",{fill:"#dbe7ff",stroke:EDGE},490]];
W.s1=PL(110,60,"user",{fs:14,icon:"user",...INP});W.s2=PL(490,60,"your server",{fs:14,icon:"server",fill:"#dbe7ff",stroke:EDGE});
W.sf=G();LN(W.sf,110,85,110,350,"#b9ad9b",{dash:1});LN(W.sf,490,85,490,350,"#b9ad9b",{dash:1});
W.sm=[["sign in with password or company login",115,1,null],["short-lived token (a signed pass)",165,0,null],["chat message + token",225,1,null],["server checks the token",275,2,null],["answer for this user",320,0,GOOD]].map(r=>{const g=G();if(r[2]==2){RC(g,340,r[1]-17,240,28,"#fde68a",{stroke:"#b4561c",sw:1.5,rx:6});txt(g,460,r[1]+2,r[0],{fs:12,wt:700,a:"middle"})}else{LN(g,r[2]?118:482,r[1],r[2]?482:118,r[1],r[3]||"#5c5248",{arrow:1,sw:2.2});txt(g,300,r[1]-8,r[0],{fs:12.5,wt:600,a:"middle",fill:r[3]||TXT})}return g});
W.t1=TX(300,410,"Sign users in, so the server knows who is asking.",{fs:14,fill:TXT,wt:600});W.t2=TX(300,434,"Tokens expire soon, and the server checks one on every request.",{fs:13.5});
/* 3 proxy */
W.pb=PL(90,100,"browser",{fs:14,icon:"globe",...INP});W.px=PL(300,100,"your backend",{fs:14,icon:"server",fill:"#dbe7ff",stroke:EDGE});W.pm=PL(510,100,"model API",{fs:14,icon:"brain",...MDL});
W.pa=G();LN(W.pa,140,100,225,100,"#5c5248",{arrow:1});LN(W.pa,375,100,455,100,"#5c5248",{arrow:1});txt(W.pa,182,86,"token",{fs:12,a:"middle",fill:MUTE,wt:600});txt(W.pa,415,86,"key",{fs:12,a:"middle",fill:GOOD,wt:700});
W.ck=PN(120,150,360,190,"Inside the backend","shield-check");
["checks the user's token","limits requests and tokens per user","limits message size","adds the key","logs the call"].forEach((t,i)=>{txt(W.ck,150,215+i*28,"•",{fs:14,wt:700,fill:GOOD});txt(W.ck,172,215+i*28,t,{fs:13.5,wt:600})});
W.x1=TX(300,385,"A backend proxy is a server between the page and the model.",{fs:13,fill:TXT,wt:600});W.x2=TX(300,409,"The page never talks to the model provider directly.",{fs:13.5});
/* 4 more */
W.cl=PN(40,50,520,300,"Also check","list-checks");
[["Treat model output as untrusted","show as plain text, or clean it first"],["Limit who may call your backend","allow only your own site's address (CORS)"],["Cap spend per user and per day","a stolen sign-in then costs little"],["Do not log secrets or private data","keep the logs safe too"]].forEach((r,i)=>{const y=120+i*58;txt(W.cl,62,y,r[0],{fs:14,wt:700});txt(W.cl,62,y+21,r[1],{fs:12.5,fill:MUTE})});
W.c1=TX(300,400,"These are the basics. Prompt attacks are covered later.",{fs:12.5});
/* 5 recap */
W.r=[["user signs in, gets a short-lived token","log-in",INP],["page sends message + token to your backend","globe",{fill:"#dbe7ff",stroke:EDGE}],["backend checks, limits, adds the key","shield-check",{fill:"#dbe7ff",stroke:EDGE}],["model answers; backend returns plain text","brain",{fill:"#dbe7ff",stroke:EDGE}],["no key in the browser to steal","lock",OKP]].map((r,i)=>PL(300,80+i*80,r[0],{fs:13.5,icon:r[1],...r[2]}));
fin()}
const STEPS=[
tl=>{tl.to(W.br,{autoAlpha:1,duration:.5},.3);show(tl,W.at,1.4);show(tl,W.cp,2.2);tl.to(W.bl,{autoAlpha:1,duration:.5},3);count(tl,W.blt,0,4000,3.2,2,v=>"$"+Math.round(v).toLocaleString("en-US"));show(tl,W.p0,4);show(tl,W.p1,4.6)},
tl=>{clear(tl,[W.z1,W.z2,W.zt1,W.key,W.no,W.k1,W.k2]);tl.to([W.z1,W.z2],{autoAlpha:1,duration:.5},.3);tl.to(W.zt1,{autoAlpha:1,duration:.5},.8);show(tl,W.key,1.6);show(tl,W.no,2.6);show(tl,W.k1,3.4);show(tl,W.k2,4.2)},
tl=>{clear(tl,[W.s1,W.s2,W.sf,W.sm,W.t1,W.t2]);show(tl,W.s1,.3);show(tl,W.s2,.3);tl.to(W.sf,{autoAlpha:1,duration:.4},.6);W.sm.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.4},1+i*.8));show(tl,W.t1,5.2);show(tl,W.t2,5.9)},
tl=>{clear(tl,[W.pb,W.px,W.pm,W.pa,W.ck,W.x1,W.x2]);[W.pb,W.px,W.pm].forEach((e,i)=>show(tl,e,.3+i*.3));tl.to(W.pa,{autoAlpha:1,duration:.5},1.2);tl.to(W.ck,{autoAlpha:1,duration:.5},2);show(tl,W.x1,3.2);show(tl,W.x2,4)},
tl=>{clear(tl,[W.cl,W.c1]);tl.to(W.cl,{autoAlpha:1,duration:.5},.3);show(tl,W.c1,2)},
tl=>{clear(tl);W.r.forEach((e,i)=>show(tl,e,.4+i*.8))}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What is wrong with putting the API key in the page?",h:"The browser shows everything",b:`<p>Our chat app calls the model provider straight from the page, with the API key in the page's code. Anyone can open the developer tools, copy the key and use it.</p><p>The bill lands on us.</p>`,k:"A key in the page is a key given away.",f:"The key and dollar amount are made up."},
{t:"Keys",tag:"STEP 1",q:"So where can a key live?",h:"Only on the server",b:`<p>Anything sent to a browser, even scrambled, can be read by the user. Keys and other secrets stay on your server, in a secret store.</p><p>If a key ever reached a browser, treat it as leaked and replace it.</p>`,k:"Secrets never leave your server."},
{t:"Sign-in",tag:"STEP 2",q:"How does the server know who is asking?",h:"Sign users in and check a token",b:`<p>The user signs in. The server gives back a short-lived <b>token</b>, a signed pass. The page sends the token with each message.</p><p>The server checks it every time, so each request belongs to a known user.</p>`,k:"Every request carries proof of who sent it."},
{t:"Proxy",tag:"STEP 3",q:"How does the page reach the model without the key?",h:"Go through your backend",b:`<p>A <b>backend proxy</b> is a small server between the page and the model. The page sends its message and token. The backend checks them, applies limits, adds the key and calls the model.</p><p>The page never talks to the provider directly.</p>`,k:"The backend holds the key and the rules."},
{t:"Checks",tag:"STEP 4",q:"What else can go wrong?",h:"A few more basics",b:`<p>Show model output as plain text or clean it, so a reply cannot run code in the page. Allow only your own site's pages to call the backend from a browser (this only limits browsers, so the token check still matters). Cap spend per user and per day.</p><p>Do not write secrets or private data to logs.</p>`,k:"Treat the model's output like any untrusted input.",f:"This lesson covers the basics only; attacks on prompts are covered in the security chapters."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what can a stranger now copy?",h:"Nothing useful",b:`<p>The page holds only a short-lived token. The key stays on the backend, which checks and limits every request before calling the model.</p><p>A stranger opening the developer tools finds no key to steal.</p>`,k:"No keys in the browser; sign in; go through a backend."}];
const LEARN=["Why a page cannot hold a secret","Where keys live","How sign-in tokens work","What a backend proxy does","Other basic checks"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["The page code can be read by anyone, so the key must stay on the server",1,"Right. The browser is public."],["Scramble the key in the code so it is hard to read",0,"No. If the browser can use it, a user can find it."],["Sign-in alone removes the need for a backend",0,"No. Someone must still hold the key and enforce limits."]];
