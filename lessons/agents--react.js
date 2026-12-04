let A=[],G=[];const R=e=>(A.push(e),e);
const P=(s,x,y,o={})=>{const g=R(pill(svg,s,o));S(g,{x,y});g._x=x;g._y=y;return g};
const T=(x,y,s,fs=13.5,o={})=>R(txt(svg,x,y,s,{fs,a:"middle",fill:MUTE,...o}));
const IC=(n,x,y,sz=20,c)=>{const e=iconEl(n,sz);e.setAttribute("x",x);e.setAttribute("y",y);e.setAttribute("color",c||TXT);svg.appendChild(e);return R(e)};
const AR=(x1,y1,x2,y2,o)=>R(arrow(svg,x1,y1,x2,y2,o));
const BX=(x,y,w,h,o={})=>R(box(svg,x,y,w,h,{flat:1,...o}));
const IN=(tl,e,at,d)=>inn(tl,e,at,{x:e._x||0,y0:e._y||0,d});
const MK=(G,X={})=>G.map((g,i)=>tl=>{const p=i?G[i-1]:[];const gone=p.filter(e=>!g.some(a=>a[0]===e[0])).map(a=>a[0]);if(gone.length)out(tl,gone,0,.4);g.forEach(a=>{if(a[2]!=='x'&&!p.some(b=>b[0]===a[0]))IN(tl,a[0],.6+a[1])});if(X[i])X[i](tl)});
const DK={fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"},AM={fill:AMBER,stroke:"#b4561c"},BL={fill:BLUE,stroke:EDGE},OK={fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD},NO={fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD};
const LZ=(n,X)=>Array.from({length:n},(_,i)=>tl=>MK(G,X||{})[i](tl));
const ROW=(x,y,w,h,label,num,o={})=>{const g=R(mk("g",{},svg));box(g,x,y,w,h,{flat:1,fill:o.fill||PAPER,stroke:o.stroke||EDGE});if(num!=null){mk("circle",{cx:x+24,cy:y+h/2,r:13,fill:o.nf||"#e8dfd2",stroke:EDGE,"stroke-width":1.5},g);txt(g,x+24,y+h/2+5,String(num),{fs:13,wt:700,a:"middle"})}g.t=txt(g,x+(num!=null?50:16),y+h/2+5,label,{fs:o.fs||14,wt:600,fill:o.tc||TXT});return g};
/* Running example: "Will order 1042 arrive before Friday?" Order data, parcel number and dates are examples. */
function buildWorld(){resetWorld();A=[];G=[];
const q=(y)=>P("Will order 1042 arrive before Friday?",300,y,{fs:14,icon:"message-square",...AM});
/* 0 */
const q0=q(55);
const card=(x,title,icon,hd,lines,bad)=>{const p=R(panel(svg,x,100,255,230,title,icon,{head:hd}));const ls=lines.map((l,i)=>R(txt(svg,x+16,160+i*28,l,{fs:12.5,wt:i==lines.length-1?700:500,fill:i==lines.length-1?BAD:TXT})));return [p,ls]};
const c1=card(30,"Reason only","brain","#dbe7ff",["Order 1042 probably","shipped on Monday,","so it arrives on Wednesday."," ","Made up. No data was read."]);
const c2=card(315,"Act only","wrench","#fde9d6",["lookup_order(1042)","track_parcel(P-77)","write_reply(...)"," ","No reason for each call."]);
const n01=T(300,375,"Reasoning alone invents facts. Acting alone has no direction.",14,{wt:600,fill:TXT});
const n02=T(300,401,"ReAct combines them: think, act, look at the result, think again.");
const n03=T(300,425,"The name comes from Reasoning and Acting.");
G[0]=[[q0,0],[c1[0],.8],...c1[1].map((l,i)=>[l,1.4+i*.3]),[c2[0],3.2],...c2[1].map((l,i)=>[l,3.8+i*.3]),[n01,6],[n02,6.6],[n03,7.2]];
/* trace */
const tp=R(panel(svg,30,85,540,360,"Trace of one run (example data)","list-checks"));
const T9=[["Thought","I need the order's shipping status.",BL.fill],["Action","lookup_order(1042)",AMBER],["Observation","shipped, parcel P-77",GREENBG],["Thought","I need the parcel's delivery date.",BL.fill],["Action","track_parcel(P-77)",AMBER],["Observation","due Thursday",GREENBG],["Thought","Thursday is before Friday.",BL.fill],["Answer","Yes, it should arrive by Thursday.","#cfe5b4"]];
const tr=T9.map((r,i)=>{const g=R(mk("g",{},svg));const y=135+i*37;mk("rect",{x:50,y,width:118,height:28,rx:7,fill:r[2],stroke:EDGE,"stroke-width":1.5},g);txt(g,109,y+19,r[0],{fs:13,wt:700,a:"middle"});txt(g,182,y+19,r[1],{fs:13,wt:600});return g});
const qq=q(55);
/* 1 reason */
const n11=T(300,490,"Thought: the model writes down what it needs to find out.",14,{wt:600,fill:TXT});
const n12=T(300,516,"It is plain text in the history, not a tool run.");
G[1]=[[qq,0],[tp,.6],[tr[0],1.4],[n11,3],[n12,3.6]];
/* 2 act */
const n21=T(300,490,"Action: the model asks for one tool, with its input.",14,{wt:600,fill:TXT});
const n22=T(300,516,"Your code runs it (see How tool calling works).");
G[2]=[[qq,0],[tp,0],[tr[0],0],[tr[1],1],[n21,2.6],[n22,3.2]];
/* 3 observe */
const n31=T(300,490,"Observation: the tool's result goes back into the history.",14,{wt:600,fill:TXT});
const n32=T(300,516,"Now the next thought can use a real fact.");
G[3]=[[qq,0],[tp,0],[tr[0],0],[tr[1],0],[tr[2],1],[n31,2.6],[n32,3.2]];
/* 4 repeat */
const n41=T(300,490,"The model repeats until it can answer without another tool.",14,{wt:600,fill:TXT});
const n42=T(300,516,"Two laps here. A hard limit on laps is still needed.");
G[4]=[[qq,0],[tp,0],...tr.slice(0,3).map(t=>[t,0]),[tr[3],.8],[tr[4],1.6],[tr[5],2.4],[tr[6],3.4],[tr[7],4.4],[n41,5.6],[n42,6.2]];
/* 5 why */
const h5=P("Why the three parts matter",300,55,{fs:14,icon:"lightbulb",...BL});
const wy=[["eye","Thoughts are readable","You can see why the agent chose each action."],["check","Observations ground it","Each thought builds on a real result, not a guess."],["coins","It costs tokens","Every lap is a model call and thoughts add text."]];
const w5=wy.map((w,i)=>{const g=R(mk("g",{},svg));const y=100+i*105;box(g,50,y,500,88,{flat:1,fill:PAPER});const ic=iconEl(w[0],26);ic.setAttribute("x",70);ic.setAttribute("y",y+31);g.appendChild(ic);txt(g,116,y+36,w[1],{fs:15,wt:700});txt(g,116,y+62,w[2],{fs:13,fill:MUTE});return g});
const n51=T(300,440,"The pattern is simple, so it is easy to log and to debug.",14,{wt:600,fill:TXT});
const n52=T(300,466,"Some models do not return their full thought text.",12.5);
G[5]=[[h5,0],...w5.map((w,i)=>[w,.8+i*1]),[n51,4.4],[n52,5]];
/* 6 cycle */
const q6=q(50);
const nd=[["Thought","brain",300,130,BL],["Action","wrench",470,300,AM],["Observation","eye",130,300,{fill:GREENBG,stroke:GOOD}]];
const n6=nd.map(n=>P(n[0],n[2],n[3],{fs:15,icon:n[1],...n[4]}));
const c6=[AR(345,150,440,270),AR(440,330,185,330),AR(150,270,255,150)];
const lp=[T(300,250,"2 laps",16,{fill:TXT,wt:700}),T(300,274,"for order 1042",12.5)];
const an=P("Yes, it should arrive by Thursday.",300,420,{fs:14,icon:"circle-check",...OK});
const n61=T(300,480,"The loop ran twice: status first, then delivery date.",14,{wt:600,fill:TXT});
const n62=T(300,506,"Example data. The same loop works for any tool-using task.",12.5);
G[6]=[[q6,0],...n6.map((n,i)=>[n,.8+i*.5]),...c6.map((c,i)=>[c,1+i*.5]),...lp.map((l,i)=>[l,3.2+i*.2]),[an,4.6],[n61,5.6],[n62,6.2]];
hid(...A);}
const STEPS=LZ(7);
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"How should a model work out an answer that needs outside facts?",h:"Guessing or flailing",b:`<p>The question: <b>"Will order 1042 arrive before Friday?"</b> A model that only reasons has no data, so it makes up a delivery day.</p><p>A model that only calls tools has no reason for each call. ReAct joins the two.</p>`,k:"ReAct = Reasoning + Acting, in turns.",f:"The wrong answers shown are made-up illustrations."},
{t:"Reason",tag:"STEP 1",q:"Where does the loop start?",h:"Thought",b:`<p>The model first writes a short <b>thought</b>: what it needs to find out. Here: "I need the order's shipping status."</p><p>This is just text added to the history. Nothing has run yet.</p>`,k:"Thought: say what is missing before acting."},
{t:"Act",tag:"STEP 2",q:"How does it get that fact?",h:"Action",b:`<p>Next the model writes an <b>action</b>: one tool call with its input, here lookup_order(1042).</p><p>The model only asks. Your code runs the tool.</p>`,k:"Action: one tool call, chosen because of the thought."},
{t:"Observe",tag:"STEP 3",q:"What happens to the result?",h:"Observation",b:`<p>The tool's result is added to the history as an <b>observation</b>: the order shipped, parcel P-77.</p><p>The model now reads a real fact instead of guessing.</p>`,k:"Observation: the tool result, fed back as text.",f:"Order data is an example."},
{t:"Repeat",tag:"STEP 4",q:"Is one lap enough?",h:"Think, act, observe, again",b:`<p>Not here. The status gave a parcel number, so a second thought asks for the delivery date, and a second action looks it up.</p><p>Once the model has what it needs, it writes the answer instead of another action.</p>`,k:"Repeat until the model answers with no further action.",f:"Dates and parcel number are examples."},
{t:"Why it works",tag:"STEP 5",q:"What do the three parts buy us?",h:"Visible, grounded, not free",b:`<p>Thoughts show why the agent acted, which helps debugging. Observations tie each step to real data.</p><p>Each lap costs a model call, so keep the loop short and limited (covered in Loop control and limits).</p>`,k:"Readable and grounded, but every lap costs time and money.",f:"Some models and APIs do not return their full reasoning text; the loop is the same."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So does order 1042 arrive before Friday?",h:"Two laps, one answer",b:`<p>Lap 1 found the parcel. Lap 2 found it is due Thursday. The model then answered: yes, it should arrive by Thursday.</p><p>Every claim came from a tool result, not from a guess.</p>`,k:"Think, act, observe, repeat.",f:"All order data is made up for the example."}];
const LEARN=["Why reason-only and act-only fail","Thought","Action","Observation","Repeating the loop","Why it works"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["The tool result, added to the history for the next step",1,"Right. The observation is the tool's result as text."],["The model's private guess about the answer",0,"No. A guess is a thought. An observation comes from a tool."],["The user's next question",0,"No. That is a new message, not an observation."]];
