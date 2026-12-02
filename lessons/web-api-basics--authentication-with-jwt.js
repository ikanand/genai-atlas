/* Running example: a chat app talking to a chat server. URLs and values are examples. */
function card(p,x,y,w,title,icon,lines,o={}){const lh=o.lh||18,fs=o.fs||12.5,h=38+lines.length*lh+18;const g=mk("g",{},p);panel(g,x,y,w,h,title,icon,{head:o.head});
const els=lines.map((l,i)=>{const s=Array.isArray(l)?l:[l];const t=txt(g,x+16,y+38+10+lh*(i+.75),s[0],{fs,fill:s[1]||TXT});t.style.whiteSpace="pre";return t});
g.els=els;g.h=h;g.band=(i0,i1,fill)=>{const r=mk("rect",{x:x+6,y:y+38+8+lh*i0,width:w-12,height:lh*(i1-i0+1),rx:4,fill},g);g.insertBefore(r,els[0]);return r};return g}
const AM="#fde9d6",DK="#4b4339";
const P=(g,x,y)=>{S(g,{x,y});g.px=x;g.py=y;return g};
const ip=(tl,g,at)=>inn(tl,g,at,{x:g.px,y0:g.py});
const nt=(t,y,o={})=>txt(svg,300,y,t,{fs:o.fs||13,fill:o.fill||MUTE,a:"middle",wt:o.wt||500});
const bd=(t,fs)=>pill(svg,t,{fs:fs||14,icon:"x",fill:AM,stroke:BAD,tc:BAD,ic:BAD});
const gp=(t,fs)=>pill(svg,t,{fs:fs||13.5,icon:"circle-check",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});
const ln=(x1,y1,x2,y2)=>mk("line",{x1,y1,x2,y2,stroke:EDGE,"stroke-width":1.4,"stroke-dasharray":"4 5","stroke-opacity":.6},svg);
const sm=(x,y,t,o={})=>txt(svg,x,y,t,{fs:o.fs||12.5,fill:o.fill||MUTE,a:o.a||"middle",wt:o.wt||500});
const LG="#cfe5b4",LGT="#2c4a17",LY="#fff1c2",LR="#f6c9c2";
const bp=(t,x,y,f)=>P(pill(svg,t,{fs:13,fill:f||LY,stroke:"#b4561c"}),x,y);
function buildWorld(){resetWorld();
/* 0 problem */
W.a1=P(pill(svg,"Alice's app",{fs:15,icon:"smartphone",fill:BLUE}),90,125);W.a2=P(pill(svg,"Someone else",{fs:15,icon:"user",fill:BLUE}),90,255);
W.sv=P(pill(svg,"Chat server",{fs:15,icon:"server",fill:LG}),495,190);
W.ra=[arrow(svg,165,128,425,178),arrow(svg,165,252,425,202)];
W.rt=[sm(290,112,"GET /chats/7/messages",{fill:TXT}),sm(290,272,"GET /chats/7/messages",{fill:TXT})];
W.b0=P(bd("cannot tell who is asking",14),300,340);
W.n0=nt("Alice's messages must not go to just anyone.",400);
/* 1 session vs token */
W.c1=card(svg,15,40,275,"Session id","hash",["request carries: a91f","","server table:","  a91f is Alice","  c3d8 is Bob","","the server looks it up"],{head:AMBER});
W.c2=card(svg,310,40,275,"Signed token","key-round",["request carries: a token","","the token itself says:","  user is Alice","  signed by the server","","no table needed"],{head:LG});
W.n1=nt("Both work. Tokens fit stateless APIs: any server copy can check one.",300,{fs:12.5});W.n1b=nt("Sessions are common for websites; this lesson follows tokens.",324,{fs:12.5});
/* 2 login */
W.l1=card(svg,30,25,540,"1. Log in once","log-in",["POST /login",'{"user": "alice", "password": "(her password)"}'],{head:"#fde68a"});
W.l2=card(svg,30,145,540,"The server checks it and replies","arrow-down-left",["200 OK",'{"token": "eyJhbGciOiJIUzI1NiIs..."}'],{head:LG});
W.l3=card(svg,30,265,540,"2. Every later request","arrow-up-right",["GET /chats/7/messages","Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."],{head:"#fde68a"});
W.l3b=W.l3.band(1,1,BLUE);W.la=[arrow(svg,300,120,300,140),arrow(svg,300,240,300,260)];
W.n2=nt("The password is checked once. After that, the token is the proof.",400);W.n2b=nt("Bearer means: whoever holds this token is let in.",424,{fs:12.5});
/* 3 anatomy */
W.tk=[["eyJhbGciOiJI...",100,BLUE],["eyJzdWIiOiJh...",300,AMBER],["jjF6USftjB89...",500,LG]].map(r=>P(pill(svg,r[0],{fs:13,fill:r[2]}),r[1],60));
W.td=[sm(200,66,".",{fs:26,fill:TXT}),sm(400,66,".",{fs:26,fill:TXT})];
W.k1=card(svg,15,115,185,"Header","file-text",['{"alg": "HS256",','  "typ": "JWT"}'],{fs:12,head:BLUE});
W.k2=card(svg,208,115,185,"Payload","user",['{"sub": "alice",','  "exp": 1767225600}'],{fs:12,head:AMBER});
W.k3=card(svg,401,115,185,"Signature","key-round",["HMAC-SHA256 of","header + payload","with a secret key"],{fs:12,head:LG});
W.ka=[arrow(svg,100,76,100,110),arrow(svg,300,76,300,110),arrow(svg,500,76,500,110)];
W.n3=nt("The first two parts are only encoded, not encrypted: anyone can read them.",290,{fs:12.5});W.n3b=nt("So never put secrets in the payload.",314,{fs:12.5});
W.n3c=nt("sub is the subject (who). exp is the expiry, in seconds since 1970.",338,{fs:12.5});
/* 4 signature */
const tk=(t,y)=>P(pill(svg,t,{fs:13,icon:"key-round",fill:LY,stroke:"#b4561c"}),85,y);
W.v1=[tk("alice's token",110),P(pill(svg,"check signature",{fs:13,icon:"shield-check",fill:AMBER}),300,110),P(gp("match: accept",12.5),515,110)];
W.v1a=[arrow(svg,152,110,215,110),arrow(svg,385,110,442,110)];
W.v2=[tk("edited token",240),P(pill(svg,"check signature",{fs:13,icon:"shield-check",fill:AMBER}),300,240),P(bd("no match: 401",12.5),515,240)];
W.v2a=[arrow(svg,152,240,215,240),arrow(svg,385,240,442,240)];
W.v2t=sm(14,283,'sub changed to "bob"',{a:"start",fill:BAD});
W.ks=P(pill(svg,"only the server knows the secret key",{fs:13,icon:"key-round",fill:LG,stroke:GOOD,tc:LGT,ic:GOOD}),300,350);
W.n4=nt("Without the secret, nobody can make a signature that matches.",420);
/* 5 expiry */
W.e1t=sm(40,62,"access token: short life (example: 15 minutes)",{a:"start",fill:TXT});W.e2t=sm(40,142,"refresh token: long life (example: 30 days)",{a:"start",fill:TXT});
const bar=(x,y,w,t,f)=>{const g=mk("g",{},svg);mk("rect",{x,y,width:w,height:26,rx:8,fill:f,stroke:EDGE,"stroke-width":1.8},g);txt(g,x+10,y+18,t,{fs:12.5,wt:600});return g};
W.e1=bar(40,72,110,"15 min",LG);W.e2=bar(40,152,520,"30 days",BLUE);W.e0=sm(300,205,"bars not to scale",{fs:12});
W.f1=P(bd("401: access token expired",13),300,250);W.f2=P(pill(svg,"POST /refresh with the refresh token",{fs:13,fill:LY,stroke:"#b4561c"}),300,310);W.f3=P(gp("new access token",13),300,370);
W.fa=[arrow(svg,300,270,300,288),arrow(svg,300,331,300,349)];
W.n5=nt("A leaked access token stops working soon.",430);W.n5b=nt("The refresh token is used rarely, and only with the login server.",454,{fs:12.5});
/* 6 storage */
W.sp=mk("g",{},svg);panel(W.sp,20,40,560,316,"Where the app keeps the token","lock");
const SR=[["Page-readable storage (localStorage)","a script injected into the page (XSS) can read it","risky",LR,BAD],["HttpOnly cookie","page scripts cannot read it; needs protection against forged requests","better",LG,GOOD],["Mobile secure storage","Keychain on iOS, Keystore on Android","better",LG,GOOD],["Inside a URL","URLs end up in logs and browser history","never",LR,BAD]];
W.sr=SR.map((r,i)=>{const g=mk("g",{},W.sp);const y=96+i*70;mk("rect",{x:32,y:y-20,width:536,height:58,rx:8,fill:r[3],"fill-opacity":.6},g);txt(g,46,y+4,r[0],{fs:13,wt:700});txt(g,46,y+26,r[1],{fs:12,fill:MUTE});const p=pill(g,r[2],{fs:12,fill:PAPER,stroke:r[4],tc:r[4]});S(p,{x:530,y:y-4});return g});
W.n6=nt("A token is a secret: whoever holds it can act as Alice.",400);W.n6b=nt("Never log it or put it in a URL.",424,{fs:12.5});
/* 7 solved */
const R7=[["POST /login (Alice)",gp("200 + signed token",13),80],["GET + Bearer token",gp("200 Alice's messages",13),150],["GET, no token",bd("401 Unauthorized",13),220],["GET, token edited",bd("401 signature differs",13),290],["GET, token expired",bd("401, use refresh token",13),360]];
W.r7=R7.map(r=>bp(r[0],150,r[2],r[2]<200?(r[2]<100?LY:LY):LY));W.o7=R7.map(r=>P(r[1],460,r[2]));W.a7=R7.map(r=>arrow(svg,245,r[2],325,r[2]));
W.rcz=P(pill(svg,"The server knew who was asking, from the token alone",{fs:13,icon:"sparkles",fill:LG,stroke:GOOD,tc:LGT,ic:GOOD}),300,470);
hid(Object.values(W).flat(2));
}
const STEPS=[
tl=>{ip(tl,W.a1,.3);ip(tl,W.a2,.6);ip(tl,W.sv,.9);W.ra.forEach((a,i)=>{draw(tl,a,1.4+i*.3,.8);inn(tl,W.rt[i],1.6+i*.3)});ip(tl,W.b0,3.4);inn(tl,W.n0,4.8)},
tl=>{out(tl,[W.a1,W.a2,W.sv,...W.ra,...W.rt,W.b0,W.n0],0,.4);inn(tl,W.c1,.6);inn(tl,W.c2,2.4);inn(tl,W.n1,4.6);inn(tl,W.n1b,5.2)},
tl=>{out(tl,[W.c1,W.c2,W.n1,W.n1b],0,.4);inn(tl,W.l1,.6);draw(tl,W.la[0],1.8,.4);inn(tl,W.l2,2.2);draw(tl,W.la[1],3.4,.4);inn(tl,W.l3,3.8);inn(tl,W.l3b,4.4);inn(tl,W.n2,5.2);inn(tl,W.n2b,5.8)},
tl=>{out(tl,[W.l1,W.l2,W.l3,W.l3b,...W.la,W.n2,W.n2b],0,.4);W.tk.forEach((t,i)=>ip(tl,t,.6+i*.3));W.td.forEach(d=>inn(tl,d,1.2));[W.k1,W.k2,W.k3].forEach((k,i)=>{draw(tl,W.ka[i],2+i*1.0,.3);inn(tl,k,2.3+i*1.0)});inn(tl,W.n3,5.6);inn(tl,W.n3b,6.2);inn(tl,W.n3c,6.8)},
tl=>{out(tl,[...W.tk,...W.td,W.k1,W.k2,W.k3,...W.ka,W.n3,W.n3b,W.n3c],0,.4);W.v1.forEach((g,i)=>ip(tl,g,.6+i*.4));W.v1a.forEach((a,i)=>draw(tl,a,.8+i*.4,.4));W.v2.forEach((g,i)=>ip(tl,g,2.8+i*.4));W.v2a.forEach((a,i)=>draw(tl,a,3.0+i*.4,.4));inn(tl,W.v2t,3.2);ip(tl,W.ks,5.2);inn(tl,W.n4,6.2)},
tl=>{out(tl,[...W.v1,...W.v1a,...W.v2,...W.v2a,W.v2t,W.ks,W.n4],0,.4);inn(tl,W.e1t,.6);inn(tl,W.e1,.8);inn(tl,W.e2t,1.6);inn(tl,W.e2,1.8);inn(tl,W.e0,2.4);ip(tl,W.f1,3.2);draw(tl,W.fa[0],3.9,.3);ip(tl,W.f2,4.2);draw(tl,W.fa[1],4.9,.3);ip(tl,W.f3,5.2);inn(tl,W.n5,6.0);inn(tl,W.n5b,6.6)},
tl=>{out(tl,[W.e1t,W.e1,W.e2t,W.e2,W.e0,W.f1,W.f2,W.f3,...W.fa,W.n5,W.n5b],0,.4);tl.to(W.sp,{autoAlpha:1,duration:.5},.5);W.sr.forEach((g,i)=>inn(tl,g,1.0+i*.9));inn(tl,W.n6,5.0);inn(tl,W.n6b,5.6)},
tl=>{out(tl,[W.sp,...W.sr,W.n6,W.n6b],0,.4);W.r7.forEach((b,i)=>{ip(tl,b,.6+i*1.0);draw(tl,W.a7[i],.9+i*1.0,.4);ip(tl,W.o7[i],1.4+i*1.0)});ip(tl,W.rcz,6.2)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"How does the server know who is asking?",h:"Same request, different people",b:`<p>Alice's app and a stranger both send <b>GET /chats/7/messages</b>. REST requests are stateless, so the server does not remember who asked before.</p><p>The request itself must prove who is calling. Working out who is calling is <b>authentication</b>.</p>`,k:"Each request has to carry proof of identity."},
{t:"Session or token",tag:"STEP 1",q:"What can the request carry as proof?",h:"A session id or a signed token",b:`<p>With a <b>session</b>, the server keeps a table of session ids and their users, and each request carries an id to look up.</p><p>With a <b>token</b>, the request carries a signed note saying who the user is, so no table is needed. A <b>JWT</b> (JSON Web Token) is a token of this kind.</p>`,k:"A session is remembered by the server; a token is carried by the request.",f:"Sessions are common and fine, especially for websites. The ids and names here are examples."},
{t:"Login and Bearer",tag:"STEP 2",q:"How does the app get a token?",h:"Log in once, then show the token",b:`<p>Alice sends her password once to a login URL. The server checks it and replies with a signed token.</p><p>Every later request adds the header <b>Authorization: Bearer</b> and the token. Bearer means whoever holds the token is let in.</p>`,k:"Log in once, then show the token on every request.",f:"Passwords and tokens in the cards are shortened examples."},
{t:"Header, payload, signature",tag:"STEP 3",q:"What is inside the token?",h:"A JWT has three parts",b:`<p>A JWT is three parts joined by dots: a <b>header</b> (the signing method), a <b>payload</b> (claims, which are facts such as who the user is and until when) and a <b>signature</b>.</p><p>The first two are JSON turned into URL-safe text (base64url). That is encoding, not encryption, so anyone can read them.</p>`,k:"Header and payload are readable; the signature guards them against changes.",f:"A real HS256 token was made for this lesson with an example secret and is shortened here. The expiry date is an example."},
{t:"The signature",tag:"STEP 4",q:"What stops someone from editing the payload?",h:"The signature proves nothing changed",b:`<p>The signature is made from the header and payload with a <b>secret key</b> that only the server knows. On each request, the server recomputes it and compares.</p><p>If someone edits the payload, say to "bob", the signatures no longer match and the server answers 401.</p>`,k:"A signature does not hide data. It proves the data was not changed.",f:"HS256 uses one shared secret. Other methods use a key pair, so anyone can check a token but only the owner can create one."},
{t:"Expiry and refresh",tag:"STEP 5",q:"What if a token is stolen?",h:"Tokens expire",b:`<p>The payload holds an expiry time, <b>exp</b>. After it, the server refuses that token (the <b>access token</b>) with 401. A short life limits the harm if it leaks.</p><p>To avoid logging in again, the app also holds a longer-lived <b>refresh token</b> and swaps it for a new access token.</p>`,k:"Short-lived access tokens, longer-lived refresh tokens.",f:"Lifetimes shown are examples. Taking a token back before it expires needs extra work, such as a deny list."},
{t:"Storing tokens",tag:"STEP 6",q:"Where should the app keep the token?",h:"Treat a token like a password",b:`<p>Whoever holds the token can act as Alice. In a web page, storage that scripts can read is risky: a script injected into the page (called <b>XSS</b>) could steal the token.</p><p>An <b>HttpOnly</b> cookie hides it from page scripts, and mobile systems have secure storage built in.</p>`,k:"Store tokens where attackers cannot read them.",f:"Every option has trade-offs. This is common guidance, not a full security guide."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how does the server tell the two callers apart?",h:"The token answers who is asking",b:`<p>Alice logs in once and sends her token with each request, so she gets her messages. A request without a token, with an edited token or with an expired one gets <b>401</b>.</p><p>The server decided from the token alone.</p>`,k:"JWT: a signed, expiring token that proves who you are on every request."}];
const LEARN=["Session versus token","How login and Bearer work","What a JWT contains","How the signature protects it","Expiry and refresh","Where to store tokens"];
const LMAP=[0,1,2,3,4,5,6,6];
const MQ=[["The signature no longer matches, because only the server can create it",1,"Right. The server recomputes the signature and compares."],["The payload is encrypted, so editing it breaks it",0,"No. The payload is only encoded; anyone can read it. The signature catches edits."],["The server remembers every token it ever issued",0,"No. Checking the signature needs no table of tokens."]];
