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
/* Running example: "Cite a study that shows coffee improves memory." The citations below are invented for illustration. */
function buildWorld(){resetWorld();ALL=[];
const CK=(g,x,y)=>{const e=iconEl("check",16);e.setAttribute("x",x);e.setAttribute("y",y);e.setAttribute("color",GOOD);g.appendChild(e)};
/* 0 problem */
W.u0=G();box(W.u0,60,70,480,56);txt(W.u0,76,94,"You",{fs:12,fill:MUTE,wt:600});txt(W.u0,76,116,"Cite a study that shows coffee improves memory.",{fs:14,wt:600});
W.m0=G();box(W.m0,60,150,480,110,{fill:"#4b4339"});txt(W.m0,76,174,"Model",{fs:12,fill:"#d8cfc2",wt:600});
["Vance and Okoro (2019), Coffee and Recall in","Adults, Journal of Applied Memory, 12(3), 45-58."].forEach((l,i)=>txt(W.m0,76,204+i*24,l,{fs:14.5,wt:600,fill:"#fffaf3"}));
W.c0=G();box(W.c0,60,290,480,60,{fill:"#fde9d6",stroke:BAD});txt(W.c0,76,314,"You search for it",{fs:12,fill:MUTE,wt:600});txt(W.c0,76,338,"No such paper, author pair or journal issue exists.",{fs:13.5,wt:700,fill:BAD});
W.x0=P("fluent, confident and false",{fs:14.5,icon:"x",...NO},300,404);
W.n0=T(300,452,"This kind of wrong answer is called a hallucination.",{fs:13,fill:MUTE,a:"middle",wt:600});
W.n0b=T(300,474,"The citation above is invented for this lesson.",{fs:12.5,fill:MUTE,a:"middle"});
/* 1 why */
const CH=[["Vance and Okoro",160,130],["2019",420,130],["Coffee and Recall in Adults",160,210],["Journal of Applied Memory",420,210]];
W.ch1=CH.map(c=>{const g=G();const p=pill(g,c[0],{fs:13,fill:"#dbe7ff",stroke:"#1d4ed8"});S(p,{x:c[1],y:c[2]});CK(g,c[1]+p.pw/2-8,c[2]-28);return g});
W.l1=T(300,282,"each piece is a likely-sounding next piece",{fs:13.5,fill:GOOD,a:"middle",wt:700});
W.m1=P("LLM",{fs:17,w:46,icon:"brain",...MD},300,330);
W.x1=P("nothing checks the real world",{fs:14,icon:"x",...NO},300,400);
W.n1=T(300,450,"The model is trained to continue text in a likely way. With no real",{fs:12.5,fill:MUTE,a:"middle"});
W.n1b=T(300,471,"source in memory, a likely-sounding answer comes out anyway.",{fs:12.5,fill:MUTE,a:"middle"});
/* 2 kinds */
W.h2=[["wrong about the world",150],["wrong about your text",430]].map((h,i)=>P(h[0],{fs:13,icon:i?"file-text":"globe",...(i?BL:AM)},h[1],96));
const K2=[["Made-up fact",["Says the Eiffel Tower","is in Berlin."],0],["Wrong citation",["A real-looking paper or","link that does not exist."],0],["Ignores your text",["You paste a contract; the","answer says something else."],1],["Adds to your text",["A summary includes a fact","that is not in the source."],1]];
W.k2=K2.map((k,i)=>{const col=k[2],row=i%2;const x=col?300+10:30+0,y=130+row*150;const xx=col?310:40;const g=G();box(g,xx,y,250,126,{fill:col?"#eef3ff":AMBER,stroke:col?"#1d4ed8":"#b4561c"});txt(g,xx+16,y+32,k[0],{fs:15,wt:700});k[1].forEach((l,j)=>txt(g,xx+16,y+64+j*22,l,{fs:12.5,fill:MUTE}));return g});
W.n2=T(300,452,"Researchers sort these into two families: wrong about the world,",{fs:12.5,fill:MUTE,a:"middle"});
W.n2b=T(300,473,"and not faithful to the text the model was given.",{fs:12.5,fill:MUTE,a:"middle"});
/* 3 detect */
W.q3=P("Cite a study that shows coffee improves memory",{fs:12.5,icon:"message-square"},300,66);
W.a3=[["Vance, 2019",110],["Lindqvist, 2016",300],["Mbeki, 2021",490]].map(a=>{const g=P(a[0],{fs:13,...AM},a[1],140);return g});
W.ar3=[110,300,490].map(x=>AR(300+(x-300)*.5,92,x,116));
W.d3=P("three tries, three different papers",{fs:13.5,icon:"triangle-alert",...NO},300,200);
const C3=[["Compare with sources",["Is each claim backed by","the text you gave?"],"scale"],["Look it up",["Search for the title,","link or number."],"search"]];
W.c3=C3.map((c,i)=>{const x=i?310:40;const g=G();box(g,x,250,250,112);const p=iconEl(c[2],18);p.setAttribute("x",x+14);p.setAttribute("y",264);p.setAttribute("color",TXT);g.appendChild(p);txt(g,x+40,278,c[0],{fs:14.5,wt:700});c[1].forEach((l,j)=>txt(g,x+16,312+j*21,l,{fs:12.5,fill:MUTE}));return g});
W.n3=T(300,404,"Agreement between tries is a hint, not proof: a model can be",{fs:12.5,fill:MUTE,a:"middle"});
W.n3b=T(300,425,"consistently wrong. Automatic checks: covered in Hallucination detection.",{fs:12.5,fill:MUTE,a:"middle"});
/* 4 reduce */
const T4=[["Ground it","Give the model the sources to answer from.","file-text"],["Allow I do not know","Tell it to say not found when the text is silent.","circle-help"],["Ask for quotes and links","So every claim can be checked against the source.","quote"],["Check the output","A person or a program verifies before it is used.","shield-check"]];
W.t4=T4.map((t,i)=>{const y=84+i*70;const g=G();box(g,40,y,520,58,{flat:1});const ic=iconEl(t[2],20);ic.setAttribute("x",56);ic.setAttribute("y",y+19);ic.setAttribute("color",TXT);g.appendChild(ic);txt(g,92,y+25,t[0],{fs:14.5,wt:700});txt(g,92,y+46,t[1],{fs:12,fill:MUTE});const tk=iconEl("circle-check",20);tk.setAttribute("x",520);tk.setAttribute("y",y+19);tk.setAttribute("color",GOOD);g.appendChild(tk);return g});
W.mt=G();txt(W.mt,40,398,"risk of invented answers (illustration)",{fs:12.5,fill:MUTE,wt:600});mk("rect",{x:40,y:410,width:520,height:22,rx:7,fill:"#e8dfd2",stroke:EDGE,"stroke-width":1.6},W.mt);ALL.push(W.mt);
W.mf=RC(40,410,520,22,"#e0735f",{rx:7});
W.mn=T(300,466,"Lower, never zero. Covered in RAG end to end and Grounded answers and citations.",{fs:12,fill:MUTE,a:"middle"});
/* 5 solved */
W.u5=G();box(W.u5,60,70,480,56);txt(W.u5,76,94,"You",{fs:12,fill:MUTE,wt:600});txt(W.u5,76,116,"Cite a study that shows coffee improves memory.",{fs:14,wt:600});
W.s5=G();box(W.s5,60,150,480,52,{fill:"#f4f0e8"});txt(W.s5,76,172,"Sources given: 3 documents about coffee and alertness",{fs:12.5,fill:MUTE,wt:600});txt(W.s5,76,192,"Rule: answer only from them, or say not found.",{fs:12.5,fill:MUTE});
W.m5=G();box(W.m5,60,226,480,92,{fill:"#4b4339"});txt(W.m5,76,250,"Model",{fs:12,fill:"#d8cfc2",wt:600});["I could not find a study on coffee and memory","in the sources you gave me."].forEach((l,i)=>txt(W.m5,76,280+i*24,l,{fs:14.5,wt:600,fill:"#fffaf3"}));
W.ok5=P("honest answer, nothing invented",{fs:14.5,icon:"check",...OK},300,364);
W.r5=["ground it","allow not found","cite sources","check"].map((t,i)=>P(t,{fs:12.5,...BL},90+i*140,424));
W.n5=T(300,478,"Hallucination is reduced by design, not removed. Keep checking.",{fs:12.5,fill:MUTE,a:"middle"});
hid(ALL);
}
const STEPS=[
tl=>{inn(tl,W.u0,.3);inn(tl,W.m0,1.4);inn(tl,W.c0,3.4);shw(tl,W.x0,4.8);inn(tl,W.n0,5.8);inn(tl,W.n0b,6.2)},
tl=>{clr(tl,[]);W.ch1.forEach((g,i)=>inn(tl,g,.4+i*.7));inn(tl,W.l1,3.4);shw(tl,W.m1,4);shw(tl,W.x1,5);inn(tl,W.n1,6.2);inn(tl,W.n1b,6.6)},
tl=>{clr(tl,[]);W.h2.forEach((h,i)=>shw(tl,h,.3+i*.2));W.k2.forEach((g,i)=>inn(tl,g,1+i*1.1));inn(tl,W.n2,5.8);inn(tl,W.n2b,6.2)},
tl=>{clr(tl,[]);shw(tl,W.q3,.3);W.a3.forEach((g,i)=>{tl.to(W.ar3[i],{autoAlpha:1,duration:.3},.9+i*.5);shw(tl,g,1.1+i*.5)});shw(tl,W.d3,3);W.c3.forEach((g,i)=>inn(tl,g,3.9+i*.9));inn(tl,W.n3,6);inn(tl,W.n3b,6.4)},
tl=>{clr(tl,[]);W.t4.forEach((g,i)=>{inn(tl,g,.4+i*1.4)});tl.to(W.mt,{autoAlpha:1,duration:.4},.4);tl.fromTo(W.mf,{autoAlpha:0,attr:{width:0}},{autoAlpha:1,attr:{width:500},duration:.5},.5);
[330,230,140,70].forEach((w,i)=>tl.to(W.mf,{attr:{width:w},duration:.8,ease:"power2.out"},1.2+i*1.4));tl.to(W.mf,{attr:{fill:"#b7d89a"}},5.4);inn(tl,W.mn,6.2)},
tl=>{clr(tl,[]);inn(tl,W.u5,.3);inn(tl,W.s5,1.2);inn(tl,W.m5,2.4);shw(tl,W.ok5,3.8);W.r5.forEach((g,i)=>shw(tl,g,4.6+i*.25));inn(tl,W.n5,5.8)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Can I trust a fluent answer?",h:"A confident answer that is false",b:`<p>You ask for a study that shows coffee improves memory. The model replies with authors, a title, a journal and page numbers.</p><p>You search for it and find nothing. The paper does not exist. This is a <b>hallucination</b>: a fluent answer that is false or not supported by any source.</p>`,k:"Fluent and confident does not mean true.",f:"The citation is invented for this lesson."},
{t:"Why",tag:"STEP 1",q:"Why would a model make things up?",h:"It writes what sounds likely, not what is checked",b:`<p>As you saw in <i>How an LLM generates text</i>, the model picks a likely next piece, again and again. Each piece of the citation sounds right.</p><p>Nothing in that loop checks the real world. If the model holds no real source, a likely-sounding one comes out anyway.</p>`,k:"The model is built to continue text plausibly, not to look facts up."},
{t:"Kinds",tag:"STEP 2",q:"Is it always an invented fact?",h:"Wrong about the world, or about your text",b:`<p>Some errors are about the world: a made-up fact or a citation that does not exist. Others are about text you provided: the answer ignores it or adds things it does not say.</p><p>The first needs fact checking. The second can be checked against your own text.</p>`,k:"Check whether the answer is true, and whether it matches the text you gave."},
{t:"Detect",tag:"STEP 3",q:"How can I tell it is wrong?",h:"Compare, ask again, look it up",b:`<p>Ask the same question three times. Three different papers is a warning sign. Then compare each claim with your sources, or search for the title and link yourself.</p><p>Agreement between tries is only a hint: a model can be consistently wrong.</p>`,k:"Never accept a citation you have not opened.",f:"Automatic checking is covered in Hallucination detection (Evaluation chapter)."},
{t:"Reduce",tag:"STEP 4",q:"How do I make it happen less?",h:"Ground it, allow not found, verify",b:`<p>Give the model the sources to answer from, and allow it to say <b>I could not find it</b>. Ask for quotes and links so claims can be checked, and verify before anything is used.</p><p>Each step lowers the risk, but none removes it.</p>`,k:"Reduce with sources and permission to say no. Verify the rest.",f:"The meter is an illustration, not a measurement. Retrieval is covered in RAG end to end."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"What does the same question give us now?",h:"An honest answer",b:`<p>We give the model our documents and tell it to answer only from them. It reports that none of them contain such a study.</p><p>That is less exciting than a citation, but it is true and checkable.</p>`,k:"Ground it, allow not found, cite sources, and check."}];
const LEARN=["What a hallucination is","Why models make things up","The kinds of hallucination","How to detect one","How to reduce them"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["Give it sources, allow not found, and check the output",1,"Right. Grounding and checking lower the risk, but nothing removes it fully."],["Ask it to be more confident",0,"No. Confidence is not accuracy; a false answer can sound very sure."],["Use a bigger window so it never guesses",0,"No. Window size does not stop a model from producing a likely-sounding but false answer."]];
