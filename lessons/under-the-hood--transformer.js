/* Running example: "The king ate an orange because he was". All numbers are made-up examples that show the idea. */
const TK=["The","king","ate","an","orange","because","he","was"];
const cx=i=>55+70*i;
const EV=[[.2,.1,.1,.6],[.8,.2,.7,.1],[.1,.9,.2,.3],[.1,.1,.1,.5],[.2,.7,.9,.2],[.3,.4,.2,.8],[.5,.1,.3,.2],[.2,.5,.4,.4]];
const AW=i=>i===6?{6:.15,1:.6,4:.25}:i===0?{0:1}:{[i]:.7,[i-1]:.3};
const ATT=EV.map((_,i)=>{const w=AW(i);return [0,1,2,3].map(k=>Object.keys(w).reduce((s,j)=>s+w[j]*EV[j][k],0))});
const FF=v=>v.map((x,k)=>Math.min(1,Math.max(0,.8*x+.2*v[(k+1)%4]+.05)));
const FF1=ATT.map(FF),OUTV=FF1.map(FF).map(FF);
const mixc=v=>{const a=[243,233,218],b=[106,165,214];return "rgb("+a.map((x,k)=>Math.round(x+(b[k]-x)*Math.max(0,Math.min(1,v)))).join(",")+")"};
const SUMV=EV[6].map((x,k)=>x+ATT[6][k]);
const mean=SUMV.reduce((a,b)=>a+b,0)/4,sd=Math.sqrt(SUMV.reduce((a,b)=>a+(b-mean)**2,0)/4+1e-5);
const NRM=SUMV.map(x=>(x-mean)/sd);
const PR=[["hungry",38,"#3f7a22"],["full",21,"#1d4ed8"],["happy",14,"#b45309"],["tired",10,"#7c3aed"],["all other tokens",17,"#8b8378"]];
function buildWorld(){resetWorld();const ALL=[];const R=e=>{ALL.push(e);return e};
const strip=(vals,i,top,hl)=>{const g=R(mk("g",{},svg));vals.forEach((v,k)=>mk("rect",{x:k*16,y:0,width:14,height:14,rx:3,fill:mixc(v),stroke:EDGE,"stroke-width":1},g));if(hl)mk("rect",{x:-4,y:-4,width:70,height:22,rx:6,fill:"none",stroke:GOOD,"stroke-width":2.2},g);S(g,{x:cx(i)-31,y:top});return g};
W.chips=TK.map((t,i)=>{const g=R(mk("g",{},svg));mk("rect",{x:-32,y:-17,width:64,height:34,rx:9,fill:i===6?"#fde68a":PAPER,stroke:EDGE,"stroke-width":1.8},g);txt(g,0,5,t,{fs:13,wt:700,a:"middle"});S(g,{x:cx(i),y:120});return g});
/* step 0 */
W.link=R(mk("path",{d:"M475 103 C475 36 125 36 125 103",fill:"none",stroke:BAD,"stroke-width":2.2,"stroke-dasharray":"6 5"},svg));
W.linkL=R(pill(svg,"link missing",{fs:13,fill:AMBER,stroke:BAD,tc:BAD}));S(W.linkL,{x:300,y:58});
W.heA=R(arrow(svg,475,140,475,170,{stroke:BAD}));
W.heQ=R(pill(svg,"he alone does not say who",{fs:13,icon:"x",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD}));S(W.heQ,{x:400,y:185});
W.nxA=R(arrow(svg,545,140,545,306,{dash:1}));
W.nx=R(pill(svg,"next token: not known yet",{fs:14,fill:PAPER}));S(W.nx,{x:440,y:330});
W.n0a=R(txt(svg,300,440,"To guess the next token, the model must first work out",{fs:14,fill:MUTE,a:"middle"}));
W.n0b=R(txt(svg,300,466,"that he means the king. Tokens must share information.",{fs:14,fill:MUTE,a:"middle"}));
/* step 1 */
W.rowEV=EV.map((v,i)=>strip(v,i,74));
W.cap1a=R(txt(svg,300,106,"8 token vectors in: 4 numbers each (example)",{fs:12.5,fill:MUTE,a:"middle"}));
W.a1a=R(arrow(svg,300,114,300,140));
W.tbx=R(mk("g",{},svg));box(W.tbx,100,140,400,86,{fill:DARK});txt(W.tbx,300,178,"Transformer",{fs:21,wt:700,fill:"#fffaf3",a:"middle"});txt(W.tbx,300,206,"a stack of identical blocks",{fs:13,fill:"#d9ccb8",a:"middle"});
W.a1b=R(arrow(svg,300,226,300,258));
W.rowOUT=OUTV.map((v,i)=>strip(v,i,262));
W.cap1b=R(txt(svg,300,294,"8 token vectors out: same shape",{fs:12.5,fill:MUTE,a:"middle"}));
W.a1c=R(arrow(svg,300,302,300,330));
W.scp=R(pill(svg,"scores for every possible next token",{fs:14,fill:GREENBG,stroke:GOOD,tc:"#2c4a17"}));S(W.scp,{x:300,y:352});
W.n1a=R(txt(svg,300,420,"Same shape in and out: 8 tokens, 4 numbers each.",{fs:13.5,fill:MUTE,a:"middle"}));
W.n1b=R(txt(svg,300,446,"Real models use thousands of numbers per token.",{fs:13.5,fill:MUTE,a:"middle"}));
W.n1c=R(txt(svg,300,472,"Next we open the box, one part at a time.",{fs:13.5,fill:MUTE,a:"middle",wt:600}));
/* step 2: attention */
W.arK=R(mk("path",{d:"M475 92 C475 190 125 190 125 92",fill:"none",stroke:GOOD,"stroke-width":2.6},svg));
W.arO=R(mk("path",{d:"M475 92 C475 160 335 160 335 92",fill:"none",stroke:"#1d4ed8","stroke-width":2.6},svg));
W.lK=R(pill(svg,"60%",{fs:13,fill:GREENBG,stroke:GOOD,tc:"#2c4a17"}));S(W.lK,{x:125,y:116});
W.lO=R(pill(svg,"25%",{fs:13,fill:BLUE,stroke:"#1d4ed8"}));S(W.lO,{x:335,y:116});
W.rowATT=ATT.map((v,i)=>strip(v,i,262,i===6));
W.cap2=R(txt(svg,300,300,"after attention: same shape; he changed most (example)",{fs:12.5,fill:MUTE,a:"middle"}));
W.hk=R(pill(svg,"he now carries king",{fs:14,icon:"link",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD}));S(W.hk,{x:300,y:350});
W.n2a=R(txt(svg,300,420,"The percentages say how much he takes from each token.",{fs:13,fill:MUTE,a:"middle"}));
W.n2b=R(txt(svg,300,444,"The rest, 15%, stays with he itself. Example numbers.",{fs:13,fill:MUTE,a:"middle"}));
W.n2c=R(txt(svg,300,476,"All tokens do this at once. How the percentages are",{fs:13,fill:MUTE,a:"middle"}));
W.n2d=R(txt(svg,300,498,"found is covered in the Attention lesson.",{fs:13,fill:MUTE,a:"middle"}));
/* step 3: feed-forward */
W.ff=R(mk("g",{},svg));box(W.ff,24,128,552,56,{fill:BLUE});txt(W.ff,300,162,"Feed-forward: one small network, used on each token alone",{fs:13.5,wt:700,a:"middle"});
W.ffA=TK.map((_,i)=>R(arrow(svg,cx(i),96,cx(i),126)));
W.ffB=TK.map((_,i)=>R(arrow(svg,cx(i),186,cx(i),222)));
W.rowFF=FF1.map((v,i)=>strip(v,i,228,i===6));
W.cap3=R(txt(svg,300,262,"each token changed on its own (example numbers)",{fs:12.5,fill:MUTE,a:"middle"}));
W.p3a=R(pill(svg,"Attention: tokens talk to each other",{fs:14,fill:AMBER,stroke:"#b4561c",tc:"#7a3410"}));S(W.p3a,{x:300,y:330});
W.p3b=R(pill(svg,"Feed-forward: each token thinks on its own",{fs:14,fill:GREENBG,stroke:GOOD,tc:"#2c4a17"}));S(W.p3b,{x:300,y:378});
W.n3=R(txt(svg,300,440,"A block needs both: first share, then process.",{fs:13.5,fill:MUTE,a:"middle",wt:600}));
/* step 4: shortcut + normalise */
const fp=(t,x,o={})=>{const p=R(pill(svg,t,{fs:13,...o}));S(p,{x,y:150});p._x=x;return p};
W.fIn=fp("in",60);W.fAt=fp("Attention",190,{fill:AMBER,stroke:"#b4561c",tc:"#7a3410"});W.fPl=fp("+",310,{w:6,fs:16});W.fNm=fp("Normalise",430,{fill:BLUE});W.fOut=fp("out",540);
W.fa=[[79,142],[236,294],[326,382],[476,519]].map(([a,b])=>R(arrow(svg,a,150,b,150)));
W.byp=R(mk("path",{d:"M60 135 L60 106 L310 106 L310 133",fill:"none",stroke:GOOD,"stroke-width":2.2,"marker-end":"url(#ar)"},svg));
W.bypL=R(txt(svg,185,97,"shortcut: add the original back",{fs:12.5,fill:GOOD,a:"middle",wt:600}));
W.thd=R(txt(svg,30,212,"the numbers of the token he (example)",{fs:13,fill:MUTE,wt:600}));
const rows=[["in",EV[6],246,"#fffaf3"],["attention output",ATT[6],284,"#fffaf3"],["in + attention output",SUMV,332,"#fde9d6"],["normalised",NRM,378,"#e6f1dc"]];
W.trows=rows.map(([l,v,y,f])=>{const g=R(mk("g",{},svg));mk("rect",{x:24,y:y-18,width:552,height:34,rx:8,fill:f,stroke:EDGE,"stroke-width":1.4},g);txt(g,36,y+4,l,{fs:13.5,wt:700});v.forEach((x,k)=>txt(g,390+k*60+(k?0:0),y+5,x.toFixed(2),{fs:15,wt:600,a:"end"}));return g});
W.tsum=R(mk("line",{x1:380,y1:305,x2:570,y2:305,stroke:EDGE,"stroke-width":1.6},svg));
W.n4a=R(txt(svg,300,440,"The shortcut keeps what the token already knew.",{fs:13.5,fill:MUTE,a:"middle"}));
W.n4b=R(txt(svg,300,466,"Normalising rescales the numbers to a steady range.",{fs:13.5,fill:MUTE,a:"middle"}));
W.n4c=R(txt(svg,300,492,"Both keep deep stacks stable to train.",{fs:13.5,fill:MUTE,a:"middle",wt:600}));
/* step 5: stack */
const BY=[120,190,260,340];
W.blk=BY.map((y,i)=>{const g=R(mk("g",{},svg));box(g,120,y,360,52,{fill:BLUE});txt(g,142,y+22,i===3?"Block N":"Block "+(i+1),{fs:15,wt:700});txt(g,142,y+41,"attention + feed-forward",{fs:12.5,fill:MUTE});return g});
W.bA=[[96,118],[172,188],[242,258],[392,422]].map(([a,b])=>R(arrow(svg,300,a,300,b)));
W.bdots=R(txt(svg,300,330,"...",{fs:20,wt:700,a:"middle",fill:MUTE}));
W.pk=R(dot(svg,7));
W.cap5=R(txt(svg,300,458,"same shape out: 8 tokens, 4 numbers each (example)",{fs:12.5,fill:MUTE,a:"middle"}));
W.n5a=R(txt(svg,300,494,"Same shape in and out, so blocks can be stacked.",{fs:13.5,fill:MUTE,a:"middle"}));
W.n5b=R(txt(svg,300,520,"Each block refines every token a little more.",{fs:13.5,fill:MUTE,a:"middle",wt:600}));
/* step 6: encoder vs decoder */
const gridP=(px,title,icon,allow,l1,l2)=>{const p=R(panel(svg,px,76,270,300,title,icon));const names=TK.slice(0,5);names.forEach((nm,r)=>{txt(p,px+14,76+66+r*30+20,nm,{fs:12,fill:MUTE});for(let c=0;c<5;c++){const ok=allow(r,c);mk("rect",{x:px+72+c*30,y:76+66+r*30,width:28,height:28,rx:5,fill:ok?"#bcd3f5":"none",stroke:ok?EDGE:"#d8cdbd","stroke-width":ok?1.4:1.2,"stroke-dasharray":ok?"":"3 3"},p)}});txt(p,px+14,76+246,l1,{fs:12.5,wt:600});txt(p,px+14,76+268,l2,{fs:12.5,fill:MUTE});return p};
W.pE=gridP(20,"Encoder","book-open",()=>true,"each token may look at","every token, before and after");
W.pD=gridP(310,"Decoder","pen-line",(r,c)=>c<=r,"each token may look only at","itself and the tokens before it");
W.u1=R(pill(svg,"reads a whole input",{fs:13,fill:BLUE,stroke:"#1d4ed8"}));S(W.u1,{x:155,y:410});
W.u2=R(pill(svg,"writes the next token",{fs:13,fill:GREENBG,stroke:GOOD,tc:"#2c4a17"}));S(W.u2,{x:445,y:410});
W.u3=R(pill(svg,"Most LLMs today are decoder-only",{fs:14,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17"}));S(W.u3,{x:300,y:470});
W.u4=R(txt(svg,300,522,"A decoder never looks ahead: when it writes,",{fs:13,fill:MUTE,a:"middle"}));
W.u5=R(txt(svg,300,544,"the later tokens do not exist yet.",{fs:13,fill:MUTE,a:"middle"}));
/* step 7: solved */
W.tb2=R(mk("g",{},svg));box(W.tb2,100,126,400,50,{fill:DARK});txt(W.tb2,300,158,"Transformer: N blocks",{fs:17,wt:700,fill:"#fffaf3",a:"middle"});
W.s7a=R(arrow(svg,300,92,300,122));W.s7b=R(arrow(svg,300,176,300,204));
W.rowO2=OUTV.map((v,i)=>strip(v,i,208,i===7));
W.s7c=R(arrow(svg,545,228,545,262));
W.pan=R(panel(svg,40,264,520,290,"Scores for the next token (example)","bar-chart-3",{head:GREENBG}));
W.bars=PR.map((r,i)=>{const y=330+i*42;const g=mk("g",{},W.pan);txt(g,58,y+5,r[0],{fs:13.5,wt:700});mk("rect",{x:200,y:y-9,width:270,height:18,rx:5,fill:"#e8dfd2"},g);const f=mk("rect",{x:200,y:y-9,width:0,height:18,rx:5,fill:r[2]},g);const t=txt(g,540,y+5,"0%",{fs:14,wt:700,a:"end"});return{f,t,v:r[1]}});
W.n7=R(txt(svg,300,580,"Example scores. A real vocabulary has about 100,000 tokens.",{fs:12.5,fill:MUTE,a:"middle"}));
hid(...ALL);
}
const STEPS=[
tl=>{W.chips.forEach((c,i)=>tl.to(c,{autoAlpha:1,duration:.4},.2+i*.08));draw(tl,W.link,1.2,.9);inn(tl,W.linkL,1.9,{x:300,y0:58});tl.to(W.heA,{autoAlpha:1,duration:.4},2.6);inn(tl,W.heQ,2.9,{x:400,y0:185});tl.to(W.nxA,{autoAlpha:1,duration:.4},4.0);inn(tl,W.nx,4.4,{x:440,y0:330});inn(tl,W.n0a,5.4);inn(tl,W.n0b,5.9)},
tl=>{out(tl,[W.link,W.linkL,W.heA,W.heQ,W.nxA,W.nx,W.n0a,W.n0b],0,.4);W.chips.forEach(c=>tl.to(c,{y:44,duration:.7,ease:"power2.inOut"},.3));
W.rowEV.forEach((g,i)=>inn(tl,g,1.0+i*.06,{x:cx(i)-31,y0:74}));inn(tl,W.cap1a,1.6);inn(tl,W.a1a,1.9);inn(tl,W.tbx,2.3);inn(tl,W.a1b,3.2);
W.rowOUT.forEach((g,i)=>inn(tl,g,3.6+i*.06,{x:cx(i)-31,y0:262}));inn(tl,W.cap1b,4.3);inn(tl,W.a1c,4.7);inn(tl,W.scp,5.1,{x:300,y0:352});inn(tl,W.n1a,5.9);inn(tl,W.n1b,6.4);inn(tl,W.n1c,6.9)},
tl=>{out(tl,[W.cap1a,W.a1a,W.tbx,W.a1b,W.rowOUT,W.cap1b,W.a1c,W.scp,W.n1a,W.n1b,W.n1c].flat(),0,.4);
draw(tl,W.arK,.8,1.0);inn(tl,W.lK,1.6,{x:125,y0:116});draw(tl,W.arO,2.2,.9);inn(tl,W.lO,2.9,{x:335,y0:116});
W.rowATT.forEach((g,i)=>inn(tl,g,3.6+i*.06,{x:cx(i)-31,y0:262}));inn(tl,W.cap2,4.3);inn(tl,W.hk,4.9,{x:300,y0:350});inn(tl,W.n2a,5.7);inn(tl,W.n2b,6.1);inn(tl,W.n2c,6.7);inn(tl,W.n2d,7.0)},
tl=>{out(tl,[W.arK,W.arO,W.lK,W.lO,W.cap2,W.hk,W.n2a,W.n2b,W.n2c,W.n2d,W.rowEV].flat(),0,.4);
W.rowATT.forEach(g=>tl.to(g,{y:74,duration:.7,ease:"power2.inOut"},.4));
inn(tl,W.ff,1.3);W.ffA.forEach((a,i)=>inn(tl,a,1.7+i*.05));W.ffB.forEach((a,i)=>inn(tl,a,2.5+i*.05));
W.rowFF.forEach((g,i)=>inn(tl,g,3.1+i*.06,{x:cx(i)-31,y0:228}));inn(tl,W.cap3,3.8);inn(tl,W.p3a,4.6,{x:300,y0:330});inn(tl,W.p3b,5.4,{x:300,y0:378});inn(tl,W.n3,6.4)},
tl=>{out(tl,[W.ff,W.ffA,W.ffB,W.rowATT,W.rowFF,W.cap3,W.p3a,W.p3b,W.n3].flat(),0,.4);
[W.fIn,W.fAt,W.fPl,W.fNm,W.fOut].forEach((p,i)=>inn(tl,p,.7+i*.25,{x:p._x,y0:150}));
W.fa.forEach((a,i)=>inn(tl,a,.9+i*.25));draw(tl,W.byp,2.0,.8);inn(tl,W.bypL,2.6);
inn(tl,W.thd,3.0);inn(tl,W.trows[0],3.4);inn(tl,W.trows[1],4.0);tl.to(W.tsum,{autoAlpha:1,duration:.3},4.8);inn(tl,W.trows[2],5.0);inn(tl,W.trows[3],5.8);inn(tl,W.n4a,6.6);inn(tl,W.n4b,7.0);inn(tl,W.n4c,7.4)},
tl=>{out(tl,[W.fIn,W.fAt,W.fPl,W.fNm,W.fOut,W.fa,W.byp,W.bypL,W.thd,W.trows,W.tsum,W.n4a,W.n4b,W.n4c].flat(),0,.4);
W.rowEV.forEach((g,i)=>inn(tl,g,.6+i*.05,{x:cx(i)-31,y0:74}));W.blk.forEach((b,i)=>inn(tl,b,1.0+i*.3));W.bA.forEach((a,i)=>inn(tl,a,1.2+i*.3));inn(tl,W.bdots,1.9);
travel(tl,W.pk,300,100,300,420,2.4,2.8);
W.rowOUT.forEach((g,i)=>inn(tl,g,5.0+i*.05,{x:cx(i)-31,y0:426}));inn(tl,W.cap5,5.6);inn(tl,W.n5a,6.2);inn(tl,W.n5b,6.7)},
tl=>{out(tl,[W.rowEV,W.blk,W.bA,W.bdots,W.rowOUT,W.cap5,W.n5a,W.n5b].flat(),0,.4);
inn(tl,W.pE,.7);inn(tl,W.pD,1.8);inn(tl,W.u1,3.2,{x:155,y0:410});inn(tl,W.u2,3.7,{x:445,y0:410});inn(tl,W.u3,4.8,{x:300,y0:470});inn(tl,W.u4,5.8);inn(tl,W.u5,6.1)},
tl=>{out(tl,[W.pE,W.pD,W.u1,W.u2,W.u3,W.u4,W.u5],0,.4);
W.rowEV.forEach((g,i)=>inn(tl,g,.6+i*.05,{x:cx(i)-31,y0:74}));inn(tl,W.s7a,1.0);inn(tl,W.tb2,1.4);inn(tl,W.s7b,2.0);W.rowO2.forEach((g,i)=>inn(tl,g,2.4+i*.05,{x:cx(i)-31,y0:208}));inn(tl,W.s7c,3.2);
tl.to(W.pan,{autoAlpha:1,duration:.5},3.6);W.bars.forEach((b,i)=>{const at=4.2+i*.4;tl.to(b.f,{attr:{width:270*b.v/40},duration:.6,ease:"power2.out"},at);count(tl,b.t,0,b.v,at,.6,v=>Math.round(v)+"%")});inn(tl,W.n7,6.8)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What does a model need in order to use a whole sentence?",h:"Tokens must share information",b:`<p>Our sentence is <b>"The king ate an orange because he was"</b>. To guess the next token, the model must know that <b>he</b> means the king.</p><p>But each token starts as its own list of numbers, and the word "he" alone does not say who it is.</p>`,k:"A model needs a way for tokens to share information."},
{t:"Black box",tag:"STEP 1",q:"What goes into the Transformer and what comes out?",h:"Tokens in, tokens out, same shape",b:`<p>The <b>Transformer</b> is the neural network design behind LLMs. It takes the 8 token vectors (each a list of numbers, as in the Embedding lesson) and returns 8 vectors of the same shape.</p><p>From the last vector, the model scores every possible next token.</p>`,k:"Same shape in and out. Inside, a repeated block does the work.",f:"We use 4 numbers per token so you can see them. Real models use thousands."},
{t:"Attention",tag:"STEP 2",q:"How does he learn about the king?",h:"Attention: tokens look at other tokens",b:`<p><b>Attention</b> lets each token take information from other tokens. Here <b>he</b> takes 60% from king and 25% from orange, and keeps 15% of itself.</p><p>The vector for he changes and now carries king. Every token does this at the same time.</p>`,k:"Attention is where tokens share information.",f:"Percentages and vectors are made-up examples. The Attention lesson shows how real weights are found."},
{t:"Feed-forward",tag:"STEP 3",q:"What happens to each token after it has gathered information?",h:"Feed-forward: each token is processed alone",b:`<p>Next comes a <b>feed-forward network</b>, a small network that works on one token at a time. The same network is applied to every token.</p><p>Attention lets tokens talk. Feed-forward lets each token work on what it has gathered.</p>`,k:"A block = attention (share), then feed-forward (process).",f:"The numbers here are made up. The feed-forward network is a small learned function, not a fixed formula."},
{t:"Shortcut + normalise",tag:"STEP 4",q:"How can many blocks be stacked without breaking training?",h:"A shortcut and a normalise step",b:`<p>Each part adds its result to its input, a <b>residual connection</b> (a shortcut). Then <b>normalising</b> rescales the numbers so they stay in a steady range.</p><p>The table shows it for he: the sum keeps the old numbers, and normalising rescales the new ones.</p>`,k:"Shortcut: keep what you had. Normalise: keep numbers steady.",f:"The sum and the rescaled numbers are computed from the example vectors. Real blocks differ in details, such as where the normalise sits."},
{t:"Stack",tag:"STEP 5",q:"How does one block become a whole model?",h:"Stack blocks on top of each other",b:`<p>A block takes 8 vectors and returns 8 vectors, so the output of one block can be the input of the next.</p><p>The Transformer is many identical blocks in a row, each with its own learned numbers. Each block refines every token a little more.</p>`,k:"A Transformer is one block design, repeated.",f:"The original paper stacked 6 blocks. Large models today stack dozens."},
{t:"Encoder vs decoder",tag:"STEP 6",q:"Which tokens may a token look at?",h:"Encoder reads, decoder writes",b:`<p>An <b>encoder</b> lets every token look at every token, which suits reading a whole input. A <b>decoder</b> lets a token look only at itself and the tokens before it, which suits writing one token at a time.</p><p>Most LLMs today use only the decoder.</p>`,k:"A decoder never looks ahead, because later tokens do not exist yet.",f:"The original paper used both parts for translation. Many models use only an encoder or only a decoder."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how does the model finish our sentence?",h:"From 8 tokens to a next-token guess",b:`<p>The 8 tokens go through the stack. In every block, attention lets <b>he</b> pick up <b>king</b>, and feed-forward processes each token.</p><p>The last vector scores every possible next token. Here "hungry" scores highest.</p>`,k:"Tokens in, blocks of attention and feed-forward, scores for the next token out.",f:"The scores are examples, not output of a real model."}];
const LEARN=["What goes in and what comes out","What attention does in a block","What the feed-forward network does","Why blocks have a shortcut and normalise","How blocks are stacked","Encoder versus decoder","How the stack ends in a next-token guess"];
const LMAP=[0,1,2,3,4,5,6,7];
const MQ=[["Attention shares information between tokens, and feed-forward processes each token alone",1,"Right. Each block does both, one after the other."],["Attention processes each token alone and feed-forward shares information",0,"No, it is the other way round."],["Both only copy the input to the output",0,"No. Both change the vectors; the shortcut is what keeps the input."]];
