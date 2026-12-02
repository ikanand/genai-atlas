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
function buildWorld(){resetWorld();
/* 0 problem */
W.app=P(pill(svg,"Chat app",{fs:15,icon:"smartphone",fill:BLUE}),110,80);W.srv=P(pill(svg,"Chat server",{fs:15,icon:"server",fill:"#cfe5b4"}),490,80);
W.a0=arrow(svg,175,80,420,80);
W.b0=[["no agreed address",190],["no agreed action words",245],["no agreed data format",300]].map(b=>P(bd(b[0]),300,b[1]));
W.n0=nt("Two programs can only work together if both sides know the rules.",380);W.n0b=nt("A REST API is one popular set of such rules.",404);
/* 1 resources */
W.rp=mk("g",{},svg);panel(W.rp,40,110,520,290,"Resources and URLs","link");
const RS=[["/chats","all chats"],["/chats/7","chat number 7"],["/chats/7/messages","the messages in chat 7"],["/chats/7/messages/42","message 42 of chat 7"]];
W.rr=RS.map((r,i)=>{const g=mk("g",{},W.rp);const y=190+i*54;mk("rect",{x:56,y:y-24,width:488,height:44,rx:8,fill:i%2?"#fff1c2":BLUE,"fill-opacity":.7},g);txt(g,70,y+2,r[0],{fs:15,wt:700});txt(g,330,y+2,r[1],{fs:13.5,fill:MUTE});return g});
W.n1=nt("A resource is a thing the server holds. Its URL (web address) is its name.",450);W.n1b=nt("Names are things (nouns), not actions. Base address in these examples: api.example.com",474,{fs:12.5});
/* 2 verbs */
W.vp=mk("g",{},svg);panel(W.vp,40,90,520,350,"Verbs: what to do with the thing","mouse-pointer-click");
const VS=[["GET","read the messages","GET /chats/7/messages",BLUE],["POST","add a new message","POST /chats/7/messages","#cfe5b4"],["PUT","replace chat 7 completely","PUT /chats/7",AMBER],["DELETE","remove chat 7","DELETE /chats/7","#f6c9c2"]];
W.vr=VS.map((r,i)=>{const g=mk("g",{},W.vp);const y=170+i*66;const p=pill(g,r[0],{fs:15,fill:r[3],w:64});S(p,{x:120,y});txt(g,200,y-2,r[1],{fs:15,wt:700});txt(g,200,y+20,r[2],{fs:12.5,fill:MUTE});return g});
W.n2=nt("The same URL with a different verb means a different action.",478);W.n2b=nt("There are more verbs (for example PATCH, a partial change); these four are the core.",502,{fs:12});
/* 3 request and response */
W.rq=card(svg,30,40,540,"Request: the app asks","arrow-up-right",["POST /chats/7/messages","Content-Type: application/json","",'{"text": "Hello"}'],{head:"#fde68a"});
W.rqb=W.rq.band(0,0,"#fff1c2");
W.rs=card(svg,30,250,540,"Response: the server answers","arrow-down-left",["201 Created","Content-Type: application/json","",'{"id": 42, "text": "Hello", "reply": "Hi, how can I help?"}'],{head:"#cfe5b4"});
W.rsb=W.rs.band(0,0,"#d9ecc6");
W.a3=arrow(svg,300,170,300,244);
W.n3=nt("Verb and URL say what to do. The number at the top says how it went.",430);W.n3b=nt("201 means created. All status numbers are covered in HTTP and status codes.",454,{fs:12.5});
/* 4 json */
W.jc=card(svg,30,60,300,"JSON body","braces",["{",'  "text": "Hello",','  "id": 42,','  "sent": true,','  "tags": ["new", "hi"]',"}"]);
W.jt=mk("g",{},svg);panel(W.jt,350,60,220,236,"Value types","list");
const JT=[['"Hello"',"string (text)"],["42","number"],["true","yes or no"],['["a","b"]',"list"],["{ }","object"]];
W.jr=JT.map((r,i)=>{const g=mk("g",{},W.jt);const y=114+i*34;txt(g,366,y+5,r[0],{fs:13,wt:700});txt(g,452,y+5,r[1],{fs:12,fill:MUTE});return g});
W.n4=nt("JSON is plain text with keys and values, so every language can read and write it.",360);W.n4b=nt("Each key is in double quotes and sits before its value.",384,{fs:12.5});
W.n4c=nt("The server also answers in JSON, so both sides use one format.",408,{fs:12.5});
/* 5 stateless */
W.c1=card(svg,30,50,255,"Request 1","arrow-up-right",["POST /chats/7/messages",'{"text": "Hello"}',"which chat: in the URL"],{head:"#fde68a"});
W.c2=card(svg,315,50,255,"Request 2","arrow-up-right",["GET /chats/7/messages","(no body)","which chat: in the URL"],{head:"#fde68a"});
W.sv=P(pill(svg,"Server",{fs:16,w:70,icon:"server",fill:DK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"}),300,300);
W.sa=arrow(svg,157,175,270,282);W.sb=arrow(svg,443,175,330,282);
W.sn=pill(svg,"keeps nothing between requests",{fs:13.5,icon:"eraser",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD});P(W.sn,300,360);
W.n5=nt("Stateless: each request carries everything the server needs.",420);W.n5b=nt("Any copy of the server can answer it, and a failed request can simply be sent again.",444,{fs:12.5});
W.n5c=nt("Data itself is still stored in a database; the server just does not remember your last request.",468,{fs:12.5});
/* 6 recap */
W.app2=P(pill(svg,"Chat app",{fs:15,icon:"smartphone",fill:BLUE}),110,70);W.srv2=P(pill(svg,"Chat server",{fs:15,icon:"server",fill:"#cfe5b4"}),490,70);
W.rqp=P(pill(svg,"POST /chats/7/messages",{fs:13,fill:"#fff1c2",stroke:"#b4561c"}),300,125);W.ra=arrow(svg,175,150,425,150);
W.rsp=P(pill(svg,"201 Created + JSON reply",{fs:13,fill:"#d9ecc6",stroke:GOOD}),300,215);W.rb=arrow(svg,425,190,175,190);
W.rc=[["URL names the thing",300],["verb says the action",345],["JSON carries the data",390],["each request stands alone",435]].map(r=>P(gp(r[0]),300,r[1]));
W.rcz=P(pill(svg,"The app and server now agree on the rules",{fs:13,icon:"sparkles",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD}),300,510);
hid(W.app,W.srv,W.a0,...W.b0,W.n0,W.n0b,W.rp,W.n1,W.n1b,W.vp,W.n2,W.n2b,W.rq,W.rs,W.a3,W.n3,W.n3b,W.jc,W.jt,W.n4,W.n4b,W.n4c,W.c1,W.c2,W.sv,W.sa,W.sb,W.sn,W.n5,W.n5b,W.n5c,W.app2,W.srv2,W.rqp,W.ra,W.rsp,W.rb,...W.rc,W.rcz);
}
const STEPS=[
tl=>{ip(tl,W.app,.3);ip(tl,W.srv,.6);draw(tl,W.a0,1.0,.8);W.b0.forEach((b,i)=>ip(tl,b,2.0+i*.8));inn(tl,W.n0,4.6);inn(tl,W.n0b,5.2)},
tl=>{out(tl,[W.app,W.srv,W.a0,...W.b0,W.n0,W.n0b],0,.4);tl.to(W.rp,{autoAlpha:1,duration:.5},.5);W.rr.forEach((g,i)=>inn(tl,g,1.0+i*.7));inn(tl,W.n1,4.2);inn(tl,W.n1b,4.9)},
tl=>{out(tl,[W.rp,...W.rr,W.n1,W.n1b],0,.4);tl.to(W.vp,{autoAlpha:1,duration:.5},.5);W.vr.forEach((g,i)=>inn(tl,g,1.0+i*.8));inn(tl,W.n2,4.6);inn(tl,W.n2b,5.2)},
tl=>{out(tl,[W.vp,...W.vr,W.n2,W.n2b],0,.4);inn(tl,W.rq,.6);draw(tl,W.a3,2.2,.6);inn(tl,W.rs,3.0);inn(tl,W.n3,4.8);inn(tl,W.n3b,5.4)},
tl=>{out(tl,[W.rq,W.rs,W.a3,W.n3,W.n3b],0,.4);inn(tl,W.jc,.6);tl.to(W.jt,{autoAlpha:1,duration:.5},1.6);W.jr.forEach((g,i)=>inn(tl,g,2.0+i*.4));inn(tl,W.n4,4.4);inn(tl,W.n4b,5.0);inn(tl,W.n4c,5.6)},
tl=>{out(tl,[W.jc,W.jt,...W.jr,W.n4,W.n4b,W.n4c],0,.4);inn(tl,W.c1,.6);inn(tl,W.c2,1.4);draw(tl,W.sa,2.2,.5);draw(tl,W.sb,2.6,.5);ip(tl,W.sv,3.0);ip(tl,W.sn,3.8);inn(tl,W.n5,5.0);inn(tl,W.n5b,5.6);inn(tl,W.n5c,6.2)},
tl=>{out(tl,[W.c1,W.c2,W.sv,W.sa,W.sb,W.sn,W.n5,W.n5b,W.n5c],0,.4);ip(tl,W.app2,.6);ip(tl,W.srv2,.8);ip(tl,W.rqp,1.4);draw(tl,W.ra,1.6,.8);ip(tl,W.rsp,2.8);draw(tl,W.rb,3.0,.8);W.rc.forEach((g,i)=>ip(tl,g,4.2+i*.5));ip(tl,W.rcz,6.5)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"How can a chat app and a chat server work together?",h:"Two programs, no shared rules",b:`<p>Our chat app wants to send the message <b>"Hello"</b> to a chat server. They are two separate programs, maybe on opposite sides of the world.</p><p>Without agreed rules, the server cannot know where to look, what to do, or how the data is written.</p>`,k:"Programs need an agreed way to ask and answer."},
{t:"Resources and URLs",tag:"STEP 1",q:"How does the app say which thing it means?",h:"Every thing has a URL",b:`<p>A REST API is a set of rules for talking over the web. The server holds <b>resources</b>, things such as chats and messages, and gives each one a <b>URL</b>, its web address.</p><p>The address reads like a path: chat 7, then its messages.</p>`,k:"A URL is the name of a resource. Use nouns, not actions."},
{t:"Verbs",tag:"STEP 2",q:"How does the app say what to do with it?",h:"The verb is the action",b:`<p>Every request starts with a <b>verb</b> (also called an HTTP method). <b>GET</b> reads, <b>POST</b> adds something new, <b>PUT</b> replaces a thing, <b>DELETE</b> removes it.</p><p>The same URL with a different verb means a different action.</p>`,k:"Verb plus URL equals the full instruction.",f:"Real APIs often add PATCH for partial changes. How strictly APIs follow REST rules varies a lot."},
{t:"Request and response",tag:"STEP 3",q:"What does one exchange look like?",h:"One request, one response",b:`<p>To send "Hello", the app sends <b>POST /chats/7/messages</b> with the text. The server stores it and answers with a result.</p><p>The first line of the answer is a number saying how it went. 201 means a new thing was created.</p>`,k:"The app asks, the server answers, always in pairs.",f:"The reply text is made up. Calling a real language model is covered in Calling an LLM."},
{t:"JSON bodies",tag:"STEP 4",q:"How is the data itself written?",h:"The body is JSON",b:`<p>The data travels in the request's <b>body</b>, usually written as <b>JSON</b>: text made of keys and values. A value can be text, a number, true or false, a list, or another object.</p><p>The server's answer is JSON too, so both sides read the same format.</p>`,k:"JSON is the shared data format: plain text, keys and values."},
{t:"Stateless",tag:"STEP 5",q:"Does the server remember the app between requests?",h:"Each request stands alone",b:`<p>REST is <b>stateless</b>: the server does not remember your earlier request. Each request carries what is needed: the chat is in the URL, the action is the verb, the data is in the body.</p><p>So any copy of the server can answer, and a failed request can be sent again.</p>`,k:"Stateless means every request is complete on its own.",f:"Stored data (like messages) lives in a database. Stateless only means no conversation memory in the server between requests."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how did our app send Hello?",h:"The app and server now agree",b:`<p>The app sent <b>POST /chats/7/messages</b> with a JSON body. The server answered <b>201 Created</b> with JSON.</p><p>A URL named the thing, the verb gave the action, JSON carried the data, and the request stood alone.</p>`,k:"REST: URLs for things, verbs for actions, JSON for data, stateless requests."}];
const LEARN=["What a resource and URL are","What the four main verbs do","What a request and response contain","What JSON is","What stateless means"];
const LMAP=[0,1,2,2,3,4,5];
const MQ=[["The URL names the thing and the verb says what to do with it",1,"Right. Together they form the instruction."],["The verb names the thing and the URL says what to do",0,"No, it is the other way round: the URL is the noun, the verb is the action."],["The server remembers the last request, so the app sends only changes",0,"No. REST requests are stateless; each one carries what the server needs."]];
