/* Running example: sort support tickets into billing, bug or other. Model outputs and test results are examples. */
const TKT=[["Card charged twice","billing","billing",1,1],["App crashes on login","bug","bug",1,1],["How do I delete my account","other","billing",0,1]];
function lines(g,x,y0,arr,o={}){return arr.map((s,i)=>txt(g,x,y0+i*24,s,{fs:o.fs||13.5,wt:o.wt||500,fill:o.fill}))}
function buildWorld(){resetWorld();
/* step 0 */
W.tk=pill(svg,"Ticket: My card was charged twice",{fs:14,icon:"message-square",fill:"#fde68a",stroke:"#b4561c"});S(W.tk,{x:300,y:44});
W.p0=mk("g",{},svg);box(W.p0,40,86,520,70);txt(W.p0,56,108,"Hand-written prompt",{fs:12,fill:MUTE,wt:600});txt(W.p0,56,138,"Sort this ticket.",{fs:17,wt:700});
W.m0=pill(svg,"LLM",{fs:16,w:46,icon:"brain",fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"});S(W.m0,{x:300,y:216});
W.a0=arrow(svg,300,158,300,192);W.a0b=arrow(svg,300,240,300,276);
W.o0=mk("g",{},svg);box(W.o0,40,280,520,76);txt(W.o0,56,302,"Output",{fs:12,fill:MUTE,wt:600});txt(W.o0,56,334,"That sounds stressful. Please check your card.",{fs:14.5,wt:600});
W.x0=pill(svg,"not one of our labels, so code cannot use it",{fs:13,icon:"x",fill:AMBER,stroke:BAD,tc:BAD,ic:BAD});S(W.x0,{x:300,y:400});
W.n0=txt(svg,300,452,"Guessing better wording by hand is slow and hit or miss.",{fs:13.5,fill:MUTE,a:"middle"});
/* step 1 */
W.goal=mk("g",{},svg);box(W.goal,40,30,520,76);txt(W.goal,56,52,"Your goal, in plain words",{fs:12,fill:MUTE,wt:600});txt(W.goal,56,84,"Label each ticket billing, bug or other",{fs:15.5,wt:700});
W.wr=pill(svg,"Prompt-writer LLM",{fs:15,icon:"brain",fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"});S(W.wr,{x:300,y:160});
W.a1=arrow(svg,300,108,300,136);W.a1b=arrow(svg,300,184,300,214);
W.v1=mk("g",{},svg);box(W.v1,40,218,520,140);txt(W.v1,56,242,"Draft prompt v1, written by the LLM",{fs:12,fill:MUTE,wt:600});
lines(W.v1,56,278,["You sort support tickets for a shop.","Labels: billing, bug, other.","Answer with the label only."],{fs:15,wt:600});
W.n1=txt(svg,300,396,"The writer is an ordinary model that we ask to write a prompt.",{fs:13.5,fill:MUTE,a:"middle"});
W.n1b=txt(svg,300,420,"It gives us a first draft in seconds. The draft is not yet proven.",{fs:13.5,fill:MUTE,a:"middle"});
/* step 2/4 table */
W.tbl=panel(svg,40,60,520,300,"Test tickets (3 examples)","table-2");
txt(W.tbl,56,128,"ticket",{fs:12,fill:MUTE,wt:600});txt(W.tbl,270,128,"expected",{fs:12,fill:MUTE,wt:600});txt(W.tbl,405,128,"prompt v1",{fs:12,fill:MUTE,wt:600,a:"middle"});txt(W.tbl,505,128,"prompt v2",{fs:12,fill:MUTE,wt:600,a:"middle"});
TKT.forEach((r,i)=>{const y=176+i*60;mk("line",{x1:50,y1:y-32,x2:550,y2:y-32,stroke:"#d8cfc0","stroke-width":1.2},W.tbl);txt(W.tbl,56,y+4,r[0],{fs:12,wt:600});txt(W.tbl,270,y+4,r[1],{fs:13.5,wt:700})});
const cell=(g,x,y,lab,ok)=>{const p=pill(g,lab,{fs:12,icon:ok?"check":"x",fill:ok?"#cfe5b4":AMBER,stroke:ok?GOOD:BAD,tc:ok?"#2c4a17":BAD,ic:ok?GOOD:BAD,w:46});S(p,{x,y});return p};
W.c1=mk("g",{},svg);TKT.forEach((r,i)=>cell(W.c1,405,176+i*60,r[2],r[3]));
W.c2=mk("g",{},svg);TKT.forEach((r,i)=>cell(W.c2,505,176+i*60,r[1],1));
W.s1=txt(svg,300,400,"Version 1 gets 2 of 3 right.",{fs:15,wt:700,a:"middle",fill:BAD});
W.s1b=txt(svg,300,426,"The third ticket should be other, but v1 said billing.",{fs:13.5,fill:MUTE,a:"middle"});
W.s2=txt(svg,300,400,"Version 2 gets 3 of 3 right.",{fs:15,wt:700,a:"middle",fill:GOOD});
W.s2b=txt(svg,300,426,"Only 3 tickets: a real test needs many more.",{fs:13.5,fill:MUTE,a:"middle"});
/* step 3 critique */
W.feed=mk("g",{},svg);box(W.feed,40,20,520,66);txt(W.feed,56,42,"We give the LLM: prompt v1 and the failed ticket",{fs:12,fill:MUTE,wt:600});txt(W.feed,56,70,"Ticket: How do I delete my account. Wanted: other",{fs:13.5,wt:600});
W.cr=pill(svg,"Critic LLM",{fs:15,icon:"brain",fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"});S(W.cr,{x:300,y:130});
W.a3=arrow(svg,300,88,300,106);W.a3b=arrow(svg,300,154,300,176);
W.nt=mk("g",{},svg);box(W.nt,40,180,520,110);txt(W.nt,56,202,"What it found",{fs:12,fill:MUTE,wt:600});
lines(W.nt,56,234,["The labels are not defined.","There is no rule for unsure cases."],{fs:15,wt:600});
W.a3c=arrow(svg,300,292,300,320);
W.v2=mk("g",{},svg);box(W.v2,40,324,520,200);txt(W.v2,56,348,"Rewritten prompt v2",{fs:12,fill:MUTE,wt:600});
lines(W.v2,56,380,["You sort support tickets for a shop.","Labels: billing, bug, other."],{fs:14,wt:500});
W.v2n=mk("g",{},W.v2);mk("rect",{x:50,y:432,width:500,height:78,rx:8,fill:"#e6f1dc"},W.v2n);
lines(W.v2n,60,456,["billing: charges, refunds, invoices.","bug: the product does not work.","other, or when unsure: other. Label only."],{fs:13,wt:600,fill:"#2c4a17"});
/* step 5 loop */
const LP=[["write","pen-line",300,120],["test","gauge",490,250],["critique","search",300,380],["rewrite","repeat",110,250]];
W.lp=LP.map(p=>{const g=pill(svg,p[0],{fs:16,icon:p[1],fill:p[0]==="test"?"#cfe5b4":BLUE,stroke:EDGE});S(g,{x:p[2],y:p[3]});return g});
W.la=[arrow(svg,350,134,450,224),arrow(svg,458,278,350,364),arrow(svg,250,366,150,276),arrow(svg,130,222,250,134)];
W.lc=txt(svg,300,254,"repeat until tests pass",{fs:12.5,fill:MUTE,a:"middle",wt:600});
W.rt=pill(svg,"Card charged twice",{fs:14,icon:"message-square",fill:"#fde68a",stroke:"#b4561c"});S(W.rt,{x:150,y:470});
W.ra=arrow(svg,260,470,360,470);
W.rb=pill(svg,"billing",{fs:16,icon:"check",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.rb,{x:440,y:470});
W.rn=txt(svg,300,520,"A person still reads the final prompt.",{fs:13,fill:MUTE,a:"middle"});W.rn2=txt(svg,300,544,"Scoring on many tests is covered in Prompt optimization.",{fs:12.5,fill:MUTE,a:"middle"});
hid(W.tk,W.p0,W.m0,W.a0,W.a0b,W.o0,W.x0,W.n0,W.goal,W.wr,W.a1,W.a1b,W.v1,W.n1,W.n1b,W.tbl,W.c1,W.c2,W.s1,W.s1b,W.s2,W.s2b,W.feed,W.cr,W.a3,W.a3b,W.nt,W.a3c,W.v2,...W.lp,...W.la,W.lc,W.rt,W.ra,W.rb,W.rn,W.rn2);
}
const STEPS=[
tl=>{inn(tl,W.tk,.3,{x:300,y0:44});inn(tl,W.p0,1.0);tl.to(W.m0,{autoAlpha:1,duration:.4},2.0);tl.to(W.a0,{autoAlpha:1,duration:.4},2.0);tl.to(W.a0b,{autoAlpha:1,duration:.4},2.6);inn(tl,W.o0,3.2);inn(tl,W.x0,4.6,{x:300,y0:400});inn(tl,W.n0,5.6)},
tl=>{out(tl,[W.tk,W.p0,W.m0,W.a0,W.a0b,W.o0,W.x0,W.n0],0,.4);inn(tl,W.goal,.6);tl.to(W.a1,{autoAlpha:1,duration:.4},1.6);inn(tl,W.wr,1.8,{x:300,y0:160});tl.to(W.a1b,{autoAlpha:1,duration:.4},2.8);inn(tl,W.v1,3.2);inn(tl,W.n1,5.2);inn(tl,W.n1b,5.9)},
tl=>{out(tl,[W.goal,W.wr,W.a1,W.a1b,W.v1,W.n1,W.n1b],0,.4);tl.to(W.tbl,{autoAlpha:1,duration:.5},.6);tl.to(W.c1,{autoAlpha:1,duration:.6},1.8);inn(tl,W.s1,3.6,{y0:0});inn(tl,W.s1b,4.4)},
tl=>{out(tl,[W.tbl,W.c1,W.s1,W.s1b],0,.4);inn(tl,W.feed,.6);tl.to(W.a3,{autoAlpha:1,duration:.4},1.4);inn(tl,W.cr,1.6,{x:300,y0:130});tl.to(W.a3b,{autoAlpha:1,duration:.4},2.4);inn(tl,W.nt,2.8);tl.to(W.a3c,{autoAlpha:1,duration:.4},4.2);inn(tl,W.v2,4.6)},
tl=>{out(tl,[W.feed,W.cr,W.a3,W.a3b,W.nt,W.a3c,W.v2],0,.4);tl.to(W.tbl,{autoAlpha:1,duration:.5},.6);tl.to(W.c1,{autoAlpha:1,duration:.3},.6);tl.to(W.c2,{autoAlpha:1,duration:.6},1.8);inn(tl,W.s2,3.4,{y0:0});inn(tl,W.s2b,4.2)},
tl=>{out(tl,[W.tbl,W.c1,W.c2,W.s2,W.s2b],0,.4);W.lp.forEach((g,i)=>inn(tl,g,.6+i*.5,{x:[300,490,300,110][i],y0:[120,250,380,250][i]}));W.la.forEach((a,i)=>tl.to(a,{autoAlpha:1,duration:.4},1.0+i*.5));inn(tl,W.lc,3.0);
inn(tl,W.rt,3.8,{x:150,y0:470});tl.to(W.ra,{autoAlpha:1,duration:.4},4.6);inn(tl,W.rb,4.9,{x:440,y0:470});inn(tl,W.rn,5.8);inn(tl,W.rn2,6.3)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What happens with a vague prompt?",h:"A guessed prompt gives an unusable answer",b:`<p>We want to sort support tickets into <b>billing</b>, <b>bug</b> or <b>other</b>. Our hand-written prompt is just "Sort this ticket."</p><p>For "My card was charged twice" the model replies with a friendly sentence, not a label.</p>`,k:"Writing good prompts by hand takes many tries."},
{t:"LLM writes",tag:"STEP 1",q:"Who can write a better prompt for us?",h:"Ask a model to write the prompt",b:`<p>Describe the goal in plain words and give it to a model. This is <b>meta-prompting</b>: a prompt whose job is to produce another prompt.</p><p>The model returns a draft with a role, the labels and an output rule.</p>`,k:"A model can turn a goal into a first prompt draft.",f:"The draft is an example. A different model or run would write different words."},
{t:"Test it",tag:"STEP 2",q:"Is the draft any good?",h:"Run it on test tickets",b:`<p>We run prompt v1 on three tickets where we know the right label. Two are right.</p><p>"How do I delete my account" should be <b>other</b>, but v1 says billing.</p>`,k:"A draft is only a guess until you test it.",f:"Results are examples. Three tickets are only enough to show the idea."},
{t:"Critique",tag:"STEP 3",q:"How do we fix the failure?",h:"Ask a model to critique and rewrite",b:`<p>Give a model the prompt and the failed ticket. It can see that the labels are not defined and that unsure cases have no rule.</p><p>It writes <b>prompt v2</b> with both fixes.</p>`,k:"Failed cases tell the model what to fix.",f:"Review the rewrite yourself. A model may add rules you do not want."},
{t:"Retest",tag:"STEP 4",q:"Did the rewrite help?",h:"Run the tests again",b:`<p>Prompt v2 gets all three tickets right, including the one v1 missed.</p><p>We keep v2 because the test shows it is better, not because it sounds better.</p>`,k:"Keep a change only if the test score improves.",f:"Three tickets prove little. Building a real test set is covered in Prompt optimization."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how did we get our label?",h:"A loop of write, test, critique, rewrite",b:`<p>"My card was charged twice" now gets the answer <b>billing</b>. The model wrote the drafts, and our tests checked them.</p><p>A person still reads the final prompt before it goes live.</p>`,k:"Models draft and revise. Tests and people decide."}];
const LEARN=["Why hand-written prompts are slow","How a model writes a prompt","Why we test the draft","How a model critiques","The write, test, critique loop"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["The prompt can sound good and still fail on real tickets",1,"Right. Only tests on real examples show whether it works."],["Because a model always writes a worse prompt than a person",0,"No. Model drafts are often good. They just need checking."],["Because tests make the prompt longer",0,"No. Tests do not change the prompt. They measure it."]];
