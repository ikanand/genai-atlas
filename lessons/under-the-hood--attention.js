let ALL=[];const reg=(...e)=>{ALL.push(...e.flat());return e[0]};
const only=(tl,...keep)=>{const k=keep.flat();out(tl,ALL.filter(e=>!k.includes(e)),0,.4)};
const G=()=>reg(mk("g",{},svg));
const P=(t,x,y,o)=>{const g=pill(svg,t,o);S(g,{x,y});g._x=x;g._y=y;return reg(g)};
const T=(x,y,s,o)=>reg(txt(svg,x,y,s,o));
const note=(x,y,s,o)=>T(x,y,s,Object.assign({fs:13,fill:MUTE,a:"middle"},o||{}));
const pin=(tl,g,at)=>inn(tl,g,at,{x:g._x,y0:g._y});
const fade=(tl,e,at,d=.5)=>tl.to(e,{autoAlpha:1,duration:d},at);
const OK={fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD},NO={fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD};
const r2=v=>(Math.round(v*100+1e-9)/100).toFixed(2);
const cell=(g,x,y,w,h,v,col,txtv,fs)=>{mk("rect",{x,y,width:w,height:h,rx:5,fill:col||"#6aa5d6","fill-opacity":.1+.8*Math.min(1,v),stroke:EDGE,"stroke-width":1.3},g);if(txtv!==null)return txt(g,x+w/2,y+h/2+5,txtv===undefined?v.toFixed(1):txtv,{fs:fs||13,wt:700,a:"middle"})};
const strip=(g,x,y,vals,w,h,col,fmt)=>vals.map((v,i)=>cell(g,x+i*(w+3),y,w,h,v,col,(fmt||(a=>a.toFixed(1)))(v),12));
/* Running example: "The king ate an orange because he was". All numbers are made-up examples. */
const TK=["The","king","ate","an","orange","because","he","was"];
const EV=[[.2,.1,.1,.6],[.8,.2,.7,.1],[.1,.9,.2,.3],[.1,.1,.1,.5],[.2,.7,.9,.2],[.3,.4,.2,.8],[.5,.1,.3,.2],[.2,.5,.4,.4]];
const SCORE=[-3,4,-3,-3,3.1,-3,2.6,null];
const WT=(()=>{const e=SCORE.map(s=>s===null?0:Math.exp(s));const z=e.reduce((a,b)=>a+b,0);return e.map(v=>v/z)})();
const W3=[.60,.25,.15];const MIX=[0,1,2,3].map(k=>.6*EV[1][k]+.25*EV[4][k]+.15*EV[6][k]);
const RY=i=>100+i*50;
const tokpill=(g,i,x,hl)=>{const p=pill(g,TK[i],{fs:14,fill:hl?"#fff3d1":PAPER,stroke:hl?"#e0b052":EDGE});S(p,{x,y:RY(i)});return p};
function buildWorld(){resetWorld();ALL=[];
/* 0 problem */
W.l0=G();TK.forEach((t,i)=>tokpill(W.l0,i,120,i==6));
W.n0=G();box(W.n0,250,150,310,210,{});txt(W.n0,266,184,"the vector for he (example):",{fs:13,fill:MUTE,wt:600});strip(W.n0,266,198,EV[6],62,40,"#e0b052");txt(W.n0,266,276,"Nothing in these numbers says",{fs:14,wt:700});txt(W.n0,266,298,"that he means the king.",{fs:14,wt:700});txt(W.n0,266,334,"The other words are not in it.",{fs:13,fill:MUTE});
W.x0=P("he cannot see the other tokens",300,528,Object.assign({fs:15,icon:"x"},NO));
/* 1 qkv */
W.q1=G();
[["he","looks for a match",[[ "query","what am I looking for",[.9,.2,.8,.1],"#e0b052"],["key","what do I offer",[.3,.6,.2,.5],"#6aa5d6"],["value","what I hand over",EV[6],"#7fae6a"]]],["king","is looked at",[["query","what am I looking for",[.2,.7,.1,.6],"#e0b052"],["key","what do I offer",[.8,.1,.9,.2],"#6aa5d6"],["value","what I hand over",EV[1],"#7fae6a"]]]].forEach((c,ci)=>{const x=40+ci*270;panel(W.q1,x,50,250,330,c[0],ci?"crown":"user");txt(W.q1,x+236,75,c[1],{fs:11.5,fill:MUTE,a:"end"});c[2].forEach((r,i)=>{const y=110+i*88;txt(W.q1,x+16,y,r[0],{fs:16,wt:700});txt(W.q1,x+16,y+20,r[1],{fs:12,fill:MUTE});strip(W.q1,x+16,y+32,r[2],47,34,r[3])})});
W.q1p=P("the query of he is matched against the keys of the others",300,430,Object.assign({fs:13,icon:"search"},OK));
W.q1n=note(300,476,"Each is made from the token's own vector by learned grids of numbers.");W.q1n2=note(300,498,"Example numbers. The model learns how to make them in training.");
/* 2 weights */
W.w2=G();box(W.w2,30,60,540,420,{});txt(W.w2,250,92,"score",{fs:13,fill:MUTE,a:"middle",wt:700});txt(W.w2,490,92,"weight (softmax)",{fs:13,fill:MUTE,a:"middle",wt:700});
mk("line",{x1:250,y1:104,x2:250,y2:432,stroke:"#b8ad9b","stroke-width":1.4},W.w2);
W.w2s=[];W.w2w=[];W.w2k=[];
TK.forEach((t,i)=>{const y=116+i*40;const p=pill(W.w2,t,{fs:13,fill:i==6?"#fff3d1":PAPER,stroke:i==6?"#e0b052":EDGE});S(p,{x:72,y:y+11});
const gs=mk("g",{},W.w2);if(SCORE[i]===null){txt(gs,200,y+16,"masked",{fs:12,fill:MUTE,a:"middle",wt:600})}else{const s=SCORE[i];const bw=Math.abs(s)*24;mk("rect",{x:s>=0?250:250-bw,y:y,width:bw,height:22,rx:4,fill:s>=0?"#6aa5d6":"#c9bfae",stroke:EDGE,"stroke-width":1.3},gs);txt(gs,s>=0?250+bw+6:250-bw-6,y+16,s.toFixed(1),{fs:13,wt:700,a:s>=0?"start":"end"})}
W.w2s.push(gs);
const gw=mk("g",{},W.w2);mk("rect",{x:410,y:y,width:Math.max(1,WT[i]*120),height:22,rx:4,fill:"#7fae6a",stroke:EDGE,"stroke-width":1.3},gw);const tv=txt(gw,556,y+16,"0.00",{fs:14,wt:700,a:"end",fill:WT[i]>.1?GOOD:MUTE});W.w2w.push([gw,tv,WT[i]])});
W.w2p=P("softmax: weights are positive and add up to 1.00",300,520,Object.assign({fs:14,icon:"check"},OK));
/* 3 mix */
W.m3=G();panel(W.m3,40,50,520,400,"New he = weights x values, added up","combine");
[[W3[0],1,"king"],[W3[1],4,"orange"],[W3[2],6,"he"]].forEach((r,i)=>{const y=106+i*78;const p=pill(W.m3,r2(r[0]),{fs:16,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17"});S(p,{x:88,y:y+22});txt(W.m3,126,y+28,"x",{fs:15,fill:MUTE,wt:700});txt(W.m3,150,y+10,r[2],{fs:14,wt:700});strip(W.m3,150,y+18,EV[r[1]],70,38,"#7fae6a")});
mk("line",{x1:60,y1:344,x2:540,y2:344,stroke:EDGE,"stroke-width":2},W.m3);txt(W.m3,60,330,"added up",{fs:12,fill:MUTE,wt:600});
W.m3r=G();txt(W.m3r,150,376,"new he",{fs:14,wt:700,fill:GOOD});strip(W.m3r,150,384,MIX,70,38,"#e0b052",v=>r2(v));
W.m3p=P("he is now close to king",300,490,Object.assign({fs:15,icon:"check"},OK));
/* 4 heads */
W.h4=G();box(W.h4,40,50,520,400,{});txt(W.h4,300,80,"weights of he in three heads (example)",{fs:13,fill:MUTE,a:"middle",wt:700});
const HW=[[0,.60,0,0,.25,0,.15,0],[.05,.10,.45,.05,.05,.25,.05,0],[0,.05,.05,0,.10,.60,.20,0]];
["head 1","head 2","head 3"].forEach((h,j)=>txt(W.h4,300+j*100,112,h,{fs:13,wt:700,a:"middle"}));
TK.forEach((t,i)=>{const y=124+i*36;txt(W.h4,64,y+23,t,{fs:14,wt:700,fill:i==6?"#b45309":TXT});HW.forEach((h,j)=>cell(W.h4,300+j*100-40,y,80,30,h[i],"#6aa5d6",h[i]?r2(h[i]):"0",13))});
W.h4p=P("joined, then mixed into one vector",300,486,Object.assign({fs:15,icon:"combine"},OK));W.h4n=note(300,524,"Each head has its own query, key and value makers.");
/* 5 self vs cross */
W.s5=G();panel(W.s5,40,40,520,210,"Self-attention: inside one text","repeat");
{const xs=[110,190,265,340,430],ws=["The","king","ate","an","orange"];ws.forEach((w,i)=>{const p=pill(W.s5,w,{fs:14});S(p,{x:xs[i],y:200})});
[[4,1],[2,1],[4,3]].forEach(a=>{const x1=xs[a[0]],x2=xs[a[1]];mk("path",{d:`M${x1} 184 C ${x1} 120 ${x2} 120 ${x2} 184`,fill:"none",stroke:"#5c5248","stroke-width":2.2,"marker-end":"url(#ar)"},W.s5)})}
W.c5=G();panel(W.c5,40,274,520,236,"Cross-attention: one text looks at another","git-compare");
{txt(W.c5,60,322,"English text being read",{fs:12,fill:MUTE,wt:600});[["The",110],["king",190],["ate",270]].forEach(w=>{const p=pill(W.c5,w[0],{fs:14});S(p,{x:w[1],y:350})});
txt(W.c5,250,494,"French text being written",{fs:12,fill:MUTE,wt:600});[["Le",110],["roi",190]].forEach(w=>{const p=pill(W.c5,w[0],{fs:14,fill:"#fff3d1",stroke:"#e0b052"});S(p,{x:w[1],y:488})});
arrow(W.c5,190,468,190,372,{stroke:GOOD,sw:3});arrow(W.c5,110,468,110,372,{stroke:"#9b8f80",sw:2,dash:1});
txt(W.c5,290,410,"the French word roi",{fs:13,wt:700});txt(W.c5,290,430,"looks at the English word king",{fs:13,wt:700})}
W.s5n=note(300,540,"Chat models that only write text mainly use self-attention.");
/* 6 cost */
W.g6=G();
[[4,60,12],[8,150,12],[16,290,12]].forEach(g=>{const n=g[0],x0=g[1],c=g[2];const y0=270-n*c;for(let i=0;i<n;i++)for(let j=0;j<n;j++)mk("rect",{x:x0+j*c,y:y0+i*c,width:c-1.5,height:c-1.5,rx:2,fill:"#6aa5d6","fill-opacity":.55},W.g6);txt(W.g6,x0+n*c/2,292,n+" tokens",{fs:13,wt:700,a:"middle"});txt(W.g6,x0+n*c/2,312,n*n+" pairs",{fs:13,fill:MUTE,a:"middle"})});
txt(W.g6,300,48,"every token is scored against every token",{fs:13,fill:MUTE,a:"middle",wt:600});
W.t6=G();panel(W.t6,40,340,520,130,"Pairs to score (one head, one layer)","table");
[["1,000 tokens","1,000,000 pairs"],["100,000 tokens","10,000,000,000 pairs"]].forEach((r,i)=>{txt(W.t6,64,402+i*34,r[0],{fs:16,wt:700});txt(W.t6,536,402+i*34,r[1],{fs:16,wt:700,a:"end",fill:i?BAD:TXT})});
W.p6=P("double the length: four times the work",300,520,Object.assign({fs:15,icon:"x"},NO));
/* 7 solved */
W.a7=G();TK.forEach((t,i)=>tokpill(W.a7,i,110,i==6));
W.a7c=[[1,.60,8,"#2f6f1d",330],[4,.25,4.5,"#5a8f3f",250]].map(a=>{const y2=RY(a[0]),y1=RY(6);const d=`M172 ${y1} C ${a[4]} ${y1} ${a[4]} ${y2} 172 ${y2}`;const p=reg(mk("path",{d,fill:"none",stroke:a[3],"stroke-width":a[2],"stroke-linecap":"round","stroke-opacity":.85},svg));return p});
W.a7s=reg(mk("path",{d:`M165 ${RY(6)+10} C 215 ${RY(6)+44} 215 ${RY(6)-14} 165 ${RY(6)-8}`,fill:"none",stroke:"#8aa97a","stroke-width":3,"stroke-linecap":"round"},svg));
W.a7w=[P("0.60",282,RY(3)+6,Object.assign({fs:13},OK)),P("0.25",232,(RY(4)+RY(6))/2,Object.assign({fs:13},OK)),P("0.15",248,RY(6)+20,Object.assign({fs:13},OK))];
W.a7r=G();box(W.a7r,350,170,210,150,{});txt(W.a7r,366,198,"new vector for he",{fs:13,fill:MUTE,wt:600});strip(W.a7r,366,212,MIX,42,38,"#e0b052",v=>r2(v));txt(W.a7r,366,284,"close to king",{fs:14,wt:700,fill:GOOD});txt(W.a7r,366,304,"[0.80, 0.20, 0.70, 0.10]",{fs:11.5,fill:MUTE});
W.a7p=P("he now carries king",300,528,Object.assign({fs:15,icon:"check"},OK));
hid(ALL);
}
const STEPS=[
tl=>{only(tl,W.l0,W.n0,W.x0);tl.to(W.l0,{autoAlpha:1,duration:.6},.3);fade(tl,W.n0,2.0);pin(tl,W.x0,4.6)},
tl=>{only(tl,W.q1,W.q1p,W.q1n,W.q1n2);fade(tl,W.q1,.5);pin(tl,W.q1p,3.6);inn(tl,W.q1n,4.6);inn(tl,W.q1n2,5.2)},
tl=>{only(tl,W.w2,W.w2p);fade(tl,W.w2,.4);W.w2s.forEach((g,i)=>inn(tl,g,.8+i*.3));W.w2w.forEach((w,i)=>{inn(tl,w[0],4.2+i*.2);count(tl,w[1],0,w[2],4.2+i*.2,.7,v=>v.toFixed(2))});pin(tl,W.w2p,6.4)},
tl=>{only(tl,W.m3,W.m3r,W.m3p);fade(tl,W.m3,.5);fade(tl,W.m3r,3.6);pin(tl,W.m3p,5.0)},
tl=>{only(tl,W.h4,W.h4p,W.h4n);fade(tl,W.h4,.5);pin(tl,W.h4p,4.6);inn(tl,W.h4n,5.4)},
tl=>{only(tl,W.s5,W.c5,W.s5n);fade(tl,W.s5,.5);fade(tl,W.c5,3.4);inn(tl,W.s5n,5.8)},
tl=>{only(tl,W.g6,W.t6,W.p6);fade(tl,W.g6,.5);fade(tl,W.t6,3.2);pin(tl,W.p6,5.2)},
tl=>{only(tl,W.a7,W.a7c,W.a7s,W.a7w,W.a7r,W.a7p);fade(tl,W.a7,.5);W.a7c.forEach((c,i)=>draw(tl,c,1.0+i*.5,.9));fade(tl,W.a7s,2.2,.4);W.a7w.forEach((w,i)=>pin(tl,w,2.0+i*.3));fade(tl,W.a7r,3.6);pin(tl,W.a7p,5.0)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why does a token need to look at other tokens?",h:"A token alone is not enough",b:`<p>Take our sentence <b>The king ate an orange because he was</b>. To guess what comes next, the model must know that <b>he</b> means the king.</p><p>But the vector for he says nothing about who he is. The token has to look at the others.</p>`,k:"Attention lets a token look at other tokens and decide which ones matter.",f:"The numbers are examples."},
{t:"Query, key, value",tag:"STEP 1",q:"How does a token find the right tokens?",h:"Query, key and value",b:`<p>Each token makes three vectors from its own vector. The <b>query</b> is what it is looking for. The <b>key</b> is a label for what it offers. The <b>value</b> is the information it hands over.</p><p>The query of he is matched against the keys of the other tokens.</p>`,k:"Query asks, key is matched, value is what gets passed on.",f:"Example numbers. The three are made by grids of numbers (matrices) that the model learns in training, not by hand."},
{t:"Weights",tag:"STEP 2",q:"How strongly should he listen to each token?",h:"Attention weights: score, then softmax",b:`<p>Compare the query of he with every key to get a <b>score</b> (a dot product, see Similarity and distance). A high score means a good match.</p><p><b>Softmax</b> turns the scores into <b>weights</b> that are positive and add up to 1. King gets 0.60, orange 0.25 and he itself 0.15.</p>`,k:"Attention weights say how much each token matters. They add up to 1.",f:"Example scores. Real models first divide scores by the square root of the key length. The token was comes after he, and a model that writes text cannot look ahead, so it is masked (see Transformer)."},
{t:"Mix values",tag:"STEP 3",q:"What does he take from those tokens?",h:"Mix the values with the weights",b:`<p>The new vector for he is a weighted sum of the values: 0.60 of king, 0.25 of orange and 0.15 of he itself.</p><p>The result is close to the vector of king, so he now carries king.</p>`,k:"Output = each value times its weight, added up.",f:"To keep it simple, each value here is the token's own vector. Real models use a separate value vector."},
{t:"Multi-head",tag:"STEP 4",q:"Can a token look for more than one thing?",h:"Multi-head attention: several looks at once",b:`<p>A <b>head</b> is one complete attention step with its own query, key and value makers. <b>Multi-head attention</b> runs several heads side by side.</p><p>One head may focus on king, another on the verb, another on the previous word. Their outputs are joined and mixed into one vector.</p>`,k:"Many heads give many views of the same sentence.",f:"These patterns are invented to show the idea. What real heads learn is often hard to describe. The original Transformer used 8 heads."},
{t:"Self vs cross",tag:"STEP 5",q:"Does attention only link tokens of one text?",h:"Self-attention and cross-attention",b:`<p>In <b>self-attention</b> the tokens look at other tokens of the same text. That is what we used so far, and it is the main kind in chat models.</p><p>In <b>cross-attention</b> tokens of one text look at tokens of another, for example a model writing French that looks at the English sentence.</p>`,k:"Self: inside one text. Cross: from one text to another.",f:"Cross-attention belongs to the encoder-decoder design from the Transformer lesson. The French example is simplified to whole words."},
{t:"Cost",tag:"STEP 6",q:"What does attention cost?",h:"Cost grows with the length",b:`<p>Every token is scored against every token, so a text of n tokens needs about n x n scores. Double the length and the work grows four times.</p><p>1,000 tokens give about a million scores. 100,000 tokens give about ten billion, for every head in every layer.</p>`,k:"Attention work grows with the square of the text length.",f:"A model that writes text skips the look-ahead pairs, which is about half, but the growth stays the same. Speed-ups such as the KV cache are covered in KV cache."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So does he now know that it means the king?",h:"He now carries king",b:`<p>Attention gave king 0.60, orange 0.25 and he itself 0.15. The new vector for he is close to the vector for king.</p><p>Every token does this at the same time, in every head and every layer.</p>`,k:"Attention: each token takes a weighted mix of what other tokens offer.",f:"All numbers are examples, not output of a real model."}];
const LEARN=["Why a token must look at others","What query, key and value are","How attention weights are computed","How the values are mixed","What multi-head attention adds","Self-attention and cross-attention","Why long text costs more","How he finds king"];
const LMAP=[0,1,2,3,4,5,6,7,8];
const MQ=[["A weighted mix of other tokens' values, with weights that add up to 1",1,"Right. Each token takes more from the tokens that match its query best."],["A list of all the tokens in the text",0,"No. Attention does not list tokens; it mixes information between them."],["The next token, chosen at random",0,"No. Attention builds better token vectors. Choosing the next token happens at the end."]];
