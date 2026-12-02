let ALL;
const R=e=>{ALL.push(e);return e};
const P=(text,o,x,y)=>{const g=pill(svg,text,o);S(g,{x,y});g.px=x;g.py=y;ALL.push(g);return g};
const shw=(tl,g,at)=>inn(tl,g,at,{x:g.px,y0:g.py});
const clr=(tl,keep=[],at=0)=>out(tl,ALL.filter(e=>!keep.flat().includes(e)),at);
const T=(x,y,s,o={})=>R(txt(svg,x,y,s,o));
const TL=(x,y,lines,o={})=>lines.map((s,i)=>T(x,y+i*(o.lh||21),s,o));
const RC=(x,y,w,h,fill,o={})=>R(mk("rect",{x,y,width:w,height:h,rx:o.rx??6,fill,stroke:o.stroke||EDGE,"stroke-width":o.sw||1.6,...(o.dash?{"stroke-dasharray":"5 4"}:{})},svg));
const LN=(x1,y1,x2,y2,o={})=>R(mk("line",{x1,y1,x2,y2,stroke:o.stroke||EDGE,"stroke-width":o.sw||2,...(o.dash?{"stroke-dasharray":"6 4"}:{})},svg));
const AR=(x1,y1,x2,y2,o={})=>R(arrow(svg,x1,y1,x2,y2,o));
const G=()=>R(mk("g",{},svg));
const OK={fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD},NO={fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD};
const AM={fill:AMBER,stroke:"#b4561c",tc:"#7a3410",ic:"#b4561c"},MD={fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"},BL={fill:BLUE,stroke:"#1d4ed8",tc:"#1e3a8a",ic:"#1d4ed8"};
const fmt=v=>Math.round(v).toLocaleString("en-US");
const showAll=(tl,els,at,gap=.3)=>els.forEach((e,i)=>inn(tl,e,at+i*gap));
/* Running example: "What is the latest version of Foolib?" Foolib is a made-up library. Versions are examples. */
function buildWorld(){resetWorld();ALL=[];
/* 0 problem */
W.u0=G();box(W.u0,230,80,330,56);txt(W.u0,246,104,"You",{fs:12,fill:MUTE,wt:600});txt(W.u0,246,126,"What is the latest version of Foolib?",{fs:13.5,wt:600});
W.m0=G();box(W.m0,40,166,330,56,{fill:"#4b4339"});txt(W.m0,56,190,"Model",{fs:12,fill:"#d8cfc2",wt:600});txt(W.m0,56,212,"The latest version is 4.2.",{fs:14,wt:600,fill:"#fffaf3"});
W.r0=G();box(W.r0,230,276,330,70);txt(W.r0,246,300,"Foolib website today",{fs:12,fill:MUTE,wt:600});txt(W.r0,246,332,"Latest version: 4.5",{fs:17,wt:700,fill:GOOD});
W.x0=P("the answer is out of date",{fs:14,icon:"x",...NO},300,410);
W.n0=T(300,456,"Foolib is a made-up library. The model sounds just as sure",{fs:12.5,fill:MUTE,a:"middle"});
W.n0b=T(300,477,"as it would about something that never changes.",{fs:12.5,fill:MUTE,a:"middle"});
/* 1 timeline */
W.ax1=LN(50,290,550,290,{sw:2.4});
W.data1=RC(50,270,210,40,BLUE);W.data1t=T(155,295,"training data",{fs:14,wt:700,a:"middle"});
W.gap1=RC(260,270,70,40,"#e8dfd2");
W.use1=RC(330,270,220,40,"#cfe5b4");W.use1t=T(440,295,"model in use",{fs:14,wt:700,a:"middle"});
W.cut1=LN(260,236,260,330,{stroke:BAD,sw:2.4});W.cut1t=T(262,352,"knowledge cutoff",{fs:13,wt:700,a:"end",fill:BAD});
W.rel1=LN(330,250,330,330,{sw:2});W.rel1t=T(332,352,"model released",{fs:13,wt:700});
W.e42=P("Foolib 4.2 out",{fs:13,...BL},170,215);W.e42l=LN(170,232,170,268,{sw:1.5});
W.e45=P("Foolib 4.5 out",{fs:13,...NO},470,215);W.e45l=LN(470,232,470,268,{sw:1.5});
W.k1=T(155,160,"the model has read this",{fs:13,fill:"#1e3a8a",a:"middle",wt:600});
W.k1b=T(470,160,"it has never seen this",{fs:13,fill:BAD,a:"middle",wt:600});
W.n1=T(300,420,"The cutoff is when the training data ends. Releasing a model",{fs:13,fill:MUTE,a:"middle"});
W.n1b=T(300,442,"takes months, and people then use it for a long time.",{fs:13,fill:MUTE,a:"middle"});
/* 2 stale kinds */
W.p2=G();panel(W.p2,40,100,520,300,"Which facts go stale?","calendar-clock");
const K2=[["Stable facts","Water boils at 100 °C at sea level","usually fine","check",OK],["Facts that change","latest version, prices, office holders","may be old","triangle-alert",AM],["After the cutoff","last week's news, new releases","unknown","x",NO]];
W.rows2=K2.map((r,i)=>{const y=162+i*84;const g=G();box(g,56,y-14,488,70,{flat:1,fill:r[4].fill,stroke:r[4].stroke});txt(g,72,y+10,r[0],{fs:14.5,wt:700});txt(g,72,y+34,r[1],{fs:12.5,fill:MUTE});const pl=pill(g,r[2],{fs:13,icon:r[3],fill:PAPER,stroke:r[4].stroke,tc:r[4].tc,ic:r[4].ic});S(pl,{x:470,y:y+22});return g});
W.n2=T(300,440,"A model has no clock either. If the date matters,",{fs:12.5,fill:MUTE,a:"middle"});W.n2b=T(300,461,"put today's date in the prompt.",{fs:12.5,fill:MUTE,a:"middle"});
/* 3 paste */
W.d3=G();panel(W.d3,40,100,230,130,"Pasted text","file-text");["Foolib release notes:","Version 4.5 is the","latest release."].forEach((l,i)=>txt(W.d3,56,156+i*22,l,{fs:13}));
W.q3=G();panel(W.q3,330,100,230,130,"Your question","message-square");["What is the latest","version of Foolib?"].forEach((l,i)=>txt(W.q3,346,156+i*22,l,{fs:13}));
W.a3a=AR(155,234,270,296);W.a3b=AR(445,234,330,296);
W.m3=P("LLM",{fs:18,w:50,icon:"brain",...MD},300,322);
W.a3c=AR(300,346,300,384);
W.o3=P("The latest version is 4.5.",{fs:15,icon:"check",...OK},300,412);
W.n3=T(300,466,"The fact travels inside the prompt. The model's own memory",{fs:12.5,fill:MUTE,a:"middle"});
W.n3b=T(300,487,"has not changed: next call, you must paste it again.",{fs:12.5,fill:MUTE,a:"middle"});
/* 4 lookup: sequence diagram */
const LX=[110,300,490];W.hd4=[["You","user"],["Model","brain"],["Lookup","search"]].map((h,i)=>P(h[0],{fs:14,icon:h[1],...(i==1?MD:{})},LX[i],80));
W.ll4=LX.map(x=>LN(x,104,x,400,{stroke:"#b9ad9c",sw:1.6,dash:1}));
const M4=[[110,300,170,"latest Foolib?",0],[300,490,236,"search: Foolib release",0],[490,300,302,"release page says 4.5",1],[300,110,368,"4.5, with source",0]];
W.m4=M4.map(m=>{const g=G();const dir=m[1]>m[0]?1:-1;g.appendChild(arrow(svg,m[0]+dir*8,m[2],m[1]-dir*8,m[2],{dash:m[4]}));const tx=txt(g,(m[0]+m[1])/2,m[2]-9,m[3],{fs:12.5,a:"middle",wt:600});return g});
W.n4=T(300,452,"The model asks for fresh facts and answers from what comes back.",{fs:12.5,fill:MUTE,a:"middle"});
W.n4b=T(300,473,"Covered in RAG end to end and How tool calling works.",{fs:12.5,fill:MUTE,a:"middle"});
/* 5 solved */
W.c5=[["Without help","4.2","from memory, out of date",NO,BAD],["With text or lookup","4.5","from fresh facts, current",OK,GOOD]].map((c,i)=>{const x=40+i*280;const g=G();box(g,x,110,240,170,{fill:i?GREENBG:"#fde9d6",stroke:c[4]});txt(g,x+120,144,c[0],{fs:14,wt:700,a:"middle"});txt(g,x+120,222,c[1],{fs:46,wt:700,a:"middle",fill:c[4]});txt(g,x+120,256,c[2],{fs:12.5,fill:MUTE,a:"middle"});return g});
W.k5=[["know the cutoff","calendar-clock"],["give today's date","clock"],["supply changing facts","file-text"]].map((k,i)=>P(k[0],{fs:13,icon:k[1],...(i==2?OK:BL)},300,340+i*50));
W.n5=T(300,500,"The model brings language and general knowledge. You bring what changed.",{fs:12.5,fill:MUTE,a:"middle"});
hid(ALL);
}
const STEPS=[
tl=>{inn(tl,W.u0,.3);inn(tl,W.m0,1.6);inn(tl,W.r0,3.2);shw(tl,W.x0,4.6);inn(tl,W.n0,5.6);inn(tl,W.n0b,6)},
tl=>{clr(tl,[]);tl.to([W.ax1,W.data1,W.data1t],{autoAlpha:1,duration:.5},.4);inn(tl,W.k1,.8);tl.to([W.cut1],{autoAlpha:1,duration:.4},1.6);inn(tl,W.cut1t,1.8);tl.to(W.gap1,{autoAlpha:1,duration:.4},2.4);tl.to([W.rel1],{autoAlpha:1,duration:.4},2.8);inn(tl,W.rel1t,3);tl.to([W.use1,W.use1t],{autoAlpha:1,duration:.5},3.4);
shw(tl,W.e42,4.2);tl.to(W.e42l,{autoAlpha:1,duration:.3},4.5);shw(tl,W.e45,5.2);tl.to(W.e45l,{autoAlpha:1,duration:.3},5.5);inn(tl,W.k1b,5.8);inn(tl,W.n1,6.6);inn(tl,W.n1b,7)},
tl=>{clr(tl,[]);tl.to(W.p2,{autoAlpha:1,duration:.5},.3);W.rows2.forEach((g,i)=>inn(tl,g,1+i*1.4));inn(tl,W.n2,5.4);inn(tl,W.n2b,5.8)},
tl=>{clr(tl,[]);inn(tl,W.d3,.3);inn(tl,W.q3,1.2);tl.to([W.a3a,W.a3b],{autoAlpha:1,duration:.4},2.4);shw(tl,W.m3,2.8);tl.to(W.a3c,{autoAlpha:1,duration:.4},3.6);shw(tl,W.o3,4);inn(tl,W.n3,5.2);inn(tl,W.n3b,5.6)},
tl=>{clr(tl,[]);W.hd4.forEach((h,i)=>shw(tl,h,.3+i*.2));tl.to(W.ll4,{autoAlpha:1,duration:.4},.9);W.m4.forEach((g,i)=>inn(tl,g,1.5+i*1.5));inn(tl,W.n4,7.6);inn(tl,W.n4b,8)},
tl=>{clr(tl,[]);W.c5.forEach((g,i)=>inn(tl,g,.4+i*1.2));W.k5.forEach((g,i)=>shw(tl,g,3.2+i*.6));inn(tl,W.n5,5.6)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why does the model give an old answer?",h:"A confident answer that is out of date",b:`<p>You ask for the latest version of a library called Foolib. The model says 4.2, but the website says 4.5.</p><p>The model did not lie on purpose. It only knows what was in its training data.</p>`,k:"A model answers from what it learned, and what it learned has an end date.",f:"Foolib is made up and the version numbers are examples."},
{t:"The cutoff",tag:"STEP 1",q:"Where does the model's knowledge stop?",h:"Training data ends at the knowledge cutoff",b:`<p>The <b>knowledge cutoff</b> is the date when the training data ends. Anything that happened later is not in the model.</p><p>Releasing a model takes months, and people keep using it for a long time after that.</p>`,k:"Version 4.5 came out after the cutoff, so the model has never seen it.",f:"The timeline is not to scale. Providers usually publish the cutoff date for each model."},
{t:"Stale facts",tag:"STEP 2",q:"Which of my questions are at risk?",h:"Some facts age, some do not",b:`<p>Stable facts, like the boiling point of water, are usually fine. Facts that change, like versions and prices, may be old.</p><p>News after the cutoff is simply unknown. The model also has no clock, so it does not know today's date unless you tell it.</p>`,k:"Ask yourself: could this fact have changed since the cutoff?"},
{t:"Paste facts",tag:"STEP 3",q:"How do I give the model the new fact?",h:"Put the fresh fact in the prompt",b:`<p>Paste the release notes next to your question. The model reads both and answers from the text you gave it.</p><p>It does not remember this later. The next call needs the fact again.</p>`,k:"Text in the prompt beats memory from training."},
{t:"Look it up",tag:"STEP 4",q:"What if I do not know which text to paste?",h:"Let the system look it up",b:`<p>Instead of pasting by hand, a program can search for the right page and add it to the prompt for you.</p><p>Two common ways are retrieval, called RAG, and tool calls, where the model asks for a search. Both are covered in later lessons.</p>`,k:"Search or tools fetch fresh facts at question time.",f:"The picture is simplified. The details are covered in RAG end to end and How tool calling works."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what is the answer to our question?",h:"Version 4.5, from fresh facts",b:`<p>With the release notes or a lookup in the prompt, the model answers 4.5, which matches the website.</p><p>Know the cutoff, give the date, and supply anything that changes.</p>`,k:"The model supplies language. You supply what changed since the cutoff."}];
const LEARN=["Why answers can be out of date","What a knowledge cutoff is","Which facts go stale","How pasted text fixes it","How lookup fixes it"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["Put the up-to-date facts in the prompt, or let the system look them up",1,"Right. The model reads what you give it, so fresh facts in the prompt fix stale memory."],["Ask the same question again until the answer changes",0,"No. Asking again does not add knowledge the model never had."],["Assume a newer model always knows everything up to today",0,"No. Every model has a cutoff, and a recent one still ends before today."]];
