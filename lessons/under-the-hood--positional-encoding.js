let ALL=[];const reg=(...e)=>{ALL.push(...e.flat());return e[0]};
const only=(tl,...keep)=>{const k=keep.flat();out(tl,ALL.filter(e=>!k.includes(e)),0,.4)};
const G=()=>reg(mk("g",{},svg));
const P=(t,x,y,o)=>{const g=pill(svg,t,o);S(g,{x,y});g._x=x;g._y=y;return reg(g)};
const T=(x,y,s,o)=>reg(txt(svg,x,y,s,o));
const note=(x,y,s,o)=>T(x,y,s,Object.assign({fs:13,fill:MUTE,a:"middle"},o||{}));
const pin=(tl,g,at)=>inn(tl,g,at,{x:g._x,y0:g._y});
const fade=(tl,e,at,d=.5)=>tl.to(e,{autoAlpha:1,duration:d},at);
const OK={fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD},NO={fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD};
const fm=v=>(Math.round(v*10+1e-9)/10).toFixed(1);
const cell=(g,x,y,w,h,v,col,t,fs)=>{mk("rect",{x,y,width:w,height:h,rx:5,fill:col||"#6aa5d6","fill-opacity":.1+.8*Math.max(0,Math.min(1,v)),stroke:EDGE,"stroke-width":1.3},g);txt(g,x+w/2,y+h/2+5,t===undefined?fm(v):t,{fs:fs||12.5,wt:700,a:"middle"})};
const strip=(g,x,y,vals,w,h,col,f)=>vals.forEach((v,i)=>cell(g,x+i*(w+3),y,w,h,v,col,f?f(v):undefined));
/* Running example: "dog bites man" versus "man bites dog". All vectors are made-up 4-number examples. */
const WV={dog:[.8,.1,.6,.2],bites:[.2,.9,.3,.5],man:[.7,.2,.5,.4]};
const PV=[[0,1,0,1],[.8,.5,0,1],[.9,-.4,0,1]]; /* sinusoidal values (step 2), rounded to 1 decimal */
const add=(a,b)=>a.map((v,i)=>Math.round((v+b[i])*10)/10);
const SA=[["dog",0],["bites",1],["man",2]],SB=[["man",0],["bites",1],["dog",2]];
const PE=(p,k)=>k%2==0?Math.sin(p/Math.pow(10000,k/4)):Math.cos(p/Math.pow(10000,(k-1)/4));
function buildWorld(){resetWorld();ALL=[];
/* 0 problem */
W.s0=G();[["dog bites man",["dog","bites","man"],"a dog bites a man",40],["man bites dog",["man","bites","dog"],"a man bites a dog",320]].forEach((r,ri)=>{const x0=r[3];r[1].forEach((w,i)=>{const p=pill(W.s0,w,{fs:14});S(p,{x:x0+40+i*80,y:80});});txt(W.s0,x0+120,118,r[2],{fs:12.5,fill:MUTE,a:"middle"});arrow(W.s0,x0+120,128,300,222,{stroke:"#9b8f80",sw:2})});
W.b0=G();box(W.b0,130,226,340,150,{});txt(W.b0,300,252,"the vectors attention receives",{fs:12.5,fill:MUTE,a:"middle",wt:600});
["dog","bites","man"].forEach((w,i)=>{txt(W.b0,150,292+i*34,w,{fs:14,wt:700});strip(W.b0,250,274+i*34,WV[w],46,26,"#6aa5d6")});
W.x0=P("the same three vectors for both sentences",300,424,Object.assign({fs:14,icon:"x"},NO));
W.n0=note(300,476,"Attention cannot tell the two sentences apart.");W.n0b=note(300,498,"Example vectors with 4 numbers.");
/* 1 add position */
W.a1=G();[["dog at position 0","dog",0],["dog at position 2","dog",2]].forEach((r,i)=>{const y=60+i*168;panel(W.a1,40,y,520,148,r[0],i?"arrow-right-to-line":"arrow-left-to-line");const ws=WV[r[1]],ps=PV[r[2]],sm=add(ws,ps);
txt(W.a1,56,y+66,"word",{fs:12,fill:MUTE,wt:600});strip(W.a1,56,y+74,ws,34,36,"#6aa5d6");txt(W.a1,208,y+98,"+",{fs:20,wt:700,a:"middle"});
txt(W.a1,222,y+66,"position vector",{fs:12,fill:MUTE,wt:600});strip(W.a1,222,y+74,ps,34,36,"#e0b052");txt(W.a1,375,y+98,"=",{fs:20,wt:700,a:"middle"});
txt(W.a1,388,y+66,"input to attention",{fs:12,fill:MUTE,wt:600});strip(W.a1,388,y+74,sm,34,36,"#7fae6a")});
W.a1p=P("same word, different input",300,410,Object.assign({fs:15,icon:"check"},OK));W.a1n=note(300,456,"Numbers are examples, rounded to one decimal.");
/* 2 sinusoidal */
W.w2=G();box(W.w2,40,50,520,250,{});
{const X=p=>70+39*p,Y=(v)=>170-62*v;mk("line",{x1:70,y1:170,x2:545,y2:170,stroke:"#b8ad9b","stroke-width":1.4},W.w2);
const wave=k=>{let d="";for(let i=0;i<=240;i++){const p=i/20;d+=(i?"L":"M")+X(p).toFixed(1)+" "+Y(PE(p,k)).toFixed(1)+" "}return d};
mk("path",{d:wave(0),fill:"none",stroke:"#4a90c8","stroke-width":2.6},W.w2);mk("path",{d:wave(2),fill:"none",stroke:"#3f7a22","stroke-width":2.6},W.w2);
[0,1,2].forEach(p=>{[0,2].forEach(k=>{const c=dot(W.w2,6,k?"#3f7a22":"#4a90c8");S(c,{x:X(p),y:Y(PE(p,k))})})});
for(let p=0;p<=12;p+=2)txt(W.w2,X(p),262,String(p),{fs:12,fill:MUTE,a:"middle"});txt(W.w2,300,282,"position in the text",{fs:12,fill:MUTE,a:"middle",wt:600});
txt(W.w2,56,76,"fast wave: first number",{fs:12.5,fill:"#2f6f9f",wt:700});txt(W.w2,56,96,"slow wave: third number",{fs:12.5,fill:"#2c4a17",wt:700})}
W.t2=G();box(W.t2,40,320,520,170,{});txt(W.t2,56,346,"position vectors from the formula (4 numbers)",{fs:12.5,fill:MUTE,wt:600});
[0,1,2].forEach(p=>{const y=360+p*40;txt(W.t2,56,y+24,"position "+p,{fs:14,wt:700});[0,1,2,3].forEach(k=>cell(W.t2,200+k*88,y,82,32,PE(p,k),"#e0b052",PE(p,k).toFixed(2),13))});
W.p2=P("a fixed formula: nothing is learned",300,530,Object.assign({fs:15,icon:"check"},OK));
/* 3 learned */
W.l3=G();panel(W.l3,40,50,520,380,"A table with one row per position","table");
txt(W.l3,64,108,"position",{fs:12,fill:MUTE,wt:600});txt(W.l3,330,108,"vector, learned in training (example)",{fs:12,fill:MUTE,a:"middle",wt:600});
[[0,[.1,.7,.3,.2]],[1,[.4,.2,.6,.5]],[2,[.2,.5,.1,.8]],["...",null],[511,[.6,.3,.7,.1]]].forEach((r,i)=>{const y=122+i*46;txt(W.l3,64,y+25,r[1]?String(r[0]):"...",{fs:15,wt:700});if(r[1])strip(W.l3,230,y,r[1],52,34,"#6aa5d6")});
W.l3x=G();box(W.l3x,56,356,488,52,{flat:1,fill:"#fde9d6",stroke:BAD});txt(W.l3x,72,388,"512",{fs:15,wt:700,fill:BAD});txt(W.l3x,230,388,"no row: this position cannot be used",{fs:14,wt:700,fill:BAD});
W.p3=P("one learned vector per position, up to a fixed limit",300,470,Object.assign({fs:14,icon:"check"},OK));W.n3=note(300,512,"Early models such as BERT used a table like this, with 512 rows.");
/* 4 rope */
W.r4=G();[[150,"dog bites man",0,40,"positions 0 and 2"],[430,"the dog bites man",20,60,"positions 1 and 3"]].forEach((c,ci)=>{const cx=c[0],cy=200,R=76,x=ci?310:40;panel(W.r4,x,50,250,300,c[1],"rotate-cw");
mk("circle",{cx,cy,r:R,fill:"none",stroke:"#b8ad9b","stroke-width":1.5,"stroke-dasharray":"5 5"},W.r4);
const pt=(a,r)=>[cx+r*Math.cos(a*Math.PI/180),cy-r*Math.sin(a*Math.PI/180)];
[[c[2],"dog","#3f7a22"],[c[3],"man","#b45309"]].forEach(a=>{const e=pt(a[0],R-8);arrow(W.r4,cx,cy,e[0],e[1],{stroke:a[2],sw:3.2});const l=pt(a[0],R+22);txt(W.r4,l[0],l[1]+5,a[1],{fs:13,wt:700,a:"middle",fill:a[2]})});
const s=pt(c[2],40),e=pt(c[3],40);mk("path",{d:`M${s[0]} ${s[1]} A40 40 0 0 0 ${e[0]} ${e[1]}`,fill:"none",stroke:EDGE,"stroke-width":2.2},W.r4);
txt(W.r4,cx,306,c[4],{fs:12.5,fill:MUTE,a:"middle",wt:600});txt(W.r4,cx,330,"angle gap: 40°",{fs:13,fill:GOOD,a:"middle",wt:700})});
W.r4p=P("same gap between the tokens: same angle",300,396,Object.assign({fs:14,icon:"check"},OK));
W.r4n=note(300,440,"The angle of a token is its position x 20° (example).");W.r4n2=note(300,462,"Only the difference between two angles reaches the score.");
/* 5 extend */
W.e5=G();
[[100,"Training: positions 0 to 4,096",240,"#cfe5b4",0],[200,"Longer text: positions 0 to 8,192",480,"#cfe5b4",1],[346,"Squeezed: 0 to 8,192 divided by 2",240,"#cfe5b4",0]].forEach((r,i)=>{txt(W.e5,60,r[0]-12,r[1],{fs:14,wt:700});mk("rect",{x:60,y:r[0],width:r[2],height:34,rx:6,fill:r[3],stroke:EDGE,"stroke-width":1.8},W.e5);if(r[4]){mk("rect",{x:300,y:r[0],width:240,height:34,rx:6,fill:"#fde9d6",stroke:BAD,"stroke-width":1.8},W.e5);txt(W.e5,420,r[0]+22,"never seen in training",{fs:13,wt:700,fill:BAD,a:"middle"});txt(W.e5,180,r[0]+22,"seen",{fs:13,wt:700,fill:"#2c4a17",a:"middle"})}else txt(W.e5,180,r[0]+22,i?"all inside the trained range":"seen",{fs:13,wt:700,fill:"#2c4a17",a:"middle"})});
W.e5a=arrow(svg,300,240,200,304,{stroke:GOOD,sw:3});reg(W.e5a);W.e5t=T(318,278,"position 6,000 becomes 3,000",{fs:12.5,wt:700,fill:GOOD,a:"start"});
W.e5p=P("then a short fine-tune lets the model adapt",300,444,Object.assign({fs:14,icon:"check"},OK));
W.e5n=note(300,490,"4,096 and 8,192 are example sizes.");W.e5n2=note(300,512,"This is called position interpolation.");W.e5n3=note(300,534,"ALiBi, another method, penalises scores by distance.");
/* 6 solved */
W.f6=G();[[40,"dog bites man",SA],[310,"man bites dog",SB]].forEach((c,ci)=>{panel(W.f6,c[0],50,250,300,c[1],"text");c[2].forEach((r,i)=>{const y=102+i*80,v=add(WV[r[0]],PV[r[1]]);const hl=r[0]=="dog";if(hl)mk("rect",{x:c[0]+8,y:y-6,width:234,height:72,rx:8,fill:"#fff3d1",stroke:"#e0b052","stroke-width":1.6},W.f6);txt(W.f6,c[0]+18,y+14,r[0]+" (position "+r[1]+")",{fs:13,wt:700});strip(W.f6,c[0]+18,y+24,v,46,32,hl?"#e0b052":"#6aa5d6")})});
W.f6p=P("same words, different positions: different inputs",300,404,Object.assign({fs:14,icon:"check"},OK));W.f6n=note(300,452,"Attention can now give different results for the two sentences.");W.f6n2=note(300,474,"Example numbers: words plus position vectors, rounded to one decimal.");
hid(ALL);
}
const STEPS=[
tl=>{only(tl,W.s0,W.b0,W.x0,W.n0,W.n0b);fade(tl,W.s0,.4);fade(tl,W.b0,2.4);pin(tl,W.x0,4.4);inn(tl,W.n0,5.2);inn(tl,W.n0b,5.6)},
tl=>{only(tl,W.a1,W.a1p,W.a1n);fade(tl,W.a1,.5);pin(tl,W.a1p,4.6);inn(tl,W.a1n,5.4)},
tl=>{only(tl,W.w2,W.t2,W.p2);fade(tl,W.w2,.5);fade(tl,W.t2,3.6);pin(tl,W.p2,5.8)},
tl=>{only(tl,W.l3,W.l3x,W.p3,W.n3);fade(tl,W.l3,.5);fade(tl,W.l3x,3.2);pin(tl,W.p3,4.8);inn(tl,W.n3,5.6)},
tl=>{only(tl,W.r4,W.r4p,W.r4n,W.r4n2);fade(tl,W.r4,.5);pin(tl,W.r4p,4.2);inn(tl,W.r4n,5.0);inn(tl,W.r4n2,5.6)},
tl=>{only(tl,W.e5,W.e5a,W.e5t,W.e5p,W.e5n,W.e5n2,W.e5n3);fade(tl,W.e5,.5);draw(tl,W.e5a,3.6,.8);fade(tl,W.e5t,4.2,.4);pin(tl,W.e5p,5.4);inn(tl,W.e5n,6.2);inn(tl,W.e5n2,6.6);inn(tl,W.e5n3,7.0)},
tl=>{only(tl,W.f6,W.f6p,W.f6n,W.f6n2);fade(tl,W.f6,.5);pin(tl,W.f6p,3.6);inn(tl,W.f6n,4.4);inn(tl,W.f6n2,5.0)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Does attention know the order of the words?",h:"Attention does not see order",b:`<p>Compare <b>dog bites man</b> and <b>man bites dog</b>. Same three words, very different meaning.</p><p>Attention (see Attention) mixes vectors by weights, and a word vector does not say where the word sits. Both sentences give it the same three vectors, so it cannot tell them apart.</p>`,k:"Without extra information, order is invisible to attention.",f:"Example vectors with 4 numbers each."},
{t:"Add position",tag:"STEP 1",q:"How can a vector carry its place in the sentence?",h:"Add a position vector",b:`<p>Give every position its own <b>position vector</b>, a list of numbers just for that place. Add it to the word vector before attention.</p><p>Now dog at position 0 and dog at position 2 enter attention as different vectors.</p>`,k:"Input = word vector + position vector.",f:"Example numbers rounded to one decimal. The next steps show how position vectors can be made."},
{t:"Sinusoidal",tag:"STEP 2",q:"Where do the position vectors come from?",h:"Sinusoidal: made by a formula",b:`<p>The original Transformer made them from sine and cosine waves. Each number in a vector follows its own wave, fast or slow, and a position reads one value from each wave.</p><p>Nothing is learned: the formula gives a vector for any position number.</p>`,k:"Sinusoidal positions are fixed by a formula, not learned.",f:"Computed with the formula of the original paper for vectors of 4 numbers. Real models use hundreds of numbers and many wave speeds."},
{t:"Learned",tag:"STEP 3",q:"Could the model learn its own position vectors?",h:"Learned: a table of position vectors",b:`<p>Another way is a table with one row per position, trained together with the model, like the embedding table.</p><p>It is simple, but there are only rows up to a fixed maximum. BERT, an early model, used this with 512 positions.</p>`,k:"Learned positions: one trained vector per position, up to a fixed limit.",f:"Row values are examples. 512 is BERT's limit; other models use other limits."},
{t:"RoPE",tag:"STEP 4",q:"Can attention use distance instead of place?",h:"RoPE: rotate by position",b:`<p><b>RoPE</b> (rotary position embedding) adds nothing. It turns the query and the key of each token by an angle that grows with its position.</p><p>When two tokens are compared, only the difference of their angles matters, so the score depends on how far apart the tokens are. Many open models use RoPE.</p>`,k:"RoPE makes attention depend on the distance between tokens.",f:"Example angle: 20 degrees per position. Real RoPE rotates pairs of numbers, each pair at its own speed."},
{t:"Longer text",tag:"STEP 5",q:"What if the text is longer than in training?",h:"Extending the context length",b:`<p>A model trained on positions up to 4,096 has never seen position 6,000, and quality can drop badly.</p><p><b>Position interpolation</b> squeezes the positions of a longer text into the trained range, here by dividing them by 2, then fine-tunes briefly.</p>`,k:"A longer context needs positions the model can handle.",f:"4,096 and 8,192 are example sizes. Position interpolation was shown for models that use RoPE."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"Can attention now tell the two sentences apart?",h:"Now order changes the input",b:`<p>In dog bites man, dog is at position 0 and enters as [0.8, 1.1, 0.6, 1.2]. In man bites dog, dog is at position 2 and enters as [1.7, -0.3, 0.6, 1.2].</p><p>Same words, different inputs, so attention can give different results.</p>`,k:"Position information turns a bag of words into a sentence.",f:"Example numbers. Which position method a model uses is decided when it is built."}];
const LEARN=["Why attention ignores order","How a position vector is added","What sinusoidal positions are","What learned positions are","What RoPE does","How the context length is extended","How order changes the input"];
const LMAP=[0,1,2,3,4,5,6,7];
const MQ=[["Information about where each token sits, which attention does not have on its own",1,"Right. Attention only mixes vectors, so the order has to be put into them."],["The meaning of each token",0,"No. Meaning comes from the embedding. Positional encoding adds place."],["A limit on how many tokens a user may send",0,"No. Limits come from the model's context window, not from the encoding itself."]];
