/* Running example: a shoe shop turns a customer message into an order object. Message: "Please send 2 pairs of size 42 black shoes to Berlin." Replies, keys and the size rule (36 to 47) are examples; real models vary. */
const reg=[];const G=()=>{const g=mk("g",{},svg);reg.push(g);return g};
const ok=(g,t,x,y,f=13)=>{const p=pill(g,t,{fs:f,icon:"check",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(p,{x,y});return p};
const no=(g,t,x,y,f=13)=>{const p=pill(g,t,{fs:f,icon:"x",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD});S(p,{x,y});return p};
const note=(g,lines,y)=>lines.forEach((s,i)=>txt(g,300,y+i*22,s,{fs:13.5,fill:MUTE,a:"middle"}));
const llm=(g,x,y,t)=>{const m=pill(g,t||"LLM",{fs:16,w:t?undefined:50,icon:"brain",fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"});S(m,{x,y})};
const only=(tl,keep)=>out(tl,reg.filter(g=>!keep.includes(g)),0,.3);
function msgCard(g,y){box(g,40,y,520,64,{flat:true});txt(g,56,y+22,"CUSTOMER MESSAGE",{fs:12,fill:MUTE,wt:700});txt(g,56,y+48,"Please send 2 pairs of size 42 black shoes to Berlin.",{fs:14})}
function buildWorld(){resetWorld();reg.length=0;
/* 0 problem */
W.m0=G();msgCard(W.m0,30);W.a0=G();arrow(W.a0,300,100,300,126);W.l0=G();llm(W.l0,300,146);W.a0b=G();arrow(W.a0b,300,166,300,190);
W.r0=G();box(W.r0,40,196,520,78,{flat:true});txt(W.r0,56,218,"REPLY (free text)",{fs:12,fill:MUTE,wt:700});txt(W.r0,56,244,"Sure! Here is your order: 2 pairs, size 42,",{fs:14});txt(W.r0,56,264,"black, to Berlin. Let me know if you need more!",{fs:14});
W.c0=G();const cp=pill(W.c0,"your code: order = json.loads(reply)",{fs:14,icon:"code",fill:"#dbe7ff"});S(cp,{x:300,y:322});
W.x0=G();no(W.x0,"crash: the reply is not JSON",300,368,14);
W.n0=G();note(W.n0,["Code needs a fixed shape: the same names every time.","A friendly sentence is fine for a person, not for a program."],416);
/* 1 json mode */
W.p1=G();panel(W.p1,40,40,250,200,"Code expects","code",{head:"#e6f1dc"});
["item   text","size   number","qty    number","city   text"].forEach((s,i)=>txt(W.p1,58,100+i*30,s,{fs:13.5,wt:600}));
W.p2=G();panel(W.p2,310,40,250,200,"JSON mode gave","braces",{head:"#fde9d6"});
['"product": "black shoes"','"quantity": "two"','"where": "Berlin"','(no size at all)'].forEach((s,i)=>txt(W.p2,326,100+i*30,s,{fs:13,wt:600,fill:i==3?BAD:TXT}));
W.x1=G();no(W.x1,"names differ: product, not item",300,288,13);no(W.x1,"quantity is text, not a number",300,328,13);no(W.x1,"size is missing",300,368,13);
W.n1=G();note(W.n1,["JSON mode makes the reply valid JSON, nothing more.","The names, types and required fields are still up to the model."],416);
/* 2 schema */
W.s2=G();panel(W.s2,40,30,520,222,"Schema: sent with the request","file-json");
[["item","text"],["size","whole number"],["qty","whole number"],["city","text"]].forEach((r,i)=>{const y=98+i*36;txt(W.s2,60,y+5,r[0],{fs:15,wt:700});txt(W.s2,150,y+5,r[1],{fs:13.5,fill:MUTE});const p=pill(W.s2,"required",{fs:12,fill:"#ece4d8",stroke:MUTE,tc:TXT});S(p,{x:500,y})});
W.a2=G();arrow(W.a2,300,262,300,286);W.l2=G();llm(W.l2,300,306,"LLM + schema");W.a2b=G();arrow(W.a2b,300,326,300,350);
W.r2=G();box(W.r2,40,356,520,48,{fill:"#e6f1dc",stroke:GOOD,flat:true});txt(W.r2,56,386,'{"item":"black shoes","size":42,"qty":2,"city":"Berlin"}',{fs:13,wt:600});
W.n2=G();note(W.n2,["A schema is a written description of the shape:","the names, the types and which fields must be there."],440);
/* 3 constrained decoding */
W.p3=G();panel(W.p3,40,40,520,350,"Picking the next token","list-filter");
txt(W.p3,58,100,"So far:",{fs:12,fill:MUTE,wt:700});txt(W.p3,58,124,'{"item":"black shoes","size":42,"qty":',{fs:13.5,wt:600});
txt(W.p3,58,170,"Tokens the model would like to write next (example):",{fs:12,fill:MUTE,wt:700});
W.c3=[["2",1,90],["3",1,160],["two",0,236],["Sure",0,330],["}",0,420]].map(c=>{const g=mk("g",{},W.p3);const p=pill(g,c[0],{fs:15,icon:c[1]?"check":"x",fill:c[1]?"#cfe5b4":"#fde9d6",stroke:c[1]?GOOD:BAD,tc:c[1]?"#2c4a17":BAD,ic:c[1]?GOOD:BAD,w:c[0].length*9+8});S(p,{x:c[2],y:214});return g});
txt(W.p3,58,262,"The schema says qty is a whole number,",{fs:13.5,wt:600});txt(W.p3,58,284,"so only digits are allowed here.",{fs:13.5,wt:600});
txt(W.p3,58,326,"Blocked tokens can never be picked, so the",{fs:13.5,fill:MUTE});txt(W.p3,58,348,"reply cannot leave the schema.",{fs:13.5,fill:MUTE});
W.n3=G();note(W.n3,["This is constrained decoding. Which schema features work","differs by provider, so check the documentation."],430);
/* 4 validate and retry */
const row=(y,t1,t2,good)=>{const g=G();box(g,40,y,520,52,{flat:true,fill:good?"#e6f1dc":PAPER,stroke:good?GOOD:EDGE});txt(g,56,y+22,t1,{fs:12,fill:MUTE,wt:700});txt(g,56,y+42,t2,{fs:13.5,wt:600,fill:good===0?BAD:TXT});return g};
W.h4=G();txt(W.h4,40,34,"Example: the first try breaks a rule the schema cannot state",{fs:12.5,fill:MUTE,wt:600});
W.t4a=row(50,"TRY 1","size: 4  (shop sells 36 to 47)",0);W.a4a=G();arrow(W.a4a,300,104,300,128);
W.t4b=row(134,"YOUR CODE CHECKS","rule failed: size must be 36 to 47",0);W.a4b=G();arrow(W.a4b,300,188,300,212);
W.t4c=row(218,"TRY 2, with the error message added","size: 42",1);W.a4c=G();arrow(W.a4c,300,272,300,296);
W.t4d=G();box(W.t4d,40,302,520,52,{fill:"#cfe5b4",stroke:GOOD,flat:true});txt(W.t4d,56,324,"YOUR CODE CHECKS",{fs:12,fill:MUTE,wt:700});txt(W.t4d,56,344,"all rules pass: order accepted",{fs:13.5,wt:700});
W.n4=G();note(W.n4,["The right shape does not mean the right values.","Validate, retry a limited number of times (say 2),","then fall back, for example to a person."],392);
/* 5 solved */
W.m5=G();msgCard(W.m5,30);W.a5=G();arrow(W.a5,300,100,300,124);W.l5=G();llm(W.l5,300,144,"LLM + schema");W.a5b=G();arrow(W.a5b,300,164,300,188);
W.r5=G();box(W.r5,40,194,520,48,{fill:"#e6f1dc",stroke:GOOD,flat:true});txt(W.r5,56,224,'{"item":"black shoes","size":42,"qty":2,"city":"Berlin"}',{fs:13,wt:600});
W.v5=G();ok(W.v5,"shape fixed by the schema",170,282,13);ok(W.v5,"values checked by your code",430,282,13);
W.a5c=G();arrow(W.a5c,300,306,300,330);W.c5=G();const cq=pill(W.c5,"order.qty is 2, order.city is Berlin",{fs:14,icon:"code",fill:"#dbe7ff"});S(cq,{x:300,y:356});
W.n5=G();note(W.n5,["Text in, a fixed shape out, so code can rely on it."],410);
hid(reg);
}
const STEPS=[
tl=>{inn(tl,W.m0,.2);tl.to(W.a0,{autoAlpha:1,duration:.4},1.0);tl.to(W.l0,{autoAlpha:1,duration:.4},1.4);tl.to(W.a0b,{autoAlpha:1,duration:.4},1.9);inn(tl,W.r0,2.4);inn(tl,W.c0,4.0);inn(tl,W.x0,5.0);inn(tl,W.n0,5.8)},
tl=>{only(tl,[W.p1,W.p2,W.x1,W.n1]);inn(tl,W.p1,.5);inn(tl,W.p2,1.4);inn(tl,W.x1,3.0);inn(tl,W.n1,4.8)},
tl=>{only(tl,[W.s2,W.a2,W.l2,W.a2b,W.r2,W.n2]);inn(tl,W.s2,.5);tl.to(W.a2,{autoAlpha:1,duration:.4},2.6);tl.to(W.l2,{autoAlpha:1,duration:.4},3.0);tl.to(W.a2b,{autoAlpha:1,duration:.4},3.6);inn(tl,W.r2,4.1);inn(tl,W.n2,5.2)},
tl=>{only(tl,[W.p3,W.n3]);inn(tl,W.p3,.5);inn(tl,W.n3,5.5)},
tl=>{only(tl,[W.h4,W.t4a,W.a4a,W.t4b,W.a4b,W.t4c,W.a4c,W.t4d,W.n4]);inn(tl,W.h4,.3);inn(tl,W.t4a,.8);tl.to(W.a4a,{autoAlpha:1,duration:.3},1.8);inn(tl,W.t4b,2.2);tl.to(W.a4b,{autoAlpha:1,duration:.3},3.2);inn(tl,W.t4c,3.6);tl.to(W.a4c,{autoAlpha:1,duration:.3},4.6);inn(tl,W.t4d,5.0);inn(tl,W.n4,6.0)},
tl=>{only(tl,[W.m5,W.a5,W.l5,W.a5b,W.r5,W.v5,W.a5c,W.c5,W.n5]);inn(tl,W.m5,.3);tl.to(W.a5,{autoAlpha:1,duration:.4},1.0);tl.to(W.l5,{autoAlpha:1,duration:.4},1.3);tl.to(W.a5b,{autoAlpha:1,duration:.4},1.8);inn(tl,W.r5,2.2);inn(tl,W.v5,3.4);tl.to(W.a5c,{autoAlpha:1,duration:.4},4.2);inn(tl,W.c5,4.6);inn(tl,W.n5,5.4)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why can't code use the model's reply?",h:"A friendly sentence is not data",b:`<p>A shoe shop wants to turn <b>"Please send 2 pairs of size 42 black shoes to Berlin."</b> into an order its code can process.</p><p>The model replies with a polite sentence. The code tries to read it as <b>JSON</b>, a text format for data with named fields, and crashes.</p>`,k:"Code needs a fixed shape, not prose.",f:"The reply wording is an example; real models vary."},
{t:"JSON mode",tag:"STEP 1",q:"Can we just ask for JSON?",h:"Valid JSON is not the right JSON",b:`<p><b>JSON mode</b> is a setting that forces the reply to be valid JSON. The code can now read it.</p><p>But the model chose the names, the types and what to leave out. The code expects <b>item</b>, <b>size</b>, <b>qty</b> and <b>city</b>.</p>`,k:"JSON mode guarantees parseable text, not the shape.",f:"Exact options and names differ by provider."},
{t:"Schema",tag:"STEP 2",q:"How do we state the exact shape?",h:"Send a schema with the request",b:`<p>A <b>JSON schema</b> describes the shape: each field name, its type, and which fields are required.</p><p>With a schema, the reply has exactly the four fields, in the right types.</p>`,k:"A schema says what the reply must look like.",f:"Fields are examples. Business rules such as the shop's size range are checked later, in your code."},
{t:"Constrained decoding",tag:"STEP 3",q:"How can a model be forced to follow it?",h:"Wrong tokens are blocked",b:`<p>The model writes one token at a time (see How an LLM generates text). With <b>constrained decoding</b>, the system blocks every next token that would break the schema.</p><p>After <b>"qty":</b> only digits remain allowed, so "two" can never appear.</p>`,k:"The shape is enforced while writing, not checked afterwards.",f:"Candidate tokens are examples. Which schema features are supported depends on the provider."},
{t:"Validate",tag:"STEP 4",q:"Is a correct shape always a correct answer?",h:"Check the values and retry",b:`<p>A schema fixes the shape, not the meaning. A size of 4 fits "whole number" but the shop has no size 4.</p><p>Your code <b>validates</b> the values against its own rules. On failure it sends the error back and tries again, a limited number of times.</p>`,k:"Schema for shape, validation for meaning, retries with a cap.",f:"The failed first try is an invented example."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what happens to the customer message now?",h:"Message in, order object out",b:`<p>The message goes in with the schema. The model returns four fields in the right types, and the values pass the shop's checks.</p><p>The code reads <b>qty</b> as the number 2, and the order goes ahead.</p>`,k:"Schema for the shape, validation for the values."}];
const LEARN=["Why free text breaks code","JSON mode vs a schema","What a schema says","How decoding is constrained","Why values still need checks"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["The schema fixes the shape, but your code must still check the values",1,"Right. A size of 4 matches the type but breaks a shop rule, so validate and retry."],["Nothing: a schema makes every value correct",0,"No. A schema controls names and types, not whether a value makes sense."],["JSON mode and a schema do the same thing",0,"No. JSON mode only guarantees valid JSON; a schema fixes the fields and types."]];
