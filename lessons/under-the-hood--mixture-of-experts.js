let ALL=[];const reg=(...e)=>{ALL.push(...e.flat());return e[0]};
const only=(tl,...keep)=>{const k=keep.flat();out(tl,ALL.filter(e=>!k.includes(e)),0,.4)};
const G=()=>reg(mk("g",{},svg));
const P=(t,x,y,o)=>{const g=pill(svg,t,o);S(g,{x,y});g._x=x;g._y=y;return reg(g)};
const T=(x,y,s,o)=>reg(txt(svg,x,y,s,o));
const note=(x,y,s,o)=>T(x,y,s,Object.assign({fs:13,fill:MUTE,a:"middle"},o||{}));
const pin=(tl,g,at)=>inn(tl,g,at,{x:g._x,y0:g._y});
const fade=(tl,e,at,d=.5)=>tl.to(e,{autoAlpha:1,duration:d},at);
const OK={fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD},NO={fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD};
/* Running example: the token "orange" goes through one mixture-of-experts layer with 8 experts, top 2 used.
   All router scores and routing choices are made-up examples. The 47B and 13B figures are from the Mixtral paper (rounded). */
const SCR=[.03,.05,.42,.02,.06,.31,.07,.04];const CH=[2,5];
const WTS=[SCR[2]/(SCR[2]+SCR[5]),SCR[5]/(SCR[2]+SCR[5])];
const CX=i=>69+66*i;
const TK=["The","king","ate","an","orange","because","he","was"];
const ROUTE=[[0,3],[1,6],[4,7],[0,3],[2,5],[3,7],[1,2],[4,5]];
function buildWorld(){resetWorld();ALL=[];
/* 0 dense */
W.d0=G();{const p=pill(W.d0,"orange",{fs:16,fill:"#fff3d1",stroke:"#e0b052"});S(p,{x:66,y:200});arrow(W.d0,108,200,138,200);
box(W.d0,140,100,300,200,{});txt(W.d0,290,126,"one big feed-forward network",{fs:13,fill:MUTE,a:"middle",wt:700});
for(let r=0;r<4;r++)for(let c=0;c<8;c++)mk("rect",{x:164+c*32,y:146+r*34,width:26,height:26,rx:5,fill:"#6aa5d6","fill-opacity":.75,stroke:EDGE,"stroke-width":1.2},W.d0);
arrow(W.d0,442,200,486,200);const o=pill(W.d0,"vector",{fs:14});S(o,{x:530,y:200})}
W.d0b=G();txt(W.d0b,60,350,"parameters used for this token",{fs:13,fill:MUTE,wt:600});mk("rect",{x:60,y:362,width:480,height:28,rx:6,fill:"#e8a798",stroke:EDGE,"stroke-width":1.6},W.d0b);txt(W.d0b,300,382,"all of them: 100%",{fs:15,wt:700,a:"middle"});
W.d0x=P("a bigger model costs more for every token",300,446,Object.assign({fs:15,icon:"x"},NO));W.d0n=note(300,494,"A dense layer uses all of its parameters for every token.");
/* 1 experts */
W.e1=G();txt(W.e1,300,76,"8 experts, each one a smaller feed-forward network",{fs:14,wt:700,a:"middle"});
W.e1b=[0,1,2,3,4,5,6,7].map(i=>{const g=mk("g",{},W.e1);const x=38+(i%4)*136,y=110+Math.floor(i/4)*140;box(g,x,y,116,110,{fill:BLUE});for(let r=0;r<2;r++)for(let c=0;c<4;c++)mk("rect",{x:x+16+c*22,y:y+40+r*26,width:18,height:18,rx:4,fill:"#6aa5d6","fill-opacity":.75,stroke:EDGE,"stroke-width":1},g);txt(g,x+58,y+26,"expert "+(i+1),{fs:13,wt:700,a:"middle"});return g});
W.e1p=P("a mixture of experts layer",300,440,Object.assign({fs:15,icon:"check"},OK));W.e1n=note(300,488,"Nobody assigns subjects to the experts by hand.");W.e1n2=note(300,510,"What each one becomes good at comes from training.");
/* compact scene */
W.tok=P("orange",300,50,{fs:16,fill:"#fff3d1",stroke:"#e0b052"});
W.ta=reg(arrow(svg,300,72,300,104));
W.rt=G();box(W.rt,210,108,180,60,{fill:DARK});txt(W.rt,300,134,"router",{fs:17,wt:700,fill:"#fff",a:"middle"});txt(W.rt,300,154,"a small network",{fs:11.5,fill:"#d9d0c0",a:"middle"});
W.fan=G();for(let i=0;i<8;i++)mk("line",{x1:300,y1:170,x2:CX(i),y2:296,stroke:"#b8ad9b","stroke-width":1.6},W.fan);
W.fanS=CH.map(i=>reg(mk("line",{x1:300,y1:170,x2:CX(i),y2:296,stroke:GOOD,"stroke-width":4},svg)));
W.ex=[0,1,2,3,4,5,6,7].map(i=>{const g=G();box(g,CX(i)-29,300,58,70,{fill:"#f3ead9",flat:1});txt(g,CX(i),340,"E"+(i+1),{fs:15,wt:700,a:"middle"});return g});
W.exl=CH.map(i=>{const g=G();box(g,CX(i)-29,300,58,70,{fill:"#cfe5b4",stroke:GOOD,sw:2.6,flat:1});txt(g,CX(i),340,"E"+(i+1),{fs:15,wt:700,a:"middle",fill:"#2c4a17"});return g});
W.sc=SCR.map((v,i)=>T(CX(i),392,v.toFixed(2),{fs:13,fill:MUTE,a:"middle",wt:600}));
W.scl=CH.map(i=>T(CX(i),392,SCR[i].toFixed(2),{fs:14,fill:GOOD,a:"middle",wt:700}));
W.sct=note(300,420,"router score for each expert (example)",{fs:12.5});
W.t2p=P("keep the top 2: expert 3 and expert 6",300,470,Object.assign({fs:15,icon:"check"},OK));
W.t2n=note(300,516,"Softmax turns the scores into weights that add up to 1.");
/* 3 combine */
W.mo=CH.map((i,k)=>reg(arrow(svg,CX(i),372,k?316:284,440,{stroke:GOOD,sw:2.6})));
W.wp=CH.map((i,k)=>P(WTS[k].toFixed(2),k?356:244,408,Object.assign({fs:13},OK)));
W.mp=P("weighted sum",300,462,{fs:15,fill:"#fff3d1",stroke:"#e0b052",icon:"combine"});
W.mn=P("the other 6 experts do no work for this token",300,520,Object.assign({fs:14,icon:"check"},OK));
W.mn2=note(300,556,"The result goes on to the next layer.");
/* 4 per-token routing */
W.g4=G();box(W.g4,40,50,520,410,{});txt(W.g4,300,76,"the two experts chosen for each token (example)",{fs:13,fill:MUTE,a:"middle",wt:700});
for(let j=0;j<8;j++)txt(W.g4,196+j*46,106,"E"+(j+1),{fs:13,wt:700,a:"middle",fill:MUTE});
TK.forEach((t,i)=>{const y=118+i*40,hl=i==4;if(hl)mk("rect",{x:50,y:y-2,width:500,height:36,rx:8,fill:"#fff3d1",stroke:"#e0b052","stroke-width":1.6},W.g4);txt(W.g4,64,y+23,t,{fs:15,wt:700});for(let j=0;j<8;j++){const on=ROUTE[i].includes(j);mk("rect",{x:196+j*46-18,y:y+3,width:36,height:26,rx:6,fill:on?"#7fae6a":"#f3ead9",stroke:on?GOOD:"#d5cab7","stroke-width":on?2:1.2},W.g4);if(on)txt(W.g4,196+j*46,y+22,"•",{fs:18,wt:700,a:"middle",fill:"#fff"})}});
W.p4=P("each token gets its own two experts",300,496,Object.assign({fs:15,icon:"check"},OK));W.n4=note(300,540,"In a real model every layer has its own router and its own experts.");
/* 5 active vs total */
W.a5=G();panel(W.a5,40,50,520,300,"Parameters (billions, rounded)","scale");
txt(W.a5,62,112,"dense model of the same total size",{fs:14,wt:700});mk("rect",{x:62,y:124,width:440,height:34,rx:6,fill:"#e8a798",stroke:EDGE,"stroke-width":1.6},W.a5);txt(W.a5,282,147,"47 used for every token",{fs:14,wt:700,a:"middle"});
txt(W.a5,62,206,"Mixtral 8x7B (mixture of experts)",{fs:14,wt:700});mk("rect",{x:62,y:218,width:440,height:34,rx:6,fill:"#f3ead9",stroke:EDGE,"stroke-width":1.6},W.a5);
W.a5a=mk("rect",{x:62,y:218,width:440*13/47,height:34,rx:6,fill:"#7fae6a",stroke:EDGE,"stroke-width":1.6},W.a5);txt(W.a5,62+440*13/47+10,241,"13 active",{fs:14,wt:700,fill:"#2c4a17"});txt(W.a5,496,241,"47 total",{fs:14,wt:700,a:"end",fill:MUTE});
txt(W.a5,62,292,"Not 8 x 7 = 56: attention and other parts are shared.",{fs:13,fill:MUTE});txt(W.a5,62,314,"Only the feed-forward networks are repeated as experts.",{fs:13,fill:MUTE});
W.p5=P("compute follows active, memory follows total",300,400,Object.assign({fs:15,icon:"check"},OK));
/* 6 trade-offs */
W.t6=G();panel(W.t6,40,50,520,180,"What you gain","thumbs-up",{head:"#cfe5b4"});panel(W.t6,40,250,520,250,"What it costs","triangle-alert",{head:"#fde9d6"});
["Less work per token than a dense model of the same size","More total parameters for a similar cost per token"].forEach((s,i)=>{const ic=iconEl("check",18);ic.setAttribute("x",58);ic.setAttribute("y",104+i*40);ic.setAttribute("color",GOOD);W.t6.appendChild(ic);txt(W.t6,86,118+i*40,s,{fs:13,wt:600})});
["All experts must sit in memory, not only the 2 in use","The router must spread tokens evenly, or some experts idle","Harder to train and to serve across many GPUs"].forEach((s,i)=>{const ic=iconEl("x",18);ic.setAttribute("x",58);ic.setAttribute("y",306+i*50);ic.setAttribute("color",BAD);W.t6.appendChild(ic);txt(W.t6,86,320+i*50,s,{fs:13,wt:600})});
W.p6=P("less compute per token, more memory and complexity",300,540,Object.assign({fs:14,icon:"scale"},OK));
/* 7 solved */
W.p7=P("orange visits 2 of 8 experts",300,470,Object.assign({fs:15,icon:"check"},OK));
W.b7=G();txt(W.b7,60,516,"Mixtral-sized model: 13 of 47 billion parameters used",{fs:13,fill:MUTE,wt:600});mk("rect",{x:60,y:524,width:480,height:22,rx:5,fill:"#f3ead9",stroke:EDGE,"stroke-width":1.4},W.b7);mk("rect",{x:60,y:524,width:480*13/47,height:22,rx:5,fill:"#7fae6a",stroke:EDGE,"stroke-width":1.4},W.b7);
hid(ALL);
}
const STEPS=[
tl=>{only(tl,W.d0,W.d0b,W.d0x,W.d0n);fade(tl,W.d0,.4);fade(tl,W.d0b,2.6);pin(tl,W.d0x,4.2);inn(tl,W.d0n,5.0)},
tl=>{only(tl,W.e1,W.e1p,W.e1n,W.e1n2);fade(tl,W.e1,.4);W.e1b.forEach((g,i)=>{tl.fromTo(g,{autoAlpha:0},{autoAlpha:1,duration:.4},.8+i*.25)});pin(tl,W.e1p,3.6);inn(tl,W.e1n,4.4);inn(tl,W.e1n2,4.8)},
tl=>{only(tl,W.tok,W.ta,W.rt,W.fan,W.fanS,W.ex,W.exl,W.sc,W.scl,W.sct,W.t2p,W.t2n);pin(tl,W.tok,.4);fade(tl,W.ta,.8);fade(tl,W.rt,1.0);fade(tl,W.fan,1.6);fade(tl,W.ex,2.0);fade(tl,W.sc,2.8);fade(tl,W.sct,3.0);W.fanS.forEach(l=>fade(tl,l,4.2));W.exl.forEach(g=>fade(tl,g,4.4));W.scl.forEach(g=>fade(tl,g,4.4));pin(tl,W.t2p,5.2);inn(tl,W.t2n,6.0)},
tl=>{only(tl,W.tok,W.ta,W.rt,W.fanS,W.ex,W.exl,W.mo,W.wp,W.mp,W.mn,W.mn2);pin(tl,W.tok,0);fade(tl,[W.ta,W.rt,W.fanS,W.ex,W.exl],0,.01);tl.to(W.ex.filter((g,i)=>!CH.includes(i)),{autoAlpha:.3,duration:.5},.6);W.mo.forEach((a,k)=>draw(tl,a,1.2+k*.3,.7));W.wp.forEach((p,k)=>pin(tl,p,2.0+k*.3));pin(tl,W.mp,3.0);pin(tl,W.mn,4.0);inn(tl,W.mn2,5.0)},
tl=>{only(tl,W.g4,W.p4,W.n4);fade(tl,W.g4,.5);pin(tl,W.p4,4.4);inn(tl,W.n4,5.2)},
tl=>{only(tl,W.a5,W.p5);fade(tl,W.a5,.5);pin(tl,W.p5,5.6)},
tl=>{only(tl,W.t6,W.p6);fade(tl,W.t6,.5);pin(tl,W.p6,4.6)},
tl=>{only(tl,W.tok,W.ta,W.rt,W.fanS,W.ex,W.exl,W.p7,W.b7);pin(tl,W.tok,.4);fade(tl,[W.ta,W.rt],.8);fade(tl,W.fanS,1.2);fade(tl,W.ex,1.4);fade(tl,W.exl,1.8);tl.to(W.ex.filter((g,i)=>!CH.includes(i)),{autoAlpha:.3,duration:.5},2.4);pin(tl,W.p7,3.2);fade(tl,W.b7,4.2)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why is a bigger model costly?",h:"A dense model uses everything for every token",b:`<p>In the Transformer (see Transformer) each block has a feed-forward network. In a <b>dense</b> model, every token goes through all of it.</p><p>Add parameters to make the model smarter and every single token, such as orange, gets more expensive.</p>`,k:"Dense: more parameters means more work for every token.",f:"Simplified: attention layers also hold parameters."},
{t:"Experts",tag:"STEP 1",q:"Can we have a big model without using all of it?",h:"Split the feed-forward network into experts",b:`<p>A <b>mixture of experts</b> (MoE) layer replaces the one big feed-forward network with several smaller ones, called <b>experts</b>. Here there are 8.</p><p>Nobody gives the experts subjects by hand. What each one becomes good at comes from training.</p>`,k:"An expert is one feed-forward network among several.",f:"8 experts with 2 used per token is the setup of Mixtral 8x7B. Other models use other numbers."},
{t:"Router",tag:"STEP 2",q:"Who decides which experts see a token?",h:"The router picks the experts",b:`<p>A small network called the <b>router</b> gives every expert a score for the current token. Softmax turns the scores into weights (see Attention).</p><p>Only the top 2 are used. For orange these are expert 3 and expert 6.</p>`,k:"Router: score all experts, keep the top few.",f:"Example scores. The router is trained together with the rest of the model."},
{t:"Combine",tag:"STEP 3",q:"How do two experts give one answer?",h:"Combine the chosen experts",b:`<p>Orange goes through expert 3 and expert 6 only. The other 6 experts do no work for this token.</p><p>Their outputs are mixed with the router weights, 0.58 and 0.42. The result goes on to the next layer.</p>`,k:"Output = router weights times the outputs of the chosen experts.",f:"Example numbers. 0.58 and 0.42 are the two kept scores rescaled to add up to 1; designs differ in this detail."},
{t:"Per token",tag:"STEP 4",q:"Do all tokens use the same two experts?",h:"Each token gets its own experts",b:`<p>The router decides again for every token. King goes to experts 2 and 7, orange to 3 and 6, and he to 2 and 3.</p><p>Over a whole text, training tries to spread the tokens over all the experts.</p>`,k:"Routing is decided per token, in every layer.",f:"Invented routing. Real routing is learned and usually has no simple human description."},
{t:"Active vs total",tag:"STEP 5",q:"How big is the model, and how much of it works?",h:"Total versus active parameters",b:`<p><b>Total parameters</b> are all the numbers the model stores. <b>Active parameters</b> are the ones used for one token.</p><p>Mixtral 8x7B has about 47 billion in total but only about 13 billion active per token. Only its feed-forward networks are repeated as experts, so the total is less than 8 x 7.</p>`,k:"Compute per token follows the active parameters. Memory follows the total.",f:"Figures rounded from the Mixtral paper. The dense bar is a comparison, not a real model."},
{t:"Trade-offs",tag:"STEP 6",q:"What is the catch?",h:"Trade-offs",b:`<p>An MoE model does less work per token than a dense model of the same total size, so it can be large and still fast per token.</p><p>But all experts must stay in memory, the router must spread tokens fairly, and training and serving are harder.</p>`,k:"MoE trades memory and complexity for cheaper compute per token.",f:"Training usually adds a term that pushes tokens to spread over experts, described in the Switch Transformer paper."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"Does that fix the cost problem?",h:"A big model, a small bill per token",b:`<p>Orange visits only 2 of the 8 experts. A Mixtral-sized model does the work of about 13 billion parameters, not 47 billion.</p><p>The model keeps its large total size and pays only for the experts it uses.</p>`,k:"Mixture of experts: big in total, small in use.",f:"Mixtral 8x7B matches or beats the dense Llama 2 70B on the benchmarks in its paper. Your task may differ, so test it."}];
const LEARN=["Why dense models are costly","What an expert is","What the router does","How the chosen experts are combined","Why routing differs per token","Total versus active parameters","The trade-offs","How a big model gets cheap per token"];
const LMAP=[0,1,2,3,4,5,6,7,8];
const MQ=[["It sends each token to a few experts, so only part of the model works per token",1,"Right. The model is big in total but each token uses only a few experts."],["It makes every token pass through all experts",0,"No. That would be a dense model, with no saving."],["It uses a smaller model for short texts and a bigger one for long texts",0,"No. The choice is made for every token, inside the model."]];
