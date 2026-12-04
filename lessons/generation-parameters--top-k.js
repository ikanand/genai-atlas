let GS=[];
const kids=g=>Array.from(g.children);
const mkG=p=>mk("g",{},p||svg);
const DK={fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"};
const BADP={fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD};
const GOODP={fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD};
const BLUEP={fill:"#dbe7ff",stroke:"#1d4ed8",tc:"#1e3a8a",ic:"#1d4ed8"};
const AMBP={fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:"#b4561c"};
const P=(g,text,x,y,o)=>{const p=pill(g,text,o);S(p,{x,y});return p};
function lane(g,x,top,bot,name,icon,o){mk("line",{x1:x,y1:top+16,x2:x,y2:bot,stroke:EDGE,"stroke-width":1.5,"stroke-dasharray":"5 5"},g);return P(g,name,x,top,{fs:14,icon,...o})}
function msg(g,x1,x2,y,label,o={}){const m=mkG(g);arrow(m,x1,y,x2,y,{stroke:o.stroke});txt(m,(x1+x2)/2,y-8,label,{fs:o.fs||13,fill:o.fill||TXT,a:"middle",wt:600});if(o.sub)txt(m,(x1+x2)/2,y+17,o.sub,{fs:12,fill:MUTE,a:"middle"});return m}
function note(g,x,y,lines,o={}){const m=mkG(g);lines.forEach((s,i)=>txt(m,x,y+i*(o.lh||20),s,{fs:o.fs||13.5,fill:o.fill||MUTE,a:o.a||"middle",wt:o.wt||500}));return m}
function card(g,x,y,w,h,o={}){const m=mkG(g);box(m,x,y,w,h,{fill:o.fill||PAPER,flat:o.flat});return m}
/* horizontal bars: items [label,value,color,text] ; value 0..1 */
function bars(g,x,y,w,items,o={}){const lw=o.lw||110,bw=w-lw-70,gap=o.gap||30;items.forEach((it,i)=>{const yy=y+i*gap;txt(g,x,yy+5,it[0],{fs:o.fs||13.5,wt:700,fill:it[2]||TXT});mk("rect",{x:x+lw,y:yy-8,width:bw,height:16,rx:5,fill:"#e8dfd2"},g);mk("rect",{x:x+lw,y:yy-8,width:Math.max(2,bw*it[1]),height:16,rx:5,fill:it[2]||BLUE},g);txt(g,x+w,yy+5,it[3],{fs:o.fs||13.5,wt:700,a:"end"})})}
/* Running example: "My favorite fruit is" at temperature 2 (flat chances). Scores are example numbers; every percentage is computed from them. */
const PL=(g,t,x,y,o)=>{const p=pill(g,t,o);S(p,{x,y});return p};
const TOK=["apple","banana","orange","mango","grape","kiwi","cloud","seven"];
const LG=[4,3.2,2.9,2.1,1.5,.8,-.6,-1.2];
const COL=["#3f7a22","#1d4ed8","#b45309","#7c3aed","#be185d","#0e7490","#6f6961","#6f6961"];
const sm=(T,L=LG)=>{const m=Math.max(...L);const e=L.map(v=>Math.exp((v-m)/T));const s=e.reduce((a,b)=>a+b);return e.map(v=>v/s)};
const pc=(x,d=1)=>(x*100).toFixed(d)+"%";
const PR=sm(2),K=3;
const SUMK=PR.slice(0,K).reduce((a,b)=>a+b);
const tailAfter=k=>PR.slice(k).reduce((a,b)=>a+b,0);
const keepP=(p,tp)=>{let c=0;for(let i=0;i<p.length;i++){c+=p[i];if(c>=tp-1e-9)return i+1}return p.length};
const CP=[.94,.03,.01,.01,.005,.005],CT=["Paris","Lyon","the","a","Marseille","Nice"];
const P0=PR.map(v=>v);
function colsChart(g,x,w,probs,keep,base,scale,cols){const n=probs.length,bw=Math.min(40,(w-20)/n-8),step=(w-bw)/(n-1||1);probs.forEach((v,i)=>{const h=Math.max(2,v*scale);mk("rect",{x:x+i*step,y:base-h,width:bw,height:h,fill:i<keep?cols[i]:"#cfc7ba",stroke:EDGE,"stroke-width":1.2},g);txt(g,x+i*step+bw/2,base-h-6,pc(v,0),{fs:12,wt:700,a:"middle"})});mk("line",{x1:x-6,y1:base+1,x2:x+w+6,y2:base+1,stroke:EDGE,"stroke-width":1.5},g)}
let KNOB;
function buildWorld(){resetWorld();GS=[];
/* 0 problem */
let g=mkG();GS.push(g);
PL(g,"My favorite fruit is",300,40);
let c=card(g,30,70,540,300);txt(c,48,98,"Chance of each next token at temperature 2",{fs:14,wt:700});
bars(g,48,138,510,TOK.map((t,i)=>[t,PR[i]/PR[0],COL[i],pc(PR[i])]),{lw:80,gap:28});
PL(g,"My favorite fruit is cloud",300,410,{icon:"x",...BADP});
note(g,300,450,["cloud and seven together: "+pc(tailAfter(6))+" of each pick (computed).","A flat spread lets odd tokens through."],{fs:13.5});
/* 1 keep k */
g=mkG();GS.push(g);
c=card(g,30,40,540,330);txt(c,48,68,"Sorted by chance, most likely first",{fs:14,wt:700});
bars(g,48,108,510,TOK.map((t,i)=>[t,PR[i]/PR[0],i<K?COL[i]:"#cfc7ba",pc(PR[i])]),{lw:80,gap:28});
mk("rect",{x:38,y:92,width:524,height:K*28+12,rx:10,fill:"none",stroke:GOOD,"stroke-width":2.4,"stroke-dasharray":"8 5"},g);
PL(g,"top_k = "+K,486,76,{...AMBP,w:80});
PL(g,"keep the top "+K+", drop the other "+(8-K),300,400,{fs:14,icon:"scissors",...GOODP});
note(g,300,448,["The rest are ignored, however large their score."],{fs:13.5});
/* 2 renormalise */
g=mkG();GS.push(g);
c=card(g,30,40,540,300);txt(c,48,68,"The kept chances no longer add up to 100%",{fs:14,wt:700});
[["token",48,"start"],["before",300,"end"],["after rescale",540,"end"]].forEach(([s,x,a])=>txt(g,x,100,s,{fs:12.5,fill:MUTE,wt:600,a}));
for(let i=0;i<K;i++){const y=138+i*44;txt(g,48,y,TOK[i],{fs:15,wt:700,fill:COL[i]});txt(g,300,y,pc(PR[i]),{fs:15,a:"end"});txt(g,540,y,pc(PR[i]/SUMK),{fs:15,a:"end",wt:700,fill:GOOD})}
mk("line",{x1:44,y1:262,x2:556,y2:262,stroke:EDGE,"stroke-width":1},g);
txt(g,48,290,"total",{fs:14,wt:700});txt(g,300,290,pc(SUMK),{fs:14,wt:700,a:"end"});txt(g,540,290,"100%",{fs:14,wt:700,a:"end",fill:GOOD});
note(g,300,390,["Each kept chance is divided by the kept total ("+pc(SUMK)+"),","so the picks stay a fair draw among the kept tokens."],{fs:13.5});
/* 3 choosing k */
g=mkG();GS.push(g);
c=card(g,30,40,540,330);txt(c,48,68,"How k changes the pick (T = 2, example scores)",{fs:14,wt:700});
[["k",48],["tokens kept",120],["odd chance after cut",540]].forEach(([s,x],i)=>txt(g,x,104,s,{fs:12.5,fill:MUTE,wt:600,a:i==2?"end":"start"}));
[[1,"greedy: always apple"],[3,"a small shortlist"],[5,"a wider shortlist"],[8,"all tokens: top_k does nothing"]].forEach(([k,d],r)=>{const y=140+r*58;txt(g,48,y,String(k),{fs:18,wt:700});
for(let i=0;i<8;i++)mk("rect",{x:120+i*24,y:y-16,width:19,height:24,rx:5,fill:i<k?COL[i]:"#e8dfd2",stroke:EDGE,"stroke-width":1.2},g);
const kept=PR.slice(0,k).reduce((a,b)=>a+b),odd=(PR[6]+PR[7])*(k>=7?1:0)/kept;
txt(g,540,y,k>=7?pc(odd):"0.0%",{fs:15,wt:700,a:"end",fill:k>=7?BAD:GOOD});txt(g,120,y+22,d,{fs:12,fill:MUTE})});
note(g,300,410,["Small k is safe but repeats. Large k varies more.","Left to right: apple banana orange mango grape kiwi cloud seven."],{fs:13});
/* 4 provider support */
g=mkG();GS.push(g);
c=card(g,30,40,540,250);txt(c,48,68,"top_k is not in every API",{fs:15,wt:700});
[["Some hosted APIs have a top_k field","circle-check",GOODP,112],["Some do not offer it at all","x",BADP,166],["Open-source servers often have it","server",BLUEP,220]].forEach(([s,ic,o,y])=>PL(g,s,300,y,{fs:14,icon:ic,...o,w:420}));
note(g,300,330,["Check your provider's request reference.","If the field is missing or ignored, use temperature","and top_p to control variety instead."],{fs:14});
note(g,300,420,["This changes over time, so verify in the current docs."],{fs:13});
/* 5 vs top_p */
g=mkG();GS.push(g);
const KP=keepP(PR,.9),KC=keepP(CP,.9);
[[20,"Model unsure",PR,TOK,COL,KP],[310,"Model confident",CP,CT,["#3f7a22","#1d4ed8","#b45309","#7c3aed","#be185d","#0e7490"],KC]].forEach(([x,title,pr,names,cols,kp])=>{const c2=card(g,x,40,270,330);txt(c2,x+135,68,title,{fs:15,wt:700,a:"middle"});colsChart(g,x+18,234,pr.slice(0,6),pr.length?Math.min(6,K):0,230,150,cols);
PL(g,"top_k = "+K+" keeps "+K,x+135,262,{fs:12.5,...AMBP,w:132});PL(g,"top_p = 0.9 keeps "+Math.min(kp,6),x+135,298,{fs:12.5,...GOODP,w:150});
txt(g,x+135,340,names.slice(0,6).map(s=>s.slice(0,5)).join(" "),{fs:11,fill:MUTE,a:"middle"})});
note(g,300,410,["top_k always keeps the same count. top_p keeps as many","as it takes to reach its share, so it adapts."],{fs:13.5});
note(g,300,462,["Left chart: the first 6 of 8 tokens, tail not drawn."],{fs:12.5});
/* 6 solved */
g=mkG();GS.push(g);
PL(g,"My favorite fruit is",300,40,{});
c=card(g,30,70,540,190);txt(c,48,98,"top_k = "+K+": ten picks can only be one of three fruits",{fs:14,wt:700});
for(let i=0;i<10;i++){const k=[0,1,0,2,0,1,0,0,2,1][i];PL(g,TOK[k],100+(i%5)*100,150+Math.floor(i/5)*44,{fs:12.5,w:60,stroke:COL[k],tc:COL[k]})}
txt(g,300,246,"(example run, drawn from the rescaled chances)",{fs:12,fill:MUTE,a:"middle"});
PL(g,"cloud and seven can no longer appear",300,300,{fs:14,icon:"circle-check",...GOODP});
note(g,300,350,["The flat spread is now trimmed to a short list.","Matching settings to jobs: Choosing settings by task."],{fs:13.5});
hid(GS.flatMap(kids));
}
const NSTEP=7;
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"How do we stop odd tokens in a flat spread?",h:"A flat spread lets odd tokens in",b:`<p>With a high <b>temperature</b>, the chances spread out. After "My favorite fruit is", even "cloud" and "seven" get a share: ${pc(tailAfter(6))} together.</p><p>We want variety between fruits but never "cloud".</p>`,k:"A flat spread has a tail of odd tokens.",f:"Example scores for 8 tokens. Real models score about 100,000."},
{t:"Keep k",tag:"STEP 1",q:"How do we cut the tail?",h:"Keep only the k most likely",b:`<p><b>top_k</b> is a setting: sort the tokens from most to least likely and keep only the first <b>k</b>. Here k = ${K}.</p><p>apple, banana and orange stay. The other five are ignored.</p>`,k:"top_k keeps a fixed number of tokens.",f:"The percentages are computed from the example scores."},
{t:"Rescale",tag:"STEP 2",q:"Do the chances still add up?",h:"The kept chances are rescaled",b:`<p>The three kept chances add up to ${pc(SUMK)}, not 100%. So each is divided by ${pc(SUMK)}.</p><p>Apple goes from ${pc(PR[0])} to ${pc(PR[0]/SUMK)}. Then the model picks one of the three at random by those chances.</p>`,k:"After the cut, the kept chances add up to 100% again."},
{t:"Choosing k",tag:"STEP 3",q:"Which k should we use?",h:"Small k is safe, large k varies",b:`<p>k = 1 always picks the top token, which is greedy. k = 8 keeps everything, so it does nothing here.</p><p>Only a large k lets the odd tail back in. A small k repeats more.</p>`,k:"k trades safety against variety.",f:"The best k depends on the model and task; values here are examples."},
{t:"Support",tag:"STEP 4",q:"Can I set top_k everywhere?",h:"Not every provider offers it",b:`<p>Some hosted APIs have a <b>top_k</b> field. Some do not, and open-source servers often do.</p><p>If yours does not, use temperature and top_p instead.</p>`,k:"Check your provider before you rely on top_k.",f:"API features change; this lesson does not name a version. Verify in the current provider documentation."},
{t:"top_k vs top_p",tag:"STEP 5",q:"How is this different from top_p?",h:"top_k counts; top_p adapts",b:`<p>top_k keeps a fixed count whatever the model thinks. When the model is sure (Paris 94%), k = ${K} still keeps three tokens.</p><p>top_p, from the earlier lesson, keeps just enough tokens to reach its share, so it adapts to how sure the model is.</p>`,k:"top_k is a fixed count; top_p follows the chances.",f:"Paris, Lyon and the rest are an example distribution for \"The capital of France is\"."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So did the odd tokens go away?",h:"Only the short list is left",b:`<p>With k = ${K} at temperature 2, every pick is apple, banana or orange. Cloud and seven can no longer appear.</p><p>We kept variety between fruits and removed the odd tail.</p>`,k:"top_k trims the tail with a fixed count."}];
const LEARN=["Why a flat spread is risky","What top_k keeps","How chances are rescaled","How k changes the pick","Which providers support it","top_k versus top_p"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["It keeps only the k most likely tokens and ignores the rest",1,"Right. Then the kept chances are rescaled."],["It changes the model's learned scores",0,"No. It only trims which tokens may be picked."],["It always keeps enough tokens to reach a share of the chances",0,"That describes top_p. top_k keeps a fixed count."]];
const STEPS=Array.from({length:NSTEP},(_,i)=>tl=>{if(i>0)out(tl,kids(GS[i-1]),0,.4);kids(GS[i]).forEach((k,j)=>tl.to(k,{autoAlpha:1,duration:.5},.5+j*.45));});
