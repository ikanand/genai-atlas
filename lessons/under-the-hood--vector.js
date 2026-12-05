/* Running example: three drinks described by numbers. All numbers are examples on a 0 to 1 scale. */
const DR=[["coffee",[.9,.2,.9],"#b45309"],["tea",[.5,.2,.9],"#3f7a22"],["juice",[0,.9,.1],"#be185d"]];
const PX=v=>70+460*v,PY=v=>480-340*v;
const len=v=>Math.hypot(...v);
function buildWorld(){resetWorld();
/* step 0 */
W.n0=DR.map((d,i)=>{const g=pill(svg,d[0],{fs:22});S(g,{x:120+i*180,y:150});return g});
W.n0t=txt(svg,300,100,"three drinks",{fs:13,fill:MUTE,a:"middle",wt:600});
W.n0b=mk("g",{},svg);box(W.n0b,60,230,480,150);txt(W.n0b,300,268,"To a computer a name is only letters:",{fs:14,fill:MUTE,a:"middle"});txt(W.n0b,300,304,"c-o-f-f-e-e   t-e-a   j-u-i-c-e",{fs:17,wt:700,a:"middle"});txt(W.n0b,300,346,"Nothing in the letters says which drinks are alike.",{fs:13,fill:MUTE,a:"middle"});
W.n0x=pill(svg,"names cannot be compared",{fs:15,icon:"x",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD});S(W.n0x,{x:300,y:430});
/* step 1 */
W.tb=panel(svg,40,50,520,300,"Each drink described by numbers (examples)","rows-3");
["caffeine","sweetness","warmth"].forEach((c,j)=>txt(W.tb,310+j*95,112,c,{fs:12.5,fill:MUTE,wt:600,a:"middle"}));
W.tr=DR.map((d,i)=>{const y=150+i*60;const g=mk("g",{},W.tb);txt(g,62,y+25,d[0],{fs:17,wt:700});d[1].forEach((v,j)=>{mk("rect",{x:310+j*95-38,y:y+2,width:76,height:36,rx:8,fill:d[2],"fill-opacity":.1+.6*v,stroke:EDGE,"stroke-width":1.4},g);txt(g,310+j*95,y+26,v.toFixed(1),{fs:16,wt:700,a:"middle"})});return g});
W.tbp=pill(svg,"a vector is an ordered list of numbers",{fs:15,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17"});S(W.tbp,{x:300,y:410});
W.tbn=txt(svg,300,456,"coffee is the vector [0.9, 0.2, 0.9].",{fs:14,wt:700,a:"middle"});
W.tbn2=txt(svg,300,484,"Order matters: the first number is always caffeine.",{fs:13,fill:MUTE,a:"middle"});
W.tbn3=txt(svg,300,508,"[0.2, 0.9, 0.9] would be a different drink.",{fs:13,fill:MUTE,a:"middle"});
/* plot */
W.ax=mk("g",{},svg);arrow(W.ax,70,480,548,480);arrow(W.ax,70,480,70,128);txt(W.ax,548,532,"caffeine",{fs:13,fill:MUTE,a:"end",wt:600});txt(W.ax,84,134,"sweetness",{fs:13,fill:MUTE,wt:600});
W.dots=DR.map((d,i)=>{const g=mk("g",{},svg);const c=dot(g,9,d[2]);S(c,{x:PX(d[1][0]),y:PY(d[1][1])});const l=pill(g,d[0],{fs:14});S(l,{x:i==2?PX(0)+66:PX(d[1][0]),y:i==2?PY(.9):PY(d[1][1])-30});return g});
W.gd=mk("g",{},svg);[[PX(.9),PY(.2),PX(.9),480,"0.9",0],[PX(.9),PY(.2),70,PY(.2),"0.2",1]].forEach(a=>{mk("line",{x1:a[0],y1:a[1],x2:a[2],y2:a[3],stroke:MUTE,"stroke-width":1.6,"stroke-dasharray":"5 4"},W.gd);if(a[5])txt(W.gd,54,a[1]+5,a[4],{fs:13,fill:MUTE,a:"end",wt:700});else txt(W.gd,a[2],505,a[4],{fs:13,fill:MUTE,a:"middle",wt:700})});
W.p2=pill(svg,"the numbers are coordinates: each drink is one point",{fs:14,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17"});S(W.p2,{x:300,y:564});
W.p2n=txt(svg,300,100,"we draw two of the three numbers",{fs:13,fill:MUTE,a:"middle"});
/* step 3 */
W.dm=panel(svg,40,50,520,420,"Number of values = number of dimensions","layers");
const DM=[["1 dimension","1 number: [0.9]"],["2 dimensions","2 numbers: [0.9, 0.2]"],["3 dimensions","3 numbers: [0.9, 0.2, 0.9]"],["hundreds or more","e.g. 768 numbers: no picture"]];
W.dmr=DM.map((r,i)=>{const y=130+i*85;const g=mk("g",{},W.dm);txt(g,200,y-6,r[0],{fs:16,wt:700});txt(g,200,y+20,r[1],{fs:13,fill:MUTE});
if(i==0){mk("line",{x1:64,y1:y,x2:170,y2:y,stroke:EDGE,"stroke-width":2},g);const d=dot(g,7,"#b45309");S(d,{x:150,y})}
if(i==1){mk("line",{x1:70,y1:y+24,x2:170,y2:y+24,stroke:EDGE,"stroke-width":2},g);mk("line",{x1:70,y1:y+24,x2:70,y2:y-34,stroke:EDGE,"stroke-width":2},g);const d=dot(g,7,"#b45309");S(d,{x:150,y:y-6})}
if(i==2){mk("rect",{x:70,y:y-24,width:60,height:50,fill:"none",stroke:EDGE,"stroke-width":1.8},g);mk("rect",{x:100,y:y-44,width:60,height:50,fill:"none",stroke:EDGE,"stroke-width":1.8},g);[[70,-24,100,-44],[130,-24,160,-44],[70,26,100,6],[130,26,160,6]].forEach(a=>mk("line",{x1:a[0],y1:y+a[1],x2:a[2],y2:y+a[3],stroke:EDGE,"stroke-width":1.8},g));const d=dot(g,7,"#b45309");S(d,{x:128,y:y-8})}
if(i==3){[0,1,2,3,4].forEach(k=>mk("rect",{x:62+k*21,y:y-12,width:17,height:26,rx:4,fill:"#dbe7ff",stroke:EDGE,"stroke-width":1.2},g));txt(g,170,y+8,"…",{fs:20,fill:MUTE})}
return g});
W.dmn=txt(svg,300,508,"Real embedding vectors have hundreds to thousands of numbers,",{fs:12.5,fill:MUTE,a:"middle"});W.dmn2=txt(svg,300,530,"for example 384, 768 or 1,536 (typical sizes). The maths is the same.",{fs:12.5,fill:MUTE,a:"middle"});
/* step 4: length */
const C=DR[0][1];
W.lbox=mk("g",{},svg);box(W.lbox,40,40,520,76,{flat:1});txt(W.lbox,56,66,"length = square root of (0.9 x 0.9 + 0.2 x 0.2)",{fs:14,wt:600});W.lval=txt(W.lbox,56,98,"length = 0.00",{fs:20,wt:700,fill:GOOD});
W.la=arrow(svg,70,480,PX(C[0])-6,PY(C[1])+2,{sw:3.2,stroke:"#b45309"});
W.lh=mk("line",{x1:70,y1:480,x2:PX(.9),y2:480,stroke:MUTE,"stroke-width":2,"stroke-dasharray":"5 4"},svg);W.lv=mk("line",{x1:PX(.9),y1:480,x2:PX(.9),y2:PY(.2),stroke:MUTE,"stroke-width":2,"stroke-dasharray":"5 4"},svg);
W.lp=pill(svg,"length = how far the point is from the origin",{fs:14,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17"});S(W.lp,{x:300,y:560});
/* step 5: direction */
const T=DR[1][1];
W.da=arrow(svg,70,480,PX(T[0])-5,PY(T[1])+2,{sw:3.2,stroke:"#3f7a22"});
W.sdot=dot(svg,9,"#3f7a22");S(W.sdot,{x:PX(1),y:PY(.4)});W.sl=pill(svg,"strong tea",{fs:14});S(W.sl,{x:PX(1)-20,y:PY(.4)-30});W.sa=mk("line",{x1:PX(.5),y1:PY(.2),x2:PX(1)-8,y2:PY(.4)+3,stroke:"#3f7a22","stroke-width":3.2,"stroke-dasharray":"7 5"},svg);
W.ja=arrow(svg,70,480,70,PY(.9)+14,{sw:3.2,stroke:"#be185d"});
W.dbox=mk("g",{},svg);box(W.dbox,40,40,520,76,{flat:1});txt(W.dbox,56,66,"strong tea = tea doubled: [1.0, 0.4]",{fs:14,wt:600});txt(W.dbox,56,98,"length 0.54 and 1.08, but the same direction",{fs:16,wt:700,fill:GOOD});
W.dp=pill(svg,"direction says what kind, length says how much",{fs:14,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17"});S(W.dp,{x:300,y:560});
/* step 6: solved */
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
W.s6=mk("g",{},svg);const P=i=>[PX(DR[i][1][0]),PY(DR[i][1][1])];
mk("line",{x1:P(0)[0],y1:P(0)[1],x2:P(1)[0],y2:P(1)[1],stroke:GOOD,"stroke-width":3.5},W.s6);
mk("line",{x1:P(0)[0],y1:P(0)[1],x2:P(2)[0],y2:P(2)[1],stroke:"#a99d8a","stroke-width":2.5,"stroke-dasharray":"7 6"},W.s6);
W.s6a=pill(W.s6,"distance "+dist(DR[0][1],DR[1][1]).toFixed(2),{fs:13,fill:"#e6f1dc",stroke:GOOD,tc:"#2c4a17"});S(W.s6a,{x:392,y:PY(.2)+28});
W.s6b=pill(W.s6,"distance "+dist(DR[0][1],DR[2][1]).toFixed(2),{fs:13,fill:PAPER,stroke:"#9b8f80",tc:MUTE});S(W.s6b,{x:300,y:PY(.55)-6});
W.s6c=pill(svg,"coffee is closest to tea: numbers can be compared",{fs:14,icon:"check",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.s6c,{x:300,y:555});
W.s6n=txt(svg,300,100,"using two of the three numbers; adding warmth keeps the order",{fs:12.5,fill:MUTE,a:"middle"});
hid(...W.n0,W.n0t,W.n0b,W.n0x,W.tb,W.tbp,W.tbn,W.tbn2,W.tbn3,W.ax,...W.dots,W.gd,W.p2,W.p2n,W.dm,W.dmn,W.dmn2,W.lbox,W.la,W.lh,W.lv,W.lp,W.da,W.sdot,W.sl,W.sa,W.ja,W.dbox,W.dp,W.s6,W.s6c,W.s6n);
W.tr.forEach(g=>hid(g));W.dmr.forEach(g=>hid(g));
}
const STEPS=[
tl=>{inn(tl,W.n0t,.3);W.n0.forEach((g,i)=>inn(tl,g,.6+i*.35,{x:120+i*180,y0:150}));tl.to(W.n0b,{autoAlpha:1,duration:.5},2.2);inn(tl,W.n0x,4.4,{x:300,y0:430})},
tl=>{out(tl,[W.n0t,...W.n0,W.n0b,W.n0x],0,.4);tl.to(W.tb,{autoAlpha:1,duration:.5},.5);W.tr.forEach((g,i)=>inn(tl,g,1.0+i*.8));inn(tl,W.tbp,3.8,{x:300,y0:410});inn(tl,W.tbn,4.6);inn(tl,W.tbn2,5.4);inn(tl,W.tbn3,6.0)},
tl=>{out(tl,[W.tb,...W.tr,W.tbp,W.tbn,W.tbn2,W.tbn3],0,.4);tl.to(W.ax,{autoAlpha:1,duration:.5},.5);tl.to(W.p2n,{autoAlpha:1,duration:.4},.8);W.dots.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.5},1.2+i*.5));tl.to(W.gd,{autoAlpha:1,duration:.5},3.2);inn(tl,W.p2,4.6,{x:300,y0:560})},
tl=>{out(tl,[W.ax,...W.dots,W.gd,W.p2,W.p2n],0,.4);tl.to(W.dm,{autoAlpha:1,duration:.5},.5);W.dmr.forEach((g,i)=>inn(tl,g,1.0+i*1.1));inn(tl,W.dmn,5.2);inn(tl,W.dmn2,5.7)},
tl=>{out(tl,[W.dm,...W.dmr,W.dmn,W.dmn2],0,.4);tl.to(W.ax,{autoAlpha:1,duration:.5},.5);tl.to(W.dots[0],{autoAlpha:1,duration:.5},.7);tl.to(W.lbox,{autoAlpha:1,duration:.5},1.2);draw(tl,W.la,1.6,.9);tl.to([W.lh,W.lv],{autoAlpha:1,duration:.5},2.8);count(tl,W.lval,0,len([.9,.2]),3.4,1.0,v=>"length = "+v.toFixed(2));inn(tl,W.lp,4.8,{x:300,y0:560})},
tl=>{out(tl,[W.lbox,W.la,W.lh,W.lv,W.lp,W.dots[0]],0,.4);tl.to(W.dots[1],{autoAlpha:1,duration:.5},.5);tl.to(W.dots[2],{autoAlpha:1,duration:.5},.7);tl.to(W.dbox,{autoAlpha:1,duration:.5},.9);draw(tl,W.da,1.2,.8);tl.to([W.sdot,W.sl],{autoAlpha:1,duration:.5},2.2);draw(tl,W.sa,2.6,.8);draw(tl,W.ja,3.8,.8);inn(tl,W.dp,5.0,{x:300,y0:560})},
tl=>{out(tl,[W.dbox,W.da,W.sdot,W.sl,W.sa,W.ja,W.dp],0,.4);tl.to(W.dots,{autoAlpha:1,duration:.5},.5);tl.to(W.s6n,{autoAlpha:1,duration:.4},.8);tl.to(W.s6,{autoAlpha:1,duration:.6},1.4);inn(tl,W.s6c,3.2,{x:300,y0:555})}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why do we need vectors?",h:"A name cannot be compared",b:`<p>Take three drinks: <b>coffee</b>, <b>tea</b> and <b>juice</b>. To a computer a name is just letters.</p><p>Nothing in those letters says that coffee is closer to tea than to juice.</p>`,k:"To compare things we need numbers, not names."},
{t:"List of numbers",tag:"STEP 1",q:"How do we turn a drink into numbers?",h:"Describe it with a list of numbers",b:`<p>Score each drink on caffeine, sweetness and warmth. Coffee is <b>[0.9, 0.2, 0.9]</b>.</p><p>An ordered list of numbers like this is a <b>vector</b>. Ordered means position matters: the first number is always caffeine.</p>`,k:"A vector is an ordered list of numbers.",f:"The scores are made-up examples on a 0 to 1 scale."},
{t:"A point",tag:"STEP 2",q:"What does a list of numbers look like?",h:"Each vector is a point",b:`<p>Use two numbers as coordinates on a map: caffeine across, sweetness up. Each drink lands at one spot.</p><p>Coffee and tea sit near each other. Juice is far away.</p>`,k:"A vector places something as a point in space.",f:"We plot only the first two numbers, because a flat page can show only two."},
{t:"Dimensions",tag:"STEP 3",q:"What if there are more than two numbers?",h:"More numbers, more dimensions",b:`<p>The count of numbers is the number of <b>dimensions</b>. Two numbers give a flat map, three give a room.</p><p>We cannot draw 768, but the same maths works. The ideas you learn here carry over.</p>`,k:"Dimensions = how many numbers are in the list."},
{t:"Length",tag:"STEP 4",q:"How far from the start is a point?",h:"Length: distance from the origin",b:`<p>The <b>origin</b> is the point where all numbers are zero. The vector's <b>length</b> (also called magnitude) is its distance from there.</p><p>Draw a right-angled triangle and use Pythagoras. Using the two numbers on our map, coffee's length is 0.92.</p>`,k:"Length = square root of the sum of each number squared."},
{t:"Direction",tag:"STEP 5",q:"Is length the only thing that matters?",h:"Direction: where the arrow points",b:`<p>Double all of tea's numbers to get "strong tea". Its length doubles, but the arrow points the same way.</p><p>Direction says what kind of thing it is. Length says how much. Comparing directions is covered in Similarity and distance.</p>`,k:"Same direction, different length: same kind, different amount."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"Can we now compare the drinks?",h:"Numbers make closeness measurable",b:`<p>Now coffee and tea are 0.40 apart, while coffee and juice are 1.14 apart.</p><p>A name could not tell us that. A vector can.</p>`,k:"Vectors turn things into points, so closeness becomes a number.",f:"Distances use only two of the three example numbers; the third keeps the same order."}];
const LEARN=["Why names cannot be compared","What a vector is","How a vector is a point","What dimensions are","What length means","What direction means","How closeness becomes a number"];
const LMAP=[0,1,2,3,4,5,6,7];
const MQ=[["An ordered list of numbers",1,"Right. The order matters, and each position means the same thing every time."],["A single number",0,"No. A single number is one dimension; a vector is a list of them."],["A word with a score",0,"No. A vector has no words in it, only numbers."]];
