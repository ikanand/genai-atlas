/* Running example: one job, "say what is in a photo of a dog", done three ways. Example numbers are labelled. */
const CC={ai:{x:300,y:240,r:210},ml:{x:300,y:300,r:135},gen:{x:300,y:355,r:70}};
function ringCircle(p,c,fill){return mk("circle",{cx:c.x,cy:c.y,r:c.r,fill,"fill-opacity":.9,stroke:EDGE,"stroke-width":2,filter:"url(#sh)"},p)}
function buildWorld(){resetWorld();
/* step 1: the job and the three words */
W.job=pill(svg,"photo of a dog",{fs:16,icon:"image"});S(W.job,{x:300,y:62});
W.jobT=txt(svg,300,104,"One job: say what is in this photo.",{fs:14,fill:MUTE,a:"middle"});
W.terms=[["artificial intelligence","brain","#fde9d6"],["machine learning","graduation-cap","#dbe7ff"],["generative AI","wand-sparkles","#e6f1dc"]].map((t,i)=>{const g=pill(svg,t[0],{fs:19,icon:t[1],fill:t[2]});S(g,{x:300,y:190+i*84});g.yy=190+i*84;return g});
W.same1=txt(svg,300,466,"People use these three words as if they mean the same thing.",{fs:13,fill:MUTE,a:"middle"});
W.same2=txt(svg,300,490,"They do not. Let us sort them out, one at a time.",{fs:13,fill:MUTE,a:"middle"});
/* circles: AI, ML, generative */
W.rAI=mk("g",{},svg);ringCircle(W.rAI,CC.ai,"#fdf1dc");txt(W.rAI,300,72,"Artificial intelligence",{fs:15,wt:700,a:"middle"});txt(W.rAI,300,108,"classic chess program, route finder",{fs:12,fill:MUTE,a:"middle"});
W.rML=mk("g",{},svg);ringCircle(W.rML,CC.ml,"#dfeafc");txt(W.rML,300,196,"Machine learning",{fs:14,wt:700,a:"middle"});txt(W.rML,300,226,"spam filter, photo tagging",{fs:12,fill:MUTE,a:"middle"});txt(W.rML,300,250,"face unlock, recommendations",{fs:12,fill:MUTE,a:"middle"});
W.rGEN=mk("g",{},svg);ringCircle(W.rGEN,CC.gen,"#cfe5b4");txt(W.rGEN,300,319,"Generative AI",{fs:13,wt:700,a:"middle"});txt(W.rGEN,300,346,"chat assistants",{fs:12,fill:MUTE,a:"middle"});txt(W.rGEN,300,367,"image makers",{fs:12,fill:MUTE,a:"middle"});txt(W.rGEN,300,388,"music tools",{fs:12,fill:MUTE,a:"middle"});
/* step 2: rules written by a person */
W.c2=mk("g",{},svg);
const p2=pill(W.c2,"photo of a dog",{fs:12,icon:"image"});S(p2,{x:90,y:508});
arrow(W.c2,164,508,200,508);
box(W.c2,204,480,200,56,{fill:"#fdf1dc",flat:1,rx:10});txt(W.c2,304,504,"rules a person wrote",{fs:12,fill:MUTE,a:"middle"});txt(W.c2,304,525,"fur + four legs + tail",{fs:12.5,wt:700,a:"middle"});
arrow(W.c2,408,508,448,508);
const o2=pill(W.c2,"dog",{fs:15,fill:"#cfe5b4",stroke:GOOD});S(o2,{x:510,y:508});
txt(W.c2,300,572,"A hairless dog breaks the rules. People must write every rule.",{fs:12,fill:BAD,a:"middle",wt:600});
/* step 3: learns from examples */
W.c3=mk("g",{},svg);
[["dog","#cfe5b4",GOOD],["not dog","#fde9d6",BAD],["dog","#cfe5b4",GOOD]].forEach((e,i)=>{const x=40+i*76;box(W.c3,x,486,68,44,{fill:e[1],stroke:e[2],flat:1,rx:8});const ic=iconEl("image",16);ic.setAttribute("x",x+26);ic.setAttribute("y",490);ic.setAttribute("color",e[2]);W.c3.appendChild(ic);txt(W.c3,x+34,521,e[0],{fs:12,wt:700,a:"middle",fill:e[2]})});
txt(W.c3,134,476,"labelled photos",{fs:12,fill:MUTE,a:"middle"});
arrow(W.c3,272,508,306,508);
box(W.c3,310,480,150,56,{fill:"#dfeafc",flat:1,rx:10});txt(W.c3,385,504,"finds the pattern",{fs:12,wt:700,a:"middle"});txt(W.c3,385,524,"by itself",{fs:12,fill:MUTE,a:"middle"});
arrow(W.c3,464,508,490,508);
const o3=pill(W.c3,"dog",{fs:15,fill:"#cfe5b4",stroke:GOOD});S(o3,{x:530,y:508});
txt(W.c3,300,572,"Shown thousands of labelled photos, it finds the pattern itself.",{fs:12,fill:MUTE,a:"middle"});
/* step 4: makes something new */
W.c4=mk("g",{},svg);
const p4=pill(W.c4,"a dog in the snow",{fs:12.5,icon:"pen-line"});S(p4,{x:112,y:508});
arrow(W.c4,200,508,238,508);
box(W.c4,242,480,126,56,{fill:"#cfe5b4",flat:1,rx:10});txt(W.c4,305,504,"generative",{fs:12,wt:700,a:"middle"});txt(W.c4,305,524,"model",{fs:12,wt:700,a:"middle"});
arrow(W.c4,372,508,406,508);
const o4a=pill(W.c4,"a new picture",{fs:12.5,icon:"image",fill:"#cfe5b4",stroke:GOOD});S(o4a,{x:490,y:488});
const o4b=pill(W.c4,"or a new story",{fs:12.5,icon:"file-text",fill:"#cfe5b4",stroke:GOOD});S(o4b,{x:490,y:530});
txt(W.c4,300,572,"It creates something new. It does not hand back a stored copy.",{fs:12,fill:MUTE,a:"middle"});
/* step 5: nesting statements */
W.c5=mk("g",{},svg);
["Every generative AI tool is machine learning.","Every machine learning tool is AI.","Not the reverse: a classic chess program is AI only."].forEach((s,i)=>{txt(W.c5,300,490+i*30,s,{fs:13,wt:600,a:"middle"})});
mk("rect",{x:50,y:464,width:500,height:112,rx:12,fill:"none",stroke:EDGE,"stroke-width":1.5,"stroke-dasharray":"5 4"},W.c5);
/* step 6: where you meet it */
const use=[["message-circle","Chat assistants","ask, get an answer"],["languages","Translation","between languages"],["file-text","Summaries","long text, short version"],["image","Image tools","pictures from words"],["code","Code helpers","suggest the next lines"],["pen-line","Writing help","drafts and rewrites"]];
W.use=use.map((c,i)=>{const g=mk("g",{},svg);const x=50+(i%2)*260,y=60+Math.floor(i/2)*110;box(g,x,y,240,88,{fill:"#e6f1dc"});const e=iconEl(c[0],30);e.setAttribute("x",x+16);e.setAttribute("y",y+29);e.setAttribute("color",GOOD);g.appendChild(e);txt(g,x+60,y+40,c[1],{fs:16,wt:700});txt(g,x+60,y+64,c[2],{fs:12,fill:MUTE});return g});
W.good=pill(svg,"Good at: drafting, summarising, translating, explaining",{fs:13,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17"});S(W.good,{x:300,y:430});
W.warn=pill(svg,"It can sound sure and still be wrong. Check what matters.",{fs:13,icon:"triangle-alert",fill:AMBER,stroke:"#b4561c",tc:"#7a3410",ic:"#b4561c"});S(W.warn,{x:300,y:486});
W.warn2=txt(svg,300,530,"Why it gets things wrong: lesson Hallucination, in LLM basics.",{fs:12.5,fill:MUTE,a:"middle"});
/* step 7: recap trio */
W.c7=mk("g",{},svg);
[["AI","rules a person wrote"],["Machine learning","learns from examples"],["Generative AI","makes something new"]].forEach((c,i)=>{const x=30+i*188;box(W.c7,x,462,172,56,{fill:["#fdf1dc","#dfeafc","#cfe5b4"][i],flat:1,rx:10});txt(W.c7,x+86,486,c[0],{fs:13,wt:700,a:"middle"});txt(W.c7,x+86,506,c[1],{fs:12,fill:MUTE,a:"middle"})});
W.nx=pill(svg,"Next chapter: What an LLM is, the engine of chat assistants",{fs:12.5,icon:"arrow-right",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.nx,{x:300,y:568});
W.rc7=txt(svg,300,544,"Same dog photo job, three kinds of computer help.",{fs:12.5,fill:MUTE,a:"middle"});
hid(W.job,W.jobT,...W.terms,W.same1,W.same2,W.rAI,W.rML,W.rGEN,W.c2,W.c3,W.c4,W.c5,...W.use,W.good,W.warn,W.warn2,W.c7,W.nx,W.rc7);
}
const STEPS=[
tl=>{inn(tl,W.job,.3,{y0:62});inn(tl,W.jobT,.8);W.terms.forEach((g,i)=>inn(tl,g,1.6+i*.7,{y0:g.yy}));inn(tl,W.same1,4.2);inn(tl,W.same2,4.8)},
tl=>{out(tl,[W.job,W.jobT,...W.terms,W.same1,W.same2],0,.4);inn(tl,W.rAI,.6);inn(tl,W.c2,2.2)},
tl=>{out(tl,[W.c2],0,.4);inn(tl,W.rML,.6);inn(tl,W.c3,2.0)},
tl=>{out(tl,[W.c3],0,.4);inn(tl,W.rGEN,.6);inn(tl,W.c4,2.0)},
tl=>{out(tl,[W.c4],0,.4);tl.to(W.rAI.querySelector("circle"),{attr:{"stroke-width":4},duration:.3,yoyo:true,repeat:1},.8);tl.to(W.rML.querySelector("circle"),{attr:{"stroke-width":4},duration:.3,yoyo:true,repeat:1},1.6);tl.to(W.rGEN.querySelector("circle"),{attr:{"stroke-width":4},duration:.3,yoyo:true,repeat:1},2.4);inn(tl,W.c5,3.2)},
tl=>{out(tl,[W.rAI,W.rML,W.rGEN,W.c5],0,.4);W.use.forEach((g,i)=>inn(tl,g,.5+i*.5));inn(tl,W.good,3.8,{y0:430});inn(tl,W.warn,4.6,{y0:486});inn(tl,W.warn2,5.2)},
tl=>{out(tl,[...W.use,W.good,W.warn,W.warn2],0,.4);inn(tl,W.rAI,.5);inn(tl,W.rML,.9);inn(tl,W.rGEN,1.3);inn(tl,W.c7,2.2);inn(tl,W.rc7,3.4);inn(tl,W.nx,4.4,{y0:568})}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"AI, machine learning, generative AI: are these the same thing?",h:"Three words, one mix-up",b:`<p>You hear <b>AI</b>, <b>machine learning</b> and <b>generative AI</b> in the same breath. Take one simple job to tell them apart: say what is in a photo of a dog.</p><p>The three words describe three different ways a computer can help with it.</p>`,k:"They are related, but they are not the same thing."},
{t:"AI",tag:"STEP 1",q:"What is the biggest idea?",h:"AI: a computer doing a thinking job",b:`<p><b>Artificial intelligence</b>, or <b>AI</b>, is the big idea: a computer doing a job that normally needs human thinking, such as playing chess or finding a route.</p><p>One way to spot a dog is to have a person write the rules: fur, four legs, a tail. That is AI, but it breaks on a dog the rules did not expect.</p>`,k:"AI is the whole big circle. Rules written by people count too.",f:"A real photo checker would need far more rules than three. We show three so you can see the idea."},
{t:"Machine learning",tag:"STEP 2",q:"Can the computer find the rules itself?",h:"Machine learning: learn from examples",b:`<p>Instead of writing rules, show the computer many photos, each labelled "dog" or "not dog". It works out the pattern by itself. This is <b>machine learning</b>.</p><p>Your spam filter and your phone's face unlock work this way. Machine learning sits inside AI.</p>`,k:"Machine learning = learn the pattern from examples, not from hand-written rules.",f:"Thousands of photos is an example size. Real systems often use many more."},
{t:"Generative AI",tag:"STEP 3",q:"What if we want a new dog, not a label?",h:"Generative AI: make something new",b:`<p>So far the computer only <i>names</i> things that already exist. <b>Generative AI</b> is machine learning that <b>creates</b> new content: a picture, a story, some music or code.</p><p>Ask for "a dog in the snow" and you get a new picture, not a stored copy.</p>`,k:"Generative AI is machine learning that creates new text, images, audio or code.",f:"Most generative AI today uses a kind of machine learning called deep learning. We keep to three circles here; the Transformer lesson in Under the hood covers the design behind it."},
{t:"Nested circles",tag:"STEP 4",q:"How do the three fit together?",h:"Circles inside circles",b:`<p>Generative AI is inside machine learning, and machine learning is inside AI. So every generative tool is machine learning, and every machine learning tool is AI.</p><p>It does not work the other way: a classic chess program is AI without any machine learning.</p>`,k:"AI is the biggest circle, machine learning is inside it, generative AI is inside that."},
{t:"Where you meet it",tag:"STEP 5",q:"Where have I already seen generative AI?",h:"Tools you may already use",b:`<p>Chat assistants, translation, summaries, image tools, code helpers and writing help are all generative AI. They are strongest at language: drafting, summarising, translating and explaining.</p><p>They can also sound sure and be wrong, so check anything important.</p>`,k:"Generative AI is good at language jobs, but verify what matters.",f:"This list is a sample of everyday uses, not a complete one. Wrong answers have their own lesson, Hallucination, in LLM basics."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what do the three words mean?",h:"Same dog job, three helpers",b:`<p>AI follows rules people wrote. Machine learning learns the pattern from examples. Generative AI makes something new.</p><p>Chat assistants run on a kind of model called a large language model. The next chapter, <b>What an LLM is</b>, starts there.</p>`,k:"AI is the big idea. Machine learning learns from examples. Generative AI creates new things."}];
const LEARN=["Why the three words get mixed up","What AI is","What machine learning is","What generative AI is","How the three fit together","Where you already use it"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Generative AI is machine learning that creates new content",1,"Right. It sits inside machine learning, which sits inside AI."],["Machine learning and AI mean exactly the same thing",0,"No. Machine learning is one way to do AI. Rules written by people are AI too."],["Generative AI only finds and shows existing pictures",0,"No. It creates new content instead of handing back a stored copy."]];
