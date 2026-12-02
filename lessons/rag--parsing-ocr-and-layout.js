let ALL=[];const R=e=>(ALL.push(e),e);
const T=(p,x,y,s,fs,o)=>{const e=txt(p,x,y,s,{fs:fs||13,a:"middle",...(o||{})});return p===svg?R(e):e};
const L=(p,x,y,s,fs,o)=>{const e=txt(p,x,y,s,{fs:fs||13,...(o||{})});return p===svg?R(e):e};
const G=()=>R(mk("g",{},svg));
const CARD=(x,y,w,h,o)=>{const g=G();box(g,x,y,w,h,o);return g};
const P=(s,x,y,o)=>{const g=R(pill(svg,s,o));S(g,{x,y});return g};
const AR=(x1,y1,x2,y2,o)=>R(arrow(svg,x1,y1,x2,y2,o));
const OK={fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD},NO={fill:AMBER,stroke:BAD,tc:BAD,ic:BAD},NT={fill:AMBER,stroke:"#b4561c",tc:"#7a3410"},MD={fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"};
const PANEL=(x,y,w,h,ti,ic,o)=>R(panel(svg,x,y,w,h,ti,ic,o));
const IC=(g,name,x,y,s)=>{const e=iconEl(name,s||18);e.setAttribute("x",x);e.setAttribute("y",y);e.setAttribute("color",TXT);g.appendChild(e);return e};
const TILE=(x,y,w,h,label,sub,icon,fill)=>{const g=CARD(x,y,w,h,{fill:fill||PAPER});IC(g,icon,x+10,y+10,20);L(g,x+38,y+27,label,14,{wt:700});L(g,x+12,y+h-14,sub,12,{fill:MUTE});return g};
const BAR=(g,x,y,w,h,fill)=>mk("rect",{x,y,width:w,height:h,rx:5,fill:fill||"#e8dfd2"},g);
/* Running example: one handbook page (heading, paragraph, leave table, footer). Positions and OCR confidences are examples. */
const REG=[["title","starts a section","#1d4ed8",40,112,230,28],["paragraph","body text","#8b8378",40,144,230,44],["table","keep rows and columns","#3f7a22",40,192,230,122],["paragraph","body text","#8b8378",40,322,230,32],["footer","page furniture, drop it","#b45309",40,384,230,28]];
function buildWorld(){resetWorld();ALL=[];
/* the page */
W.pg=CARD(30,100,250,320);const pg=W.pg;L(pg,46,130,"3.2 Annual leave",13,{wt:700});
[[148,218],[162,218],[176,150],[330,218],[344,170]].forEach(r=>mk("rect",{x:46,y:r[0],width:r[1],height:7,rx:3,fill:"#d8cfc0"},pg));
const rows=[["Years","Paid days"],["Under 2","25"],["2 to 5","28"],["Over 5","30"]];
rows.forEach((r,i)=>{const y=196+i*28;mk("rect",{x:46,y,width:218,height:28,fill:i===0?"#e8dfd2":PAPER,stroke:EDGE,"stroke-width":1.2},pg);mk("line",{x1:150,y1:y,x2:150,y2:y+28,stroke:EDGE,"stroke-width":1.2},pg);L(pg,54,y+18,r[0],12,{wt:i===0?700:500});L(pg,158,y+18,r[1],12,{wt:i===0?700:500})});
L(pg,46,404,"Handbook p. 12",12,{fill:MUTE});
W.scan=P("scan: pixels only",155,76,{fs:12,icon:"image",...NT});
W.regs=REG.map(r=>{const g=G();mk("rect",{x:r[3],y:r[4],width:r[5],height:r[6],rx:5,fill:r[2],"fill-opacity":.13,stroke:r[2],"stroke-width":2.2},g);return g});
/* 0 plain text */
W.pt=CARD(300,100,270,176);L(W.pt,314,124,"plain text extraction",12,{fill:MUTE,wt:600});
["3.2 Annual leave Staff get paid","leave each year. Years Paid days","Under 2 25 2 to 5 28 Over 5 30","Handbook p. 12"].forEach((s,i)=>L(W.pt,314,158+i*26,s,12,{fill:i==2?BAD:TXT,wt:i==2?700:500}));
W.lost=P("rows and columns are lost",435,320,{fs:13,icon:"x",...NO});
W.qs=P("I have 3 years of service. How many days?",300,480,{fs:13,icon:"message-square",fill:"#fde68a",stroke:"#b4561c"});
/* 1 text layer */
W.tl=PANEL(300,100,270,300,"Text pieces + positions","list");L(W.tl,314,166,"piece",12,{fill:MUTE,wt:600});L(W.tl,484,166,"x",12,{fill:MUTE,wt:600});L(W.tl,530,166,"y",12,{fill:MUTE,wt:600});
[["3.2 Annual leave",16,30],["Staff get paid leave",16,48],["Under 2",16,128],["25",120,128],["Handbook p. 12",16,304]].forEach((r,i)=>{const y=198+i*36;mk("line",{x1:310,y1:y-20,x2:560,y2:y-20,stroke:"#e0d6c6","stroke-width":1.2},W.tl);L(W.tl,314,y,r[0],12,{wt:600});L(W.tl,484,y,String(r[1]),12);L(W.tl,530,y,String(r[2]),12)});
W.dig=P("digital PDF: the text is already inside",300,450,{fs:13,icon:"file-text",...OK});W.t1=T(svg,300,486,"Sorting top to bottom, left to right gives the reading order.",13,{fill:MUTE});
/* 2 OCR */
W.oc=PANEL(300,100,270,300,"OCR reads the picture","eye");const OC=[["Under 2",.98],["25",.97],["2 to 5",.95],["2B",.61],["30",.93]];
W.ocr=OC.map((r,i)=>{const g=mk("g",{},W.oc);const y=198+i*40;const low=r[1]<.7;if(low)mk("rect",{x:308,y:y-24,width:254,height:34,rx:7,fill:AMBER,stroke:"#b4561c","stroke-width":1.4},g);L(g,318,y,r[0],15,{wt:700,fill:low?BAD:TXT});BAR(g,410,y-11,90,13);const f=mk("rect",{x:410,y:y-11,width:0,height:13,rx:5,fill:low?BAD:GOOD},g);const s=txt(g,556,y,"0%",{fs:12,wt:700,a:"end"});return{f,s,v:r[1]}});
W.low=P("low confidence: flag it for a check",300,450,{fs:13,icon:"circle-help",...NT});W.t2a=T(svg,300,486,"OCR, optical character recognition, reads the pixels",13,{fill:MUTE});W.t2b=T(svg,300,508,"and guesses each letter.",13,{fill:MUTE});
/* 3 layout */
W.lp=PANEL(300,100,270,300,"Regions found","scan");
W.lr=REG.filter((r,i)=>i!==3).map((r,i)=>{const g=mk("g",{},W.lp);const y=162+i*56;mk("rect",{x:316,y:y-14,width:22,height:22,rx:5,fill:r[2],"fill-opacity":.25,stroke:r[2],"stroke-width":2},g);L(g,350,y+2,r[0],14,{wt:700});L(g,350,y+22,r[1],12,{fill:MUTE});return g});
W.t3=T(svg,300,470,"A layout model looks at the page image and draws labelled boxes.",13,{fill:MUTE});
/* 4 table */
W.tb=CARD(300,100,270,176,{fill:GREENBG});L(W.tb,314,124,"table kept as a table (Markdown)",12,{fill:MUTE,wt:600});
["| Years   | Paid days |","| Under 2 | 25        |","| 2 to 5  | 28        |","| Over 5  | 30        |"].forEach((s,i)=>L(W.tb,314,160+i*28,s,14,{wt:i==2?700:500,fill:i==2?GOOD:TXT}));
W.t4a=T(svg,300,450,"The header stays with the rows, so every number keeps its label.",13,{fill:MUTE});W.t4b=T(svg,300,476,"The footer is dropped: it is not content.",13,{fill:MUTE});
/* 5 headings */
W.hp=PANEL(300,100,270,300,"Heading path","list");const HT=[["3 Leave",0,0],["3.1 Sick leave",1,0],["3.2 Annual leave",1,1],["table: years, paid days",2,2],["3.3 Carry over",1,0]];
W.ht=HT.map((r,i)=>{const g=mk("g",{},W.hp);const y=190+i*40;const x=318+r[1]*22;if(r[2])mk("rect",{x:x-6,y:y-20,width:546-x,height:30,rx:7,fill:r[2]==2?GREENBG:BLUE,stroke:r[2]==2?GOOD:"#1d4ed8","stroke-width":1.4},g);L(g,x,y,r[0],13,{wt:r[2]?700:500,fill:r[2]?TXT:MUTE});return g});
W.t5a=T(svg,300,450,"Keep the path next to the text: Leave, then Annual leave.",13,{fill:MUTE});W.t5b=T(svg,300,476,"It helps later when we cut chunks (covered in Chunking strategies).",12.5,{fill:MUTE});
/* 6 solved */
W.q6=P("I have 3 years of service. How many days?",300,50,{fs:13,icon:"message-square",fill:"#fde68a",stroke:"#b4561c"});
W.sd=CARD(60,100,480,236,{fill:GREENBG});L(W.sd,80,128,"parsed page",12,{fill:MUTE,wt:600});L(W.sd,80,156,"path: Leave > 3.2 Annual leave",14,{wt:700});
["| Years   | Paid days |","| Under 2 | 25        |","| 2 to 5  | 28        |","| Over 5  | 30        |"].forEach((s,i)=>L(W.sd,80,196+i*28,s,14,{wt:i==2?700:500,fill:i==2?GOOD:TXT}));L(W.sd,80,318,"footer dropped",12,{fill:MUTE});
W.sa=AR(300,340,300,392);W.sp=P("Row 2 to 5 says 28 paid days",300,424,{fs:16,icon:"circle-check",...OK});
hid(ALL);}
const STEPS=[
tl=>{inn(tl,W.pg,.3);tl.to(W.pt,{autoAlpha:1,duration:.5},1.4);inn(tl,W.lost,3.2,{y0:320});inn(tl,W.qs,4.6,{y0:480})},
tl=>{out(tl,[W.pt,W.lost,W.qs],0,.4);tl.to(W.pg,{autoAlpha:1,duration:.1},0);tl.to(W.tl,{autoAlpha:1,duration:.5},.6);inn(tl,W.dig,3,{y0:450});inn(tl,W.t1,4)},
tl=>{out(tl,[W.tl,W.dig,W.t1],0,.4);inn(tl,W.scan,.6,{y0:76});tl.to(W.oc,{autoAlpha:1,duration:.5},.8);W.ocr.forEach((r,i)=>{const at=1.4+i*.5;tl.to(r.f,{attr:{width:90*r.v},duration:.5},at);count(tl,r.s,0,r.v*100,at,.5,v=>Math.round(v)+"%")});inn(tl,W.low,4.6,{y0:450});inn(tl,W.t2a,5.4);inn(tl,W.t2b,5.8)},
tl=>{out(tl,[W.scan,W.oc,W.low,W.t2a,W.t2b],0,.4);W.regs.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.4},.6+i*.35));tl.to(W.lp,{autoAlpha:1,duration:.4},.8);W.lr.forEach((g,i)=>inn(tl,g,1.2+i*.5));inn(tl,W.t3,4.4)},
tl=>{out(tl,[W.lp,W.t3,W.regs[0],W.regs[1],W.regs[3],W.regs[4]],0,.4);tl.to(W.regs[2],{autoAlpha:1,duration:.1},0);tl.to(W.tb,{autoAlpha:1,duration:.5},.8);inn(tl,W.t4a,3.2);inn(tl,W.t4b,3.8)},
tl=>{out(tl,[W.tb,W.t4a,W.t4b,W.regs[2]],0,.4);tl.to(W.hp,{autoAlpha:1,duration:.5},.6);W.ht.forEach((g,i)=>inn(tl,g,1.2+i*.5));inn(tl,W.t5a,4.2);inn(tl,W.t5b,4.8)},
tl=>{out(tl,[W.pg,W.hp,...W.ht,W.t5a,W.t5b],0,.4);inn(tl,W.q6,.6,{y0:50});tl.to(W.sd,{autoAlpha:1,duration:.5},1.2);draw(tl,W.sa,3,.5);inn(tl,W.sp,3.6,{y0:424})}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why can't we just pull the text out?",h:"Plain text loses the table",b:`<p>One handbook page has a heading, a paragraph and a table of leave days. A plain text dump runs it into one stream: <b>Under 2 25 2 to 5 28 Over 5 30</b>.</p><p>The rows and columns are gone. Someone with 3 years of service cannot tell which number is theirs.</p>`,k:"Extraction must keep structure, not only characters.",f:"The page and its numbers are examples."},
{t:"Text layer",tag:"STEP 1",q:"How do we read a normal PDF?",h:"Digital PDFs carry text with positions",b:`<p>A digital PDF already contains its text, stored as pieces with an x and y position on the page. A <b>parser</b> library reads the pieces.</p><p>Sorting them top to bottom and left to right gives the <b>reading order</b>. This is fast and exact.</p>`,k:"If the PDF has a text layer, read it directly.",f:"Positions are examples. Pages with several columns need extra care to get the reading order right."},
{t:"OCR",tag:"STEP 2",q:"What if the page is a scan?",h:"Scans need OCR",b:`<p>A scanned page is only a picture. <b>OCR</b>, optical character recognition, looks at the pixels and guesses each letter, with a confidence for each guess.</p><p>It can slip: the "28" is read as "2B" with low confidence. Keep the confidence so doubtful text can be flagged.</p>`,k:"OCR turns pixels into text, but it makes mistakes, so keep its confidence.",f:"Confidence values are examples. Real OCR engines report their own scores."},
{t:"Layout",tag:"STEP 3",q:"How do we know what each part of the page is?",h:"A layout model finds the regions",b:`<p>A <b>layout model</b> looks at the page image and draws labelled boxes: title, paragraph, table, footer.</p><p>Now we know what to keep together and what to drop. The footer is page furniture, not content.</p>`,k:"Layout tells you what each region is.",f:"Real layout models use more labels, such as figure, caption and list."},
{t:"Tables",tag:"STEP 4",q:"How do we keep the table a table?",h:"Rebuild the table as rows and columns",b:`<p>The table region is read cell by cell and written out with its structure, for example as a Markdown table. The header stays with the rows.</p><p>Now "2 to 5" and "28" sit in the same row, so every number keeps its label.</p>`,k:"Keep tables as tables, never as a stream of words.",f:"Markdown is one option. Some pipelines store a table as HTML or as one sentence per row."},
{t:"Headings",tag:"STEP 5",q:"What else should we keep?",h:"Headings give every piece a path",b:`<p>Headings form a tree: 3 Leave, then 3.2 Annual leave, then the table. We keep this <b>heading path</b> next to the text.</p><p>Later it tells a chunk where it came from, and it lets us split at headings (covered in Chunking strategies).</p>`,k:"The heading path is context the text itself does not carry."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how does the 3-year question get answered?",h:"Structure in, right answer out",b:`<p>The parsed page keeps its heading path and its table with the header. The footer is dropped.</p><p>For 3 years of service, the row <b>2 to 5</b> says <b>28 paid days</b>.</p>`,k:"Good parsing keeps text, tables and headings together."}];
const LEARN=["Why plain text loses a table","How a digital PDF is read","What OCR does for scans","What a layout model finds","How tables stay tables","How headings give a path"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["It flattens tables and cannot read scans, so numbers lose their labels",1,"Right. Structure and scans need more than plain text extraction."],["It is always too slow",0,"No. Plain extraction is fast. The problem is what it loses."],["It cannot read any letters",0,"No. It reads text layers fine. It loses layout and cannot read pictures of text."]];
