/* Running example: choosing a model for the support bot. Model X, Y and Z are made-up names; every score is an example. */
const ic=(p,name,x,y,size,color)=>{const e=iconEl(name,size);e.setAttribute("x",x-size/2);e.setAttribute("y",y-size/2);e.setAttribute("color",color);p.appendChild(e);return e};
function buildWorld(){resetWorld();
/* step 0 */
W.lb=panel(svg,30,90,270,200,"Public leaderboard","trophy",{head:"#fde68a"});
[["1  Model X","92"],["2  Model Y","91"],["3  Model Z","89"]].forEach((r,i)=>{txt(W.lb,48,150+i*42,r[0],{fs:15,wt:i?600:700});txt(W.lb,282,150+i*42,r[1],{fs:15,wt:700,a:"end"})});
W.job=panel(svg,330,90,240,200,"Our job","message-square");["Answer customers","about refunds,","shipping and","damaged items."].forEach((s,i)=>txt(W.job,348,150+i*26,s,{fs:14}));
W.q0=pill(svg,"Does a top score here mean good refund answers?",{fs:14,icon:"circle-help",fill:AMBER,stroke:"#b4561c",tc:"#7a3410",ic:"#b4561c"});S(W.q0,{x:300,y:360});
W.q0b=txt(svg,300,420,"A benchmark is a fixed set of questions with a scoring rule.",{fs:13.5,fill:MUTE,a:"middle"});W.q0c=txt(svg,300,444,"Everyone runs the same test, so scores can be compared.",{fs:13.5,fill:MUTE,a:"middle"});
/* step 1 common */
W.cb=panel(svg,30,90,540,330,"Well-known benchmarks","clipboard-list");
const CB=[["MMLU","book-open","multiple-choice questions, 57 subjects"],["GPQA","flask-conical","hard science questions by experts"],["SWE-bench","code","fixing real GitHub issues in code"],["TruthfulQA","scale","questions people often get wrong"]];
W.cr=CB.map((r,i)=>{const g=mk("g",{},svg),y=148+i*66;mk("rect",{x:42,y,width:516,height:54,rx:8,fill:i%2?"#f3ebdd":"#fbf5ea"},g);ic(g,r[1],70,y+27,22,"#2b2621");txt(g,100,y+24,r[0],{fs:15,wt:700});txt(g,100,y+43,r[2],{fs:12.5,fill:MUTE});return g});
W.cn=txt(svg,300,460,"Each one tests one kind of skill. None tests answering refund questions.",{fs:13,fill:MUTE,a:"middle"});
/* step 2 leaderboards */
W.lg=panel(svg,30,90,260,260,"Score ranking","list-ordered");
const LG=[["Model X",92],["Model Y",91],["Model Z",89],["Model W",84]];W.lb2=LG.map((r,i)=>{const y=156+i*46;txt(W.lg,46,y,r[0],{fs:14,wt:700});mk("rect",{x:46,y:y+8,width:180,height:12,rx:5,fill:"#e8dfd2"},W.lg);const f=mk("rect",{x:46,y:y+8,width:0,height:12,rx:5,fill:i?"#6aa5d6":GOOD},W.lg);const t=txt(W.lg,276,y+18,"0",{fs:14,wt:700,a:"end"});return{f,t,v:r[1]}});
W.vt=panel(svg,310,90,260,260,"Voting arena","users",{head:"#e4dcf7"});
W.va=mk("g",{},svg);box(W.va,326,142,100,64,{flat:1,rx:8});txt(W.va,340,170,"answer A",{fs:13,wt:600});txt(W.va,340,190,"(no name)",{fs:12,fill:MUTE});box(W.va,444,142,100,64,{flat:1,rx:8});txt(W.va,458,170,"answer B",{fs:13,wt:600});txt(W.va,458,190,"(no name)",{fs:12,fill:MUTE});
W.vb=pill(svg,"A is better",{fs:13,icon:"thumbs-up",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.vb,{x:440,y:244});
W.vn=txt(svg,326,290,"People compare two unnamed",{fs:12.5,fill:MUTE});W.vn2=txt(svg,326,310,"answers. Ratings come from",{fs:12.5,fill:MUTE});W.vn3=txt(svg,326,330,"many votes.",{fs:12.5,fill:MUTE});
W.lgn=txt(svg,300,400,"A leaderboard ranks models by one score, or by votes.",{fs:13.5,wt:700,a:"middle"});W.lgn2=txt(svg,300,426,"It shows who is ahead overall, not who is best for you.",{fs:13,fill:MUTE,a:"middle"});
/* step 3 contamination */
W.web=pill(svg,"Web: test questions and answers",{fs:14,icon:"globe",fill:"#dbe7ff"});S(W.web,{x:300,y:110});
W.trn=pill(svg,"Training data",{fs:14,icon:"database",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.trn,{x:300,y:210});
W.mod=pill(svg,"Model",{fs:16,icon:"brain",fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"});S(W.mod,{x:300,y:310});
W.ca1=arrow(svg,300,134,300,186);W.ca2=arrow(svg,300,234,300,286);
W.hi=pill(svg,"high score by memory",{fs:14,icon:"triangle-alert",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD});S(W.hi,{x:300,y:385});
W.hn=txt(svg,300,440,"Published tests can leak into training data.",{fs:13.5,wt:700,a:"middle"});W.hn2=txt(svg,300,466,"The score then reflects remembering, not ability.",{fs:13,fill:MUTE,a:"middle"});
/* step 4 saturation and mismatch */
W.sa=panel(svg,30,90,270,230,"Scores bunch at the top","chart-bar");
const SA=[["Model X",92],["Model Y",91],["Model Z",89]];W.sb=SA.map((r,i)=>{const y=156+i*46;txt(W.sa,46,y,r[0],{fs:14,wt:700});mk("rect",{x:46,y:y+8,width:190,height:12,rx:5,fill:"#e8dfd2"},W.sa);const f=mk("rect",{x:46,y:y+8,width:0,height:12,rx:5,fill:"#6aa5d6"},W.sa);const t=txt(W.sa,280,y+18,"0",{fs:14,wt:700,a:"end"});return{f,t,v:r[1]}});
W.mm=panel(svg,320,90,250,230,"Different task","shuffle",{head:"#fde68a"});
txt(W.mm,336,150,"Benchmark:",{fs:12,fill:MUTE,wt:600});txt(W.mm,336,172,"pick A, B, C or D",{fs:14,wt:700});txt(W.mm,336,218,"Our bot:",{fs:12,fill:MUTE,wt:600});txt(W.mm,336,240,"write a short, correct",{fs:14,wt:700});txt(W.mm,336,262,"answer about policy",{fs:14,wt:700});
W.sn=txt(svg,300,370,"When most models score near the top, the test cannot tell them apart.",{fs:13,fill:MUTE,a:"middle"});W.sn2=txt(svg,300,396,"A test of a different task says little about yours.",{fs:13,fill:MUTE,a:"middle"});
/* step 5 funnel */
W.fn1=pill(svg,"Many models",{fs:15,icon:"layers",fill:"#dbe7ff"});S(W.fn1,{x:300,y:110});
W.fn2=pill(svg,"Benchmarks and leaderboards: shortlist 3",{fs:14,icon:"filter",fill:"#fde68a",stroke:"#b4561c"});S(W.fn2,{x:300,y:210});
W.fn3=pill(svg,"Your own test set: choose 1",{fs:14,icon:"database",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.fn3,{x:300,y:310});
W.fa1=arrow(svg,300,134,300,186);W.fa2=arrow(svg,300,234,300,286);
W.fnn=txt(svg,300,380,"Benchmarks narrow the field cheaply.",{fs:13.5,wt:700,a:"middle"});W.fnn2=txt(svg,300,406,"Only your own questions say what works for your task.",{fs:13,fill:MUTE,a:"middle"});W.fnn3=txt(svg,300,432,"More on this in Benchmarks vs your own test set.",{fs:13,fill:MUTE,a:"middle"});
/* step 6 result */
W.rs=panel(svg,40,90,520,260,"Our 200 refund questions (example)","gauge");
const RS=[["Model X",77,"public rank 1"],["Model Y",84,"public rank 2"],["Model Z",80,"public rank 3"]];
W.rr=RS.map((r,i)=>{const y=156+i*56;txt(W.rs,60,y,r[0],{fs:15,wt:700});txt(W.rs,60,y+18,r[2],{fs:12,fill:MUTE});mk("rect",{x:200,y:y-14,width:260,height:20,rx:6,fill:"#e8dfd2"},W.rs);const f=mk("rect",{x:200,y:y-14,width:0,height:20,rx:6,fill:r[1]===84?GOOD:"#6aa5d6"},W.rs);const t=txt(W.rs,540,y+2,"0%",{fs:18,wt:700,a:"end"});return{f,t,v:r[1]}});
W.rw=pill(svg,"Model Y wins for our job",{fs:15,icon:"badge-check",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.rw,{x:300,y:400});
W.rwn=txt(svg,300,450,"Rank 2 on the public board, rank 1 on our questions.",{fs:13,fill:MUTE,a:"middle"});
hid(W.lb,W.job,W.q0,W.q0b,W.q0c,W.cb,...W.cr,W.cn,W.lg,W.vt,W.va,W.vb,W.vn,W.vn2,W.vn3,W.lgn,W.lgn2,W.web,W.trn,W.mod,W.ca1,W.ca2,W.hi,W.hn,W.hn2,W.sa,W.mm,W.sn,W.sn2,W.fn1,W.fn2,W.fn3,W.fa1,W.fa2,W.fnn,W.fnn2,W.fnn3,W.rs,W.rw,W.rwn);
}
const STEPS=[
tl=>{tl.to(W.lb,{autoAlpha:1,duration:.5},.3);tl.to(W.job,{autoAlpha:1,duration:.5},1.3);inn(tl,W.q0,2.8,{x:300,y0:360});inn(tl,W.q0b,4.0);inn(tl,W.q0c,4.6)},
tl=>{out(tl,[W.lb,W.job,W.q0,W.q0b,W.q0c],0,.4);tl.to(W.cb,{autoAlpha:1,duration:.5},.6);W.cr.forEach((g,i)=>inn(tl,g,1.2+i*.7));inn(tl,W.cn,4.6)},
tl=>{out(tl,[W.cb,...W.cr,W.cn],0,.4);tl.to(W.lg,{autoAlpha:1,duration:.5},.6);W.lb2.forEach((b,i)=>{const at=1.0+i*.4;tl.to(b.f,{attr:{width:180*b.v/100},duration:.6,ease:"power2.out"},at);count(tl,b.t,0,b.v,at,.6,v=>Math.round(v))});tl.to(W.vt,{autoAlpha:1,duration:.5},3.2);tl.to(W.va,{autoAlpha:1,duration:.5},3.6);inn(tl,W.vb,4.4,{x:440,y0:244});[W.vn,W.vn2,W.vn3].forEach((t,i)=>inn(tl,t,4.8+i*.2));inn(tl,W.lgn,5.8);inn(tl,W.lgn2,6.3)},
tl=>{out(tl,[W.lg,W.vt,W.va,W.vb,W.vn,W.vn2,W.vn3,W.lgn,W.lgn2],0,.4);inn(tl,W.web,.6,{x:300,y0:110});tl.to(W.ca1,{autoAlpha:1,duration:.4},1.4);inn(tl,W.trn,1.8,{x:300,y0:210});tl.to(W.ca2,{autoAlpha:1,duration:.4},2.8);inn(tl,W.mod,3.2,{x:300,y0:310});inn(tl,W.hi,4.2,{x:300,y0:385});inn(tl,W.hn,5.0);inn(tl,W.hn2,5.6)},
tl=>{out(tl,[W.web,W.trn,W.mod,W.ca1,W.ca2,W.hi,W.hn,W.hn2],0,.4);tl.to(W.sa,{autoAlpha:1,duration:.5},.6);W.sb.forEach((b,i)=>{const at=1.0+i*.4;tl.to(b.f,{attr:{width:190*b.v/100},duration:.6,ease:"power2.out"},at);count(tl,b.t,0,b.v,at,.6,v=>Math.round(v))});tl.to(W.mm,{autoAlpha:1,duration:.5},2.8);inn(tl,W.sn,4.4);inn(tl,W.sn2,5.0)},
tl=>{out(tl,[W.sa,W.mm,W.sn,W.sn2],0,.4);inn(tl,W.fn1,.6,{x:300,y0:110});tl.to(W.fa1,{autoAlpha:1,duration:.4},1.4);inn(tl,W.fn2,1.8,{x:300,y0:210});tl.to(W.fa2,{autoAlpha:1,duration:.4},2.8);inn(tl,W.fn3,3.2,{x:300,y0:310});inn(tl,W.fnn,4.4);inn(tl,W.fnn2,5.0);inn(tl,W.fnn3,5.6)},
tl=>{out(tl,[W.fn1,W.fn2,W.fn3,W.fa1,W.fa2,W.fnn,W.fnn2,W.fnn3],0,.4);tl.to(W.rs,{autoAlpha:1,duration:.5},.6);W.rr.forEach((b,i)=>{const at=1.2+i*.8;tl.to(b.f,{attr:{width:260*b.v/100},duration:.7,ease:"power2.out"},at);count(tl,b.t,0,b.v,at,.7,v=>Math.round(v)+"%")});inn(tl,W.rw,4.4,{x:300,y0:400});inn(tl,W.rwn,5.2)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Model X tops a leaderboard. Should our support bot use it?",h:"A high public score is not our job",b:`<p>We must pick a model for the support bot. Model X ranks first on a public leaderboard.</p><p>A <b>benchmark</b> is a fixed set of questions with a scoring rule, so everyone can run the same test and compare scores.</p>`,k:"A benchmark compares models on one fixed test.",f:"Model names and scores in this lesson are made up."},
{t:"Common ones",tag:"STEP 1",q:"What do benchmarks measure?",h:"Each benchmark tests one kind of skill",b:`<p><b>MMLU</b> asks multiple-choice questions in 57 subjects. <b>GPQA</b> asks hard science questions written by experts. <b>SWE-bench</b> asks models to fix real GitHub issues in code.</p><p><b>TruthfulQA</b> uses questions where people often believe something false.</p>`,k:"Every benchmark covers one slice of ability.",f:"Papers for each are in the list below. Benchmarks change over time."},
{t:"Leaderboards",tag:"STEP 2",q:"How do models get ranked?",h:"Leaderboards rank by score or by votes",b:`<p>A <b>leaderboard</b> lists models in score order. Some rank by votes instead: people compare two unnamed answers and pick the better one, and ratings are computed from many votes.</p><p>Both show who is ahead overall.</p>`,k:"A leaderboard shows who leads overall, not who is best for you.",f:"Scores shown are examples."},
{t:"Leaks",tag:"STEP 3",q:"Can we trust a high score?",h:"Test questions can leak into training",b:`<p>Many benchmark questions and answers are published on the web. Web text is also what models train on.</p><p>If a model saw the test during training, its score reflects memory, not ability. This is called <b>contamination</b>.</p>`,k:"Contamination makes a score look better than the real ability.",f:"How much any single model is affected is hard to know from outside."},
{t:"Limits",tag:"STEP 4",q:"What else limits a benchmark?",h:"Saturation and a different task",b:`<p>When many models score near the top, the test no longer separates them. Gaps of one point may be noise.</p><p>A benchmark that asks for a letter A to D also says little about writing a correct policy answer.</p>`,k:"A benchmark answers its own question, not yours.",f:"Scores are examples."},
{t:"Use them",tag:"STEP 5",q:"So what are benchmarks good for?",h:"Use benchmarks to shortlist",b:`<p>Start with many models. Use benchmarks and leaderboards to cut the list to three that look strong and affordable.</p><p>Then decide with your own test set.</p>`,k:"Benchmarks narrow the field. Your data picks the winner.",f:"Covered in more depth in Benchmarks vs your own test set."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"Which model do we pick?",h:"Test the shortlist on our own questions",b:`<p>We run the three models on our 200 refund questions. Model Y scores 84%, Model Z 80% and Model X 77%.</p><p>Model X ranked first publicly but is last for our job.</p>`,k:"The right model is the one that wins on your own questions.",f:"Scores are examples."}];
const LEARN=["What a benchmark is","What common benchmarks test","How leaderboards rank","Why contamination matters","Why scores can mislead","How to use benchmarks well"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Use benchmarks to shortlist, then choose with your own test set",1,"Right. Benchmarks are cheap and broad; your set matches your job."],["Always pick the model at the top of the leaderboard",0,"No. The top model overall may not be best at your task."],["Ignore benchmarks completely",0,"No. They are a cheap way to shortlist."]];
