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
const actor=(t,ic,x,y,f)=>P(pill(svg,t,{fs:14,icon:ic,fill:f}),x,y);
function buildWorld(){resetWorld();
/* 0 problem */
W.p=[actor("Alice","user",75,100,BLUE),actor("Digest app","smartphone",300,100,LY),actor("Chat API","server",525,100,LG)];
W.pa=[arrow(svg,120,100,234,100),arrow(svg,366,100,467,100)];
W.pt=[sm(177,76,"gives her password"),sm(417,76,"logs in as Alice")];
W.pb=[["has full access, not only the messages",200],["cannot be limited to reading",250],["revoking means changing the password",300]].map(b=>P(bd(b[0],13),300,b[1]));
W.n0=nt("The Digest app wants to summarize Alice's chats for her.",370);W.n0b=nt("Sharing a password is too much power for one app.",394,{fs:12.5});
/* 1 roles */
W.r1=card(svg,20,30,270,"User (resource owner)","user",["Alice","owns the chat messages","","says what the app may do"],{head:BLUE});
W.r2=card(svg,310,30,270,"App (client)","smartphone",["Digest app","wants to read her messages","","has no password of hers"],{head:LY});
W.r3=card(svg,20,188,270,"Authorization server","shield-check",["the login server","logs Alice in","asks her to agree","issues tokens"],{head:AMBER});
W.r4=card(svg,310,188,270,"Resource server","database",["the chat API","holds the messages","accepts tokens",""],{head:LG});
W.n1=nt("Often the login server and the chat API belong to the same company.",370,{fs:12.5});
/* 2 consent */
const lf=(xs,y1,y2)=>xs.map(x=>ln(x,y1,x,y2));
W.q=[actor("Alice","user",100,40,BLUE),actor("Digest app","smartphone",300,40,LY),actor("Login server","shield-check",500,40,AMBER)];
W.ql=lf([100,300,500],64,330);
W.qa=[arrow(svg,295,130,105,130),arrow(svg,105,210,495,210),arrow(svg,495,290,305,290)];
W.qt=[sm(200,112,"1. go to the login page",{fill:TXT}),sm(200,192,"2. logs in, clicks Allow",{fill:TXT}),sm(400,272,"3. one-time code",{fill:TXT})];
W.n2=nt("The code is a one-time voucher, not access yet.",380);W.n2b=nt("Alice's password went only to the login server.",404,{fs:12.5});
/* 3 exchange */
W.x=[actor("Digest app","smartphone",100,40,LY),actor("Login server","shield-check",300,40,AMBER),actor("Chat API","server",500,40,LG)];
W.xl=lf([100,300,500],64,380);
W.xa=[arrow(svg,105,130,295,130),arrow(svg,295,200,105,200),arrow(svg,105,280,495,280),arrow(svg,495,350,105,350)];
W.xt=[sm(200,112,"4. code + app secret",{fill:TXT}),sm(200,182,"5. tokens",{fill:TXT}),sm(400,262,"6. GET messages + token",{fill:TXT}),sm(400,332,"7. 200 OK + messages",{fill:TXT})];
W.n3=nt("The app now holds tokens, not Alice's password.",420);W.n3b=nt("Its own secret shows the code is used by the real Digest app.",444,{fs:12.5});
/* 4 scopes */
W.s1=card(svg,20,30,300,"Consent screen","badge-check",["Digest app wants to:","[x] read your messages","[ ] send messages","[ ] delete chats","","      [Allow]   [Deny]"],{head:AMBER});
W.s2=P(pill(svg,"scope: messages:read",{fs:13,icon:"key-round",fill:LG,stroke:GOOD,tc:LGT,ic:GOOD}),460,112);W.sa=arrow(svg,324,112,358,112);
W.st=sm(300,245,"the app uses the token on the chat API",{fill:TXT});
W.sg=[P(pill(svg,"GET /chats/7/messages",{fs:13,fill:LY,stroke:"#b4561c"}),170,290),P(gp("200 OK",13),460,290),P(pill(svg,"POST /chats/7/messages",{fs:13,fill:LY,stroke:"#b4561c"}),170,350),P(bd("403 Forbidden",13),460,350)];
W.sga=[arrow(svg,270,290,385,290),arrow(svg,275,350,385,350)];
W.n4=nt("A scope is one permission. The app gets only what Alice allowed.",420);W.n4b=nt("Scope names are chosen by each service; these are examples.",444,{fs:12.5});
/* 5 tokens */
W.t1=card(svg,15,30,275,"Access token","key-round",["sent to: the chat API","lives: short","  (example: 1 hour)","if stolen: works only","  until it expires"],{head:LG});
W.t2=card(svg,310,30,275,"Refresh token","refresh-cw",["sent to: login server only","lives: long","  (example: 30 days)","use: get a new access","  token without Alice"],{head:BLUE});
W.tf=[P(pill(svg,"access token expires",{fs:13,fill:LR,stroke:BAD,tc:BAD}),105,250),P(pill(svg,"refresh token",{fs:13,fill:BLUE}),300,250),P(gp("new access token",13),500,250)];
W.tfa=[arrow(svg,198,250,234,250),arrow(svg,366,250,412,250)];
W.tg=P(gp("Alice can cancel the app without changing her password",13),300,320);
W.n5=nt("Short-lived access and longer-lived refresh: as in Authentication with JWT.",390,{fs:12.5});
/* 6 solved */
W.z=[actor("Alice","user",55,60,BLUE),actor("Login server","shield-check",192,60,AMBER),actor("Digest app","smartphone",351,60,LY),actor("Chat API","server",492,60,LG)];
W.za=[arrow(svg,97,60,121,60),arrow(svg,264,60,288,60),arrow(svg,414,60,438,60)];
W.zc=[["Alice shared no password",140],["Alice allowed reading only (a scope)",190],["the app holds short-lived tokens",240],["Alice can cancel the app by itself",290]].map(r=>P(gp(r[0],13),300,r[1]));
W.rcz=P(pill(svg,"The Digest app reads messages; the password stayed private",{fs:13,icon:"sparkles",fill:LG,stroke:GOOD,tc:LGT,ic:GOOD}),300,400);
hid(Object.values(W).flat(2));
}
const STEPS=[
tl=>{W.p.forEach((a,i)=>ip(tl,a,.3+i*.3));draw(tl,W.pa[0],1.2,.7);inn(tl,W.pt[0],1.4);draw(tl,W.pa[1],2.4,.7);inn(tl,W.pt[1],2.6);W.pb.forEach((b,i)=>ip(tl,b,3.6+i*.8));inn(tl,W.n0,6.2);inn(tl,W.n0b,6.8)},
tl=>{out(tl,[...W.p,...W.pa,...W.pt,...W.pb,W.n0,W.n0b],0,.4);[W.r1,W.r2,W.r3,W.r4].forEach((c,i)=>inn(tl,c,.6+i*1.2));inn(tl,W.n1,5.6)},
tl=>{out(tl,[W.r1,W.r2,W.r3,W.r4,W.n1],0,.4);W.q.forEach((a,i)=>ip(tl,a,.6+i*.2));tl.to(W.ql,{autoAlpha:1,duration:.4},1.0);W.qa.forEach((a,i)=>{draw(tl,a,1.6+i*1.6,.7);inn(tl,W.qt[i],1.8+i*1.6)});inn(tl,W.n2,6.6);inn(tl,W.n2b,7.2)},
tl=>{out(tl,[...W.q,...W.ql,...W.qa,...W.qt,W.n2,W.n2b],0,.4);W.x.forEach((a,i)=>ip(tl,a,.6+i*.2));tl.to(W.xl,{autoAlpha:1,duration:.4},1.0);W.xa.forEach((a,i)=>{draw(tl,a,1.6+i*1.3,.7);inn(tl,W.xt[i],1.8+i*1.3)});inn(tl,W.n3,7.0);inn(tl,W.n3b,7.6)},
tl=>{out(tl,[...W.x,...W.xl,...W.xa,...W.xt,W.n3,W.n3b],0,.4);inn(tl,W.s1,.6);draw(tl,W.sa,1.8,.4);ip(tl,W.s2,2.2);inn(tl,W.st,3.4);ip(tl,W.sg[0],4.0);draw(tl,W.sga[0],4.3,.4);ip(tl,W.sg[1],4.8);ip(tl,W.sg[2],5.4);draw(tl,W.sga[1],5.7,.4);ip(tl,W.sg[3],6.2);inn(tl,W.n4,7.0);inn(tl,W.n4b,7.6)},
tl=>{out(tl,[W.s1,W.s2,W.sa,W.st,...W.sg,...W.sga,W.n4,W.n4b],0,.4);inn(tl,W.t1,.6);inn(tl,W.t2,1.8);ip(tl,W.tf[0],3.4);draw(tl,W.tfa[0],3.7,.3);ip(tl,W.tf[1],4.0);draw(tl,W.tfa[1],4.3,.3);ip(tl,W.tf[2],4.6);ip(tl,W.tg,5.8);inn(tl,W.n5,6.8)},
tl=>{out(tl,[W.t1,W.t2,...W.tf,...W.tfa,W.tg,W.n5],0,.4);W.z.forEach((a,i)=>ip(tl,a,.6+i*.3));W.za.forEach((a,i)=>draw(tl,a,1.0+i*.3,.3));W.zc.forEach((g,i)=>ip(tl,g,2.6+i*.6));ip(tl,W.rcz,5.6)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"How can another app read Alice's messages?",h:"The only way in is her password",b:`<p>A new <b>Digest app</b> wants to summarize Alice's chats. If she gives it her chat password, it can log in as her.</p><p>But then it has full access, cannot be limited to reading, and Alice can only stop it by changing her password.</p>`,k:"Sharing a password gives an app too much power."},
{t:"The four roles",tag:"STEP 1",q:"Who takes part in a better way?",h:"Four roles",b:`<p><b>OAuth 2.0</b> is a standard way to let an app act for a user without the password. It has four roles: the <b>user</b> (Alice, the resource owner), the <b>app</b> (the client), the <b>authorization server</b> that logs her in and issues tokens, and the <b>resource server</b>, the chat API.</p>`,k:"The login server issues tokens; the chat API accepts them."},
{t:"Asking Alice",tag:"STEP 2",q:"How does the app get Alice's permission?",h:"Alice agrees at the login server",b:`<p>In the <b>authorization code flow</b>, the app sends Alice to the login server's page (a <b>redirect</b>: the browser is sent to another address). She logs in there and clicks Allow.</p><p>The login server sends her back to the app with a one-time <b>code</b>.</p>`,k:"The password goes only to the login server, never to the app."},
{t:"Code for tokens",tag:"STEP 3",q:"What does the code buy?",h:"The app swaps the code for tokens",b:`<p>The app sends the code and its own secret straight to the login server, which replies with tokens. The app then calls the chat API with the access token.</p><p>The code alone is useless to anyone who steals it without the secret.</p>`,k:"Code in, tokens out, then the API call.",f:"Apps that cannot keep a secret, such as mobile apps, use an extra check called PKCE instead of an app secret, and current guidance recommends PKCE for every client. Steps are simplified."},
{t:"Scopes",tag:"STEP 4",q:"Can Alice allow less than everything?",h:"A scope is one permission",b:`<p>When the app asks, it names the <b>scopes</b> it wants, such as "read messages". The consent screen shows them, and Alice allows them.</p><p>The token carries only those scopes. If the app tries something else, the chat API refuses with <b>403</b>.</p>`,k:"Scopes limit what a token can do.",f:"Scope names such as messages:read are made up for this lesson; each service defines its own."},
{t:"Access and refresh tokens",tag:"STEP 5",q:"What are the two tokens for?",h:"A short token and a long token",b:`<p>The <b>access token</b> goes to the chat API and expires soon. The <b>refresh token</b> goes only to the login server and gets a new access token when the old one expires.</p><p>Alice can cancel the app in her settings, and her password does not change.</p>`,k:"Access token for calls, refresh token for renewal.",f:"Lifetimes are examples. Access tokens are often JWTs, but OAuth 2.0 does not require that."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how does the Digest app read the messages now?",h:"Access without the password",b:`<p>Alice logged in only at the login server and allowed reading. The Digest app got tokens and called the chat API with them.</p><p>It never saw her password, can only read, and Alice can cancel it alone.</p>`,k:"OAuth 2.0: let an app act for a user with limited, revocable tokens.",f:"OAuth 2.0 is about what an app may do (authorization). Logging users in on top of it is done with OpenID Connect."}];
const LEARN=["The four OAuth roles","How the code flow gets permission","How the code becomes tokens","What scopes limit","Access and refresh tokens"];
const LMAP=[0,1,2,3,4,5,5];
const MQ=[["It gets tokens with limited scopes, and never sees Alice's password",1,"Right. The password stays with the login server."],["Alice gives it her password, and it logs in as her",0,"No. That is the problem OAuth solves."],["The chat API gives it a permanent key with full access",0,"No. Tokens are limited by scopes and expire."]];
