/* Running example: you, on day one, choosing where to start. Counts come from data/curriculum.json (planned lessons, some still being written). */
const PARTS=[["Use LLMs","Talk to a model, call it from code, steer it with prompts",7,"#7fae6a"],["Build with LLMs","Let a model use tools: agents and MCP",2,"#6aa5d6"],["How LLMs work","Tokens, vectors, embeddings and the transformer",1,"#e0b052"],["Knowledge and retrieval","Give a model your own documents; manage context and memory",3,"#9c8ade"],["Ship it","Test, deploy, build the screen, run it in production",5,"#e07f6a"],["Safe and responsible AI","Security, rules, fairness and oversight",2,"#c98ac6"],["Go deeper","Fine-tuning, speed, knowledge graphs and frontier ideas",4,"#6bbfb0"],["Architect practice","Turn what you learned into clear design answers",1,"#d98fa8"],["Reference","Look-up pages such as the Glossary",1,"#b9c25e"]];
const P1=[["Welcome",2],["LLM basics",7],["Web and API basics",3],["Calling an LLM",9],["Inputs that shape the output",6],["Prompt engineering",5],["Model selection",2]];
function buildWorld(){resetWorld();
/* 1 problem: a big pile */
W.grid=mk("g",{},svg);for(let i=0;i<26;i++){const x=40+(i%13)*40,y=70+Math.floor(i/13)*46;mk("rect",{x,y,width:34,height:36,rx:7,fill:["#7fae6a","#6aa5d6","#e0b052","#9c8ade","#e07f6a","#c98ac6","#6bbfb0"][i%7],"fill-opacity":.55,stroke:EDGE,"stroke-width":1.5},W.grid)}
W.gl=txt(svg,300,190,"26 chapters",{fs:14,fill:MUTE,a:"middle",wt:600});
W.big=txt(svg,300,300,"0",{fs:72,wt:700,a:"middle"});W.bigL=txt(svg,300,336,"lessons planned",{fs:16,fill:MUTE,a:"middle",wt:600});
W.bigN=txt(svg,300,366,"Some are still being written. The course list marks the finished ones.",{fs:12,fill:MUTE,a:"middle"});
W.ask=pill(svg,"Where do I start",{fs:18,icon:"compass",fill:AMBER,stroke:"#b4561c",tc:"#7a3410",ic:"#b4561c"});S(W.ask,{x:300,y:450});
/* 2 levels */
const LV=[["Beginner","No background needed. New words are explained the first time they appear.",86,"#cfe5b4",GOOD],["Intermediate","Builds on Beginner lessons. Expect some code and design trade-offs.",142,"#dbe7ff","#1d4ed8"],["Advanced","Deeper or newer ideas. Best after the lessons they build on.",35,"#fde9d6","#b4561c"]];
W.lv=LV.map((l,i)=>{const g=mk("g",{},svg);const y=60+i*150;box(g,40,y,520,130,{fill:l[3]});txt(g,60,y+34,l[0],{fs:19,wt:700});txt(g,60,y+60,l[1].slice(0,l[1].indexOf(". ")+1),{fs:12,fill:MUTE});txt(g,60,y+80,l[1].slice(l[1].indexOf(". ")+2),{fs:12,fill:MUTE});
mk("rect",{x:60,y:y+96,width:300,height:16,rx:5,fill:"#e8dfd2"},g);const f=mk("rect",{x:60,y:y+96,width:0,height:16,rx:5,fill:l[4]},g);const t=txt(g,540,y+110,"0",{fs:20,wt:700,a:"end"});txt(g,540,y+34,"lessons",{fs:12,fill:MUTE,a:"end"});return{g,f,t,v:l[2]}});
W.lvN=txt(svg,300,530,"Every lesson carries its level on the page. Counts are planned lessons.",{fs:12,fill:MUTE,a:"middle"});
/* 3 page anatomy */
W.pg=mk("g",{},svg);
const part=(x,y,w,h,fill,t1,t2)=>{box(W.pg,x,y,w,h,{fill,flat:1,rx:10});txt(W.pg,x+w/2,y+h/2-(t2?4:-5),t1,{fs:12.5,wt:700,a:"middle"});if(t2)txt(W.pg,x+w/2,y+h/2+16,t2,{fs:12,fill:MUTE,a:"middle"})};
part(40,60,96,320,"#e6f1dc","course","list");
part(146,60,250,250,"#dbe7ff","animated scene","one idea at a time");
part(146,320,250,60,"#fde9d6","step dots","jump to any step");
box(W.pg,406,60,154,320,{fill:"#fdf1dc",flat:1,rx:10});txt(W.pg,483,90,"step panel",{fs:12.5,wt:700,a:"middle"});
["the question","title, short text","key idea","honesty note"].forEach((s,i)=>txt(W.pg,483,150+i*56,s,{fs:12,a:"middle",fill:i==0?TXT:MUTE,wt:i==0?700:500}));
[["Remember"],["Where you meet it"],["Watch out"]].forEach((c,i)=>{const x=40+i*180;box(W.pg,x,400,160,48,{fill:"#e4dcf7",flat:1,rx:10});txt(W.pg,x+80,430,c[0],{fs:12.5,wt:700,a:"middle"})});
W.pgN=txt(svg,300,478,"Below: Architect answer, Quick check, Papers, Related.",{fs:12,fill:MUTE,a:"middle"});
W.pgN2=txt(svg,300,506,"The animated scene and step panel always go together.",{fs:12.5,fill:MUTE,a:"middle",wt:600});
/* 4 steps */
W.dots=[];const lab=["problem","step","step","step","step","step","solved"];
W.sd=mk("g",{},svg);
for(let i=0;i<7;i++){const x=90+i*70;const c=mk("circle",{cx:x,cy:130,r:14,fill:i==0?"#fde9d6":i==6?"#cfe5b4":PAPER,stroke:i==0?BAD:i==6?GOOD:EDGE,"stroke-width":2},W.sd);txt(W.sd,x,135,String(i+1),{fs:13,wt:700,a:"middle"});txt(W.sd,x,172,lab[i],{fs:12,fill:i==0?BAD:i==6?GOOD:MUTE,a:"middle",wt:i==0||i==6?700:500});if(i<6)mk("line",{x1:x+16,y1:130,x2:x+54,y2:130,stroke:EDGE,"stroke-width":1.5},W.sd)}
W.sdT=txt(svg,300,214,"Each step answers the question the last step raised.",{fs:13,wt:600,a:"middle"});
W.sdT2=txt(svg,300,238,"The last step solves the same example the first step started with.",{fs:12.5,fill:MUTE,a:"middle"});
W.keys=mk("g",{},svg);[["←","back"],["→","next"],["Space","pause"],["R","replay"]].forEach((k,i)=>{const x=52+i*128;box(W.keys,x,300,112,84,{fill:PAPER,flat:1,rx:10});box(W.keys,x+26,314,60,34,{fill:"#e8dfd2",flat:1,rx:7});txt(W.keys,x+56,337,k[0],{fs:16,wt:700,a:"middle"});txt(W.keys,x+56,372,k[1],{fs:12.5,fill:MUTE,a:"middle"})});
W.keyT=txt(svg,300,284,"Keyboard",{fs:12,fill:MUTE,a:"middle",wt:600});
W.keyN=txt(svg,300,424,"On a phone: swipe the scene left or right.",{fs:12.5,fill:MUTE,a:"middle"});
W.keyN2=txt(svg,300,452,"Most lessons have 6 to 8 steps and take about 5 to 8 minutes.",{fs:12.5,fill:MUTE,a:"middle"});
/* 5 course map */
W.map=PARTS.map((p,i)=>{const g=mk("g",{},svg);const y=50+i*56;box(g,40,y,520,48,{fill:PAPER,flat:1,rx:10});mk("circle",{cx:68,cy:y+24,r:14,fill:p[3],stroke:EDGE,"stroke-width":1.8},g);txt(g,68,y+29,String(i+1),{fs:14,wt:700,a:"middle"});txt(g,96,y+21,p[0],{fs:14,wt:700});txt(g,96,y+39,p[1],{fs:11.5,fill:MUTE});txt(g,544,y+21,p[2]+(p[2]==1?" chapter":" chapters"),{fs:11.5,fill:MUTE,a:"end"});return g});
W.mapN=txt(svg,300,574,"Each part builds on the ones before it.",{fs:12.5,fill:MUTE,a:"middle",wt:600});
/* 6 paths */
const PA=[["rocket","Beginner path","Start here. Part 1, Beginner lessons only, in order.","34 lessons, then come back for the rest","#cfe5b4",GOOD],["hammer","Builder path","Parts 1 to 5 in order. Skip Advanced lessons at first.","Add Part 6 before real users arrive","#dbe7ff","#1d4ed8"],["graduation-cap","Architect path","The whole course in order, then Part 8.","Practise clear design answers at the end","#fde9d6","#b4561c"]];
W.pa=PA.map((c,i)=>{const g=mk("g",{},svg);const y=60+i*122;box(g,40,y,520,104,{fill:c[4]});const e=iconEl(c[0],32);e.setAttribute("x",60);e.setAttribute("y",y+36);e.setAttribute("color",c[5]);g.appendChild(e);txt(g,112,y+32,c[1],{fs:17,wt:700});txt(g,112,y+58,c[2],{fs:12.5});txt(g,112,y+82,c[3],{fs:12,fill:MUTE});return g});
W.paN=pill(svg,"Look up any word in the Glossary, Part 9",{fs:13,icon:"book-open",fill:PAPER,stroke:EDGE});S(W.paN,{x:300,y:450});
W.paN2=txt(svg,300,490,"You can jump around. A lesson only uses earlier ideas and",{fs:12.5,fill:MUTE,a:"middle"});
W.paN3=txt(svg,300,512,"says where any later idea is taught.",{fs:12.5,fill:MUTE,a:"middle"});
/* 7 solved: your beginner path */
W.p1=mk("g",{},svg);txt(W.p1,40,50,"Your start: Part 1, Beginner lessons",{fs:14,wt:700});
P1.forEach((c,i)=>{const y=70+i*52;box(W.p1,40,y,520,42,{fill:i==0?"#cfe5b4":PAPER,flat:1,rx:9});mk("circle",{cx:64,cy:y+21,r:12,fill:["#7fae6a","#6aa5d6","#e0b052","#9c8ade","#e07f6a","#c98ac6","#6bbfb0"][i],stroke:EDGE,"stroke-width":1.6},W.p1);txt(W.p1,64,y+26,String(i+1),{fs:12,wt:700,a:"middle"});txt(W.p1,90,y+26,c[0],{fs:14,wt:700});txt(W.p1,544,y+26,c[1]+(c[1]==1?" lesson":" lessons"),{fs:12.5,fill:MUTE,a:"end"})});
W.p1N=pill(svg,"First stop: What is generative AI? in this chapter",{fs:13,icon:"flag",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.p1N,{x:300,y:464});
W.p1N2=txt(svg,300,504,"Lessons per chapter are the Beginner ones planned today.",{fs:12,fill:MUTE,a:"middle"});
W.p1N3=txt(svg,300,526,"Intermediate and Advanced lessons wait until you want them.",{fs:12,fill:MUTE,a:"middle"});
hid(W.grid,W.gl,W.big,W.bigL,W.bigN,W.ask,...W.lv.map(l=>l.g),W.lvN,W.pg,W.pgN,W.pgN2,W.sd,W.sdT,W.sdT2,W.keys,W.keyT,W.keyN,W.keyN2,...W.map,W.mapN,...W.pa,W.paN,W.paN2,W.paN3,W.p1,W.p1N,W.p1N2,W.p1N3);
}
const STEPS=[
tl=>{tl.to(W.grid,{autoAlpha:1,duration:.5},.3);inn(tl,W.gl,1.0);inn(tl,W.big,1.6,{y0:0});count(tl,W.big,0,263,1.8,1.4,v=>Math.round(v));inn(tl,W.bigL,2.0);inn(tl,W.bigN,3.4);inn(tl,W.ask,4.4,{y0:450})},
tl=>{out(tl,[W.grid,W.gl,W.big,W.bigL,W.bigN,W.ask],0,.4);W.lv.forEach((l,i)=>{const at=.6+i*1.4;inn(tl,l.g,at);tl.to(l.f,{attr:{width:300*l.v/142},duration:.8,ease:"power2.out"},at+.5);count(tl,l.t,0,l.v,at+.5,.8,v=>Math.round(v))});inn(tl,W.lvN,5.0)},
tl=>{out(tl,[...W.lv.map(l=>l.g),W.lvN],0,.4);tl.to(W.pg,{autoAlpha:1,duration:.6},.6);inn(tl,W.pgN,1.8);inn(tl,W.pgN2,2.6)},
tl=>{out(tl,[W.pg,W.pgN,W.pgN2],0,.4);tl.to(W.sd,{autoAlpha:1,duration:.5},.6);inn(tl,W.sdT,1.6);inn(tl,W.sdT2,2.4);tl.to(W.keys,{autoAlpha:1,duration:.5},3.4);inn(tl,W.keyT,3.4);inn(tl,W.keyN,4.4);inn(tl,W.keyN2,5.0)},
tl=>{out(tl,[W.sd,W.sdT,W.sdT2,W.keys,W.keyT,W.keyN,W.keyN2],0,.4);W.map.forEach((g,i)=>inn(tl,g,.5+i*.35));inn(tl,W.mapN,4.0)},
tl=>{out(tl,[...W.map,W.mapN],0,.4);W.pa.forEach((g,i)=>inn(tl,g,.5+i*.8));inn(tl,W.paN,3.2,{y0:450});inn(tl,W.paN2,4.0);inn(tl,W.paN3,4.4)},
tl=>{out(tl,[...W.pa,W.paN,W.paN2,W.paN3],0,.4);tl.to(W.p1,{autoAlpha:1,duration:.6},.6);inn(tl,W.p1N,2.4,{y0:464});inn(tl,W.p1N2,3.2);inn(tl,W.p1N3,3.6)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"With this much to learn, where do I start?",h:"A big course, a first day",b:`<p>This course plans <b>263 lessons</b> in 26 chapters. On day one that is a lot of doors and no obvious first one.</p><p>The answer is simple: the course tells you what each lesson needs, and gives you paths. Three ideas get you started: levels, lessons and steps.</p>`,k:"You do not read it all. You pick a path.",f:"263 and 26 are today's planned counts from the course data. Some lessons are still being written."},
{t:"Levels",tag:"STEP 1",q:"How do I know which lessons are for me?",h:"Beginner, Intermediate, Advanced",b:`<p>Every lesson has a <b>level</b>. <b>Beginner</b> needs no background and explains new words as they appear. <b>Intermediate</b> builds on Beginner lessons and brings in some code and design trade-offs.</p><p><b>Advanced</b> lessons go deeper into newer ideas, so save them for later.</p>`,k:"The level on each lesson tells you how much it assumes.",f:"Counts are lessons planned today: 86 Beginner, 142 Intermediate and 35 Advanced."},
{t:"A lesson",tag:"STEP 2",q:"What will I see on a lesson page?",h:"How a lesson page is built",b:`<p>Each lesson page has an <b>animated scene</b> in the middle and a <b>step panel</b> beside it with the story in plain words. The course list on the left shows where you are.</p><p>Under the scene, reference cards sum up the lesson: what to remember, where you meet it, what to watch out for, plus a quick check.</p>`,k:"Scene and story together, reference cards below.",f:"The step panel also has an optional honesty note that says what the scene simplifies."},
{t:"Steps",tag:"STEP 3",q:"How does the animation move along?",h:"A lesson is a row of steps",b:`<p>A lesson is a row of <b>steps</b>. Step 1 shows a real problem. Each next step answers the question the last one raised, and the final step solves the same example.</p><p>Move with the Back and Next buttons, the arrow keys, or a swipe on a phone. Space pauses and R replays the step.</p>`,k:"One problem, one example, one idea per step.",f:"Most lessons have 6 to 8 steps. The minutes shown on each lesson are an estimate."},
{t:"Course map",tag:"STEP 4",q:"What is in the whole course?",h:"Nine parts, in teaching order",b:`<p>The course is grouped into <b>9 parts</b>. Chapters and lessons come in the order you meet them, so a lesson only uses ideas from earlier ones.</p><p>Words you do not know yet, such as agents, MCP or embeddings, are taught in the parts named here.</p>`,k:"Each part builds on the ones before it.",f:"Part 8 is practice for the end of the course. Part 9 is for looking things up, not for reading first."},
{t:"Paths",tag:"STEP 5",q:"In what order should I take it?",h:"Three paths, beginner first",b:`<p>New to this? Take the <b>Beginner path</b>: Part 1, Beginner lessons only. If you want to build an app, follow Parts 1 to 5. To prepare for design questions, go through the whole course and finish with Part 8.</p><p>Unsure of a word? The Glossary in Part 9 is there to look it up.</p>`,k:"Start with the Beginner path. You can switch paths any time.",f:"These paths are suggestions, not rules. Lessons that are not built yet appear in the course list but have no page."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So where do I start?",h:"Start with Part 1, Beginner",b:`<p>Back to day one. You do not face 263 lessons. You face Part 1, Beginner lessons, in order: 34 of them across 7 chapters.</p><p>The first stop is <b>What is generative AI?</b>, in this chapter. After that, <b>What an LLM is</b> begins the next chapter.</p>`,k:"Beginner path first: Part 1, Beginner lessons, in order.",f:"The counts per chapter are the Beginner lessons planned today and may change as the course grows."}];
const LEARN=["Why you do not read it all","What the three levels mean","How a lesson page is built","How steps work and how to move","What the nine parts cover","Which path to take"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["The Beginner path: Part 1, Beginner lessons only, in order",1,"Right. Start there, then choose Builder or Architect when you are ready."],["Start with the Advanced lessons, they are the most useful",0,"No. Advanced lessons assume ideas from earlier lessons."],["Read the Glossary from first word to last before anything else",0,"No. The Glossary is for looking words up when you meet them."]];
