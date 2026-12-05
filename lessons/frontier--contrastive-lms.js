/* Running example: the sentence start 'Our coffee shop opened in'. Probabilities are invented examples. */
function buildWorld(){resetWorld();
const E0=[];W.s0=E0;
const c0_0=panel(svg,20,140,272,106,"Training side","database",{head:"#dbe7ff"});
txt(c0_0,34,206,"learn embeddings",{fs:13,fill:TXT,wt:500});
txt(c0_0,34,232,"by comparing pairs",{fs:13,fill:TXT,wt:500});
const c0_1=panel(svg,308,140,272,106,"Decoding side","message-square",{head:"#dbe7ff"});
txt(c0_1,322,206,"choose the next word",{fs:13,fill:TXT,wt:500});
txt(c0_1,322,232,"by comparing two models",{fs:13,fill:TXT,wt:500});
E0.push(c0_0,c0_1);
Object.assign(W,{c0_0,c0_1});
const E1=[];W.s1=E1;
const tb1=panel(svg,20,140,560,188,"Training pairs (example)","table-2",{head:"#dbe7ff"});
txt(tb1,34,202,"Photo",{fs:12,fill:MUTE,wt:600});
txt(tb1,164,202,"Caption",{fs:12,fill:MUTE,wt:600});
txt(tb1,330,202,"Training does",{fs:12,fill:MUTE,wt:600});
const r1_0=mk("g",{},svg);
mk("rect",{x:28,y:222,width:544,height:30,rx:6,fill:"#d9ecc6","fill-opacity":.8},r1_0);
txt(r1_0,34,242,"dog photo",{fs:13,fill:TXT,wt:700});
txt(r1_0,164,242,"a dog",{fs:13,fill:TXT,wt:500});
txt(r1_0,330,242,"pull closer",{fs:13,fill:GOOD,wt:500});
const r1_1=mk("g",{},svg);
mk("rect",{x:28,y:256,width:544,height:30,rx:6,fill:"#fbd5c8","fill-opacity":.8},r1_1);
txt(r1_1,34,276,"dog photo",{fs:13,fill:TXT,wt:700});
txt(r1_1,164,276,"a car",{fs:13,fill:TXT,wt:500});
txt(r1_1,330,276,"push apart",{fs:13,fill:BAD,wt:500});
const r1_2=mk("g",{},svg);
mk("rect",{x:28,y:290,width:544,height:30,rx:6,fill:"#d9ecc6","fill-opacity":.8},r1_2);
txt(r1_2,34,310,"car photo",{fs:13,fill:TXT,wt:700});
txt(r1_2,164,310,"a car",{fs:13,fill:TXT,wt:500});
txt(r1_2,330,310,"pull closer",{fs:13,fill:GOOD,wt:500});
E1.push(tb1,r1_0,r1_1,r1_2);
Object.assign(W,{tb1,r1_0,r1_1,r1_2});
const E2=[];W.s2=E2;
const n2_0=pill(svg,"Pairs",{fs:13,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"copy",w:123});S(n2_0,{x:100,y:190});
const t2_0=mk("g",{},svg);
txt(t2_0,100,226,"match and",{fs:12,fill:MUTE,a:"middle"});
txt(t2_0,100,244,"mismatch",{fs:12,fill:MUTE,a:"middle"});
const a2_0=arrow(svg,184,190,216,190);
const n2_1=pill(svg,"Encoder",{fs:13,fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3",icon:"brain",w:123});S(n2_1,{x:300,y:190});
const t2_1=mk("g",{},svg);
txt(t2_1,300,226,"learns to",{fs:12,fill:MUTE,a:"middle"});
txt(t2_1,300,244,"compare",{fs:12,fill:MUTE,a:"middle"});
const a2_1=arrow(svg,384,190,416,190);
const n2_2=pill(svg,"Embedding map",{fs:13,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"map",w:123});S(n2_2,{x:500,y:190});
const t2_2=mk("g",{},svg);
txt(t2_2,500,226,"matches sit",{fs:12,fill:MUTE,a:"middle"});
txt(t2_2,500,244,"close",{fs:12,fill:MUTE,a:"middle"});
E2.push(n2_0,t2_0,a2_0,n2_1,t2_1,a2_1,n2_2,t2_2);
Object.assign(W,{n2_0,t2_0,a2_0,n2_1,t2_1,a2_1,n2_2,t2_2});
const E3=[];W.s3=E3;
const bx3=mk("g",{},svg);box(bx3,20,140,560,212);txt(bx3,40,168,"Expert model: next word chances (example %)",{fs:12,fill:MUTE,wt:600});
const bars3=[];
const br3_0=mk("g",{},svg);txt(br3_0,40,211,"the",{fs:13.5,wt:700});mk("rect",{x:215,y:197,width:260,height:18,rx:5,fill:"#e8dfd2"},br3_0);const bf3_0=mk("rect",{x:215,y:197,width:0,height:18,rx:5,fill:"#b45309"},br3_0);const bt3_0=txt(br3_0,560,211,"0",{fs:14,wt:700,a:"end"});bars3.push({f:bf3_0,t:bt3_0,v:30,m:100,u:"%"});
const br3_1=mk("g",{},svg);txt(br3_1,40,265,"2019",{fs:13.5,wt:700});mk("rect",{x:215,y:251,width:260,height:18,rx:5,fill:"#e8dfd2"},br3_1);const bf3_1=mk("rect",{x:215,y:251,width:0,height:18,rx:5,fill:"#1d4ed8"},br3_1);const bt3_1=txt(br3_1,560,265,"0",{fs:14,wt:700,a:"end"});bars3.push({f:bf3_1,t:bt3_1,v:15,m:100,u:"%"});
const br3_2=mk("g",{},svg);txt(br3_2,40,319,"Lisbon",{fs:13.5,wt:700});mk("rect",{x:215,y:305,width:260,height:18,rx:5,fill:"#e8dfd2"},br3_2);const bf3_2=mk("rect",{x:215,y:305,width:0,height:18,rx:5,fill:"#3f7a22"},br3_2);const bt3_2=txt(br3_2,560,319,"0",{fs:14,wt:700,a:"end"});bars3.push({f:bf3_2,t:bt3_2,v:12,m:100,u:"%"});
const nt3_0=txt(svg,300,512,"Plain choice would pick the.",{fs:13,fill:MUTE,a:"middle"});
E3.push(bx3,br3_0,br3_1,br3_2,nt3_0);
Object.assign(W,{bx3,br3_0,br3_1,br3_2,nt3_0,bars3});
const E4=[];W.s4=E4;
const tb4=panel(svg,20,140,560,188,"Expert / amateur (example)","scale",{head:"#dbe7ff"});
txt(tb4,34,202,"Word",{fs:12,fill:MUTE,wt:600});
txt(tb4,186,202,"Expert",{fs:12,fill:MUTE,wt:600});
txt(tb4,313,202,"Amateur",{fs:12,fill:MUTE,wt:600});
txt(tb4,439,202,"Ratio",{fs:12,fill:MUTE,wt:600});
const r4_0=mk("g",{},svg);
txt(r4_0,34,242,"the",{fs:13,fill:TXT,wt:700});
txt(r4_0,186,242,"30%",{fs:13,fill:TXT,wt:500});
txt(r4_0,313,242,"45%",{fs:13,fill:TXT,wt:500});
txt(r4_0,439,242,"0.7",{fs:13,fill:TXT,wt:500});
const r4_1=mk("g",{},svg);
txt(r4_1,34,276,"2019",{fs:13,fill:TXT,wt:700});
txt(r4_1,186,276,"15%",{fs:13,fill:TXT,wt:500});
txt(r4_1,313,276,"10%",{fs:13,fill:TXT,wt:500});
txt(r4_1,439,276,"1.5",{fs:13,fill:TXT,wt:500});
const r4_2=mk("g",{},svg);
mk("rect",{x:28,y:290,width:544,height:30,rx:6,fill:"#d9ecc6","fill-opacity":.8},r4_2);
txt(r4_2,34,310,"Lisbon",{fs:13,fill:TXT,wt:700});
txt(r4_2,186,310,"12%",{fs:13,fill:TXT,wt:500});
txt(r4_2,313,310,"2%",{fs:13,fill:TXT,wt:500});
txt(r4_2,439,310,"6.0",{fs:13,fill:GOOD,wt:500});
E4.push(tb4,r4_0,r4_1,r4_2);
Object.assign(W,{tb4,r4_0,r4_1,r4_2});
const E5=[];W.s5=E5;
const c5_0=panel(svg,20,140,272,132,"Gains","circle-check",{head:"#d9ecc6"});
txt(c5_0,34,206,"less generic text",{fs:13,fill:GOOD,wt:600});
txt(c5_0,34,232,"no retraining",{fs:13,fill:GOOD,wt:600});
const c5_1=panel(svg,308,140,272,132,"Costs","coins",{head:"#fbd5c8"});
txt(c5_1,322,206,"second model",{fs:13,fill:BAD,wt:600});
txt(c5_1,322,232,"tuning needed",{fs:13,fill:BAD,wt:600});
txt(c5_1,322,258,"plausibility limit",{fs:13,fill:BAD,wt:600});
E5.push(c5_0,c5_1);
Object.assign(W,{c5_0,c5_1});
const E6=[];W.s6=E6;
const n6_0=pill(svg,"Our coffee shop opened in",{fs:13.5,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"message-square"});S(n6_0,{x:170,y:154});
const a6_0=arrow(svg,170,171,170,233);
const n6_1=pill(svg,"Expert vs amateur",{fs:13.5,fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3",icon:"scale"});S(n6_1,{x:170,y:250});
const a6_1=arrow(svg,170,267,170,329);
const t6_1=mk("g",{},svg);
txt(t6_1,330,254,"ratio picks the winner",{fs:13,fill:MUTE});
const n6_2=pill(svg,"Lisbon",{fs:13.5,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"circle-check"});S(n6_2,{x:170,y:346});
const t6_2=mk("g",{},svg);
txt(t6_2,330,350,"not the generic the",{fs:13,fill:MUTE});
const pk6=dot(svg);
const bd6=pill(svg,"Contrast: in training and in decoding",{fs:13,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"sparkles"});S(bd6,{x:300,y:482});
E6.push(n6_0,a6_0,n6_1,a6_1,t6_1,n6_2,t6_2,bd6);
E6.push(pk6);
Object.assign(W,{n6_0,a6_0,n6_1,a6_1,t6_1,n6_2,t6_2,bd6,pk6});
hid(...W.s0,...W.s1,...W.s2,...W.s3,...W.s4,...W.s5,...W.s6);
}
const STEPS=[
tl=>{const {c0_0,c0_1}=W;inn(tl,c0_0,0.50);inn(tl,c0_1,0.80);},
tl=>{const {tb1,r1_0,r1_1,r1_2}=W;out(tl,[...W.s0],0,.35);inn(tl,tb1,0.50);inn(tl,r1_0,0.65);inn(tl,r1_1,0.95);inn(tl,r1_2,1.25);},
tl=>{const {n2_0,t2_0,a2_0,n2_1,t2_1,a2_1,n2_2,t2_2}=W;out(tl,[...W.s1],0,.35);inn(tl,n2_0,0.50,{x:100,y0:190});inn(tl,t2_0,1.00);inn(tl,a2_0,1.25);inn(tl,n2_1,1.50,{x:300,y0:190});inn(tl,t2_1,2.00);inn(tl,a2_1,2.25);inn(tl,n2_2,2.50,{x:500,y0:190});inn(tl,t2_2,3.00);},
tl=>{const {bx3,br3_0,br3_1,br3_2,nt3_0,bars3}=W;out(tl,[...W.s2],0,.35);tl.to(bx3,{autoAlpha:1,duration:.4},.4);tl.to(br3_0,{autoAlpha:1,duration:.3},0.90);tl.to(bars3[0].f,{attr:{width:260*bars3[0].v/bars3[0].m},duration:.7,ease:"power2.out"},0.90);count(tl,bars3[0].t,0,bars3[0].v,0.90,.7,v=>Math.round(v).toLocaleString("en-US")+bars3[0].u);tl.to(br3_1,{autoAlpha:1,duration:.3},1.70);tl.to(bars3[1].f,{attr:{width:260*bars3[1].v/bars3[1].m},duration:.7,ease:"power2.out"},1.70);count(tl,bars3[1].t,0,bars3[1].v,1.70,.7,v=>Math.round(v).toLocaleString("en-US")+bars3[1].u);tl.to(br3_2,{autoAlpha:1,duration:.3},2.50);tl.to(bars3[2].f,{attr:{width:260*bars3[2].v/bars3[2].m},duration:.7,ease:"power2.out"},2.50);count(tl,bars3[2].t,0,bars3[2].v,2.50,.7,v=>Math.round(v).toLocaleString("en-US")+bars3[2].u);inn(tl,nt3_0,3.50);},
tl=>{const {tb4,r4_0,r4_1,r4_2}=W;out(tl,[...W.s3],0,.35);inn(tl,tb4,0.50);inn(tl,r4_0,0.65);inn(tl,r4_1,0.95);inn(tl,r4_2,1.25);},
tl=>{const {c5_0,c5_1}=W;out(tl,[...W.s4],0,.35);inn(tl,c5_0,0.50);inn(tl,c5_1,0.80);},
tl=>{const {n6_0,a6_0,n6_1,a6_1,t6_1,n6_2,t6_2,bd6,pk6}=W;out(tl,[...W.s5],0,.35);inn(tl,n6_0,0.50,{x:170,y0:154});inn(tl,a6_0,0.80);inn(tl,n6_1,0.95,{x:170,y0:250});inn(tl,a6_1,1.25);inn(tl,t6_1,1.40);inn(tl,n6_2,1.55,{x:170,y0:346});inn(tl,t6_2,1.85);inn(tl,bd6,2.20,{x:300,y0:482});tl.set(pk6,{x:170,y:154,autoAlpha:1},2.40);tl.to(pk6,{y:346,duration:1.05,ease:"power1.inOut"},2.40);tl.to(pk6,{autoAlpha:0,duration:.2},3.45);}
];
const N=[
{
"t": "Problem",
"tag": "THE PROBLEM",
"q": "What does contrastive mean here?",
"h": "Two meanings, one name",
"b": "<p><b>Contrastive</b> is used for two different ideas in language models. One is about training; the other is about choosing the next word.</p><p>We take both, starting with a problem each solves.</p>",
"k": "Same word, two separate techniques.",
"f": "Verify: the topic title is broad; this lesson covers the two best-documented meanings."
},
{
"t": "Objective",
"tag": "STEP 1",
"q": "How does contrast help training?",
"h": "Pull together, push apart",
"b": "<p>In a <b>contrastive objective</b> the model sees pairs. A matching pair, like a photo of a dog and the caption a dog, is pulled closer in embedding space.</p><p>A mismatched pair, like the same photo and the caption a car, is pushed apart.</p>",
"k": "Learn by comparing matches with non-matches."
},
{
"t": "Result",
"tag": "STEP 2",
"q": "What do we end up with?",
"h": "A useful embedding space",
"b": "<p>After many pairs, things that belong together sit near each other. You can then search by meaning (see Embedding).</p><p>SimCSE does this for sentences, and CLIP does it for images and text.</p>",
"k": "Contrast training shapes the embedding space."
},
{
"t": "Decoding",
"tag": "STEP 3",
"q": "What about choosing the next word?",
"h": "The generic-word problem",
"b": "<p>Our text starts: <b>Our coffee shop opened in</b>. The most likely next word is often a safe, generic one like the.</p><p>Picking the single most likely word gives bland or repetitive text.</p>",
"k": "The most likely word is not always the most useful.",
"f": "Probabilities are invented examples."
},
{
"t": "Contrast",
"tag": "STEP 4",
"q": "What does a weak model add?",
"h": "Expert versus amateur",
"b": "<p>Contrastive decoding also asks a smaller, weaker <b>amateur</b> model. Generic words like the are easy for it too, so it likes them a lot.</p><p>Divide the expert's chance by the amateur's: a word the expert likes far more than the amateur is the better pick.</p>",
"k": "Favour words the strong model likes and the weak one does not.",
"f": "Simplified: the paper compares log probabilities and only considers words the expert finds plausible."
},
{
"t": "Trade-offs",
"tag": "STEP 5",
"q": "What does it cost?",
"h": "Costs and limits",
"b": "<p>You must run a second model for every word, and the amateur has to be chosen sensibly.</p><p>Without a plausibility limit, the method could favour odd words, so real versions restrict candidates.</p>",
"k": "Better text, at the cost of extra compute."
},
{
"t": "Solved",
"tag": "PROBLEM SOLVED",
"q": "What gets chosen after Our coffee shop opened in?",
"h": "Lisbon",
"b": "<p>The expert preferred Lisbon much more than the amateur did, so contrastive decoding picks it over the.</p><p>Training-side contrast shapes embeddings; decoding-side contrast shapes word choice.</p>",
"k": "Two uses of contrast, two stages of a model's life."
}
];
const LEARN=["Contrastive objectives", "What the training gives", "Choosing the next word", "Contrastive decoding", "Trade-offs", "The sentence continued"];
const LMAP=[0, 1, 2, 3, 4, 5, 6];
const MQ=[["A strong expert model's preference against a weak amateur model's preference", 1, "Right. Words the expert likes far more than the amateur are favoured."], ["Two random samples", 0, "No. It compares two different models, not random samples."], ["Two different prompts", 0, "No. The prompt is the same; the models differ."]];
