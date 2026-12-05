/* Running example: a tiny training text (counts are examples), then the new word "lowest". */
const CORP=[["low",5],["lower",2],["newest",6],["widest",3]];
const PC=["#cfe5b4","#dbe7ff","#fde68a","#e4dcf7"];
const SEP="|";
function pairsOf(ws){const m=new Map();ws.forEach(([t,c])=>{for(let i=0;i<t.length-1;i++){const k=t[i]+SEP+t[i+1];m.set(k,(m.get(k)||0)+c)}});return m}
function mergeIn(t,a,b){const r=[];for(let i=0;i<t.length;i++){if(i<t.length-1&&t[i]===a&&t[i+1]===b){r.push(a+b);i++}else r.push(t[i])}return r}
let cur=CORP.map(([w,c])=>[w.split(""),c]);const P0=pairsOf(cur),MERGES=[],STAGE=[cur.map(x=>x[0])];
for(let k=0;k<4;k++){const m=pairsOf(cur);let best=null,bc=0;m.forEach((c,key)=>{if(c>bc){bc=c;best=key}});const [a,b]=best.split(SEP);MERGES.push([a,b,bc]);cur=cur.map(([t,c])=>[mergeIn(t,a,b),c]);STAGE.push(cur.map(x=>x[0]))}
const PCOL={};MERGES.forEach((m,k)=>PCOL[m[0]+m[1]]=PC[k]);
const TOP=[...P0.entries()].sort((a,b)=>b[1]-a[1]).slice(0,5).map(([k,c])=>[k.split(SEP).join(" + "),c]);
const NEWW=[["l","o","w","e","s","t"]];MERGES.forEach(m=>NEWW.push(mergeIn(NEWW[NEWW.length-1],m[0],m[1])));
function chip(p,s,o={}){const fs=o.fs||15,w=o.w||s.length*fs*.62+16,h=o.h||28;const g=mk("g",{},p);mk("rect",{x:-w/2,y:-h/2,width:w,height:h,rx:7,fill:o.fill||PCOL[s]||PAPER,stroke:EDGE,"stroke-width":1.6},g);txt(g,0,fs*.35,s,{fs,wt:700,a:"middle"});g.cw=w;return g}
function chipRow(p,toks,x0,y,o={}){const g=mk("g",{},p);let x=x0;toks.forEach(t=>{const c=chip(g,t,o);S(c,{x:x+c.cw/2,y});x+=c.cw+4});return g}
function buildWorld(){resetWorld();
/* step 0 */
W.q0=pill(svg,"lowest",{fs:22,icon:"file-text"});S(W.q0,{x:300,y:62});W.q0t=txt(svg,300,30,"a new word the tokenizer has never seen",{fs:12.5,fill:MUTE,a:"middle"});
W.c1=mk("g",{},svg);box(W.c1,40,110,250,250);txt(W.c1,56,138,"One piece per word",{fs:15,wt:700});
["low","lower","newest","widest"].forEach((w,i)=>{txt(W.c1,60,176+i*32,w,{fs:15});const ic=iconEl("check",16);ic.setAttribute("x",240);ic.setAttribute("y",162+i*32);ic.setAttribute("color",GOOD);W.c1.appendChild(ic)});
txt(W.c1,60,304,"lowest",{fs:15,wt:700});const ix=iconEl("x",16);ix.setAttribute("x",240);ix.setAttribute("y",290);ix.setAttribute("color",BAD);W.c1.appendChild(ix);
W.c1b=pill(W.c1,"not in the list",{fs:13,fill:AMBER,stroke:BAD,tc:BAD});S(W.c1b,{x:165,y:336});
W.c2=mk("g",{},svg);box(W.c2,310,110,250,250);txt(W.c2,326,138,"One piece per letter",{fs:15,wt:700});
W.c2c=chipRow(W.c2,"lowest".split(""),347,200);txt(W.c2,435,258,"6 pieces for 1 word",{fs:15,wt:700,a:"middle"});txt(W.c2,435,284,"long, slow and costly",{fs:13,fill:MUTE,a:"middle"});
W.c2b=pill(W.c2,"too many pieces",{fs:13,fill:AMBER,stroke:BAD,tc:BAD});S(W.c2b,{x:435,y:336});
W.want=pill(svg,"we want pieces in between",{fs:16,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17"});S(W.want,{x:300,y:420});
W.want2=txt(svg,300,462,"common chunks stay whole, rare words split into chunks",{fs:13.5,fill:MUTE,a:"middle"});
W.want3=txt(svg,300,486,"The tokenizer learns them from text: byte-pair encoding.",{fs:13.5,fill:MUTE,a:"middle"});
/* steps 1-4: training words */
W.pan=panel(svg,40,50,520,240,"Training text, with word counts (example)","file-text");
W.cnts=mk("g",{},svg);CORP.forEach(([w,c],i)=>txt(W.cnts,540,122+i*46,"x"+c,{fs:15,wt:700,fill:MUTE,a:"end"}));
W.st=STAGE.map(s=>{const g=mk("g",{},svg);s.forEach((t,i)=>{const r=chipRow(g,t,60,116+i*46);g.appendChild(r)});return g});
W.vo=panel(svg,40,310,520,150,"Starting vocabulary: every letter","book-open");
W.voc=chipRow(W.vo,"lowernstid".split(""),170,385);W.vot=txt(W.vo,300,436,"10 pieces. Every word can be built from them.",{fs:13.5,fill:MUTE,a:"middle"});
/* step 2 */
W.pp=panel(svg,40,310,520,260,"Count every pair of neighbours","bar-chart-3");
W.pr=TOP.map(([k,c],i)=>{const y=376+i*35;const g=mk("g",{},W.pp);if(i==0)mk("rect",{x:50,y:y-17,width:500,height:32,rx:8,fill:"#e6f1dc",stroke:GOOD,"stroke-width":1.6},g);txt(g,66,y+5,k,{fs:15,wt:700});mk("rect",{x:190,y:y-9,width:260,height:18,rx:5,fill:"#e8dfd2"},g);const f=mk("rect",{x:190,y:y-9,width:0,height:18,rx:5,fill:i==0?GOOD:"#a99d8a"},g);const t=txt(g,540,y+5,"0",{fs:15,wt:700,a:"end"});return{g,f,t,c}});
W.ppn=txt(W.pp,300,556,"Tie: take the first pair found. Counts use the word counts above.",{fs:12.5,fill:MUTE,a:"middle"});
/* step 3 */
W.mg=mk("g",{},svg);box(W.mg,40,310,520,220);txt(W.mg,300,342,"Join the winning pair into one new piece",{fs:14,fill:MUTE,a:"middle",wt:600});
const m0=MERGES[0];W.mga=chip(W.mg,m0[0],{fs:22,fill:PAPER});S(W.mga,{x:150,y:400});txt(W.mg,195,408,"+",{fs:22,wt:700,a:"middle"});W.mgb=chip(W.mg,m0[1],{fs:22,fill:PAPER});S(W.mgb,{x:240,y:400});
arrow(W.mg,285,400,345,400);W.mgc=chip(W.mg,m0[0]+m0[1],{fs:22});S(W.mgc,{x:410,y:400});
txt(W.mg,300,452,"Every e followed by s becomes es, in every word.",{fs:13.5,fill:MUTE,a:"middle"});
W.mgv=pill(W.mg,"vocabulary: 10 + 1 = 11 pieces",{fs:14,fill:GREENBG,stroke:GOOD,tc:"#2c4a17"});S(W.mgv,{x:300,y:495});
/* step 4 */
W.rl=panel(svg,40,310,520,260,"Merge rules, in the order learned","list-ordered");
W.rr=MERGES.map((m,i)=>{const y=376+i*36;const g=mk("g",{},W.rl);txt(g,62,y+5,String(i+1),{fs:15,wt:700,fill:MUTE});const a=chip(g,m[0],{fill:PAPER}),b=chip(g,m[1],{fill:PAPER}),c=chip(g,m[0]+m[1]);S(a,{x:110,y});txt(g,150,y+5,"+",{fs:15,wt:700,a:"middle"});S(b,{x:b.cw/2+170,y});txt(g,262,y+5,"→",{fs:16,wt:700,a:"middle"});S(c,{x:300+c.cw/2,y});txt(g,540,y+5,"joined "+m[2]+" times",{fs:13,fill:MUTE,a:"end"});return g});
W.rln=txt(W.rl,300,556,"vocabulary: 10 letters + 4 merges = 14 pieces",{fs:13.5,fill:MUTE,a:"middle",wt:600});
/* step 5 */
W.ap=panel(svg,40,50,520,330,"Apply the rules, in order, to: lowest","scissors");
const RL=["start: letters","rule 1: e + s","rule 2: es + t","rule 3: l + o","rule 4: lo + w"];
W.apr=NEWW.map((t,i)=>{const y=116+i*54;const g=mk("g",{},W.ap);g.appendChild(chipRow(g,t,60,y));txt(g,540,y+5,RL[i],{fs:13,fill:MUTE,a:"end"});return g});
W.apd=pill(svg,"2 pieces: low and est",{fs:17,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",icon:"check",ic:GOOD});S(W.apd,{x:300,y:440});
W.apn=txt(svg,300,482,"The word was never in the training text, yet no piece is unknown.",{fs:13,fill:MUTE,a:"middle"});
W.apn2=txt(svg,300,506,"Real tokenizers do the same, often with around 100,000 pieces.",{fs:13,fill:MUTE,a:"middle"});
/* step 6 */
W.vt=panel(svg,40,50,520,310,"Vocabulary: row number (ID) and piece","table-2");
txt(W.vt,60,112,"ID",{fs:12,fill:MUTE,wt:600});txt(W.vt,130,112,"piece",{fs:12,fill:MUTE,wt:600});txt(W.vt,250,112,"kind",{fs:12,fill:MUTE,wt:600});
const VR=[[0,"<end>","special token: end of a text"],[12,"e","a letter"],[30,"w","a letter"],[301,"est","a merged piece"],[455,"low","a merged piece"]];
W.vr=VR.map((r,i)=>{const y=142+i*36;const g=mk("g",{},W.vt);mk("rect",{x:52,y:y-17,width:496,height:30,rx:6,fill:i==0?"#fde68a":(PCOL[r[1]]||"#f3ece0"),"fill-opacity":.7},g);txt(g,62,y+4,"#"+r[0],{fs:14,fill:MUTE,wt:600});txt(g,130,y+4,r[1],{fs:15,wt:700});txt(g,250,y+4,r[2],{fs:13,fill:MUTE});return g});
W.vdots=txt(W.vt,300,340,"... often around 100,000 rows in a real vocabulary (IDs are examples)",{fs:12.5,fill:MUTE,a:"middle"});
W.nm=panel(svg,40,380,520,190,"Numbers and code split by habit (examples)","hash");
txt(W.nm,60,440,"2024",{fs:15,wt:700});W.nm.appendChild(chipRow(W.nm,["20","24"],180,436,{fill:"#fde68a"}));
txt(W.nm,60,480,"x=1234567",{fs:15,wt:700});W.nm.appendChild(chipRow(W.nm,["x","=","123","456","7"],180,476,{fill:"#fde68a"}));
txt(W.nm,60,522,"Pieces follow what was common in the training text,",{fs:13,fill:MUTE});txt(W.nm,60,544,"so numbers and code can break in odd places.",{fs:13,fill:MUTE});
/* step 7 */
W.s7=pill(svg,"lowest",{fs:24,icon:"file-text"});S(W.s7,{x:300,y:70});
W.s7c=chipRow(svg,["low","est"],0,0,{fs:22,h:38});S(W.s7c,{x:300-(58+4+58)/2-4,y:170});
W.s7i=["#455","#301"].map((s,i)=>{const g=pill(svg,s,{fs:16,stroke:EDGE});return g});
W.s7a=[0,1].map(i=>mk("line",{x1:0,y1:0,x2:0,y2:34,stroke:"#5c5248","stroke-width":1.8,"marker-end":"url(#ar)"},svg));
W.s7m=pill(svg,"LLM",{fs:18,w:50,icon:"brain",fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"});S(W.s7m,{x:300,y:390});
W.s7r=pill(svg,"new word → pieces → IDs → the model",{fs:14,icon:"sparkles",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.s7r,{x:300,y:490});
hid(W.q0,W.q0t,W.c1,W.c2,W.want,W.want2,W.want3,W.pan,W.cnts,...W.st,W.vo,W.pp,W.mg,W.rl,...W.rr,W.ap,W.apd,W.apn,W.apn2,W.vt,W.nm,W.s7,W.s7c,...W.s7i,...W.s7a,W.s7m,W.s7r);
W.pr.forEach(r=>hid(r.g));W.apr.forEach(g=>hid(g));W.vr.forEach(g=>hid(g));
}
const ALL=()=>[W.q0,W.q0t,W.c1,W.c2,W.want,W.want2,W.want3];
const STEPS=[
tl=>{inn(tl,W.q0,.3,{x:300,y0:62});inn(tl,W.q0t,.3,{y0:0});tl.to(W.c1,{autoAlpha:1,duration:.5},1.2);tl.to(W.c2,{autoAlpha:1,duration:.5},3.2);inn(tl,W.want,5.6,{x:300,y0:420});inn(tl,W.want2,6.2);inn(tl,W.want3,6.8)},
tl=>{out(tl,ALL(),0,.4);tl.to(W.pan,{autoAlpha:1,duration:.5},.5);tl.to(W.cnts,{autoAlpha:1,duration:.4},.9);tl.to(W.st[0],{autoAlpha:1,duration:.5},1.0);tl.to(W.vo,{autoAlpha:1,duration:.5},2.6)},
tl=>{out(tl,[W.vo],0,.4);tl.to(W.pp,{autoAlpha:1,duration:.5},.5);W.pr.forEach((r,i)=>{const at=1.1+i*.9;tl.to(r.g,{autoAlpha:1,duration:.4},at);tl.to(r.f,{attr:{width:260*r.c/9},duration:.6,ease:"power2.out"},at);count(tl,r.t,0,r.c,at,.6,v=>Math.round(v))})},
tl=>{out(tl,[W.pp],0,.4);tl.to(W.st[0],{autoAlpha:0,duration:.5},1.0);tl.to(W.st[1],{autoAlpha:1,duration:.5},1.0);tl.to(W.mg,{autoAlpha:1,duration:.5},.5);inn(tl,W.mga,.8,{x:150,y0:400});tl.to(W.mgb,{autoAlpha:1,duration:.4},1.0);tl.to(W.mgc,{autoAlpha:1,duration:.5},2.0);tl.to(W.mgv,{autoAlpha:1,duration:.5},3.2)},
tl=>{out(tl,[W.mg],0,.4);tl.to(W.rl,{autoAlpha:1,duration:.5},.5);W.rr.forEach((g,i)=>{const at=1.0+i*1.4;tl.to(g,{autoAlpha:1,duration:.4},at);if(i>0){tl.to(W.st[i],{autoAlpha:0,duration:.4},at);tl.to(W.st[i+1],{autoAlpha:1,duration:.4},at)}});tl.to(W.st[1],{autoAlpha:0,duration:.4},2.4);tl.to(W.st[2],{autoAlpha:1,duration:.4},2.4);tl.to(W.rln,{autoAlpha:1,duration:.4},6.6)},
tl=>{out(tl,[W.pan,W.cnts,...W.st,W.rl,...W.rr],0,.4);tl.to(W.ap,{autoAlpha:1,duration:.5},.5);W.apr.forEach((g,i)=>inn(tl,g,1.0+i*1.0));inn(tl,W.apd,6.2,{x:300,y0:440});inn(tl,W.apn,6.8);inn(tl,W.apn2,7.3)},
tl=>{out(tl,[W.ap,...W.apr,W.apd,W.apn,W.apn2],0,.4);tl.to(W.vt,{autoAlpha:1,duration:.5},.5);W.vr.forEach((g,i)=>inn(tl,g,.9+i*.4));tl.to(W.vdots,{autoAlpha:1,duration:.4},3.2);tl.to(W.nm,{autoAlpha:1,duration:.5},4.2)},
tl=>{out(tl,[W.vt,...W.vr,W.nm],0,.4);inn(tl,W.s7,.6,{x:300,y0:70});tl.to(W.s7c,{autoAlpha:1,duration:.6},1.6);
W.s7i.forEach((g,i)=>{const x=300+(i?1:-1)*31;tl.set(g,{x:x,y:260},2.6);tl.fromTo(g,{autoAlpha:0,y:250},{autoAlpha:1,y:268,duration:.4},2.8+i*.2);const a=W.s7a[i];tl.set(a,{x:x,y:196},2.6);tl.to(a,{autoAlpha:1,duration:.3},2.7+i*.2)});
inn(tl,W.s7m,4.4,{x:300,y0:390});inn(tl,W.s7r,5.4,{x:300,y0:490})}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"How does a tokenizer pick its pieces?",h:"A new word fits neither list",b:`<p>You know from the Token lesson that text is cut into tokens. Take a new word, <b>lowest</b>. A list of whole words does not have it.</p><p>One piece per letter always works, but one word becomes 6 pieces. We want pieces in between.</p>`,k:"Good pieces are common chunks: whole when common, split when rare."},
{t:"Letters",tag:"STEP 1",q:"Where do we start?",h:"Start with single letters",b:`<p>The tokenizer learns from a big training text. Ours is tiny: four words, each with a count of how often it appears.</p><p>The first vocabulary, the list of pieces, is just every letter we see: 10 letters.</p>`,k:"Every word can be built from single letters, so nothing is ever unknown.",f:"Counts are examples. Real tokenizers start from bytes, not letters, so any text can be built."},
{t:"Count pairs",tag:"STEP 2",q:"Which letters should be glued together?",h:"Find the most common pair",b:`<p>Count how often each pair of neighbouring pieces appears, weighted by word counts. The pair <b>e s</b> appears 9 times.</p><p>Pairs that appear often are worth one piece of their own.</p>`,k:"Frequent pairs become pieces."},
{t:"Merge",tag:"STEP 3",q:"What do we do with the winning pair?",h:"Merge it into a new piece",b:`<p>Join the winner into one new piece, <b>es</b>, and add it to the vocabulary. Now "newest" is n, e, w, es, t.</p><p>We save this as <b>merge rule 1</b>, so we can repeat it later.</p>`,k:"A merge adds one piece to the vocabulary and one rule to the list."},
{t:"Repeat",tag:"STEP 4",q:"When do we stop?",h:"Repeat until the vocabulary is big enough",b:`<p>Count again, merge the best pair, and repeat. Next come <b>est</b>, <b>lo</b> and <b>low</b>. Four rules give 14 pieces.</p><p>We stop at a chosen <b>vocabulary size</b>. Real ones are often around 100,000 pieces.</p>`,k:"Byte-pair encoding = count pairs, merge the top one, repeat.",f:"Ties (equal counts) are broken by taking the first pair found. Real tokenizers may break ties differently."},
{t:"Use rules",tag:"STEP 5",q:"How does it split our new word?",h:"Replay the rules on new text",b:`<p>Start from letters and apply the rules in the order they were learned. "lowest" becomes l o w es t, then l o w est, then lo w est, then low est.</p><p>Two pieces: <b>low</b> and <b>est</b>.</p>`,k:"The same rules, replayed in order, split any text."},
{t:"IDs",tag:"STEP 6",q:"How does the model get numbers, and what about oddities?",h:"Pieces get IDs, plus special tokens",b:`<p>Each piece's <b>ID</b> is its row number in the vocabulary. A few rows are <b>special tokens</b>, such as one that marks the end of a text.</p><p>Pieces follow training habits, so numbers and code can split in odd places.</p>`,k:"IDs are what the model receives. Digits and code split by habit, not by meaning.",f:"IDs and the digit splits are examples. Some tokenizers cut digits in groups, others one by one."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how does our new word reach the model?",h:"lowest becomes two IDs",b:`<p>"lowest" was never in the training text. The rules cut it into <b>low</b> and <b>est</b>, and the vocabulary turned them into IDs 455 and 301.</p><p>The model receives those two numbers.</p>`,k:"Count pairs, merge, repeat; then replay the rules on any text."}];
const LEARN=["Why pieces beat words and letters","How pairs are counted","What a merge does","Why vocabulary size is chosen","How rules split new text","What IDs and special tokens are","The whole path from word to IDs"];
const LMAP=[0,1,2,3,4,5,6,7];
const MQ=[["It replays the learned merge rules in order, starting from letters",1,"Right. The rules are the tokenizer; they work on any text."],["It looks the whole word up in a list of words",0,"No. A word list would miss new words like lowest."],["It asks the model to guess the pieces",0,"No. Tokenizing is plain rules, done before the model runs."]];
