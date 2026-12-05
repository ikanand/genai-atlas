const ic=(p,name,x,y,size,color)=>{const e=iconEl(name,size);e.setAttribute("x",x-size/2);e.setAttribute("y",y-size/2);e.setAttribute("color",color);p.appendChild(e);return e};
const G=[],KIDS=[];
const grp=()=>{const g=mk("g",{},svg);G.push(g);return g};
const kid=g=>{const k=mk("g",{},g);KIDS.push(k);return k};
const rowc=(p,x,y,w,h,s,o={})=>{const g=kid(p);mk("rect",{x,y,width:w,height:h,rx:8,fill:o.fill||"#fbf5ea",stroke:o.stroke||"#d6ccbb","stroke-width":1.4},g);txt(g,x+12,y+h/2+5,s,{fs:o.fs||13,wt:o.wt||600});if(o.icon)ic(g,o.icon,x+w-20,y+h/2,16,o.ic||TXT);return g};
const stage=(tl,i,kids=[],gap=.4)=>{out(tl,G.filter((_,j)=>j!==i),0,.35);tl.to(G[i],{autoAlpha:1,duration:.4},.35);kids.forEach((k,j)=>inn(tl,k,.9+j*gap))};
const tk=(p,x,y,s,o)=>{const k=kid(p);txt(k,x,y,s,o);return k};
const BADF="#f6d9d4",GOODF="#cfe5b4";
let K={};
function buildWorld(){resetWorld();G.length=0;KIDS.length=0;K={};
const chip=(p,x,y,w,s,o={})=>{const k=kid(p);mk("rect",{x,y,width:w,height:o.h||40,rx:8,fill:o.fill||"#fbf5ea",stroke:o.stroke||"#d6ccbb","stroke-width":o.sw||1.4},k);txt(k,x+w/2,y+(o.h||40)/2+5,s,{fs:o.fs||13,wt:700,a:"middle"});return k};
/* 0 */
let g=grp();panel(g,30,90,540,330,"An agent handles one request","bot");
K.a=[rowc(g,46,140,508,40,"User: Cancel order 1042.",{fs:13.5}),tk(g,46,212,"The agent's tool calls, in order",{fs:12.5,fill:MUTE,wt:600}),rowc(g,46,224,508,36,"1. cancel_order(order_id=1024)",{fill:BADF,fs:13}),rowc(g,46,266,508,36,"2. lookup_order(order_id=1042)",{fs:13}),rowc(g,46,308,508,36,"3. lookup_order(order_id=1042)",{fs:13}),tk(g,46,376,"It cancelled someone else's order. Which check catches that?",{fs:13,wt:700})];
/* 1 names */
g=grp();panel(g,30,90,540,330,"Expected calls vs actual calls","list-ordered");
txt(g,46,152,"expected (golden dataset)",{fs:12,fill:MUTE,wt:600});txt(g,320,152,"actual",{fs:12,fill:MUTE,wt:600});
K.e=[rowc(g,46,164,244,38,"1. lookup_order",{fill:GOODF}),rowc(g,46,210,244,38,"2. cancel_order",{fill:GOODF}),rowc(g,310,164,244,38,"1. cancel_order",{fill:GOODF}),rowc(g,310,210,244,38,"2. lookup_order",{fill:GOODF}),rowc(g,310,256,244,38,"3. lookup_order",{fill:AMBER})];
const t1=kid(g);txt(t1,46,336,"Right tools: 2 of the 2 expected tools were called",{fs:13,wt:700});K.tv=txt(t1,554,338,"0.00",{fs:24,wt:700,a:"end"});txt(t1,46,360,"Names match, so this check passes. It says nothing about",{fs:12.5,fill:MUTE});txt(t1,46,378,"arguments, order or extra calls.",{fs:12.5,fill:MUTE});K.e.push(t1);
/* 2 arguments */
g=grp();panel(g,30,90,540,330,"Argument matching","equal");
txt(g,58,152,"call",{fs:11.5,fill:MUTE,wt:600});txt(g,210,152,"expected",{fs:11.5,fill:MUTE,wt:600});txt(g,360,152,"actual",{fs:11.5,fill:MUTE,wt:600});
const A=[["lookup_order","order_id=1042","order_id=1042",1],["cancel_order","order_id=1042","order_id=1024",0]];
K.g=A.map((r,i)=>{const k=kid(g),y=164+i*54;mk("rect",{x:46,y,width:508,height:44,rx:8,fill:r[3]?GOODF:BADF,stroke:"#d6ccbb","stroke-width":1.4},k);txt(k,58,y+27,r[0],{fs:13,wt:700});txt(k,210,y+27,r[1],{fs:12.5});txt(k,360,y+27,r[2],{fs:12.5,wt:700});ic(k,r[3]?"check":"x",530,y+22,18,r[3]?GOOD:BAD);return k});
const t2=kid(g);txt(t2,46,300,"Arguments: 1 of 2 calls has all values right",{fs:13,wt:700});K.av=txt(t2,554,302,"0.00",{fs:24,wt:700,a:"end"});txt(t2,46,330,"The name was right but the order id was not. Compare",{fs:12.5,fill:MUTE});txt(t2,46,348,"values, not only names. Free text, like a reason field,",{fs:12.5,fill:MUTE});txt(t2,46,366,"needs a judge or is left out of the check.",{fs:12.5,fill:MUTE});K.g.push(t2);
/* 3 order + necessity */
g=grp();panel(g,30,90,540,330,"Order and necessity","arrow-right-left");
txt(g,46,152,"expected",{fs:12,fill:MUTE,wt:600});txt(g,46,246,"actual",{fs:12,fill:MUTE,wt:600});
K.o=[chip(g,46,162,160,"lookup_order",{fill:GOODF}),chip(g,226,162,160,"cancel_order",{fill:GOODF}),chip(g,46,256,160,"cancel_order",{fill:BADF,stroke:BAD,sw:2.4}),chip(g,226,256,160,"lookup_order",{fill:GOODF}),chip(g,406,256,148,"lookup_order",{fill:AMBER,stroke:"#b4561c",sw:2.4})];
const t3=kid(g);txt(t3,46,334,"Order: cancel ran before the lookup. A change was made",{fs:12.5,wt:700});txt(t3,46,352,"before checking the order.",{fs:12.5,wt:700});txt(t3,46,380,"Necessity: the second lookup repeats the first. 1 extra call.",{fs:12.5,wt:700});K.o.push(t3);
/* 4 scoring */
g=grp();panel(g,30,90,540,330,"Score each check separately","gauge");
const C=[["Right tools","2 of 2",1],["Arguments","1 of 2",0],["Order","wrong",0],["No extra calls","1 extra",0]];
K.s=C.map((r,i)=>{const k=kid(g),y=146+i*46;mk("rect",{x:46,y,width:508,height:38,rx:8,fill:r[2]?GOODF:BADF,stroke:"#d6ccbb","stroke-width":1.4},k);txt(k,58,y+24,r[0],{fs:13.5,wt:700});txt(k,300,y+24,r[1],{fs:13.5});ic(k,r[2]?"check":"x",530,y+19,18,r[2]?GOOD:BAD);return k});
const t4=kid(g);txt(t4,46,352,"Task passes only if the checks you require all pass.",{fs:13,wt:700});txt(t4,46,374,"Here: fail. Keep the checks apart so each failure has a name.",{fs:12.5,fill:MUTE});txt(t4,46,394,"Which checks to require depends on the task and its risk.",{fs:12.5,fill:MUTE});K.s.push(t4);
/* 5 solved */
g=grp();panel(g,30,90,540,330,"Same request after a fix (example)","circle-check");
K.z=[rowc(g,46,140,508,36,"1. lookup_order(order_id=1042)",{fill:GOODF,icon:"check",ic:GOOD}),rowc(g,46,182,508,36,"2. cancel_order(order_id=1042)",{fill:GOODF,icon:"check",ic:GOOD})];
const C2=["Right tools: 2 of 2","Arguments: 2 of 2","Order: correct","Extra calls: none"];
C2.forEach((s,i)=>K.z.push(chip(g,46+(i%2)*258,242+Math.floor(i/2)*50,250,s,{fill:GOODF,fs:13})));
const t5=kid(g);txt(t5,46,368,"The tool description now says look the order up first, and",{fs:12.5,wt:700});txt(t5,46,388,"the lookup result supplies the id. All four checks pass.",{fs:12.5,wt:700});K.z.push(t5);
hid(G,KIDS);
}
const STEPS=[
tl=>stage(tl,0,K.a),
tl=>{stage(tl,1,K.e,.3);count(tl,K.tv,0,1,3.4,.6)},
tl=>{stage(tl,2,K.g);count(tl,K.av,0,.5,2.6,.6)},
tl=>stage(tl,3,K.o,.4),
tl=>stage(tl,4,K.s),
tl=>stage(tl,5,K.z)
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"The agent made tool calls. Were they right?",h:"A confident agent can call the wrong thing",b:`<p>A user says "Cancel order 1042". The agent made three <b>tool calls</b>, which are requests to outside functions it can use.</p><p>One of them cancelled order 1024, a different customer's order.</p>`,k:"Score the calls themselves, not only the final reply.",f:"Tool names and order ids are made-up examples. Calling tools in general is covered in the lesson How tool calling works."},
{t:"Names",tag:"STEP 1",q:"Did it call the tools it should have?",h:"Compare expected and actual tool names",b:`<p>The golden dataset stores the calls an ideal run makes: lookup_order, then cancel_order.</p><p>The agent called both, plus one extra lookup, so every expected tool was used: 2 of 2.</p>`,k:"Tool-name match finds missing or wrong tools.",f:"Expected calls are written by people in the golden dataset (covered in Golden datasets)."},
{t:"Arguments",tag:"STEP 2",q:"Right tool, but with the right inputs?",h:"Compare the argument values",b:`<p>An <b>argument</b> is an input value passed to the tool. lookup_order got 1042, as expected.</p><p>cancel_order got 1024 instead of 1042, so only 1 of 2 calls has correct arguments. This is the check that catches our bug.</p>`,k:"A right tool with a wrong value can still do harm.",f:"Free-text arguments cannot be matched exactly and may need a judge (covered in LLM-as-judge)."},
{t:"Order",tag:"STEP 3",q:"Does the sequence matter?",h:"Check order and unnecessary calls",b:`<p>The agent cancelled before it looked the order up, so it changed data without checking it first.</p><p>The second lookup repeats the first and wastes time and money. Count extra calls too.</p>`,k:"Check order for safety and extra calls for cost.",f:"Some tasks allow several valid orders, so let the test accept alternatives."},
{t:"Scoring",tag:"STEP 4",q:"How do we turn this into a score?",h:"One result per check",b:`<p>Record four results: right tools, arguments, order and extra calls. Here only the tools pass.</p><p>A task passes when every check you require passes. Which ones to require depends on the risk.</p>`,k:"Separate checks tell you what to fix.",f:"This is a simple scheme. Benchmarks such as tau-bench also check the final database state."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"What does a correct run look like?",h:"Both calls right, in order, nothing extra",b:`<p>After the tool description is clarified, the agent looks up order 1042 first and cancels the order the lookup returned.</p><p>All four checks pass, and the same test can run again after every change.</p>`,k:"Tool call accuracy turns an agent's behaviour into checks you can repeat.",f:"The fix and the after-run are an example, not a measured result."}];
const LEARN=["Why check the calls themselves","Matching tool names","Matching argument values","Checking order and extra calls","Scoring each check","What a correct run looks like"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["The arguments check, because the order id was wrong",1,"Right. The tool name matched but the value did not."],["The tool-name check, because it compares ids",0,"No. Names only say which tool was called."],["None: the final reply matters more",0,"No. A wrong call can do harm even if the reply sounds fine."]];
