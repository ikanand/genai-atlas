/* Running example: "My favorite fruit is" at temperature 2 (flat chances). Scores are example numbers; every percentage is computed from them. */
const TOK=["apple","banana","orange","mango","grape","kiwi","cloud","seven"];
const LG=[4,3.2,2.9,2.1,1.5,.8,-.6,-1.2];
const COL=["#3f7a22","#1d4ed8","#b45309","#7c3aed","#be185d","#0e7490","#6f6961","#6f6961"];
const GREY="#cfc7ba";
const sm=T=>{const m=Math.max(...LG);const e=LG.map(v=>Math.exp((v-m)/T));const s=e.reduce((a,b)=>a+b);return e.map(v=>v/s)};
const cumul=p=>{let c=0;return p.map(x=>c+=x)};
const keepN=(p,tp)=>{const c=cumul(p);for(let i=0;i<c.length;i++)if(c[i]>=tp-1e-9)return i+1;return p.length};
const rng=s=>()=>(s=(s*1664525+1013904223)%4294967296)/4294967296;
const draws=(p,n,seed)=>{const r=rng(seed);return Array.from({length:n},()=>{let u=r(),c=0;for(let i=0;i<p.length;i++){c+=p[i];if(u<c)return i}return p.length-1})};
const pc=(x,d=1)=>(x*100).toFixed(d)+"%";
const P=sm(2),P05=sm(.5),P1=sm(1),CUM=cumul(P);
const TP=.9,K=keepN(P,TP),SUM=CUM[K-1];
const PN=P.map((x,i)=>i<K?x/SUM:0);
const DR=draws(PN,10,3);
const TAIL=P[6]+P[7],ODD20=1-Math.pow(1-TAIL,20),ODD20N=0;
const CT=["Paris","Lyon","the","a","Marseille","Nice"],CP=[.94,.03,.01,.01,.005,.005],CK=keepN(CP,TP);
const CC=["#3f7a22","#1d4ed8","#b45309","#7c3aed","#be185d","#0e7490"];
let render,setDraws;
/* small bar chart: bars coloured when kept, grey when dropped */
function mini(g,x,cw,probs,keep,base,scale,bw,gap,cols,lab){const n=probs.length,tot=n*bw+(n-1)*gap,x0=x+(cw-tot)/2;
probs.forEach((v,i)=>{const h=Math.max(1.5,v*scale);mk("rect",{x:x0+i*(bw+gap),y:base-h,width:bw,height:h,fill:i<keep?cols[i]:GREY,stroke:EDGE,"stroke-width":1},g);if(lab&&i===0)txt(g,x0+bw/2,base-h-6,pc(v,0),{fs:12.5,wt:700,a:"middle"})});
mk("line",{x1:x+8,y1:base+1,x2:x+cw-8,y2:base+1,stroke:EDGE,"stroke-width":1.5},g)}
function buildWorld(){resetWorld();
W.prompt=pill(svg,"My favorite fruit is",{fs:15,icon:"message-square",fill:AMBER,stroke:"#b4561c"});S(W.prompt,{x:300,y:40});
/* main chart */
W.pan=panel(svg,30,70,540,350,"Tokens, most likely first (T = 2)","bar-chart-3");
W.tp=pill(W.pan,"top_p = 0.9",{fs:13,w:84,fill:AMBER,stroke:"#b4561c"});S(W.tp,{x:496,y:89});
const base=330,cx=i=>75+i*65;
W.cols=TOK.map((t,i)=>{const g=mk("g",{},W.pan);const r=mk("rect",{x:cx(i)-22,y:base,width:44,height:0,fill:COL[i],stroke:EDGE,"stroke-width":1.5},g);const v=txt(g,cx(i),base-6,"0%",{fs:12.5,wt:700,a:"middle"});txt(g,cx(i),352,t,{fs:12,wt:700,a:"middle",fill:COL[i]});return{g,r,v}});
mk("line",{x1:44,y1:base+1,x2:556,y2:base+1,stroke:EDGE,"stroke-width":1.5},W.pan);
W.cum=TOK.map((t,i)=>{const g=pill(W.pan,"0%",{fs:12,w:30,fill:GREENBG,stroke:GOOD});S(g,{x:cx(i),y:380});return g});
W.cumL=txt(W.pan,300,408,"running total of the chances, from the left",{fs:12,fill:MUTE,a:"middle"});
W.tailBox=mk("rect",{x:cx(6)-30,y:112,width:cx(7)-cx(6)+60,height:250,rx:10,fill:"#f6d4d0",stroke:BAD,"stroke-width":1.8,"stroke-dasharray":"6 4",opacity:.55},W.pan);W.pan.insertBefore(W.tailBox,W.cols[0].g);
W.nuc=mk("rect",{x:cx(0)-30,y:112,width:cx(K-1)-cx(0)+60,height:290,rx:12,fill:"none",stroke:GOOD,"stroke-width":2.4,"stroke-dasharray":"8 5"},W.pan);
W.nucL=pill(W.pan,"the nucleus: "+K+" tokens kept",{fs:12.5,fill:GREENBG,stroke:GOOD});S(W.nucL,{x:cx(1)+80,y:127});
render=v=>{W.cols.forEach((c,i)=>{const kept=i<K;const p=kept?P[i]*(1+(1/SUM-1)*v):P[i]*(1-v);const h=Math.max(1.5,p*600);c.r.setAttribute("y",base-h);c.r.setAttribute("height",h);c.v.setAttribute("y",base-h-6);c.v.textContent=pc(p)})};render(0);
/* step 0 extras */
W.odd=pill(svg,"My favorite fruit is cloud",{fs:14,icon:"x",fill:"#f6d4d0",stroke:BAD,ic:BAD});S(W.odd,{x:300,y:466});
W.oddT=txt(svg,300,500,"cloud + seven: "+pc(TAIL)+" per pick. Chance of at least one odd pick",{fs:12.5,fill:MUTE,a:"middle"});
W.oddT2=txt(svg,300,520,"in 20 tries: "+pc(ODD20,0)+" (computed)",{fs:12.5,fill:MUTE,a:"middle"});
/* picks */
W.dg=mk("g",{},svg);txt(W.dg,300,0,"ten picks from the kept tokens (example run)",{fs:12.5,fill:MUTE,a:"middle",wt:600});
W.ch=[];for(let i=0;i<10;i++){const g=pill(W.dg,"banana",{fs:12.5,w:60});S(g,{x:100+(i%5)*100,y:27+Math.floor(i/5)*36});W.ch.push(g)}
W.ch.forEach((g,i)=>{const k=DR[i];g.firstChild.setAttribute("stroke",COL[k]);g.lastChild.setAttribute("fill",COL[k]);g.lastChild.textContent=TOK[k]});S(W.dg,{y:468});
/* step 3: confident vs unsure */
const card=(x,title,sub,probs,keep,cols,l1,l2)=>{const g=mk("g",{},svg);box(g,x,100,270,360);txt(g,x+135,128,title,{fs:16,wt:700,a:"middle"});const p=pill(g,sub,{fs:12.5,fill:GREENBG,stroke:GOOD});S(p,{x:x+135,y:156});mini(g,x,270,probs,keep,400,230,22,8,cols,true);txt(g,x+135,425,l1,{fs:12,fill:MUTE,a:"middle"});txt(g,x+135,443,l2,{fs:12,fill:MUTE,a:"middle"});return g};
W.c1=card(20,"Model unsure","keeps "+K+" of 8 tokens",P,K,COL,"apple banana orange mango","grape kiwi cloud seven");
W.c2=card(310,"Model confident","keeps "+CK+" of 6 tokens",CP,CK,CC,"Paris Lyon the a","Marseille Nice");
W.c3=pill(svg,"same top_p = 0.9 in both cases",{fs:13,fill:AMBER,stroke:"#b4561c"});S(W.c3,{x:300,y:510});
/* step 4: three cards */
const c4=(x,title,sub,probs,keep,l1,l2)=>{const g=mk("g",{},svg);box(g,x,100,180,350);txt(g,x+90,128,title,{fs:15,wt:700,a:"middle"});txt(g,x+90,150,sub,{fs:12.5,fill:MUTE,a:"middle"});mini(g,x,180,probs,keep,360,230,15,4,COL,false);txt(g,x+90,392,l1,{fs:12.5,a:"middle",wt:600});txt(g,x+90,412,l2,{fs:12.5,a:"middle",wt:600});return g};
const K1=keepN(P1,TP);
W.d=[c4(20,"Temperature only","T = 0.5, p = 1.0",P05,8,"reshapes","every chance"),c4(210,"top_p only","T = 1.0, p = 0.9",P1,K1,"cuts the tail,","chances stay"),c4(400,"Both together","T = 2.0, p = 0.9",P,K,"they combine","in one pick")];
W.dL=txt(svg,300,478,"bars left to right: apple banana orange mango grape kiwi cloud seven",{fs:12,fill:MUTE,a:"middle"});
W.dP=pill(svg,"many providers advise changing one, not both",{fs:13,fill:PAPER});S(W.dP,{x:300,y:520});
/* step 5: rows */
W.tab=panel(svg,30,80,540,360,"How many tokens stay (T = 2)","filter");
const PS=[.5,.8,.9,.95,1];
W.pr=PS.map((tp,r)=>{const y=150+r*56,k=keepN(P,tp);const g=mk("g",{},W.tab);txt(g,48,y+6,"top_p "+tp.toFixed(2).replace(/0$/,""),{fs:14,wt:700});
TOK.forEach((t,i)=>{mk("rect",{x:176+i*36,y:y-14,width:30,height:30,rx:6,fill:i<k?COL[i]:"#e8dfd2",stroke:EDGE,"stroke-width":1.4},g)});txt(g,552,y+6,"keeps "+k,{fs:14,wt:700,a:"end"});return g});
W.tabN=txt(W.tab,300,424,"1.00 keeps everything, so top_p is effectively off",{fs:12.5,fill:MUTE,a:"middle"});
W.tabL=txt(svg,300,470,"squares left to right: apple banana orange mango grape kiwi cloud seven",{fs:12,fill:MUTE,a:"middle"});
W.tabP=pill(svg,"values like 0.9 to 0.95 are common starting points",{fs:13,fill:AMBER,stroke:"#b4561c"});S(W.tabP,{x:300,y:510});
/* step 6 recap */
const rc=(x,title,big,col)=>{const g=mk("g",{},svg);box(g,x,100,270,200);txt(g,x+135,134,title,{fs:16,wt:700,a:"middle"});const b=txt(g,x+135,208,"0%",{fs:44,wt:700,a:"middle",fill:col});txt(g,x+135,246,"chance of at least one odd token",{fs:12.5,fill:MUTE,a:"middle"});txt(g,x+135,266,"in 20 tries (computed)",{fs:12.5,fill:MUTE,a:"middle"});g.big=b;return g};
W.r1=rc(20,"top_p = 1.0 (off)",0,BAD);W.r2=rc(310,"top_p = 0.9",0,GOOD);
const FL=["sort","add up to p","keep","rescale","pick"];let fx=48;W.fl=[];W.fa=[];
FL.forEach((t,i)=>{const g=pill(svg,t,{fs:13,fill:i===4?"#cfe5b4":PAPER,stroke:i===4?GOOD:EDGE});const w=g.pw;S(g,{x:fx+w/2,y:370});W.fl.push(g);const nx=fx+w;fx+=w+34;if(i<4)W.fa.push(arrow(svg,nx+3,370,nx+31,370,{sw:1.8}))});
W.fF=pill(svg,"same prompt, same scores: top_p removed the odd tail",{fs:13,fill:PAPER});S(W.fF,{x:300,y:440});
hid(W.prompt,W.pan,W.tailBox,W.nuc,W.nucL,W.tp,...W.cum,W.cumL,W.odd,W.oddT,W.oddT2,W.dg,W.c1,W.c2,W.c3,...W.d,W.dL,W.dP,W.tab,W.tabL,W.tabP,W.r1,W.r2,...W.fl,...W.fa,W.fF);
}
const STEPS=[
tl=>{inn(tl,W.prompt,.3,{x:300,y0:40});tl.to(W.pan,{autoAlpha:1,duration:.5},.8);
W.cols.forEach((c,i)=>{const h=P[i]*600;tl.fromTo(c.r,{attr:{y:330,height:0}},{attr:{y:330-h,height:h},duration:.6,ease:"power2.out"},1.2+i*.12);tl.fromTo(c.v,{attr:{y:324}},{attr:{y:330-h-6},duration:.6,ease:"power2.out"},1.2+i*.12);count(tl,c.v,0,P[i]*100,1.2+i*.12,.6,v=>v.toFixed(1)+"%")});
tl.to(W.tailBox,{autoAlpha:.55,duration:.5},3);inn(tl,W.odd,3.8,{x:300,y0:466});inn(tl,W.oddT,4.8);inn(tl,W.oddT2,5.2)},
tl=>{out(tl,[W.odd,W.oddT,W.oddT2,W.tailBox],0,.4);tl.to(W.tp,{autoAlpha:1,duration:.4},.5);tl.to(W.cumL,{autoAlpha:1,duration:.4},.7);
for(let i=0;i<K;i++){const at=1.2+i*.8;tl.fromTo(W.cum[i],{autoAlpha:0},{autoAlpha:1,duration:.3},at);const t=W.cum[i].lastChild;count(tl,t,0,CUM[i]*100,at,.6,v=>Math.round(v)+"%")}
const e=1.2+K*.8+.3;draw(tl,W.nuc,e,.8);inn(tl,W.nucL,e+.6,{x:cx1(),y0:127});
tl.to(W.cols.slice(K).map(c=>c.g),{opacity:.35,duration:.5},e+.8)},
tl=>{out(tl,W.cum,0,.4);out(tl,W.cumL,0,.4);const o={v:0};tl.fromTo(o,{v:0},{v:1,duration:1.6,ease:"power2.inOut",onUpdate:()=>render(o.v)},.8);
tl.fromTo(W.dg,{autoAlpha:0,y:468},{autoAlpha:1,y:468,duration:.4},2.8);W.ch.forEach((g,i)=>tl.fromTo(g,{autoAlpha:0},{autoAlpha:1,duration:.2},3.1+i*.15))},
tl=>{out(tl,[W.pan,W.nuc,W.nucL,W.dg,W.prompt],0,.4);inn(tl,W.c1,.7);inn(tl,W.c2,2.2);inn(tl,W.c3,4.2,{x:300,y0:510})},
tl=>{out(tl,[W.c1,W.c2,W.c3],0,.4);W.d.forEach((g,i)=>inn(tl,g,.7+i*.9));inn(tl,W.dL,3.6);inn(tl,W.dP,4.6,{x:300,y0:520})},
tl=>{out(tl,[...W.d,W.dL,W.dP],0,.4);tl.to(W.tab,{autoAlpha:1,duration:.5},.6);W.pr.forEach((g,i)=>tl.fromTo(g,{autoAlpha:0},{autoAlpha:1,duration:.4},1.2+i*.7));inn(tl,W.tabL,5);inn(tl,W.tabP,5.8,{x:300,y0:510})},
tl=>{out(tl,[W.tab,W.tabL,W.tabP],0,.4);inn(tl,W.r1,.7);count(tl,W.r1.big,0,ODD20*100,1.2,1.2,v=>Math.round(v)+"%");inn(tl,W.r2,2.4);count(tl,W.r2.big,0,ODD20N,2.9,.6,v=>Math.round(v)+"%");
W.fl.forEach((g,i)=>{const x=g.pw;tl.fromTo(g,{autoAlpha:0},{autoAlpha:1,duration:.4},4.6+i*.5)});W.fa.forEach((a,i)=>tl.to(a,{autoAlpha:1,duration:.3},4.9+i*.5));inn(tl,W.fF,7.4,{x:300,y0:440})}
];
function cx1(){return 75+65+80}
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Can we keep variety without odd tokens?",h:"A flat spread lets odd tokens in",b:`<p>With a high temperature (covered in Temperature) the chances flatten. Here at T = 2, "cloud" and "seven" get ${pc(TAIL)} together on every pick.</p><p>That sounds small, but "My favorite fruit is cloud" is a miss, and it adds up over many tries.</p>`,k:"A flat spread gives variety, but the unlikely tail can spoil an answer.",f:"Example scores for 8 tokens; a real vocabulary has about 100,000, so the tail is much bigger."},
{t:"Add up",tag:"STEP 1",q:"How do we cut the tail?",h:"Add up chances from the top",b:`<p>Sort the tokens from most to least likely, then add their chances from the left until the total reaches <b>p</b>. With p = 0.9, that happens at ${K} tokens: ${pc(SUM)}.</p><p>These ${K} tokens are the <b>nucleus</b>. The rest are dropped.</p>`,k:"top_p keeps the smallest set of top tokens whose chances add up to p.",f:"This is why it is also called nucleus sampling."},
{t:"Rescale",tag:"STEP 2",q:"What do the kept tokens' chances add up to?",h:"Rescale and pick",b:`<p>The ${K} kept tokens add up to ${pc(SUM)}, not 100%. So each one is scaled up to fill the gap: apple goes from ${pc(P[0])} to ${pc(PN[0])}.</p><p>Now the model picks only from these. "cloud" and "seven" can no longer appear.</p>`,k:"Drop the tail, rescale the rest to 100%, then sample.",f:"The ten picks are drawn at random from the rescaled chances."},
{t:"Adapts",tag:"STEP 3",q:"Does it always keep the same number of tokens?",h:"It adapts to the model's confidence",b:`<p>No. When the model is unsure, p = 0.9 keeps ${K} of 8 tokens. When it is confident, the first token alone already has ${pc(CP[0],0)}, so only ${CK} is kept.</p><p>The number of kept tokens changes with every pick.</p>`,k:"top_p keeps many tokens when unsure and few when confident.",f:"The confident case uses made-up example chances."},
{t:"vs temperature",tag:"STEP 4",q:"How is this different from temperature?",h:"Temperature reshapes, top_p cuts",b:`<p>Temperature changes the chance of <b>every</b> token. top_p removes tail tokens and leaves the others' chances in the same proportions.</p><p>You can use both, but many providers advise changing only one of them.</p>`,k:"Temperature changes the shape; top_p changes which tokens are allowed.",f:"Check your provider's documentation for its advice and defaults."},
{t:"Values",tag:"STEP 5",q:"Which p do I choose?",h:"Typical values",b:`<p>A lower p keeps fewer tokens and gives safer answers. At p = 1.0 nothing is cut, so top_p is off.</p><p>Values around 0.9 to 0.95 are a common starting point. Test on your own task before changing it.</p>`,k:"Lower p means safer and more repeatable; 1.0 means no cut.",f:"The counts shown are for this example only; the same p keeps different numbers of tokens on other prompts."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"Did top_p fix the odd tokens?",h:"The odd tail is gone",b:`<p>Without top_p, ${pc(ODD20,0)} of 20 tries would include an odd token. With p = 0.9, the number is 0%, because those tokens were removed.</p><p>The steps: sort, add up to p, keep, rescale, pick.</p>`,k:"top_p trims unlikely tokens, so variety stays and the odd ones go.",f:"Assumes each try faces the same chances, which simplifies a real answer."}];
const LEARN=["The odd-token problem","Adding up to p","Rescaling and picking","Adapting to confidence","Choosing p"];
const LMAP=[0,1,2,3,3,4,5];
const MQ=[["It keeps the k most likely tokens, always the same number",0,"No, that is top_k. top_p keeps tokens until their chances add up to p."],["It keeps the smallest set of top tokens whose chances add up to p",1,"Right. The set grows when the model is unsure and shrinks when it is confident."],["It divides all scores by a number, like temperature does",0,"No. That is temperature. top_p removes tokens and rescales the rest."]];
