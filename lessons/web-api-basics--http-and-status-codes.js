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
function buildWorld(){resetWorld();
/* 0 problem */
W.app=P(pill(svg,"Chat app",{fs:15,icon:"smartphone",fill:BLUE}),110,100);W.srv=P(pill(svg,"Chat server",{fs:15,icon:"server",fill:LG}),490,100);
W.a0=arrow(svg,175,100,420,100);W.q0=P(pill(svg,"POST /chats/7/messages",{fs:13,fill:LY,stroke:"#b4561c"}),300,64);
W.r0=card(svg,150,150,300,"Response","arrow-down-left",["Something went wrong"],{head:"#f6c9c2"});
W.b0=[["cannot tell whose fault it is",270],["cannot tell whether to retry",320],["cannot tell what to fix",370]].map(b=>P(bd(b[0],13),300,b[1]));
W.n0=nt("The app needs a short, standard answer it can act on.",440);
/* 1 anatomy */
W.rq=card(svg,20,30,320,"Request","arrow-up-right",["POST /chats/7/messages","Content-Type: application/json","",'{"text": "Hello"}'],{head:"#fde68a"});
W.rq1=W.rq.band(0,0,LY);W.rq2=W.rq.band(1,1,BLUE);W.rq3=W.rq.band(3,3,"#d9ecc6");
W.rs=card(svg,20,240,320,"Response","arrow-down-left",["HTTP/1.1 201 Created","Content-Type: application/json","",'{"id": 42, "text": "Hello"}'],{head:LG});
W.rs1=W.rs.band(0,0,LY);W.rs2=W.rs.band(1,1,BLUE);W.rs3=W.rs.band(3,3,"#d9ecc6");
W.a1=arrow(svg,180,162,180,234);
const an=(g,y,i,t)=>sm(358,y+38+10+18*(i+.75),t,{a:"start",fill:TXT});
W.an=[an(0,30,0,"start line: verb and URL"),an(0,30,1,"headers: extra information"),an(0,30,3,"body: the data"),an(0,240,0,"status line: how it went"),an(0,240,1,"headers"),an(0,240,3,"body")];
W.n1=nt("A message is plain text in three parts. Request and response share the layout.",420,{fs:12.5});
/* 2 headers */
W.hp=mk("g",{},svg);panel(W.hp,40,50,520,330,"Headers: a name, a colon, a value","list");
const HR=[["Content-Type: application/json","sent by the app or the server","the body is written as JSON"],["Accept: application/json","sent by the app","the format the app wants back"],["Authorization: Bearer ...","sent by the app","proves who is calling"],["Retry-After: 2","sent by the server","wait 2 seconds (example)"]];
W.hr=HR.map((r,i)=>{const g=mk("g",{},W.hp);const y=112+i*66;mk("rect",{x:52,y:y-22,width:496,height:56,rx:8,fill:i%2?LY:BLUE,"fill-opacity":.7},g);txt(g,66,y+2,r[0],{fs:13,wt:700});txt(g,66,y+22,r[1],{fs:12,fill:MUTE});txt(g,325,y+12,r[2],{fs:12.5});return g});
W.n2=nt("Headers describe the message. Libraries add many of them for you.",420);W.n2b=nt("How Authorization works is covered in Authentication with JWT.",444,{fs:12.5});
/* 3 families */
const FM=[["1xx","information","#e8e0d0"],["2xx","success",LG],["3xx","redirect",BLUE],["4xx","caller error",LR],["5xx","server error","#f0a9a0"]];
W.fm=FM.map((f,i)=>{const g=mk("g",{},svg);const x=30+i*110;box(g,x,90,100,120,{fill:f[2]});txt(g,x+50,148,f[0],{fs:26,wt:700,a:"middle"});txt(g,x+50,184,f[1],{fs:12.5,fill:TXT,a:"middle"});return g});
W.f4=P(pill(svg,"4xx: fix the request first",{fs:13,icon:"x",fill:LR,stroke:BAD,tc:BAD,ic:BAD}),300,270);
W.f5=P(pill(svg,"5xx: the server had a problem",{fs:13,icon:"server",fill:"#f0a9a0",stroke:BAD,tc:BAD,ic:BAD}),300,320);
W.n3=nt("The first digit tells you the kind of result.",410);W.n3b=nt("4xx: the request is wrong. 5xx: the server failed.",434,{fs:12.5});
/* 4 common codes */
W.cp=mk("g",{},svg);panel(W.cp,25,40,550,396,"Codes you will meet most","list-checks");
const CD=[["200","OK","it worked, here is the result",LG],["201","Created","it worked and made a new thing",LG],["400","Bad Request","the request is malformed or invalid",LR],["401","Unauthorized","credentials missing or wrong",LR],["404","Not Found","no such resource at that URL",LR],["429","Too Many Requests","too many requests, slow down","#ffd9a8"],["500","Internal Server Error","the server itself failed","#f0a9a0"]];
W.cr=CD.map((r,i)=>{const g=mk("g",{},W.cp);const y=90+i*48;mk("rect",{x:37,y:y-4,width:526,height:42,rx:8,fill:r[3],"fill-opacity":.7},g);txt(g,50,y+23,r[0],{fs:17,wt:700});txt(g,100,y+23,r[1],{fs:12.5,wt:700});txt(g,272,y+23,r[2],{fs:12.5,fill:TXT});g.c=r;return g});
W.n4=nt("403 Forbidden also exists: known to the server, but not allowed.",472);W.n4b=nt("Each code has a reason phrase, but programs read only the number.",496,{fs:12.5});
/* 5 retry */
W.rp=P(pill(svg,"Response arrives",{fs:14,icon:"arrow-down-left",fill:BLUE}),300,50);
W.k1=card(svg,15,130,180,"Done","circle-check",["200 OK","201 Created","","use the result"],{head:LG});
W.k2=card(svg,210,130,180,"Fix first","wrench",["400 bad request","401 unauthorized","404 not found","","change the request"],{head:"#f6c9c2"});
W.k3=card(svg,405,130,180,"Wait, retry","timer",["429 rate limited","500 server error","","try again later"],{head:"#ffd9a8"});
W.ka=[arrow(svg,300,75,105,124),arrow(svg,300,75,300,124),arrow(svg,300,75,495,124)];
W.n5=nt("Same request, same answer: sending a 4xx request again will not help.",350,{fs:12.5});W.n5b=nt("A 429 or a 500 can pass, so wait a little, then try again.",374,{fs:12.5});W.n5c=nt("A retried POST can create a duplicate; see Idempotency keys.",398,{fs:12.5});
/* 6 solved */
W.app2=P(pill(svg,"Chat app",{fs:15,icon:"smartphone",fill:BLUE}),110,40);W.srv2=P(pill(svg,"Chat server",{fs:15,icon:"server",fill:LG}),490,40);
W.ll=[ln(110,64,110,440),ln(490,64,490,440)];
W.m1=arrow(svg,115,130,485,130);W.m1t=P(pill(svg,"POST /chats/7/messages",{fs:12.5,fill:LY,stroke:"#b4561c"}),300,104);
W.m2=arrow(svg,485,205,115,205);W.m2t=P(pill(svg,"429 Too Many Requests",{fs:12.5,fill:"#ffd9a8",stroke:BAD,tc:BAD}),300,179);W.m2h=sm(300,230,"Retry-After: 2");
W.wt=P(pill(svg,"app waits 2 seconds",{fs:13,icon:"timer",fill:PAPER}),110,282);
W.m3=arrow(svg,115,350,485,350);W.m3t=P(pill(svg,"POST /chats/7/messages",{fs:12.5,fill:LY,stroke:"#b4561c"}),300,324);
W.m4=arrow(svg,485,420,115,420);W.m4t=P(pill(svg,"201 Created",{fs:12.5,fill:LG,stroke:GOOD,tc:LGT}),300,394);
W.rcz=P(pill(svg,"The status code told the app what to do",{fs:13,icon:"sparkles",fill:LG,stroke:GOOD,tc:LGT,ic:GOOD}),300,510);
hid(Object.values(W).flat(2));
}
const STEPS=[
tl=>{ip(tl,W.app,.3);ip(tl,W.srv,.6);ip(tl,W.q0,1.0);draw(tl,W.a0,1.2,.8);inn(tl,W.r0,2.4);W.b0.forEach((b,i)=>ip(tl,b,3.4+i*.7));inn(tl,W.n0,5.9)},
tl=>{out(tl,[W.app,W.srv,W.a0,W.q0,W.r0,...W.b0,W.n0],0,.4);inn(tl,W.rq,.6);draw(tl,W.a1,1.8,.6);inn(tl,W.rs,2.4);[W.rq1,W.rq2,W.rq3,W.rs1,W.rs2,W.rs3].forEach((b,i)=>inn(tl,b,3.4+(i%3)*.6));W.an.forEach((a,i)=>inn(tl,a,3.6+(i%3)*.6+(i>2?.3:0)));inn(tl,W.n1,6)},
tl=>{out(tl,[W.rq,W.rs,W.a1,...W.an,W.n1],0,.4);tl.to(W.hp,{autoAlpha:1,duration:.5},.5);W.hr.forEach((g,i)=>inn(tl,g,1.0+i*.8));inn(tl,W.n2,4.6);inn(tl,W.n2b,5.2)},
tl=>{out(tl,[W.hp,...W.hr,W.n2,W.n2b],0,.4);W.fm.forEach((g,i)=>inn(tl,g,.6+i*.35));ip(tl,W.f4,2.8);ip(tl,W.f5,3.6);inn(tl,W.n3,4.8);inn(tl,W.n3b,5.4)},
tl=>{out(tl,[...W.fm,W.f4,W.f5,W.n3,W.n3b],0,.4);tl.to(W.cp,{autoAlpha:1,duration:.5},.5);W.cr.forEach((g,i)=>inn(tl,g,1.0+i*.55));inn(tl,W.n4,5.0);inn(tl,W.n4b,5.6)},
tl=>{out(tl,[W.cp,...W.cr,W.n4,W.n4b],0,.4);ip(tl,W.rp,.6);W.ka.forEach((a,i)=>draw(tl,a,1.0+i*.2,.5));inn(tl,W.k1,1.8);inn(tl,W.k2,2.4);inn(tl,W.k3,3.0);inn(tl,W.n5,4.6);inn(tl,W.n5b,5.2);inn(tl,W.n5c,5.8)},
tl=>{out(tl,[W.rp,...W.ka,W.k1,W.k2,W.k3,W.n5,W.n5b,W.n5c],0,.4);ip(tl,W.app2,.6);ip(tl,W.srv2,.8);tl.to(W.ll,{autoAlpha:1,duration:.4},1.0);ip(tl,W.m1t,1.4);draw(tl,W.m1,1.6,.7);ip(tl,W.m2t,2.6);draw(tl,W.m2,2.8,.7);inn(tl,W.m2h,3.4);ip(tl,W.wt,4.2);ip(tl,W.m3t,5.0);draw(tl,W.m3,5.2,.7);ip(tl,W.m4t,6.0);draw(tl,W.m4,6.2,.7);ip(tl,W.rcz,7.2)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"How does the app know what happened to its message?",h:"An answer the app cannot act on",b:`<p>Our chat app sends <b>"Hello"</b> to the chat server, and something goes wrong. If the server only says <b>"Something went wrong"</b>, the app cannot tell what to do next.</p><p>Both sides need a short standard answer. That is what <b>HTTP</b>, the language of web requests, provides.</p>`,k:"Programs need a standard, machine-readable answer."},
{t:"Request and response",tag:"STEP 1",q:"What does an HTTP message look like?",h:"Three parts: start, headers, body",b:`<p>A <b>request</b> starts with the verb and URL, then <b>headers</b> (extra information), then the <b>body</b> (the data). The server's <b>response</b> has the same layout.</p><p>Its first line is the <b>status line</b>, which holds the status code.</p>`,k:"Start line, headers, body: the same shape both ways.",f:"Real messages can have a body-less request (such as GET) and many more headers. This plain-text layout is HTTP/1.1; HTTP/2 and 3 carry the same parts in a binary form. The reply text is made up."},
{t:"Headers",tag:"STEP 2",q:"What goes in the headers?",h:"Headers describe the message",b:`<p>A <b>header</b> is one line: a name, a colon, a value. <b>Content-Type</b> says how the body is written, and <b>Accept</b> says what format the app wants back.</p><p>The server can add headers too, such as <b>Retry-After</b>, which says how long to wait.</p>`,k:"Headers are labelled extra information about the message."},
{t:"Status code families",tag:"STEP 3",q:"How do we read the status number?",h:"The first digit is the family",b:`<p>The status code is a three-digit number. Its first digit gives the kind of result: <b>2xx</b> success, <b>3xx</b> redirect (go to another URL), <b>4xx</b> a mistake in the request, <b>5xx</b> a failure on the server.</p><p>1xx codes are interim information and are rarely seen in everyday APIs.</p>`,k:"2 is fine, 4 is your mistake, 5 is the server's problem."},
{t:"Common codes",tag:"STEP 4",q:"Which codes come up all the time?",h:"Seven codes to know",b:`<p><b>200</b> and <b>201</b> mean success. <b>400</b> means the request is invalid, <b>401</b> means credentials are missing or wrong, and <b>404</b> means no such resource.</p><p><b>429</b> means too many requests, and <b>500</b> means the server itself failed.</p>`,k:"Learn these seven and you can read most API errors.",f:"401 is named Unauthorized but really means not authenticated. Which code an API picks for a given error varies."},
{t:"Retry or not",tag:"STEP 5",q:"What should the app do with each code?",h:"Some errors can be retried, some cannot",b:`<p>After a 4xx such as 400 or 404, sending the same request again gets the same answer, so the app must fix it first.</p><p>A <b>429</b> or a <b>500</b> may be temporary, so the app can wait and retry. Doing this safely is covered in Rate limits, retries and timeouts.</p>`,k:"Retry only errors that can go away on their own.",f:"Not every 5xx is safe to retry. It depends on whether repeating the request is safe."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what does the app do now?",h:"The code tells the app what to do",b:`<p>The server answers <b>429 Too Many Requests</b> with <b>Retry-After: 2</b>. The app waits 2 seconds, sends the same POST again and gets <b>201 Created</b>.</p><p>It did not guess: the status code and header said what to do.</p>`,k:"Status code plus headers tell a program what to do next.",f:"The 2 seconds is an example value."}];
const LEARN=["What a request and response contain","What a header is","What the status families mean","What the common codes mean","Which errors to retry"];
const LMAP=[0,1,1,2,3,4,5];
const MQ=[["No resource exists at that URL, so fix the request first",1,"Right. A 404 is a 4xx: the request needs to change."],["The server failed, so retry in a minute",0,"No. That would fit a 500. A 404 means there is nothing at that URL."],["The request worked and created something new",0,"No. That is 201 Created."]];
