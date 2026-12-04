let ALL=[];const reg=(...e)=>{ALL.push(...e.flat());return e[0]};
const only=(tl,...keep)=>{const k=keep.flat();out(tl,ALL.filter(e=>!k.includes(e)),0,.4)};
const G=()=>reg(mk("g",{},svg));
const P=(t,x,y,o)=>{const g=pill(svg,t,o);S(g,{x,y});g._x=x;g._y=y;return reg(g)};
const T=(x,y,s,o)=>reg(txt(svg,x,y,s,o));
const note=(x,y,s,o)=>T(x,y,s,Object.assign({fs:13,fill:MUTE,a:"middle"},o||{}));
const pin=(tl,g,at)=>inn(tl,g,at,{x:g._x,y0:g._y});
const fade=(tl,e,at,d=.5)=>tl.to(e,{autoAlpha:1,duration:d},at);
const OK={fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD},NO={fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD};
/* Running example: a help-desk question and articles. All vectors are made-up 2-number examples. */
const PX=v=>70+280*v,PY=v=>480-280*v;
const VEC={Q:[.8,.2],R:[.6,.4],P:[.1,.9],L:[1.6,.4]};
const COL={Q:"#b45309",R:"#3f7a22",P:"#be185d",L:"#4a6fa5"};
const NAME={Q:"question",R:"reset article",P:"pizza article",L:"long article"};
const LOFF={Q:[0,28],R:[100,-22],P:[96,0],L:[0,-32]};
const len=v=>Math.hypot(...v);
const pol=(r,d)=>[70+r*Math.cos(d*Math.PI/180),480-r*Math.sin(d*Math.PI/180)];
const ang=k=>Math.atan2(VEC[k][1],VEC[k][0])*180/Math.PI;
function buildWorld(){resetWorld();ALL=[];
/* 0 problem */
W.t0=G();panel(W.t0,40,50,520,260,"Three embeddings (example numbers)","rows-3");
[["I forgot my password","[0.8, 0.2]","question"],["How do I reset my login?","[0.6, 0.4]","article"],["Best pizza near me","[0.1, 0.9]","article"]].forEach((r,i)=>{const y=112+i*62;txt(W.t0,62,y,r[2],{fs:12,fill:MUTE,wt:600});txt(W.t0,62,y+26,r[0],{fs:16,wt:700});const p=pill(W.t0,r[1],{fs:16,fill:i?PAPER:"#fff3d1",stroke:i?EDGE:"#e0b052"});S(p,{x:458,y:y+16})});
W.t0b=note(300,370,"We want the article that answers the question.",{fs:15,fill:TXT});
W.t0x=P("no number yet says how close two vectors are",300,440,Object.assign({fs:14,icon:"x"},NO));
/* plot */
W.ax=G();arrow(W.ax,70,480,566,480);arrow(W.ax,70,480,70,172);txt(W.ax,566,508,"about accounts",{fs:13,fill:MUTE,a:"end",wt:600});txt(W.ax,78,164,"about food",{fs:13,fill:MUTE,wt:600});
W.d={};["Q","R","P","L"].forEach(k=>{const g=G();const c=dot(g,9,COL[k]);const x=PX(VEC[k][0]),y=PY(VEC[k][1]);S(c,{x,y});const l=pill(g,NAME[k],{fs:13});S(l,{x:x+LOFF[k][0],y:y+LOFF[k][1]});W.d[k]=g});
const aro=(k,col,r)=>{const x=PX(VEC[k][0]),y=PY(VEC[k][1]);const a=Math.atan2(480-y,x-70),d=r||11;return reg(arrow(svg,70,480,x-d*Math.cos(a),y+d*Math.sin(a),{sw:3,stroke:col||COL[k]}))};
/* step 1 euclid */
W.e1=G();box(W.e1,40,28,520,96,{flat:1});txt(W.e1,56,52,"distance = square root of the sum of squared gaps",{fs:13,fill:MUTE,wt:600});txt(W.e1,56,82,"question to reset:  square root of (0.2² + 0.2²) = 0.28",{fs:15,wt:700,fill:GOOD});txt(W.e1,56,108,"question to pizza:  square root of (0.7² + 0.7²) = 0.99",{fs:15,wt:700,fill:BAD});
const ln=(a,b,col,dash)=>reg(mk("line",{x1:PX(VEC[a][0]),y1:PY(VEC[a][1]),x2:PX(VEC[b][0]),y2:PY(VEC[b][1]),stroke:col,"stroke-width":3.4,...(dash?{"stroke-dasharray":"7 6"}:{})},svg));
W.e1a=ln("Q","R",GOOD);W.e1b=ln("Q","P","#a99d8a",1);
W.e1c=P("0.28",222,410,Object.assign({fs:13},OK));W.e1d=P("0.99",196,326,{fs:13,fill:PAPER,stroke:"#9b8f80",tc:MUTE});
W.e1p=P("smaller distance = closer: the reset article is nearer",300,556,Object.assign({fs:14,icon:"check"},OK));
/* step 2 dot */
W.dp=G();panel(W.dp,40,50,520,300,"Dot product: multiply, then add","calculator");
W.dpv=[];[["question and reset article","0.8 x 0.6 + 0.2 x 0.4 = 0.48 + 0.08",.56,GOOD],["question and pizza article","0.8 x 0.1 + 0.2 x 0.9 = 0.08 + 0.18",.26,"#9b8f80"]].forEach((r,i)=>{const y=118+i*110;txt(W.dp,62,y,r[0],{fs:15,wt:700});txt(W.dp,62,y+26,r[1],{fs:14,fill:MUTE});mk("rect",{x:62,y:y+42,width:340,height:24,rx:6,fill:"#f3ead9",stroke:EDGE,"stroke-width":1.4},W.dp);const b=mk("rect",{x:62,y:y+42,width:340*r[2]/.6,height:24,rx:6,fill:r[3],stroke:EDGE,"stroke-width":1.4},W.dp);const v=txt(W.dp,430,y+62,"0.00",{fs:22,wt:700,fill:r[3]==GOOD?GOOD:MUTE});W.dpv.push([v,r[2],b])});
W.dpb=P("a bigger score means more alike",300,404,Object.assign({fs:15,icon:"check"},OK));W.dpn=note(300,452,"But the score also grows when a vector is longer. More on that soon.");
/* step 3 cosine */
W.c3=G();box(W.c3,40,28,520,100,{flat:1});txt(W.c3,56,52,"cosine = dot product ÷ (length of one x length of the other)",{fs:13,fill:MUTE,wt:600});txt(W.c3,56,82,"reset article:  0.56 ÷ (0.82 x 0.72) = 0.94",{fs:15,wt:700,fill:GOOD});txt(W.c3,56,108,"pizza article:  0.26 ÷ (0.82 x 0.91) = 0.35",{fs:15,wt:700,fill:BAD});
W.c3a=["Q","R","P"].map(k=>aro(k));
const arc=(r,a,b)=>{const p=pol(r,a),q=pol(r,b);return reg(mk("path",{d:`M${p[0]} ${p[1]} A${r} ${r} 0 0 0 ${q[0]} ${q[1]}`,fill:"none",stroke:EDGE,"stroke-width":2.2},svg))};
W.c3r=arc(80,ang("Q"),ang("R"));W.c3p=arc(160,ang("Q"),ang("P"));
{const m1=pol(125,(ang("Q")+ang("R"))/2),m2=pol(188,(ang("Q")+ang("P"))/2);W.c3rt=T(m1[0],m1[1]+4,"20°",{fs:13,wt:700,a:"middle"});W.c3pt=T(m2[0],m2[1]+4,"70°",{fs:13,wt:700,a:"middle"})}
W.c3k=P("1 = same direction, 0 = right angle",300,556,Object.assign({fs:14,icon:"check"},OK));
/* step 4 length trap */
W.t4=G();box(W.t4,40,28,520,122,{flat:1});
{const cx=[300,400,500],rows=[["","reset","long"],["distance (smaller wins)","0.28","0.82"],["dot product (bigger wins)","0.56","1.36"],["cosine (bigger wins)","0.94","1.00"]];
rows.forEach((r,i)=>{const y=52+i*28;r.forEach((c,j)=>{if(j==0)txt(W.t4,56,y,c,{fs:13,fill:MUTE,wt:600});else txt(W.t4,cx[j],y,c,{fs:i?16:13,wt:i?700:600,a:"middle",fill:i?((i==1&&j==1)||(i==2&&j==2)?GOOD:i==3?"#4a6fa5":TXT):MUTE})})})}
W.t4l=reg(mk("line",{x1:PX(VEC.Q[0]),y1:PY(VEC.Q[1]),x2:PX(VEC.L[0])-10,y2:PY(VEC.L[1])+2.5,stroke:COL.L,"stroke-width":3,"stroke-dasharray":"7 6"},svg));
W.t4n=note(300,534,"The long article points exactly the same way, it is just twice as long.",{fill:TXT});
W.t4k=P("cosine ignores length: it compares direction only",300,564,Object.assign({fs:14,icon:"check"},OK));
/* step 5 normalise */
const HAT=k=>VEC[k].map(v=>v/len(VEC[k]));
W.uc=reg(mk("path",{d:`M${PX(1)} 480 A280 280 0 0 0 70 ${PY(1)}`,fill:"none",stroke:MUTE,"stroke-width":2,"stroke-dasharray":"6 5"},svg));
W.ucn=T(346,380,"length 1",{fs:12.5,fill:MUTE,wt:600});
W.h={};["Q","R","P"].forEach(k=>{const g=G();const h=HAT(k);const x=PX(h[0]),y=PY(h[1]);const c=dot(g,9,COL[k]);S(c,{x,y});const l=pill(g,NAME[k],{fs:13});const o={Q:[92,6],R:[100,-22],P:[96,22]}[k];S(l,{x:x+o[0],y:y+o[1]});W.h[k]=g});
W.ha=["Q","R","P"].map(k=>{const h=HAT(k);const x=PX(h[0]),y=PY(h[1]);const a=Math.atan2(480-y,x-70);return reg(arrow(svg,70,480,x-11*Math.cos(a),y+11*Math.sin(a),{sw:3,stroke:COL[k]}))});
W.n5=G();box(W.n5,40,28,520,100,{flat:1});txt(W.n5,56,52,"normalise: divide each number by the vector's length",{fs:13,fill:MUTE,wt:600});txt(W.n5,56,82,"question  [0.8, 0.2] ÷ 0.82 = [0.97, 0.24]",{fs:15,wt:700});txt(W.n5,56,108,"dot product of question and reset = 0.94",{fs:15,wt:700,fill:GOOD});
W.n5n=note(300,534,"The long article would land on the very same spot as the question.");
W.n5k=P("length 1: dot product = cosine",300,564,Object.assign({fs:14,icon:"check"},OK));
/* step 6 which metric */
W.w6=G();panel(W.w6,40,50,520,370,"Three measures, one choice","scale");
W.w6r=[["Cosine similarity","Looks only at direction and ignores length.","A common default for text embeddings."],["Dot product","Fast to compute. Counts length too, unless the","vectors have length 1: then it equals cosine."],["Euclidean distance","Straight-line gap between two points (smaller","is closer). Ranks like cosine at length 1."]].map((r,i)=>{const y=112+i*100;const g=mk("g",{},W.w6);mk("rect",{x:60,y:y-26,width:6,height:76,rx:3,fill:["#3f7a22","#4a6fa5","#b45309"][i]},g);txt(g,80,y,r[0],{fs:17,wt:700});txt(g,80,y+24,r[1],{fs:13,fill:MUTE});txt(g,80,y+44,r[2],{fs:13,fill:MUTE});return g});
W.w6p=P("use the measure your embedding model was trained for",300,476,Object.assign({fs:14,icon:"book-open"},OK));
W.w6n=note(300,520,"Its documentation says which one. Use the same one in your search tool.");
/* step 7 solved */
W.s7=G();panel(W.s7,40,50,520,300,"Cosine similarity to the question","list-ordered");
W.s7r=[["How do I reset my login?",.94,GOOD],["Best pizza near me",.35,"#9b8f80"]].map((r,i)=>{const y=122+i*100;const g=mk("g",{},W.s7);txt(g,62,y,r[0],{fs:16,wt:700});mk("rect",{x:62,y:y+22,width:340,height:26,rx:6,fill:"#f3ead9",stroke:EDGE,"stroke-width":1.4},g);mk("rect",{x:62,y:y+22,width:340*r[1],height:26,rx:6,fill:r[2],stroke:EDGE,"stroke-width":1.4},g);txt(g,430,y+43,r[1].toFixed(2),{fs:24,wt:700,fill:r[2]==GOOD?GOOD:MUTE});return g});
W.s7p=P("best match: How do I reset my login?",300,410,Object.assign({fs:15,icon:"check"},OK));
W.s7n=note(300,460,"The words are different, but the closeness measure still finds the answer.");W.s7n2=note(300,484,"Searching thousands of vectors this way is covered in Semantic search.");
hid(ALL);
}
const STEPS=[
tl=>{only(tl,W.t0,W.t0b,W.t0x);fade(tl,W.t0,.4);inn(tl,W.t0b,2.6);pin(tl,W.t0x,4.2)},
tl=>{only(tl,W.ax,W.d.Q,W.d.R,W.d.P,W.e1,W.e1a,W.e1b,W.e1c,W.e1d,W.e1p);fade(tl,W.ax,.5);[W.d.Q,W.d.R,W.d.P].forEach((g,i)=>fade(tl,g,.9+i*.4));fade(tl,W.e1,2.4);draw(tl,W.e1a,3.0,.8);pin(tl,W.e1c,3.8);draw(tl,W.e1b,4.6,.8);pin(tl,W.e1d,5.4);pin(tl,W.e1p,6.4)},
tl=>{only(tl,W.dp,W.dpb,W.dpn);fade(tl,W.dp,.5);W.dpv.forEach((v,i)=>count(tl,v[0],0,v[1],1.4+i*1.4,.9));pin(tl,W.dpb,4.6);inn(tl,W.dpn,5.4)},
tl=>{only(tl,W.ax,W.d.Q,W.d.R,W.d.P,W.c3,W.c3a,W.c3r,W.c3p,W.c3rt,W.c3pt,W.c3k);fade(tl,W.ax,.5);[W.d.Q,W.d.R,W.d.P].forEach(g=>fade(tl,g,.5));W.c3a.forEach((a,i)=>draw(tl,a,.9+i*.4,.7));draw(tl,W.c3r,2.4,.6);fade(tl,W.c3rt,2.9,.4);draw(tl,W.c3p,3.4,.7);fade(tl,W.c3pt,4.0,.4);fade(tl,W.c3,4.6);pin(tl,W.c3k,6.2)},
tl=>{only(tl,W.ax,W.d.Q,W.d.R,W.d.L,W.t4,W.t4l,W.t4n,W.t4k);fade(tl,W.ax,.5);[W.d.Q,W.d.R].forEach(g=>fade(tl,g,.5));fade(tl,W.d.L,1.0);draw(tl,W.t4l,1.5,.7);inn(tl,W.t4n,2.3);fade(tl,W.t4,3.0);pin(tl,W.t4k,5.6)},
tl=>{only(tl,W.ax,W.uc,W.ucn,W.h.Q,W.h.R,W.h.P,W.ha,W.n5,W.n5n,W.n5k);fade(tl,W.ax,.5);fade(tl,W.n5,.6);draw(tl,W.uc,1.2,.9);fade(tl,W.ucn,2.0,.4);W.ha.forEach((a,i)=>{draw(tl,a,2.4+i*.6,.6);fade(tl,[W.h.Q,W.h.R,W.h.P][i],2.9+i*.6,.4)});inn(tl,W.n5n,4.8);pin(tl,W.n5k,5.8)},
tl=>{only(tl,W.w6,W.w6p,W.w6n);fade(tl,W.w6,.5);W.w6r.forEach((g,i)=>inn(tl,g,1.0+i*1.2));pin(tl,W.w6p,5.0);inn(tl,W.w6n,5.8)},
tl=>{only(tl,W.s7,W.s7p,W.s7n,W.s7n2);fade(tl,W.s7,.5);W.s7r.forEach((g,i)=>inn(tl,g,1.0+i*1.0));pin(tl,W.s7p,3.8);inn(tl,W.s7n,4.8);inn(tl,W.s7n2,5.4)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Which article answers the question?",h:"Vectors, but no ruler",b:`<p>A user asks <b>I forgot my password</b>. An embedding model has turned the question and two articles into vectors (see Embedding).</p><p>To pick the best article we need one number that says how close two vectors are.</p>`,k:"To search by meaning, we must measure closeness.",f:"The vectors here have 2 example numbers. Real ones have hundreds."},
{t:"Distance",tag:"STEP 1",q:"What is the simplest way to measure closeness?",h:"Euclidean distance: the gap between points",b:`<p>Plot each vector as a point, as in the Vector lesson. The <b>Euclidean distance</b> is the straight-line gap between two points.</p><p>The reset article is 0.28 from the question. The pizza article is 0.99 away. Smaller means closer.</p>`,k:"Distance: smaller means more alike.",f:"Example numbers on a map of 2 numbers. With more numbers the formula is the same, with more terms."},
{t:"Dot product",tag:"STEP 2",q:"Is there a way to measure closeness without drawing a map?",h:"Dot product: multiply, then add",b:`<p>Multiply the numbers in the same position in two vectors, then add the results. That sum is the <b>dot product</b>.</p><p>The question and the reset article score 0.56. The question and the pizza article score only 0.26. Bigger means more alike.</p>`,k:"Dot product: bigger means more alike.",f:"Example numbers."},
{t:"Cosine",tag:"STEP 3",q:"Can we compare only the direction the vectors point to?",h:"Cosine similarity: the angle between arrows",b:`<p>Draw each vector as an arrow from the origin, the point where all numbers are zero. <b>Cosine similarity</b> measures the angle between two arrows.</p><p>It is the dot product divided by the two lengths. The reset article scores 0.94 and the pizza article 0.35.</p>`,k:"Cosine: 1 means the same direction, 0 means a right angle.",f:"Angles and scores are computed from the example numbers and rounded."},
{t:"Length trap",tag:"STEP 4",q:"Does the length of a vector ever change the answer?",h:"Length can fool distance and dot product",b:`<p>Add a long article whose vector points the same way as the question but is twice as long. Distance calls it far (0.82). The dot product calls it the best (1.36). Both are reacting to length.</p><p>Cosine gives 1.00, because the direction is identical.</p>`,k:"Distance and dot product change with length. Cosine does not.",f:"Example. Whether length carries meaning depends on the model. Some embedding models return vectors already scaled to length 1."},
{t:"Normalise",tag:"STEP 5",q:"Can we take length out of the picture?",h:"Normalise: scale every vector to length 1",b:`<p>To <b>normalise</b> a vector, divide each number by its length. The arrow keeps its direction and gets length 1, so all points sit on one circle.</p><p>Now the dot product equals the cosine (0.94 for the reset article), and distance ranks the articles in the same order.</p>`,k:"At length 1, dot product and cosine agree, and distance gives the same ranking.",f:"Numbers are rounded to two decimals."},
{t:"Which one",tag:"STEP 6",q:"So which measure should I use?",h:"Use the one your model was trained for",b:`<p>Cosine is a common default for text embeddings. The dot product is cheaper to compute, and gives the same result at length 1.</p><p>An embedding model is trained with one measure in mind. Check its documentation and use the same one in your search tool.</p>`,k:"If vectors are normalised, the three measures agree on the order.",f:"Search tools usually ask you to pick a measure when you create an index."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"Which article answers the question?",h:"The reset article wins",b:`<p>With cosine similarity the reset article scores 0.94 and the pizza article 0.35. The question finds its answer, even though they share almost no words.</p><p>Finding the closest vectors among thousands is covered in Semantic search.</p>`,k:"A closeness score turns meaning into a ranking.",f:"Scores come from the example vectors, not from a real model."}];
const LEARN=["Why closeness needs a measure","What Euclidean distance is","What the dot product is","What cosine similarity is","Why length can fool a measure","What normalising does","Which measure to choose","How it picks the right article"];
const LMAP=[0,1,2,3,4,5,6,7,8];
const MQ=[["Cosine similarity",1,"Right. It looks only at the angle between the vectors, so a longer vector does not change the score."],["Dot product",0,"No. The dot product grows when a vector is longer, unless the vectors were normalised."],["Euclidean distance",0,"No. Distance changes when a vector is stretched, even if it points the same way."]];
