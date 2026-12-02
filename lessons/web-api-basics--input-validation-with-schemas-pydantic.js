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
const B1='{"text": "Hello", "chat_id": 7}',B2='{"text": 42, "chat_id": 7}',B3='{"chat_id": 7}';
const bp=(t,x,y)=>P(pill(svg,t,{fs:12.5,fill:LY,stroke:"#b4561c"}),x,y);
function buildWorld(){resetWorld();
/* 0 problem */
W.h0=[sm(160,64,"what the app sends"),sm(485,64,"what the server does")];
const R0=[[B1,gp("works",13),120],[B2,bd("crashes later",13),210],[B3,bd("saves empty text",13),300]];
W.b0=R0.map(r=>bp(r[0],160,r[2]));W.o0=R0.map(r=>P(r[1],485,r[2]));W.a0=R0.map(r=>arrow(svg,300,r[2],372,r[2]));
W.n0=nt("A server on the internet receives whatever anyone sends.",390);W.n0b=nt("It needs to check the data before it uses it.",414,{fs:12.5});
/* 1 edge */
const st=(t,ic,x,f)=>P(pill(svg,t,{fs:14,icon:ic,fill:f}),x,190);
W.s1=[st("Request","smartphone",75,BLUE),st("Check","shield-check",225,AMBER),st("Your code","code",375,LG),st("Database","database",525,LG)];
W.sa=[arrow(svg,135,190,184,190),arrow(svg,268,190,312,190),arrow(svg,440,190,472,190)];
W.bx=P(bd("rejected at the check",13),225,280);W.bxa=arrow(svg,225,212,225,258);
W.pk=dot(svg,8);
W.n1=nt("Check data where it enters, before your code or database sees it.",380);W.n1b=nt("Bad data is turned away early, with a clear message.",404,{fs:12.5});
/* 2 schema */
W.sc=card(svg,20,50,340,"A schema in Pydantic","shield-check",["class Message(BaseModel):","    text: str = Field(min_length=1)","    chat_id: int","    sent: bool = True"],{head:AMBER});
W.sca=[sm(374,50+48+18*1.75,"text: required, not empty",{a:"start",fill:TXT}),sm(374,50+48+18*2.75,"chat_id: whole number",{a:"start",fill:TXT}),sm(374,50+48+18*3.75,"sent: optional, default true",{a:"start",fill:TXT})];
W.ty=[P(pill(svg,"str: text",{fs:13,fill:LY}),100,260),P(pill(svg,"int: whole number",{fs:13,fill:LY}),265,260),P(pill(svg,"bool: true or false",{fs:13,fill:LY}),450,260)];
W.n2=nt("A schema is a description of the shape data must have.",350);W.n2b=nt("Type hints (str, int, bool) say what each field may contain.",374,{fs:12.5});
/* 3 results */
W.tp=mk("g",{},svg);panel(W.tp,15,40,570,276,"Same schema, four incoming bodies","list-checks");
const TR=[['{"text": "Hi", "chat_id": 7}',"valid, sent defaults to true",LG],['{"text": "Hi", "chat_id": "7"}','valid: "7" is converted to 7',LG],['{"text": "Hi", "chat_id": "seven"}',"invalid: not a whole number",LR],['{"chat_id": 7}',"invalid: text is missing",LR]];
W.tr=TR.map((r,i)=>{const g=mk("g",{},W.tp);const y=96+i*62;mk("rect",{x:27,y:y-18,width:546,height:50,rx:8,fill:r[2],"fill-opacity":.7},g);txt(g,40,y+12,r[0],{fs:12.5,wt:700});txt(g,320,y+12,r[1],{fs:12.5});return g});
W.n3=nt("Valid data becomes a Message object with the right types.",360);W.n3b=nt("Invalid data is not passed on; Pydantic lists what is wrong.",384,{fs:12.5});
/* 4 errors */
W.e1=card(svg,30,30,540,"Pydantic reports the problem","shield",["loc:  chat_id","msg:  Input should be a valid integer, unable to","      parse string as an integer","type: int_parsing"],{head:AMBER});
W.e1b=W.e1.band(0,0,LR);
W.e2=card(svg,30,240,540,"The server answers the app","arrow-down-left",["HTTP/1.1 422 Unprocessable Content","Content-Type: application/json","",'{"error": "chat_id: not a whole number"}'],{head:LR});
W.e2b=W.e2.band(0,0,LR);W.ea=arrow(svg,300,164,300,234);
W.n4=nt("The error names the field and the reason, so the app can fix it.",410);W.n4b=nt("It is a 4xx answer, as in HTTP and status codes.",434,{fs:12.5});
/* 5 llm */
W.l1=P(pill(svg,"Language model",{fs:13,icon:"brain",fill:DK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"}),95,86);W.la=arrow(svg,170,86,245,86);
W.lr=card(svg,250,40,320,"Model reply (example)","message-square",['{"text": "Hello",','  "chat_id": "seven"}'],{head:LY});
W.lb=arrow(svg,410,138,410,190);W.lc=P(pill(svg,"schema check",{fs:13,icon:"shield-check",fill:AMBER}),410,215);
W.lx=P(bd("invalid: chat_id is text",13),200,320);W.lg=P(gp("valid: use it",13),500,320);
W.lxa=arrow(svg,350,232,260,298);W.lga=arrow(svg,440,238,490,298);W.lrt=arrow(svg,100,302,100,114);
W.lt=sm(112,215,"retry with the error",{a:"start"});
W.n5=nt("A model's JSON can have the wrong shape, just like a user's.",400);W.n5b=nt("Covered in Validating output and Structured outputs.",424,{fs:12.5});
/* 6 solved */
W.t6=P(pill(svg,"Message schema",{fs:14,icon:"shield-check",fill:AMBER}),300,50);
const R6=[[B1,gp("201: saved",13),110],[B2,bd("422: text is a number",12.5),190],[B3,bd("422: text is missing",12.5),270]];
W.b6=R6.map(r=>bp(r[0],160,r[2]));W.o6=R6.map(r=>P(r[1],485,r[2]));W.a6=R6.map(r=>arrow(svg,300,r[2],372,r[2]));
W.rc=[["bad data stops at the edge",345],["errors name the field",390],["the same check works on model output",435]].map(r=>P(gp(r[0],13),300,r[1]));
W.rcz=P(pill(svg,"The server only handles valid messages",{fs:13,icon:"sparkles",fill:LG,stroke:GOOD,tc:LGT,ic:GOOD}),300,510);
hid(Object.values(W).flat(2));
}
const STEPS=[
tl=>{W.b0.forEach((b,i)=>{ip(tl,b,.4+i*1.4);draw(tl,W.a0[i],.8+i*1.4,.5);ip(tl,W.o0[i],1.5+i*1.4)});inn(tl,W.h0[0],.2);inn(tl,W.h0[1],.2);inn(tl,W.n0,5.2);inn(tl,W.n0b,5.8)},
tl=>{out(tl,[...W.h0,...W.b0,...W.a0,...W.o0,W.n0,W.n0b],0,.4);W.s1.forEach((s,i)=>ip(tl,s,.6+i*.3));W.sa.forEach((a,i)=>draw(tl,a,1.0+i*.3,.4));travel(tl,W.pk,75,190,225,190,2.4,.7);tl.set(W.pk,{autoAlpha:1},3.2);travel(tl,W.pk,225,190,525,190,3.2,1.4);draw(tl,W.bxa,4.8,.4);ip(tl,W.bx,5.2);inn(tl,W.n1,6.2);inn(tl,W.n1b,6.8)},
tl=>{out(tl,[...W.s1,...W.sa,W.bx,W.bxa,W.n1,W.n1b],0,.4);inn(tl,W.sc,.6);W.sca.forEach((a,i)=>inn(tl,a,1.8+i*.6));W.ty.forEach((t,i)=>ip(tl,t,3.8+i*.5));inn(tl,W.n2,5.8);inn(tl,W.n2b,6.4)},
tl=>{out(tl,[W.sc,...W.sca,...W.ty,W.n2,W.n2b],0,.4);tl.to(W.tp,{autoAlpha:1,duration:.5},.5);W.tr.forEach((g,i)=>inn(tl,g,1.0+i*1.1));inn(tl,W.n3,5.8);inn(tl,W.n3b,6.4)},
tl=>{out(tl,[W.tp,...W.tr,W.n3,W.n3b],0,.4);inn(tl,W.e1,.6);draw(tl,W.ea,2.4,.5);inn(tl,W.e2,3.0);inn(tl,W.n4,5.0);inn(tl,W.n4b,5.6)},
tl=>{out(tl,[W.e1,W.e2,W.ea,W.n4,W.n4b],0,.4);ip(tl,W.l1,.6);draw(tl,W.la,1.0,.5);inn(tl,W.lr,1.6);draw(tl,W.lb,2.6,.4);ip(tl,W.lc,3.0);draw(tl,W.lxa,3.8,.4);ip(tl,W.lx,4.2);draw(tl,W.lrt,5.0,.6);inn(tl,W.lt,5.4);draw(tl,W.lga,5.8,.4);ip(tl,W.lg,6.2);inn(tl,W.n5,6.8);inn(tl,W.n5b,7.4)},
tl=>{out(tl,[W.l1,W.la,W.lr,W.lb,W.lc,W.lx,W.lg,W.lxa,W.lga,W.lrt,W.lt,W.n5,W.n5b],0,.4);ip(tl,W.t6,.6);W.b6.forEach((b,i)=>{ip(tl,b,1.2+i*.9);draw(tl,W.a6[i],1.6+i*.9,.5);ip(tl,W.o6[i],2.2+i*.9)});W.rc.forEach((g,i)=>ip(tl,g,4.4+i*.5));ip(tl,W.rcz,6.6)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What happens when the chat server receives a bad message?",h:"The server gets whatever is sent",b:`<p>Our chat endpoint expects a JSON body with the message <b>text</b> and a <b>chat_id</b>. Three bodies arrive: one correct, one where the text is a number, one with no text at all.</p><p>Without a check, the second crashes later and the third saves an empty message.</p>`,k:"Never assume incoming data has the shape you expect.",f:"The outcomes shown are typical examples; what exactly breaks depends on the code."},
{t:"Validate at the edge",tag:"STEP 1",q:"Where should the server check the data?",h:"Check at the entrance",b:`<p>Anyone can send anything to a public endpoint. So the server <b>validates</b> the data, meaning it checks the shape and types, at the <b>edge</b>: the point where data enters, before your own code or database sees it.</p><p>Bad data is turned away right there.</p>`,k:"Check at the entrance, then trust what is inside."},
{t:"Schemas and types",tag:"STEP 2",q:"How do we describe the shape we expect?",h:"A schema describes the shape",b:`<p>A <b>schema</b> lists the fields the data must have and the type of each. <b>Pydantic</b> is a Python library where you write a class with typed fields, and it checks data against it.</p><p>Here <b>text</b> must be non-empty text, <b>chat_id</b> a whole number, and <b>sent</b> is optional.</p>`,k:"A schema is the shape written down once, in code."},
{t:"Checking data",tag:"STEP 3",q:"What does the check do with real bodies?",h:"Valid passes, invalid stops",b:`<p>Pydantic checks each body against the schema. A correct body becomes a <b>Message</b> object, and missing optional fields get their default.</p><p>It can also <b>convert</b> when that is safe: the text "7" becomes the number 7. Text like "seven" cannot, so it is rejected.</p>`,k:"Valid data is clean and typed; invalid data never reaches your code.",f:"Converting text to numbers is Pydantic's default mode. A strict mode that refuses conversions also exists."},
{t:"Validation errors",tag:"STEP 4",q:"What does the app hear back when data is rejected?",h:"A clear error, not a crash",b:`<p>Pydantic collects every problem: where it is (<b>loc</b>), what is wrong (<b>msg</b>) and a short error name (<b>type</b>).</p><p>The server turns that into a 4xx answer. Many frameworks use <b>422</b> or <b>400</b> for this.</p>`,k:"Tell the caller which field is wrong and why.",f:"The error wording differs between Pydantic versions, and the error body shape of the server is our own example."},
{t:"Same idea for LLM output",tag:"STEP 5",q:"Does this only apply to user input?",h:"A model's output needs checking too",b:`<p>A language model that is asked for JSON can get the shape wrong, like our "chat_id": "seven". The same schema catches it.</p><p>The program can then send the error back and ask the model to try again.</p>`,k:"Any data crossing a boundary can be wrong, whoever sent it.",f:"The reply shown is an example. The full pattern is covered in Validating output and Structured outputs."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what happens to the three bodies now?",h:"Only valid messages get in",b:`<p>The correct body is saved and answered with <b>201</b>. The body with a number as text and the body without text are turned away with a <b>422</b> that says what is wrong.</p><p>Nothing crashes later, and nothing empty is saved.</p>`,k:"Validate at the edge with a schema; trust the data after it."}];
const LEARN=["Why to validate at the edge","What a schema and types are","How valid and invalid data are handled","What a validation error contains","That model output needs it too"];
const LMAP=[0,1,2,3,4,5,5];
const MQ=[["Check it against a schema at the entrance and reject bad data with a clear error",1,"Right. Fail early, name the field."],["Pass it on and let the database complain if it is wrong",0,"No. The mistake would surface late, far from its cause, or bad data would be saved."],["Trust it, because the app was written by us",0,"No. Anyone can send any bytes to a public endpoint."]];
