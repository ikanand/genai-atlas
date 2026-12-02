/* Running example: "I love unbelievably good coffee". Splits and IDs are examples; real tokenizers differ. */
const TK=[["I",40],[" love",3021],[" un",555],["believ",29418],["ably",1590],[" good",1695],[" coffee",8083]];
const TCOL=["#dbe7ff","#e6f1dc","#fde9d6","#e4dcf7","#fde68a","#d9ecc6","#fbe3b8"];
function buildWorld(){resetWorld();
W.sent=pill(svg,"I love unbelievably good coffee",{fs:18,icon:"message-square"});S(W.sent,{x:300,y:70});
/* step 1: numbers only */
W.mdl=pill(svg,"LLM: works with numbers only",{fs:16,icon:"brain",fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"});S(W.mdl,{x:300,y:330});
W.a1=arrow(svg,300,98,300,298,{stroke:BAD});W.x1=pill(svg,"letters do not fit",{fs:14,icon:"x",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD});S(W.x1,{x:300,y:200});
W.need=pill(svg,"text must become numbers first",{fs:14,fill:AMBER,stroke:"#b4561c",tc:"#7a3410"});S(W.need,{x:300,y:430});
/* step 2: whole-word list fails */
W.list=panel(svg,40,130,250,330,"Word list","list-ordered");
const WL=[["1","I"],["2","love"],["3","good"],["4","coffee"],["5","tea"],["...","..."]];W.wl=WL.map((r,i)=>{const g=mk("g",{},W.list);txt(g,60,192+i*42,r[0],{fs:14,fill:MUTE,wt:600});txt(g,110,192+i*42,r[1],{fs:16,wt:700});return g});
W.find=mk("g",{},svg);const fw=pill(W.find,"unbelievably",{fs:17,fill:"#fde68a",stroke:"#b4561c"});S(fw,{x:440,y:230});W.fwq=fw;
W.nf=pill(svg,"not in the list",{fs:14,icon:"x",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD});S(W.nf,{x:440,y:300});
W.nf2=txt(svg,440,350,"New words, names, typos",{fs:13.5,fill:MUTE,a:"middle"});W.nf3=txt(svg,440,372,"and other languages keep",{fs:13.5,fill:MUTE,a:"middle"});W.nf4=txt(svg,440,394,"arriving. A list of every",{fs:13.5,fill:MUTE,a:"middle"});W.nf5=txt(svg,440,416,"word can never be complete.",{fs:13.5,fill:MUTE,a:"middle"});
/* step 3: pieces */
const widths=TK.map(t=>t[0].length*10+24),gap=6;W.tw=widths;let tot=widths.reduce((a,b)=>a+b,0)+gap*(TK.length-1);let x0=300-tot/2;
W.tx=widths.map(w=>{const c=x0+w/2;x0+=w+gap+0;return c});
W.chips=TK.map((t,i)=>{const g=mk("g",{},svg);const w=widths[i];mk("rect",{x:-w/2,y:-20,width:w,height:40,rx:8,fill:TCOL[i],stroke:EDGE,"stroke-width":1.8},g);txt(g,0,6,t[0].replace(/^ /,"·"),{fs:15.5,wt:700,a:"middle"});return g});
W.cut=[0,1,2,3,4,5].map(i=>{const x=W.tx[i]+widths[i]/2+gap/2;return mk("line",{x1:x,y1:50,x2:x,y2:94,stroke:BAD,"stroke-width":2.5,"stroke-dasharray":"4 3"},svg)});
W.pcap=pill(svg,"common words: one piece. rare words: several pieces",{fs:13.5,fill:GREENBG,stroke:GOOD,tc:"#2c4a17"});S(W.pcap,{x:300,y:290});
W.pn=txt(svg,300,330,"A dot (·) marks a space that belongs to the token.",{fs:12.5,fill:MUTE,a:"middle"});
W.pn2=txt(svg,300,352,"Pieces can be rebuilt into almost any word, so few words are unknown.",{fs:12.5,fill:MUTE,a:"middle"});
/* step 4: ids */
W.tbl=panel(svg,60,150,480,330,"Vocabulary: ID and token","table-2");
txt(W.tbl,86,214,"ID",{fs:12,fill:MUTE,wt:600});txt(W.tbl,200,214,"token",{fs:12,fill:MUTE,wt:600});
W.rows=TK.map((t,i)=>{const g=mk("g",{},W.tbl);const y=236+i*32;mk("rect",{x:74,y:y-14,width:452,height:28,rx:6,fill:TCOL[i],"fill-opacity":.7},g);txt(g,86,y+5,"#"+t[1],{fs:14,fill:MUTE,wt:600});txt(g,200,y+5,t[0].replace(/^ /,"·"),{fs:16,wt:700});return g});
W.idn=txt(svg,300,512,"The ID is the token's row number in the vocabulary list.",{fs:13.5,fill:MUTE,a:"middle",wt:600});
W.idn2=txt(svg,300,538,"Often around 100,000 rows. IDs here are examples.",{fs:12.5,fill:MUTE,a:"middle"});
W.idn3=txt(svg,300,562,"Later lesson: each ID picks a row of numbers (embedding).",{fs:12.5,fill:MUTE,a:"middle"});
/* step 5: words vs tokens */
W.c1=mk("g",{},svg);box(W.c1,50,130,500,110);txt(W.c1,70,160,"English, rule of thumb",{fs:12,fill:MUTE,wt:600});txt(W.c1,70,200,"1 token ≈ 4 characters ≈ ¾ of a word",{fs:19,wt:700});txt(W.c1,70,226,"so 100 tokens ≈ 75 words",{fs:14,fill:MUTE});
W.c2=mk("g",{},svg);box(W.c2,50,270,500,150);txt(W.c2,70,300,"Same meaning, different token counts (example numbers)",{fs:12,fill:MUTE,wt:600});
const LG=[["English","hello, how are you",6,"#3f7a22"],["Language B","same sentence",11,"#b45309"],["Code","a line of code",14,"#1d4ed8"]];
W.lg=LG.map((r,i)=>{const y=330+i*30;txt(W.c2,70,y+5,r[0],{fs:13.5,wt:700});mk("rect",{x:200,y:y-9,width:260,height:18,rx:5,fill:"#e8dfd2"},W.c2);const f=mk("rect",{x:200,y:y-9,width:0,height:18,rx:5,fill:r[3]},W.c2);const t=txt(W.c2,540,y+5,"0",{fs:14,wt:700,a:"end"});return{f,t,v:r[2]}});
W.c3=txt(svg,300,470,"Other languages and code often need more tokens,",{fs:13.5,fill:MUTE,a:"middle"});W.c4=txt(svg,300,492,"so the same text can cost more.",{fs:13.5,fill:MUTE,a:"middle"});
/* step 6: billing */
W.bl=mk("g",{},svg);box(W.bl,40,100,520,330);txt(W.bl,60,132,"One request (example rates)",{fs:12,fill:MUTE,wt:600});
W.inRow=mk("g",{},W.bl);txt(W.inRow,60,180,"Input tokens",{fs:15,wt:700});txt(W.inRow,60,204,"your prompt",{fs:12,fill:MUTE});W.inN=txt(W.inRow,300,188,"0",{fs:20,wt:700,a:"end"});txt(W.inRow,320,188,"× $1 per million",{fs:13.5,fill:MUTE});W.inC=txt(W.inRow,540,188,"$0.000",{fs:18,wt:700,a:"end"});
W.outRow=mk("g",{},W.bl);txt(W.outRow,60,262,"Output tokens",{fs:15,wt:700});txt(W.outRow,60,286,"the answer",{fs:12,fill:MUTE});W.outN=txt(W.outRow,300,270,"0",{fs:20,wt:700,a:"end"});txt(W.outRow,320,270,"× $4 per million",{fs:13.5,fill:MUTE});W.outC=txt(W.outRow,540,270,"$0.000",{fs:18,wt:700,a:"end"});
mk("line",{x1:60,y1:316,x2:540,y2:316,stroke:EDGE,"stroke-width":1.5},W.bl);txt(W.bl,60,360,"Total for this request",{fs:16,wt:700});W.tot=txt(W.bl,540,360,"$0.000",{fs:24,wt:700,a:"end",fill:GOOD});
W.bnote=txt(svg,300,470,"Prices are examples. Real rates differ by model, and output usually costs more.",{fs:12.5,fill:MUTE,a:"middle"});
W.bnote2=txt(svg,300,492,"The context window limit is counted in tokens too.",{fs:12.5,fill:MUTE,a:"middle"});
/* step 7: recap */
W.ids=TK.map((t,i)=>{const g=pill(svg,"#"+t[1],{fs:12.5,fill:PAPER,stroke:EDGE});return g});
W.ra=[0,1,2,3,4,5,6].map(i=>mk("line",{x1:0,y1:0,x2:0,y2:26,stroke:"#5c5248","stroke-width":1.8,"marker-end":"url(#ar)"},svg));
W.cnt=pill(svg,"7 tokens",{fs:16,icon:"hash",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.cnt,{x:300,y:410});
W.rc=pill(svg,"text → tokens → IDs → the model, counted and billed",{fs:13,icon:"sparkles",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.rc,{x:300,y:500});
W.mdl2=pill(svg,"LLM",{fs:18,w:50,icon:"brain",fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"});S(W.mdl2,{x:300,y:460});
hid(W.sent,W.mdl,W.a1,W.x1,W.need,W.list,W.find,W.nf,W.nf2,W.nf3,W.nf4,W.nf5,...W.chips,...W.cut,W.pcap,W.pn,W.pn2,W.tbl,W.idn,W.idn2,W.idn3,W.c1,W.c2,W.c3,W.c4,W.bl,W.bnote,W.bnote2,...W.ids,...W.ra,W.cnt,W.rc,W.mdl2);
}
const STEPS=[
tl=>{inn(tl,W.sent,.3,{y0:70});tl.to(W.mdl,{autoAlpha:1,duration:.5},1.0);draw(tl,W.a1,1.6,.9);inn(tl,W.x1,2.4,{y0:200});inn(tl,W.need,3.4,{y0:430})},
tl=>{out(tl,[W.a1,W.x1,W.need,W.mdl],0,.4);tl.to(W.sent,{y:-20,scale:.8,svgOrigin:"300 70",duration:.5},.2);tl.to(W.list,{autoAlpha:1,duration:.5},.6);W.wl.forEach((g,i)=>inn(tl,g,.9+i*.2));
tl.to(W.find,{autoAlpha:1,duration:.4},2.4);tl.fromTo(W.fwq,{x:560},{x:440,duration:.7},2.4);tl.to(W.fwq,{x:300,duration:.0},2.4);
tl.set(W.fwq,{x:0},2.4);tl.to(W.nf,{autoAlpha:1,duration:.4},4.0);[W.nf2,W.nf3,W.nf4,W.nf5].forEach((t,i)=>inn(tl,t,4.5+i*.3))},
tl=>{out(tl,[W.list,W.find,W.nf,W.nf2,W.nf3,W.nf4,W.nf5],0,.4);tl.set(W.sent,{x:0,y:0,scale:1},0);
tl.to(W.sent,{y:0,duration:.1},.2);
W.chips.forEach((g,i)=>{tl.fromTo(g,{autoAlpha:0,x:300,y:70},{autoAlpha:1,x:W.tx[i],y:160,duration:.8,ease:"back.out(1.3)"},1.2+i*.12)});tl.to(W.sent,{autoAlpha:0,duration:.2},1.2);
W.cut.forEach((c,i)=>tl.fromTo(c,{autoAlpha:0},{autoAlpha:1,duration:.3},2.4+i*.1));out(tl,W.cut,3.6,.4);
inn(tl,W.pcap,3.8,{y0:290});inn(tl,W.pn,4.6);inn(tl,W.pn2,5.2)},
tl=>{out(tl,[W.pcap,W.pn,W.pn2],0,.4);W.chips.forEach((g,i)=>tl.to(g,{y:96,duration:.6,ease:"power2.inOut"},.3));tl.to(W.tbl,{autoAlpha:1,duration:.5},.9);
W.rows.forEach((g,i)=>{tl.fromTo(g,{autoAlpha:0,x:20},{autoAlpha:1,x:0,duration:.4},1.3+i*.45)});
inn(tl,W.idn,4.8);inn(tl,W.idn2,5.4);inn(tl,W.idn3,6.0)},
tl=>{out(tl,[...W.chips,W.tbl,W.idn,W.idn2,W.idn3],0,.4);inn(tl,W.c1,.6);inn(tl,W.c2,1.8);W.lg.forEach((l,i)=>{const at=2.4+i*.8;tl.to(l.f,{attr:{width:260*l.v/14},duration:.7,ease:"power2.out"},at);count(tl,l.t,0,l.v,at,.7,v=>Math.round(v))});inn(tl,W.c3,5.2);inn(tl,W.c4,5.5)},
tl=>{out(tl,[W.c1,W.c2,W.c3,W.c4],0,.4);tl.to(W.bl,{autoAlpha:1,duration:.5},.5);
count(tl,W.inN,0,2000,1.2,.9,v=>Math.round(v).toLocaleString("en-US"));count(tl,W.inC,0,.002,1.2,.9,v=>"$"+v.toFixed(4));
count(tl,W.outN,0,500,2.4,.9,v=>Math.round(v).toLocaleString("en-US"));count(tl,W.outC,0,.002,2.4,.9,v=>"$"+v.toFixed(4));
count(tl,W.tot,0,.004,3.8,.9,v=>"$"+v.toFixed(4));inn(tl,W.bnote,5.0);inn(tl,W.bnote2,5.4)},
tl=>{out(tl,[W.bl,W.bnote,W.bnote2],0,.4);tl.set(W.sent,{x:0,y:0,scale:1},0);inn(tl,W.sent,.6,{y0:70});
tl.set(W.chips,{autoAlpha:0},.8);W.chips.forEach((g,i)=>tl.fromTo(g,{autoAlpha:0,x:300,y:70},{autoAlpha:1,x:W.tx[i],y:150,duration:.7,ease:"back.out(1.3)"},1.4+i*.1));tl.to(W.sent,{autoAlpha:0,duration:.2},1.4);
W.ids.forEach((g,i)=>{tl.set(g,{x:W.tx[i],y:236},2.6);tl.fromTo(g,{autoAlpha:0,y:226},{autoAlpha:1,y:246,duration:.4},2.8+i*.1);const a=W.ra[i];tl.set(a,{x:W.tx[i],y:176},2.6);tl.to(a,{autoAlpha:1,duration:.3},2.7+i*.1)});
inn(tl,W.cnt,4.2,{y0:410});inn(tl,W.mdl2,4.9,{y0:460});inn(tl,W.rc,5.8,{y0:500})}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"How does a model read text?",h:"The model only works with numbers",b:`<p>Our sentence is <b>"I love unbelievably good coffee"</b>. A model is made of arithmetic, so it cannot take letters in directly.</p><p>Text has to become numbers first. What is the simplest way?</p>`,k:"Text must be turned into numbers before the model can use it."},
{t:"Word list",tag:"STEP 1",q:"Why not a numbered list of words?",h:"A list of whole words is never complete",b:`<p>We could number every word: 1 is "I", 2 is "love", and so on. But "unbelievably" is not in our list.</p><p>New words, names, typos and other languages keep arriving, so a list of every word can never be complete.</p>`,k:"A fixed list of whole words always misses something."},
{t:"Pieces",tag:"STEP 2",q:"What if we use smaller pieces instead?",h:"Cut text into tokens",b:`<p>Use pieces: common words stay whole, rare words split into smaller parts. "unbelievably" becomes <b>un</b>, <b>believ</b> and <b>ably</b>.</p><p>Each piece is a <b>token</b>. Pieces can be combined into almost any word, so very little is left out.</p>`,k:"A token is a small piece of text, from a fixed list of pieces.",f:"The split shown is an example. Each model has its own tokenizer, often built with byte-pair encoding."},
{t:"IDs",tag:"STEP 3",q:"Where do the numbers come from?",h:"Every token has an ID",b:`<p>The fixed list of pieces is the model's <b>vocabulary</b>, often around 100,000 rows. A token's <b>ID</b> is its row number.</p><p>Our sentence becomes 7 numbers: 40, 3021, 555, and so on.</p>`,k:"Text → tokens → IDs. IDs are what the model actually receives.",f:"IDs are examples. Every model has its own vocabulary."},
{t:"Words vs tokens",tag:"STEP 4",q:"How many tokens is a text?",h:"About ¾ of a word per token in English",b:`<p>In English, one token is roughly 4 characters or three quarters of a word. 100 tokens is about 75 words.</p><p>Other languages and code often need more tokens for the same meaning.</p>`,k:"Count tokens, not words. The ratio changes with language.",f:"Counts in the bars are examples. Use the provider's tokenizer to get real numbers."},
{t:"Billing",tag:"STEP 5",q:"Why do tokens matter to me?",h:"Cost and limits are counted in tokens",b:`<p>Providers charge per token, with <b>input tokens</b> (your prompt) and <b>output tokens</b> (the answer) priced separately.</p><p>At the example rates, 2,000 in and 500 out costs $0.004. The context window limit is counted in tokens too.</p>`,k:"Tokens decide cost, speed and how much fits.",f:"Rates are examples. Check your provider's price list."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how did our sentence reach the model?",h:"Text became IDs",b:`<p>"I love unbelievably good coffee" was cut into 7 tokens. Each token became its ID. The model receives those 7 numbers.</p><p>Cost, speed and limits are all counted from that token count.</p>`,k:"Text → tokens → IDs → the model, counted and billed."}];
const LEARN=["Why text must become numbers","Why whole-word lists fail","What a token is","What a token ID is","How many tokens a text has","Why tokens set cost and limits"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Because the model reads and writes tokens, so cost and limits follow tokens",1,"Right. Tokens are the unit the model works in, so providers count them."],["Because words are hard to count",0,"No. Counting words is easy; the model just doesn't work in words."],["Because tokens are always exactly one word",0,"No. A token can be a whole word, part of a word or a symbol."]];
