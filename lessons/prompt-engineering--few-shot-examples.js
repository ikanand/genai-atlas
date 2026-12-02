/* Running example: label shop messages as COMPLAINT, QUESTION or PRAISE. Real message: "The laces broke after two days." Model outputs and token counts shown are examples. */
const reg=[];const G=()=>{const g=mk("g",{},svg);reg.push(g);return g};
const LC={QUESTION:"#dbe7ff",PRAISE:"#cfe5b4",COMPLAINT:"#fde68a"};
const ok=(g,t,x,y,f=13)=>{const p=pill(g,t,{fs:f,icon:"check",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(p,{x,y});return p};
const no=(g,t,x,y,f=13)=>{const p=pill(g,t,{fs:f,icon:"x",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD});S(p,{x,y});return p};
/* comparison panel with three example chips */
function cmp(g,x,title,icon,head,chips){panel(g,x,70,250,282,title,icon,{head});chips.forEach((c,i)=>{const y=122+i*52;box(g,x+12,y,226,42,{fill:LC[c[2]]||"#fffaf3",flat:true,rx:8});txt(g,x+22,y+26,c[0],{fs:12.5});txt(g,x+228,y+26,c[1],{fs:12.5,wt:700,a:"end"})})}
function buildWorld(){resetWorld();reg.length=0;
/* step 0: three runs */
W.p0=G();box(W.p0,40,56,520,84,{flat:true});txt(W.p0,56,80,"PROMPT",{fs:12,fill:MUTE,wt:700});txt(W.p0,56,106,"Label this message.",{fs:14});txt(W.p0,56,128,"Message: The laces broke after two days.",{fs:14,wt:700});
const RUN=["Sounds like an unhappy customer!","Negative","This is a complaint about product quality."];
W.runs=RUN.map((s,i)=>{const g=G();const y=166+i*78;box(g,40,y,520,62,{flat:true});txt(g,56,y+20,"RUN "+(i+1),{fs:12,fill:MUTE,wt:700});txt(g,56,y+46,s,{fs:14});no(g,"unusable",488,y+31);return g});
W.need=G();const np=pill(W.need,"our code expects: COMPLAINT, QUESTION or PRAISE",{fs:13,icon:"code",fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:"#b4561c"});S(np,{x:300,y:432});
W.same=G();txt(W.same,300,478,"Same prompt, three runs, three styles.",{fs:13.5,fill:MUTE,a:"middle"});
/* step 1: few-shot prompt */
W.pn=G();panel(W.pn,40,40,520,350,"Prompt","message-square");
W.task=G();txt(W.task,58,104,"Label each message as COMPLAINT, QUESTION or PRAISE.",{fs:13.5,wt:600});
const EX=[["Where is my order?","QUESTION"],["Love the new colours!","PRAISE"],["My card was charged twice.","COMPLAINT"]];
W.ex=EX.map((e,i)=>{const g=G();const y=118+i*58;box(g,56,y,488,48,{fill:LC[e[1]],flat:true,rx:8});txt(g,70,y+20,"Message: "+e[0],{fs:13.5});txt(g,70,y+39,"Label: "+e[1],{fs:13.5,wt:700});txt(g,530,y+28,"example "+(i+1),{fs:12,fill:MUTE,a:"end"});return g});
W.real=G();box(W.real,56,296,488,70,{fill:PAPER,flat:true,rx:8,stroke:EDGE});txt(W.real,70,318,"Message: The laces broke after two days.",{fs:13.5,wt:700});txt(W.real,70,348,"Label:",{fs:13.5,wt:700});
W.ans=G();mk("rect",{x:130,y:331,width:116,height:24,rx:6,fill:LC.COMPLAINT,stroke:GOOD,"stroke-width":2},W.ans);txt(W.ans,188,348,"COMPLAINT",{fs:13.5,wt:700,a:"middle"});
W.d1=G();const d1=pill(W.d1,"each worked example is one shot",{fs:13,icon:"lightbulb",fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:"#b4561c"});S(d1,{x:300,y:430});
W.d2=G();txt(W.d2,300,478,"Zero-shot means no examples. Few-shot means a few.",{fs:13.5,fill:MUTE,a:"middle"});txt(W.d2,300,500,"The model continues the pattern it was shown.",{fs:13.5,fill:MUTE,a:"middle"});
/* step 2: choosing */
W.c2=G();cmp(W.c2,40,"Lopsided set","triangle-alert","#fde9d6",[["Love the colours!","PRAISE","PRAISE"],["Great fit, thanks!","PRAISE","PRAISE"],["Fast delivery, nice.","PRAISE","PRAISE"]]);cmp(W.c2,310,"Balanced set","circle-check","#e6f1dc",[["Where is my order?","QUESTION","QUESTION"],["Love the colours!","PRAISE","PRAISE"],["Charged twice","COMPLAINT","COMPLAINT"]]);
W.c2r=G();no(W.c2r,"pulled to PRAISE",165,320);ok(W.c2r,"all labels covered",435,320);
W.c2n=G();txt(W.c2n,300,396,"Cover every label, and pick examples that look",{fs:13.5,fill:MUTE,a:"middle"});txt(W.c2n,300,418,"like your real messages.",{fs:13.5,fill:MUTE,a:"middle"});
/* step 3: how many */
W.c3=G();panel(W.c3,40,60,520,270,"Prompt size (example numbers)","coins");
const HOW=[["0 examples",0],["1 example",1],["3 examples",3],["8 examples",8]];
W.hb=HOW.map((r,i)=>{const g=G();const y=130+i*50;txt(g,60,y+5,r[0],{fs:14,wt:700});mk("rect",{x:190,y:y-10,width:250,height:22,rx:6,fill:"#e8dfd2"},g);const f=mk("rect",{x:190,y:y-10,width:0,height:22,rx:6,fill:"#6aa5d6"},g);const t=txt(g,540,y+6,"0",{fs:15,wt:700,a:"end"});return{g,f,t,v:20+15*r[1]}});
W.c3u=G();txt(W.c3u,300,354,"tokens, if each example is about 15 tokens",{fs:12.5,fill:MUTE,a:"middle"});
W.c3n=G();txt(W.c3n,300,400,"Every example is sent, and billed, in every request.",{fs:13.5,fill:MUTE,a:"middle"});txt(W.c3n,300,424,"Start with about 3 and add more only if tests fail.",{fs:13.5,fill:MUTE,a:"middle"});
/* step 4: format */
W.c4=G();cmp(W.c4,40,"Mixed formats","triangle-alert","#fde9d6",[["Where is my order?","question",""],["Love the colours!","PRAISE!",""],["Charged twice","-> Complaint",""]]);cmp(W.c4,310,"Same format","circle-check","#e6f1dc",[["Where is my order?","QUESTION","QUESTION"],["Love the colours!","PRAISE","PRAISE"],["Charged twice","COMPLAINT","COMPLAINT"]]);
W.c4r=G();no(W.c4r,"copies the mess",165,320);ok(W.c4r,"copies the format",435,320);
W.c4n=G();txt(W.c4n,300,396,"The model copies the pattern it sees, so write",{fs:13.5,fill:MUTE,a:"middle"});txt(W.c4n,300,418,"every example in exactly the output format.",{fs:13.5,fill:MUTE,a:"middle"});
/* step 5: solved */
W.s5=G();txt(W.s5,56,60,"Same message, new prompt: three examples, same format",{fs:13.5,fill:MUTE});
W.sr=[0,1,2].map(i=>{const g=G();const y=84+i*74;box(g,40,y,520,58,{fill:"#e6f1dc",stroke:GOOD,flat:true});txt(g,56,y+20,"RUN "+(i+1),{fs:12,fill:MUTE,wt:700});txt(g,56,y+45,"COMPLAINT",{fs:15,wt:700});ok(g,"valid label",470,y+29);return g});
W.sc=G();box(W.sc,40,326,520,84,{fill:"#f4ece0",flat:true});txt(W.sc,56,350,"CODE",{fs:12,fill:MUTE,wt:700});txt(W.sc,56,376,'label in ["COMPLAINT","QUESTION","PRAISE"]',{fs:14});txt(W.sc,56,398,"accepted, no cleanup needed",{fs:13,fill:GOOD,wt:600});
W.s5r=G();const rp=pill(W.s5r,"task + examples + message = steady output",{fs:13.5,icon:"sparkles",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(rp,{x:300,y:470});
hid(reg);
}
const STEPS=[
tl=>{inn(tl,W.p0,.2);W.runs.forEach((g,i)=>inn(tl,g,1.2+i*1.1));inn(tl,W.need,4.8,{x:0,y0:0});inn(tl,W.same,5.8)},
tl=>{out(tl,[W.p0,...W.runs,W.need,W.same],0);inn(tl,W.pn,.5);inn(tl,W.task,.9);W.ex.forEach((g,i)=>inn(tl,g,1.4+i*.7));inn(tl,W.real,3.7);inn(tl,W.ans,4.7);inn(tl,W.d1,5.6,{x:0,y0:0});inn(tl,W.d2,6.3)},
tl=>{out(tl,[W.pn,W.task,...W.ex,W.real,W.ans,W.d1,W.d2],0);inn(tl,W.c2,.6);inn(tl,W.c2r,2.4,{x:0,y0:0});inn(tl,W.c2n,3.4)},
tl=>{out(tl,[W.c2,W.c2r,W.c2n],0);inn(tl,W.c3,.6);W.hb.forEach((r,i)=>{const at=1.2+i*.9;tl.to(r.g,{autoAlpha:1,duration:.4},at);tl.to(r.f,{attr:{width:250*r.v/140},duration:.7,ease:"power2.out"},at);count(tl,r.t,0,r.v,at,.7,v=>Math.round(v))});inn(tl,W.c3u,4.8);inn(tl,W.c3n,5.4)},
tl=>{out(tl,[W.c3,...W.hb.map(r=>r.g),W.c3u,W.c3n],0);inn(tl,W.c4,.6);inn(tl,W.c4r,2.4,{x:0,y0:0});inn(tl,W.c4n,3.4)},
tl=>{out(tl,[W.c4,W.c4r,W.c4n],0);inn(tl,W.s5,.5);W.sr.forEach((g,i)=>inn(tl,g,1.0+i*.7));inn(tl,W.sc,3.4);inn(tl,W.s5r,4.6,{x:0,y0:0})}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why can't our code use the answer?",h:"Free-form answers are hard to use",b:`<p>A shoe shop wants to label each customer message as COMPLAINT, QUESTION or PRAISE. We ask a model to label <b>"The laces broke after two days."</b></p><p>Three runs give three styles, and none is one of our labels. Code cannot rely on that.</p>`,k:"Instructions alone do not fix the exact shape of an answer.",f:"The three outputs are examples of how free-form answers can vary."},
{t:"Examples",tag:"STEP 1",q:"How do we show the model exactly what we want?",h:"Add worked examples to the prompt",b:`<p>Put a few solved examples before the real message: a message and its correct label. Each example is called a <b>shot</b>.</p><p>With no examples it is <b>zero-shot</b>; with a few it is <b>few-shot</b>. The model continues the pattern and answers COMPLAINT.</p>`,k:"Few-shot: show the model what good output looks like."},
{t:"Choosing",tag:"STEP 2",q:"Which examples should we pick?",h:"Cover every label",b:`<p>If all examples show PRAISE, the model can be pulled toward PRAISE. One example per label gives it the full set of options.</p><p>Pick examples that look like your real messages, including a tricky one if you have it.</p>`,k:"Cover every label and look like the real data.",f:"Illustration only: how strongly lopsided examples bias the answer depends on the model."},
{t:"How many",tag:"STEP 3",q:"Is more always better?",h:"A few is usually enough",b:`<p>Every example is sent, and billed as input tokens (covered in Token), with every request. In our example each one adds about 15 tokens.</p><p>Start with around 3. Add more only if your tests still fail.</p>`,k:"More examples cost more on every call. Add them only when needed.",f:"The 15 tokens per example and the base of 20 are example numbers. Count your own with the provider's tokenizer."},
{t:"Same format",tag:"STEP 4",q:"Does the way we write the examples matter?",h:"The examples set the output format",b:`<p>The model copies the pattern it sees. If one example says "question", another "PRAISE!" and a third "-> Complaint", the answer can be a mix too.</p><p>Write every example in exactly the format you want back.</p>`,k:"Be consistent: examples are a format template.",f:"Research on in-context examples (Min et al., 2022) found that the format and the set of labels shown matter a lot."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what did the examples fix?",h:"Same message, usable answers",b:`<p>With three examples, one per label and all in the same format, the model answers COMPLAINT run after run.</p><p>Our code can check the label against the three allowed values and move on.</p>`,k:"Task + a few consistent examples + the new message."}];
const LEARN=["What few-shot and zero-shot mean","How to choose examples","How many examples to use","Why format must be consistent"];
const LMAP=[0,1,2,3,4,4];
const MQ=[["Because the model copies the pattern in the examples, so their format becomes the output format",1,"Right. Inconsistent examples give inconsistent answers."],["Because more examples always make the model smarter",0,"No. Examples cost tokens in every request, and a few are usually enough."],["Because the examples are only for humans to read",0,"No. The model reads them as part of the prompt and imitates them."]];
