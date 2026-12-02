let ALL;
const R=e=>{ALL.push(e);return e};
const P=(text,o,x,y)=>{const g=pill(svg,text,o);S(g,{x,y});g.px=x;g.py=y;ALL.push(g);return g};
const shw=(tl,g,at)=>inn(tl,g,at,{x:g.px,y0:g.py});
const clr=(tl,keep=[],at=0)=>out(tl,ALL.filter(e=>!keep.flat().includes(e)),at);
const T=(x,y,s,o={})=>R(txt(svg,x,y,s,o));
const TL=(x,y,lines,o={})=>lines.map((s,i)=>T(x,y+i*(o.lh||21),s,o));
const RC=(x,y,w,h,fill,o={})=>R(mk("rect",{x,y,width:w,height:h,rx:o.rx??6,fill,stroke:o.stroke||EDGE,"stroke-width":o.sw||1.6,...(o.dash?{"stroke-dasharray":"5 4"}:{})},svg));
const LN=(x1,y1,x2,y2,o={})=>R(mk("line",{x1,y1,x2,y2,stroke:o.stroke||EDGE,"stroke-width":o.sw||2,...(o.dash?{"stroke-dasharray":"6 4"}:{})},svg));
const AR=(x1,y1,x2,y2,o={})=>R(arrow(svg,x1,y1,x2,y2,o));
const G=()=>R(mk("g",{},svg));
const OK={fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD},NO={fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD};
const AM={fill:AMBER,stroke:"#b4561c",tc:"#7a3410",ic:"#b4561c"},MD={fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"},BL={fill:BLUE,stroke:"#1d4ed8",tc:"#1e3a8a",ic:"#1d4ed8"};
const fmt=v=>Math.round(v).toLocaleString("en-US");
const showAll=(tl,els,at,gap=.3)=>els.forEach((e,i)=>inn(tl,e,at+i*gap));
const TCOL=["#dbe7ff","#e6f1dc","#fde9d6","#e4dcf7","#fde68a","#d9ecc6","#fbe3b8"];
const chipRow=(items,cy,fs=15,x0)=>{const ws=items.map(s=>s.length*fs*.6+22),gap=6,tot=ws.reduce((a,b)=>a+b,0)+gap*(items.length-1);let x=x0===undefined?300-tot/2:x0;const g=G();items.forEach((s,i)=>{mk("rect",{x,y:cy-18,width:ws[i],height:36,rx:8,fill:TCOL[i%7],stroke:EDGE,"stroke-width":1.8},g);txt(g,x+ws[i]/2,cy+5,s,{fs,wt:700,a:"middle"});x+=ws[i]+gap});return g};
const IC=(g,name,x,y,sz=20,col)=>{const e=iconEl(name,sz);e.setAttribute("x",x);e.setAttribute("y",y);e.setAttribute("color",col||TXT);g.appendChild(e);return e};
const BAR=(g,x,y,w,v,max,fill,h=18)=>{mk("rect",{x,y,width:w,height:h,rx:5,fill:"#e8dfd2"},g);return mk("rect",{x,y,width:Math.max(1,w*v/max),height:h,rx:5,fill},g)};
/* Running example: a photo of a receipt. Items, totals and sizes are examples. */
function buildWorld(){resetWorld();ALL=[];
const RCPT=(g,x,y,w,h)=>{box(g,x,y,w,h,{fill:"#fffdf7"});txt(g,x+w/2,y+26,"CAFE RECEIPT",{fs:12,wt:700,a:"middle"});[["Coffee","3.50"],["Sandwich","8.90"],["Cake","4.20"]].forEach((r,i)=>{txt(g,x+16,y+54+i*22,r[0],{fs:12.5});txt(g,x+w-16,y+54+i*22,r[1],{fs:12.5,a:"end"})});mk("line",{x1:x+16,y1:y+h-34,x2:x+w-16,y2:y+h-34,stroke:EDGE,"stroke-width":1.4,"stroke-dasharray":"4 3"},g);txt(g,x+16,y+h-14,"Total",{fs:12.5,wt:700});txt(g,x+w-16,y+h-14,"16.60",{fs:12.5,wt:700,a:"end"})};
/* 0 problem */
W.r0=G();RCPT(W.r0,70,80,200,160);txt(W.r0,170,262,"photo of a receipt",{fs:12,fill:MUTE,a:"middle"});
W.a0=AR(280,160,330,160);
W.m0=G();box(W.m0,336,100,200,120,{fill:"#4b4339"});txt(W.m0,352,126,"Text-only model",{fs:12,fill:"#d8cfc2",wt:600});txt(W.m0,352,158,"input: text tokens",{fs:13,wt:600,fill:"#fffaf3"});txt(W.m0,352,182,"only",{fs:13,wt:600,fill:"#fffaf3"});
W.x0=P("it cannot take a picture in",{fs:14,icon:"x",...NO},300,310);
W.n0=T(300,370,"We want to ask: what is the total? But the model only reads tokens,",{fs:12.5,fill:MUTE,a:"middle"});
W.n0b=T(300,392,"as the Token lesson showed. How can a picture become input?",{fs:12.5,fill:MUTE,a:"middle",wt:600});
/* 1 images in */
W.g1=G();const CL=["#f3ede2","#e8dfd2","#fffdf7","#d9ecc6"];for(let r=0;r<4;r++)for(let c=0;c<4;c++){mk("rect",{x:60+c*44,y:90+r*44,width:40,height:40,rx:4,fill:(r==0||r==3)?"#fffdf7":((r+c)%2?"#f3ede2":"#e8dfd2"),stroke:EDGE,"stroke-width":1.4},W.g1)}
txt(W.g1,148,284,"photo cut into 16 patches",{fs:12,fill:MUTE,a:"middle"});
W.a1=AR(250,170,300,170);
W.tk1=G();[0,1,2,3].forEach(i=>{mk("rect",{x:316,y:100+i*38,width:90,height:30,rx:6,fill:TCOL[i],stroke:EDGE,"stroke-width":1.6},W.tk1);txt(W.tk1,361,120+i*38,"patch "+(i+1),{fs:12,wt:700,a:"middle"})});txt(W.tk1,361,266,"... 16 in all",{fs:12,fill:MUTE,a:"middle"});
W.a1b=AR(412,170,442,170);
W.m1=P("LLM",{fs:15,w:70,icon:"brain",...MD},500,170);
W.p1=P("each patch becomes numbers, read like tokens",{fs:13,icon:"image",...BL},300,340);
W.n1=T(300,392,"The model then reads patches and words together.",{fs:12.5,fill:MUTE,a:"middle"});
W.n1b=T(300,414,"Image patches use up context window and cost, like text tokens.",{fs:12.5,fill:MUTE,a:"middle"});
/* 2 audio */
const FL=(y,items,label)=>{const g=G();txt(g,40,y-34,label,{fs:12,fill:MUTE,wt:700});items.forEach(it=>{const p=pill(g,it[0],{fs:12,...it[2]});S(p,{x:it[1],y});});return g};
W.f2a=FL(120,[["speech",64,BL],["to text",170,AM],["LLM",270,MD],["to speech",378,AM],["speech",500,BL]],"Chained: speech to text, the LLM, then text to speech");
W.f2b=FL(250,[["speech",90,BL],["one audio-capable model",300,MD],["speech",510,BL]],"Native: one model reads and writes audio");
W.ra2=[0,1,2,3].map(i=>AR([100,216,296,431][i],120,[126,244,325,464][i],120));
W.rb2=[AR(130,250,170,250),AR(440,250,470,250)];
W.n2=T(300,330,"Sound is cut into short pieces and turned into numbers, like patches.",{fs:12.5,fill:MUTE,a:"middle"});
W.n2b=T(300,352,"In a chain, tone and pauses can be lost at the text step.",{fs:12.5,fill:MUTE,a:"middle"});
W.n2c=T(300,374,"Native audio models can keep them. Both designs are in use.",{fs:12.5,fill:MUTE,a:"middle"});
/* 3 generating images */
W.q3=P("prompt: a clean receipt for coffee and cake",{fs:13.5,icon:"message-square",...AM},300,84);
const rnd=(i)=>{let x=Math.sin(i*12.9898+7)*43758.5453;return x-Math.floor(x)};
W.t3=[["pure noise",0],["less noise",.35],["less noise",.7],["image",1]].map((r,i)=>{const g=G();const x=40+i*136;for(let a=0;a<8;a++)for(let b=0;b<8;b++){const v=Math.floor(150+rnd(a*8+b+i*64)*90);mk("rect",{x:x+a*12,y:130+b*12,width:12,height:12,fill:`rgb(${v},${v-8},${v-20})`},g)}
const sub=mk("g",{opacity:r[1]},g);box(sub,x+22,152,52,52,{fill:"#fffdf7",flat:true});IC(sub,"receipt",x+32,162,32,TXT);txt(g,x+48,252,r[0],{fs:12,fill:MUTE,a:"middle"});return g});
W.a3=[0,1,2].map(i=>AR(40+i*136+98,178,40+i*136+132,178));
W.n3=T(300,306,"Start from random noise. Each step removes a little noise,",{fs:12.5,fill:MUTE,a:"middle"});
W.n3b=T(300,328,"steered by the words of the prompt, until an image appears.",{fs:12.5,fill:MUTE,a:"middle"});
W.n3c=T(300,356,"This is how diffusion models work. They are often separate from",{fs:12.5,fill:MUTE,a:"middle"});
W.n3d=T(300,378,"the chat model, which may call one as a tool. Output is an image.",{fs:12.5,fill:MUTE,a:"middle"});
/* 4 documents */
W.r4=G();RCPT(W.r4,40,80,230,170);
W.a4=AR(280,165,320,165);
W.j4=G();box(W.j4,326,100,234,130,{fill:"#4b4339"});txt(W.j4,342,126,"Model reads the image, writes:",{fs:11.5,fill:"#d8cfc2",wt:600});["{","  \"items\": 3,","  \"total\": 16.60","}"].forEach((s,i)=>txt(W.j4,342,154+i*22,s,{fs:14,wt:600,fill:"#fffaf3"}));
W.p4=P("screenshots and PDF pages work the same way",{fs:13.5,icon:"file-text",...OK},300,300);
W.n4=T(300,350,"The model reads layout as well as words: columns, tables, buttons.",{fs:12.5,fill:MUTE,a:"middle"});
W.n4b=T(300,372,"Output can be plain text or structured data for your code.",{fs:12.5,fill:MUTE,a:"middle"});
W.n4c=T(300,394,"Parsing at scale is covered in Parsing, OCR and layout.",{fs:12.5,fill:MUTE,a:"middle"});
/* 5 limits */
W.l5=[["eye","Small or blurry text can be misread"],["hash","Exact counts and positions are weak spots"],["coins","Bigger images use more tokens and cost more"],["circle-help","It can still state wrong things confidently"]].map((r,i)=>{const y=76+i*80,g=G();box(g,40,y,520,64);IC(g,r[0],58,y+20,24);txt(g,102,y+39,r[1],{fs:13.5,wt:600});return g});
W.n5=T(300,420,"Check key numbers read from images, such as the receipt total.",{fs:12.5,fill:MUTE,a:"middle"});
/* 6 solved */
W.r6=G();RCPT(W.r6,70,80,200,160);
W.a6=AR(280,160,330,160);
W.m6=G();box(W.m6,336,100,200,120,{fill:"#4b4339"});txt(W.m6,352,126,"Multimodal model",{fs:12,fill:"#d8cfc2",wt:600});txt(W.m6,352,164,"The total is",{fs:13.5,wt:600,fill:"#fffaf3"});txt(W.m6,352,192,"16.60",{fs:20,wt:700,fill:"#fffaf3"});
W.ok6=P("correct: 3.50 + 8.90 + 4.20 = 16.60",{fs:14,icon:"check",...OK},300,300);
W.c6=["image","patches","tokens","answer"].map((t,i)=>P(t,{fs:13,...BL},105+i*130,366));
W.ca6=[0,1,2].map(i=>AR(155+i*130,366,185+i*130,366));
W.n6=T(300,426,"Pictures, sound and text all become tokens one model can read.",{fs:13,fill:MUTE,a:"middle",wt:600});
hid(ALL);
}
const STEPS=[
tl=>{inn(tl,W.r0,.3);tl.to(W.a0,{autoAlpha:1,duration:.3},1.3);inn(tl,W.m0,1.6);shw(tl,W.x0,3);inn(tl,W.n0,4.4);inn(tl,W.n0b,5.2)},
tl=>{clr(tl,[]);inn(tl,W.g1,.3);tl.to(W.a1,{autoAlpha:1,duration:.3},1.6);inn(tl,W.tk1,1.9);tl.to(W.a1b,{autoAlpha:1,duration:.3},3.2);shw(tl,W.m1,3.5);shw(tl,W.p1,4.6);inn(tl,W.n1,5.8);inn(tl,W.n1b,6.2)},
tl=>{clr(tl,[]);inn(tl,W.f2a,.3);W.ra2.forEach((a,i)=>tl.to(a,{autoAlpha:1,duration:.3},.8+i*.3));inn(tl,W.f2b,2.4);W.rb2.forEach((a,i)=>tl.to(a,{autoAlpha:1,duration:.3},3+i*.3));inn(tl,W.n2,4.2);inn(tl,W.n2b,4.7);inn(tl,W.n2c,5.2)},
tl=>{clr(tl,[]);shw(tl,W.q3,.3);W.t3.forEach((g,i)=>{inn(tl,g,1+i*1);if(i<3)tl.to(W.a3[i],{autoAlpha:1,duration:.3},1.8+i)});inn(tl,W.n3,5);inn(tl,W.n3b,5.4);inn(tl,W.n3c,6);inn(tl,W.n3d,6.4)},
tl=>{clr(tl,[]);inn(tl,W.r4,.3);tl.to(W.a4,{autoAlpha:1,duration:.3},1.4);inn(tl,W.j4,1.8);shw(tl,W.p4,3.4);inn(tl,W.n4,4.6);inn(tl,W.n4b,5);inn(tl,W.n4c,5.4)},
tl=>{clr(tl,[]);W.l5.forEach((g,i)=>inn(tl,g,.3+i*.9));inn(tl,W.n5,4.2)},
tl=>{clr(tl,[]);inn(tl,W.r6,.3);tl.to(W.a6,{autoAlpha:1,duration:.3},1.2);inn(tl,W.m6,1.5);shw(tl,W.ok6,2.8);W.c6.forEach((g,i)=>{shw(tl,g,3.6+i*.4);if(i<3)tl.to(W.ca6[i],{autoAlpha:1,duration:.3},3.9+i*.4)});inn(tl,W.n6,5.8)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"How can a model use something that is not text?",h:"A text-only model cannot see a receipt",b:`<p>We have a photo of a receipt and want to ask <b>"what is the total?"</b>. A text-only model cannot take a picture in.</p><p>It reads tokens only. Can pictures, and sound, become something it reads?</p>`,k:"A text-only model cannot take images or sound as input."},
{t:"Images in",tag:"STEP 1",q:"How does a picture become input?",h:"Cut the image into patches",b:`<p>The image is cut into a grid of small <b>patches</b>. Each patch is turned into a list of numbers, much as a text token becomes numbers.</p><p>The model then reads the patches and your words together.</p>`,k:"Images in: patches of pixels become tokens the model can read.",f:"Patch sizes and counts differ between models. Sixteen patches is a simple example."},
{t:"Audio",tag:"STEP 2",q:"What about speech?",h:"Chain three models, or use one",b:`<p>One design chains models: speech to text, then the LLM, then text to speech. Another uses a single model that reads and writes audio directly.</p><p>In a chain, tone and pauses can be lost at the text step.</p>`,k:"Audio can go through text, or the model can handle sound itself.",f:"Both designs are in use. Which one a product uses is usually in its documentation."},
{t:"Generating images",tag:"STEP 3",q:"Can a model make pictures too?",h:"Start from noise, remove it step by step",b:`<p>Many image generators are <b>diffusion models</b>. They start from random noise and remove a little each step, steered by the words of the prompt.</p><p>The output is an image, not text. They are often separate from the chat model.</p>`,k:"Generating images: prompt in, noise gradually turned into a picture.",f:"The pictures here are a drawing of the idea, not real model output."},
{t:"Documents",tag:"STEP 4",q:"What does this let us do with documents?",h:"Read receipts, forms and screenshots",b:`<p>The model reads the layout as well as the words. Our receipt becomes data: 3 items, total 16.60.</p><p>Screenshots and PDF pages work the same way, and the output can be structured data for your code.</p>`,k:"Documents and screenshots in, text or structured data out."},
{t:"Limits",tag:"STEP 5",q:"Can we trust what it reads?",h:"Seeing is not perfect",b:`<p>Small or blurry text can be misread. Exact counts and positions are weak spots. Larger images use more tokens, so they cost more.</p><p>The model can still state wrong things with confidence, so check key numbers.</p>`,k:"Multimodal input adds cost and new ways to be wrong.",f:"How well models handle each of these varies by model and changes over time."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"What happens to our receipt now?",h:"The total, read from the photo",b:`<p>The photo is cut into patches, turned into tokens and read with our question. The model answers <b>16.60</b>, which matches 3.50 + 8.90 + 4.20.</p><p>Text, images and sound all become tokens one model can read.</p>`,k:"Multimodality: different kinds of input, turned into tokens."}];
const LEARN=["Why text-only models fall short","How images become input","Audio: chained or native","How images are generated","Reading documents and screenshots","Where multimodal models fail"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Images are cut into patches and turned into tokens the model can read",1,"Right. Pictures become token-like numbers, so the same model can read them."],["The model looks at the photo the way a person does",0,"No. It processes patches of numbers, and it can misread small text."],["The image is always converted to text first by a separate tool",0,"No. Some systems do that, but many models take image patches directly."]];
