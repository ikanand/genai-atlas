/* Running example: the support bot failed 42 of 200 test questions (79% pass). We read 20 of the 42. All counts are examples. */
const ic=(p,name,x,y,size,color)=>{const e=iconEl(name,size);e.setAttribute("x",x-size/2);e.setAttribute("y",y-size/2);e.setAttribute("color",color);p.appendChild(e);return e};
function buildWorld(){resetWorld();
/* step 0: grid of 42 failures */
W.hd=txt(svg,300,70,"200 test questions: 158 passed, 42 failed (example)",{fs:14,wt:700,a:"middle"});
W.sq=[];for(let i=0;i<42;i++){const r=Math.floor(i/7),c=i%7;const g=mk("g",{},svg);mk("rect",{x:171+c*38,y:110+r*38,width:30,height:30,rx:6,fill:"#f6c9c4",stroke:BAD,"stroke-width":1.5},g);W.sq.push(g)}
W.s0=txt(svg,300,400,"The pass rate says 79%. It does not say what to fix.",{fs:14,wt:700,a:"middle"});
W.s0b=txt(svg,300,430,"Which of the 42 failures matters most?",{fs:13,fill:MUTE,a:"middle"});
/* step 1: sample */
W.s1=txt(svg,300,400,"Pick 20 failures at random and read each one:",{fs:14,wt:700,a:"middle"});
W.s1b=txt(svg,300,430,"the question, what the bot said and what it should say.",{fs:13,fill:MUTE,a:"middle"});
W.s1c=txt(svg,300,456,"Reading by hand is slow, but it is where the insight comes from.",{fs:13,fill:MUTE,a:"middle"});
/* step 2: open coding notes */
const NT=[["said 90 days, not 30",0],["ignored order number",1],["invented a returns link",2],["said 60 days",0],["missed the item name",1],["invented a returns page",2]];
W.nt=NT.map((n,i)=>{const g=mk("g",{},svg),x=60+(i%2)*260,y=110+Math.floor(i/2)*70;box(g,x,y,240,52,{flat:1,fill:"#fde68a",stroke:"#b4561c",rx:6});txt(g,x+14,y+31,n[0],{fs:14,wt:600});return g});
W.s2=txt(svg,300,370,"Open coding: write what went wrong in your own words.",{fs:14,wt:700,a:"middle"});W.s2b=txt(svg,300,398,"No categories yet. 6 of the 20 notes are shown.",{fs:13,fill:MUTE,a:"middle"});
/* step 3: group */
const CAT=["Wrong policy","Missed detail","Made-up link"];
W.cat=CAT.map((c,i)=>{const g=panel(svg,30+i*185,100,170,230,c,null,{head:["#dbe7ff","#e6f1dc","#fde9d6"][i]});return g});
W.gn=NT.map((n,i)=>{const g=mk("g",{},svg),k=NT.slice(0,i).filter(m=>m[1]===n[1]).length;const x=40+n[1]*185,y=160+k*70;box(g,x,y,150,52,{flat:1,fill:"#fde68a",stroke:"#b4561c",rx:6});txt(g,x+10,y+31,n[0].replace("invented a returns ","invented ").replace("ignored order number","ignored order no.").replace(", not 30","").replace("missed the item name","missed item name"),{fs:12.5,wt:600});return g});
W.s3=txt(svg,300,380,"Move similar notes together. Each group is a cause.",{fs:14,wt:700,a:"middle"});W.s3b=txt(svg,300,408,"Group names come from the notes, not from a fixed list.",{fs:13,fill:MUTE,a:"middle"});
/* step 4: count */
W.ct=panel(svg,30,90,540,260,"Failures by cause (20 read, example)","chart-bar");
const CT=[["Wrong policy",9,"#6aa5d6"],["Missed detail",5,"#6aa5d6"],["Made-up link",4,"#6aa5d6"],["Other",2,"#c8bfae"]];
W.cb=CT.map((c,i)=>{const y=162+i*45;txt(W.ct,50,y,c[0],{fs:14,wt:700});mk("rect",{x:200,y:y-16,width:280,height:20,rx:6,fill:"#e8dfd2"},W.ct);const f=mk("rect",{x:200,y:y-16,width:0,height:20,rx:6,fill:c[2]},W.ct);const t=txt(W.ct,550,y,"0",{fs:16,wt:700,a:"end"});return{f,t,v:c[1]}});
W.s4=pill(svg,"Fix first: wrong policy, 9 of the 20",{fs:14.5,icon:"target",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.s4,{x:300,y:400});
W.s4b=txt(svg,300,445,"Counting turns many opinions into one ranked to-do list.",{fs:13,fill:MUTE,a:"middle"});
/* step 5: turn into tests */
W.tt=mk("g",{},svg);box(W.tt,30,90,540,300);txt(W.tt,50,120,"Each cause becomes a test",{fs:12,fill:MUTE,wt:600});
const TT=[["Wrong policy","10 new cases on the window, reworded","answer has 30 days"],["Made-up link","cases asking where to return","no link outside policy"],["Missed detail","cases that name the item","answer names the item"]];
W.tr=TT.map((r,i)=>{const g=mk("g",{},W.tt),y=150+i*76;txt(g,50,y+18,r[0],{fs:14.5,wt:700});txt(g,50,y+40,r[1],{fs:12.5,fill:MUTE});ic(g,"arrow-right",385-20,y+30,18,"#5c5248");txt(g,380,y+34,r[2],{fs:12.5,wt:600});return g});
W.s5=txt(svg,300,430,"These cases join the golden dataset, so the same mistake is caught next time.",{fs:13,fill:MUTE,a:"middle"});
/* step 6: before/after */
W.ba=mk("g",{},svg);box(W.ba,40,110,520,230);txt(W.ba,60,140,"Pass rate on the same 200 questions (example)",{fs:12,fill:MUTE,wt:600});
const BA=[["Before the fix",79,"#6aa5d6"],["After fixing wrong policy",86,GOOD]];
W.bb=BA.map((c,i)=>{const y=190+i*70;txt(W.ba,60,y,c[0],{fs:15,wt:700});mk("rect",{x:60,y:y+14,width:400,height:20,rx:6,fill:"#e8dfd2"},W.ba);const f=mk("rect",{x:60,y:y+14,width:0,height:20,rx:6,fill:c[2]},W.ba);const t=txt(W.ba,540,y+30,"0%",{fs:20,wt:700,a:"end"});return{f,t,v:c[1]}});
W.s6=pill(svg,"Read, group, count, fix the biggest, test again",{fs:14,icon:"sparkles",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.s6,{x:300,y:400});
hid(W.hd,...W.sq,W.s0,W.s0b,W.s1,W.s1b,W.s1c,...W.nt,W.s2,W.s2b,...W.cat,...W.gn,W.s3,W.s3b,W.ct,W.s4,W.s4b,W.tt,W.s5,W.ba,W.s6);
}
const STEPS=[
tl=>{inn(tl,W.hd,.3,{y0:0});W.sq.forEach((g,i)=>inn(tl,g,.8+i*.05,{d:.3}));inn(tl,W.s0,3.4);inn(tl,W.s0b,4.2)},
tl=>{out(tl,[W.s0,W.s0b],0,.4);W.sq.forEach((g,i)=>{const sel=i%2===0&&i<40;tl.to(g,{autoAlpha:sel?1:.25,duration:.4},.6+i*.03);if(sel)tl.to(g.firstChild,{fill:"#fde68a",stroke:"#b4561c",duration:.4},.6+i*.03)});inn(tl,W.s1,2.6);inn(tl,W.s1b,3.2);inn(tl,W.s1c,4.0)},
tl=>{out(tl,[W.hd,...W.sq,W.s1,W.s1b,W.s1c],0,.4);W.nt.forEach((g,i)=>inn(tl,g,.6+i*.5));inn(tl,W.s2,4.2);inn(tl,W.s2b,4.8)},
tl=>{out(tl,[...W.nt,W.s2,W.s2b],0,.4);W.cat.forEach((g,i)=>inn(tl,g,.6+i*.2));W.gn.forEach((g,i)=>inn(tl,g,1.4+i*.5));inn(tl,W.s3,4.8);inn(tl,W.s3b,5.4)},
tl=>{out(tl,[...W.cat,...W.gn,W.s3,W.s3b],0,.4);tl.to(W.ct,{autoAlpha:1,duration:.5},.6);W.cb.forEach((b,i)=>{const at=1.2+i*.7;tl.to(b.f,{attr:{width:280*b.v/9},duration:.7,ease:"power2.out"},at);count(tl,b.t,0,b.v,at,.7,v=>Math.round(v))});inn(tl,W.s4,4.6,{x:300,y0:400});inn(tl,W.s4b,5.4)},
tl=>{out(tl,[W.ct,W.s4,W.s4b],0,.4);tl.to(W.tt,{autoAlpha:1,duration:.5},.6);W.tr.forEach((g,i)=>inn(tl,g,1.2+i*.8));inn(tl,W.s5,4.4)},
tl=>{out(tl,[W.tt,W.s5],0,.4);tl.to(W.ba,{autoAlpha:1,duration:.5},.6);W.bb.forEach((b,i)=>{const at=1.2+i*1.3;tl.to(b.f,{attr:{width:400*b.v/100},duration:.8,ease:"power2.out"},at);count(tl,b.t,0,b.v,at,.8,v=>Math.round(v)+"%")});inn(tl,W.s6,4.6,{x:300,y0:400})}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"The score is 79%. What do we fix?",h:"A pass rate does not say why",b:`<p>Our support bot failed 42 of 200 test questions. The score tells us how often it fails, not why.</p><p>If we guess and change the prompt, we may fix a rare problem and leave the big one.</p>`,k:"A score shows that something is wrong, not what.",f:"Counts are examples."},
{t:"Sample",tag:"STEP 1",q:"Where do we start?",h:"Read a sample of failures by hand",b:`<p>Pick 20 of the 42 failures at random. For each one, read the question, the bot's answer and the expected answer.</p><p>Reading is slow, but no metric shows you the real mistakes.</p>`,k:"Look at real failures before you build any metric.",f:"With very few failures, read them all. With thousands, sample."},
{t:"Notes",tag:"STEP 2",q:"What do we write down?",h:"Write a short note on each failure",b:`<p>For each failure, write what went wrong in your own words: "said 90 days, not 30" or "invented a returns link".</p><p>This is called <b>open coding</b>: notes first, no fixed list of categories.</p>`,k:"Let the categories come from the failures, not from guesses.",f:"Only 6 of the 20 notes are shown."},
{t:"Group",tag:"STEP 3",q:"How do the notes become a list of causes?",h:"Group similar notes into causes",b:`<p>Put notes that describe the same mistake together. "said 90 days" and "said 60 days" both mean the bot got the policy wrong.</p><p>Each group gets a short name, such as Wrong policy or Made-up link.</p>`,k:"A group of similar notes is a cause.",f:"Groups are examples. Other products fail in different ways."},
{t:"Count",tag:"STEP 4",q:"Which cause comes first?",h:"Count each cause and fix the biggest",b:`<p>Count the notes in each group. Wrong policy has 9 of the 20, more than any other cause.</p><p>That gives a ranked to-do list: fix wrong policy first.</p>`,k:"Counting turns many opinions into one ranked list.",f:"Counts are from the example sample of 20 failures."},
{t:"Tests",tag:"STEP 5",q:"How do we make sure the mistake stays fixed?",h:"Turn each cause into tests",b:`<p>For every cause, add test cases and a check. For wrong policy: ten reworded questions about the window, and the answer must contain "30 days".</p><p>These cases join the golden dataset.</p>`,k:"Every failure you understand becomes a permanent test.",f:"Checks and counts are examples. Building the dataset is covered in Golden datasets."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"Did it help?",h:"Fix the biggest cause and measure again",b:`<p>We fix the wrong-policy answers, for example by giving the bot the policy text. Then we run the same 200 questions again.</p><p>The pass rate moves from 79% to 86% in this example, and we know why.</p>`,k:"Read, group, count, fix the biggest cause, test again.",f:"The 86% is an example."}];
const LEARN=["Why a score is not enough","How to sample failures","What open coding is","How to group causes","How to rank causes by count","How to turn causes into tests"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Read a sample of failures, group them into causes and count each cause",1,"Right. That tells you what to fix first."],["Change the prompt and see whether the score moves",0,"No. That is guessing, and a score move may be luck."],["Look only at the average score over all questions",0,"No. An average hides the causes."]];
