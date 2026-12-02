/* Running example: ask for a short coffee slogan several times. Scores, draws and outputs are examples. */
const R=[],H=[];const G=()=>{const g=mk("g",{},svg);R.push(g);return g};const c=e=>(H.push(e),e);
const SEG=[["strong",.4,"#1d4ed8"],["great",.3,"#b45309"],["rich",.2,"#3f7a22"],["bitter",.1,"#7c3aed"]];
const NT={};const note=(k,g,y,a,b)=>{NT[k]=[c(txt(g,300,y,a,{fs:14,fill:MUTE,a:"middle"}))];if(b)NT[k].push(c(txt(g,300,y+22,b,{fs:14,fill:MUTE,a:"middle"})))};
function buildWorld(){resetWorld();
/* 0 problem */
W.g0=G();box(W.g0,40,50,520,60);txt(W.g0,56,86,"Prompt: write a 5-word coffee slogan",{fs:15,wt:600});
W.rn=["Wake up to bold coffee.","Your morning, brewed just right.","Coffee that gets you going."].map((s,i)=>{const g=c(mk("g",{},W.g0));const y=140+i*70;txt(g,56,y+4,"Run "+(i+1),{fs:12.5,fill:MUTE,wt:600});box(g,56,y+10,488,40,{flat:1,fill:"#dbe7ff"});txt(g,72,y+36,s,{fs:16,wt:600});return g});
W.x0=c(pill(W.g0,"test fails: the text is different every run",{fs:14,icon:"x",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD}));S(W.x0,{x:300,y:380});
note(0,W.g0,430,"Same prompt, same settings, three different answers.","Our test expects one fixed text.");
/* 1 dice */
W.g1=G();txt(W.g1,300,70,"Scores for the next token, as a bar (example)",{fs:13,fill:MUTE,a:"middle",wt:600});
let sx=60;SEG.forEach(s=>{const w=s[1]*480;mk("rect",{x:sx,y:90,width:w,height:46,fill:s[2],stroke:EDGE,"stroke-width":1.5},W.g1);txt(W.g1,sx+w/2,118,s[0],{fs:13,wt:700,fill:"#fff",a:"middle"});sx+=w});
txt(W.g1,60,160,"0",{fs:12,fill:MUTE});txt(W.g1,540,160,"1",{fs:12,fill:MUTE,a:"end"});
const DR=[[.12,"strong"],[.55,"great"],[.83,"rich"]];
W.dr=DR.map((d,i)=>{const g=c(mk("g",{},W.g1));const x=60+d[0]*480;mk("line",{x1:x,y1:136,x2:x,y2:176,stroke:EDGE,"stroke-width":2.5},g);const y=230+i*60;txt(g,60,y+5,"Run "+(i+1)+" rolls "+d[0].toFixed(2),{fs:15,wt:600});arrow(g,300,y,340,y,{sw:1.8});const p=pill(g,d[1],{fs:15,fill:SEG.find(s=>s[0]===d[1])[2]+"33",stroke:EDGE});S(p,{x:410,y});return g});
note(1,W.g1,430,"Sampling rolls a random number between 0 and 1","and picks the token whose slice of the bar it lands in.");
/* 2 seed */
W.g2=G();panel(W.g2,40,50,520,300,"Same seed, same rolls","dices");
["seed","rolls","tokens picked"].forEach((h,i)=>txt(W.g2,[64,150,360][i],104,h,{fs:12.5,fill:MUTE,wt:600}));
const SR=[["42","0.12 0.55 0.83","strong great rich",GREENBG],["42","0.12 0.55 0.83","strong great rich",GREENBG],["7","0.91 0.30 0.64","bitter strong great","#fde9d6"]];
W.sr=SR.map((r,i)=>{const g=c(mk("g",{},W.g2));const y=140+i*50;mk("rect",{x:54,y:y-18,width:492,height:38,rx:6,fill:r[3]},g);txt(g,64,y+6,r[0],{fs:16,wt:700});txt(g,150,y+6,r[1],{fs:14.5,wt:600});txt(g,360,y+6,r[2],{fs:14.5,wt:700});return g});
W.cap2=c(pill(W.g2,"seed = the starting point of the rolls",{fs:14,icon:"key",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD}));S(W.cap2,{x:300,y:300});
note(2,W.g2,400,"You send the seed as a whole number with the request.","Same seed: same rolls. Different seed: different rolls.");
/* 3 still varies */
W.g3=G();const RS=[["scale","Near-ties: two tokens score almost the same"],["calculator","Rounding: tiny differences in the arithmetic"],["server","Batching: your request shares a machine with others"],["refresh-cw","Updates: the model or servers behind it changed"]];
W.rs=RS.map((r,i)=>{const g=c(mk("g",{},W.g3));const y=60+i*72;box(g,40,y,520,56,{flat:1});const e=iconEl(r[0],22);e.setAttribute("x",58);e.setAttribute("y",y+17);e.setAttribute("color",TXT);g.appendChild(e);txt(g,96,y+34,r[1],{fs:14,wt:600});return g});
W.o3=c(pill(W.g3,"a tiny change can flip one token, and the rest follows",{fs:13.5,icon:"git-branch",fill:"#fde9d6",stroke:"#b4561c",tc:"#7a3410",ic:"#b4561c"}));S(W.o3,{x:300,y:380});
note(3,W.g3,425,"So even with a seed, or temperature 0, the output","is only mostly the same, not guaranteed.");
/* 4 testing */
W.g4=G();const FL=[["send","Request","seed 42, low temperature","#fde9d6"],["file-text","Response","text + system_fingerprint","#dbe7ff"],["list-checks","Check","rules, not exact text","#e6f1dc"]];
W.fl=FL.map((f,i)=>{const g=c(mk("g",{},W.g4));const y=60+i*110;box(g,100,y,400,76,{fill:f[3]});const e=iconEl(f[0],26);e.setAttribute("x",120);e.setAttribute("y",y+24);e.setAttribute("color",TXT);g.appendChild(e);txt(g,168,y+34,f[1],{fs:17,wt:700});txt(g,168,y+58,f[2],{fs:13.5,fill:MUTE});if(i<2)arrow(g,300,y+78,300,y+106,{sw:2});return g});
note(4,W.g4,420,"Log the fingerprint, an ID of the model setup that served you.","If it changes, a changed answer is not a bug in your code.");
NT[4].push(c(txt(W.g4,300,478,"Test rules such as: has 5 words, mentions coffee.",{fs:14,fill:MUTE,a:"middle"})));
/* 5 solved */
W.g5=G();panel(W.g5,40,50,520,260,"Seed 42, three runs","check");
W.o5=[["Wake up to bold coffee.","same",GOOD],["Wake up to bold coffee.","same",GOOD],["Wake up to bold coffee!","1 mark differs",MUTE]].map((r,i)=>{const g=c(mk("g",{},W.g5));const y=120+i*58;box(g,56,y,350,40,{flat:1,fill:"#dbe7ff"});txt(g,70,y+26,r[0],{fs:15,wt:600});const p=pill(g,r[1],{fs:12.5,fill:PAPER,stroke:r[2],tc:r[2]});S(p,{x:480,y:y+20});return g});
W.k5=c(pill(W.g5,"rule check passes in every run",{fs:15,icon:"check",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD}));S(W.k5,{x:300,y:360});
note(5,W.g5,415,"A seed makes runs repeatable enough to test.","Check meaning and shape, not every character.");
hid(...R,...H);
}
const rv=(tl,els,at,st=.4)=>tl.to(els,{autoAlpha:1,duration:.5,stagger:st},at);
const STEPS=[
tl=>{inn(tl,W.g0,.3);rv(tl,W.rn,1,.9);rv(tl,W.x0,4.2);rv(tl,NT[0],5.2)},
tl=>{out(tl,[W.g0,...W.rn,W.x0,...NT[0]],0);tl.to(W.g1,{autoAlpha:1,duration:.5},.4);rv(tl,W.dr,1.5,1.2);rv(tl,NT[1],5.2)},
tl=>{out(tl,[W.g1,...W.dr,...NT[1]],0);tl.to(W.g2,{autoAlpha:1,duration:.5},.4);rv(tl,W.sr,1,.8);rv(tl,W.cap2,3.6);rv(tl,NT[2],4.4)},
tl=>{out(tl,[W.g2,...W.sr,W.cap2,...NT[2]],0);tl.to(W.g3,{autoAlpha:1,duration:.5},.4);rv(tl,W.rs,1,.9);rv(tl,W.o3,5);rv(tl,NT[3],5.8)},
tl=>{out(tl,[W.g3,...W.rs,W.o3,...NT[3]],0);tl.to(W.g4,{autoAlpha:1,duration:.5},.4);rv(tl,W.fl,1,1.2);rv(tl,NT[4],4.8)},
tl=>{out(tl,[W.g4,...W.fl,...NT[4]],0);tl.to(W.g5,{autoAlpha:1,duration:.5},.4);rv(tl,W.o5,1,.8);rv(tl,W.k5,3.8);rv(tl,NT[5],4.6)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why does the same request give different answers?",h:"A test that never passes",b:`<p>We ask three times for a 5-word coffee slogan, with the same prompt and settings. We get three different slogans.</p><p>Our automatic test expects one fixed text, so it fails.</p>`,k:"With sampling, the same request can give different text each run."},
{t:"Random rolls",tag:"STEP 1",q:"Where does the difference come from?",h:"Picking a token uses a random number",b:`<p>Sampling (covered in How an LLM generates text) lays the scores out as one bar. A random number between 0 and 1 lands on a slice, and that token is picked.</p><p>A different roll lands on a different slice.</p>`,k:"Different random rolls give different tokens.",f:"Scores, rolls and picks are example numbers. We reuse the same scores at every position to keep the picture simple."},
{t:"The seed",tag:"STEP 2",q:"Can we make the rolls repeat?",h:"A seed fixes the rolls",b:`<p>A <b>seed</b> is a whole number that sets where the random rolls start. Send the same seed and you get the same rolls, so the same picks.</p><p>Change the seed and the rolls change.</p>`,k:"Same seed, same rolls, same picks (if nothing else changes)."},
{t:"Still varies",tag:"STEP 3",q:"Is the answer now guaranteed to match?",h:"It is only mostly the same",b:`<p>No. Near-ties between tokens, tiny rounding differences in the arithmetic, how requests are grouped on a server, and model updates can all change a score a little.</p><p>One flipped token changes everything after it. This is true even at temperature 0.</p>`,k:"A seed makes output more repeatable, not guaranteed identical.",f:"Seed support differs: some providers offer it, some do not. Check your provider's documentation."},
{t:"Testing",tag:"STEP 4",q:"How do we test, then?",h:"Set a seed, log the fingerprint, check rules",b:`<p>Send a seed and a low temperature. Some APIs return a <b>fingerprint</b>, an ID of the setup that served you, so log it.</p><p>Then test rules that survive small wording changes, not the exact text.</p>`,k:"Test the shape and meaning of the answer, not every character."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"Does our slogan test pass now?",h:"Repeatable enough to test",b:`<p>With seed 42, two runs match exactly and one differs by a single mark. A rule check (5 words, mentions coffee) passes in all three runs.</p><p>The test now passes without pretending the model is exact.</p>`,k:"Seed plus rule-based checks gives stable tests.",f:"The three runs are an illustration, not a recorded result."}];
const LEARN=["Why runs differ","What a seed does","Why a seed is not a guarantee","How to test with a seed"];
const LMAP=[0,1,2,3,4,4];
const MQ=[["Test rules such as length and content, and log the fingerprint",1,"Right. Seeds help, but small differences remain."],["Trust that a seed makes output identical",0,"No. Near-ties, rounding, batching and updates can still change tokens."],["Set temperature to 2",0,"No. Higher temperature makes output more varied, not repeatable."]];
