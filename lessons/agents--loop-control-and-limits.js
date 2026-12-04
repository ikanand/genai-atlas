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
/* Running example: an agent stuck repeating lookup_order(1042). Price is an example: $0.02 per turn. */
function buildWorld(){resetWorld();A=[];G=[];
/* 0 */
const h0=P("A runaway run (example)",300,50,{fs:14,icon:"repeat",...NO});
const p0=R(panel(svg,50,90,500,235,"Agent log","history"));
const lg=[["turn 1","lookup_order(1042)"],["turn 2","lookup_order(1042)"],["turn 3","lookup_order(1042)"],["turn 4","lookup_order(1042)"],["...",""],["turn 40","lookup_order(1042)"]];
const l0=lg.map((l,i)=>{const g=R(mk("g",{},svg));const y=143+i*29;txt(g,76,y+4,l[0],{fs:13,wt:700,fill:MUTE});txt(g,170,y+4,l[1],{fs:13.5,wt:600});if(l[1]){const k=pill(g,"same call",{fs:11.5,icon:"repeat",...NO});S(k,{x:480,y:y});}return g});
const mkStat=(x,title)=>{const g=R(mk("g",{},svg));box(g,x,350,235,86,{flat:1,fill:PAPER});txt(g,x+16,376,title,{fs:12.5,fill:MUTE,wt:600});return g};
const s1=mkStat(50,"Turns used"),s2=mkStat(315,"Cost (example $0.02 a turn)");
const v1=R(txt(svg,66,418,"1",{fs:28,wt:700}));const v2=R(txt(svg,331,418,"$0.02",{fs:28,wt:700,fill:BAD}));
const n01=T(300,480,"Nothing tells the loop to stop, so it never reaches an answer.",14,{wt:600,fill:TXT});
const n02=T(300,506,"Every turn is a paid model call, so cost and time keep growing.");
G[0]=[[h0,0],[p0,.6],...l0.map((l,i)=>[l,1.2+i*.6]),[s1,5],[s2,5.2],[v1,5.4],[v2,5.4],[n01,6.6],[n02,7.2]];
/* 1 max steps */
const h1=P("Limit 1: maximum steps (example: 10)",300,55,{fs:13.5,icon:"footprints",...BL});
const sq=Array.from({length:10},(_,i)=>{const g=R(mk("g",{},svg));const x=45+i*51;const r=mk("rect",{x,y:140,width:44,height:44,rx:8,fill:i===9?"#fde9d6":"#dbe7ff",stroke:i===9?BAD:EDGE,"stroke-width":1.6},g);txt(g,x+22,168,String(i+1),{fs:14,wt:700,a:"middle",fill:i===9?BAD:TXT});return g});
const st=P("Turn 10 of 10: stop",300,250,{fs:14,icon:"octagon-x",...NO});
const n11=T(300,320,"A counter in your code ends the loop after a set number of turns.",14,{wt:600,fill:TXT});
const n12=T(300,346,"It does not rely on the model deciding to stop.");
const n13=T(300,370,"Pick a number a normal task fits inside, with some room.");
G[1]=[[h1,0],...sq.map((s,i)=>[s,.8+i*.4]),[st,5],[n11,6],[n12,6.6],[n13,7.2]];
/* 2 budgets */
const h2=P("Limit 2: time and cost budgets (example)",300,55,{fs:13.5,icon:"timer",...BL});
const mt=[["Steps",8,10,"8 of 10 turns",GOOD],["Time",60,60,"60 of 60 seconds",BAD],["Cost",.31,.5,"$0.31 of $0.50",GOOD]];
const m2=mt.map((m,i)=>{const g=R(mk("g",{},svg));const y=105+i*85;txt(g,50,y,m[0],{fs:14.5,wt:700});mk("rect",{x:50,y:y+12,width:500,height:30,rx:8,fill:PAPER,stroke:EDGE,"stroke-width":1.4},g);mk("rect",{x:50,y:y+12,width:500*m[1]/m[2],height:30,rx:8,fill:m[4]===BAD?"#fde9d6":"#e6f1dc",stroke:m[4],"stroke-width":1.6},g);txt(g,62,y+32,m[3],{fs:12.5,wt:600});return g});
const sp=P("Time ran out first: the run stops",300,375,{fs:13.5,icon:"octagon-x",...NO});
const n21=T(300,435,"Set a budget for each thing you cannot afford to run away.",14,{wt:600,fill:TXT});
const n22=T(300,461,"Whichever limit is reached first ends the run.");
G[2]=[[h2,0],...m2.map((m,i)=>[m,.8+i*.9]),[sp,4],[n21,5.2],[n22,5.8]];
/* 3 loop detection */
const h3=P("Limit 3: loop detection",300,55,{fs:13.5,icon:"search",...BL});
const calls=["lookup_order(1042)","lookup_order(1042)","lookup_order(1042)"];
const c3=calls.map((c,i)=>{const g=R(mk("g",{},svg));const y=105+i*58;box(g,60,y,480,46,{flat:1,fill:i===2?"#fde9d6":PAPER,stroke:i===2?BAD:EDGE});txt(g,80,y+29,`turn ${i+1}`,{fs:12.5,wt:700,fill:MUTE});txt(g,160,y+29,c,{fs:14,wt:600});const b=pill(g,`seen ${i+1}x`,{fs:12.5,fill:i===2?"#fde9d6":PAPER,stroke:i===2?BAD:EDGE,tc:i===2?BAD:TXT});S(b,{x:480,y:y+23});return g});
const dt=P("Same tool, same input, 3 times: stuck",300,310,{fs:13.5,icon:"octagon-x",...NO});
const n31=T(300,370,"Your code remembers recent calls and compares them.",14,{wt:600,fill:TXT});
const n32=T(300,396,"The same call again and again means no progress is being made.");
const n33=T(300,420,"Another sign: two tools passing the same work back and forth.",12.5);
G[3]=[[h3,0],...c3.map((c,i)=>[c,.8+i*1]),[dt,4.2],[n31,5.4],[n32,6],[n33,6.6]];
/* 4 graceful */
const h4=P("Stopping gracefully",300,50,{fs:13.5,icon:"hand",...BL});
const fl=[["Limit reached","octagon-x",NO,110],["Summarise progress","file-text",BL,300],["Hand to a person","user",OK,490]].map(f=>P(f[0],f[3],110,{fs:12.5,icon:f[1],...f[2]}));
const fa=[AR(180,110,212,110),AR(388,110,409,110)];
const p4=R(panel(svg,50,160,500,190,"Final message (example)","message-square"));
const ms=["I could not finish this refund.","Done: found order 1042 and the double charge.","Not done: issue the refund.","A person will pick it up from here."].map((s,i)=>R(txt(svg,76,215+i*30,s,{fs:13.5,wt:600,fill:i===2?BAD:TXT})));
const n41=T(300,400,"A limit should end with a clear message, not silence.",14,{wt:600,fill:TXT});
const n42=T(300,426,"Say what is done, what is not, and who takes over.");
G[4]=[[h4,0],...fl.map((f,i)=>[f,.8+i*.8]),...fa.map((a,i)=>[a,1+i*.8]),[p4,3.4],...ms.map((m,i)=>[m,4+i*.6]),[n41,6.6],[n42,7.2]];
/* 5 solved */
const h5=P("Same stuck run, with limits",300,50,{fs:13.5,icon:"circle-check",...OK});
const cmp=(x,t,rows,fill,stroke)=>{const g=R(mk("g",{},svg));box(g,x,100,255,240,{flat:1,fill,stroke});txt(g,x+127,135,t,{fs:15,wt:700,a:"middle"});rows.forEach((r,i)=>{txt(g,x+127,185+i*50,r[0],{fs:26,wt:700,a:"middle",fill:r[2]||TXT});txt(g,x+127,205+i*50,r[1],{fs:12.5,a:"middle",fill:MUTE})});return g};
const cA=cmp(30,"No limits",[["40 turns","used"],["$0.80","spent (example)",BAD],["none","useful answer",BAD]],"#fde9d6",BAD);
const cB=cmp(315,"With limits",[["3 turns","used"],["$0.06","spent (example)",GOOD],["clear","message and hand-off",GOOD]],"#e6f1dc",GOOD);
const n51=T(300,390,"The loop detector saw the same call three times and stopped.",14,{wt:600,fill:TXT});
const n52=T(300,416,"It wrote a summary and handed the refund to a person.");
const n53=T(300,442,"Costs follow from the example price of $0.02 a turn.",12.5);
G[5]=[[h5,0],[cA,.8],[cB,2.6],[n51,5],[n52,5.6],[n53,6.2]];
hid(...A);W.v1=v1;W.v2=v2;}
const X={0:tl=>{count(tl,W.v1,1,40,5.6,1.6,v=>String(Math.round(v)));count(tl,W.v2,.02,.8,5.6,1.6,v=>"$"+v.toFixed(2))}};
const STEPS=LZ(6,X);
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What if the agent never stops?",h:"A run that never ends",b:`<p>An agent keeps calling <b>lookup_order(1042)</b> and gets the same answer. Each turn looks like progress to the model, but nothing changes.</p><p>Every turn is a paid model call, so time and cost keep growing.</p>`,k:"An agent loop needs limits, because the model may not stop itself.",f:"The $0.02 per turn price is an example."},
{t:"Max steps",tag:"STEP 1",q:"What is the simplest guard?",h:"Maximum steps",b:`<p>Count the turns in your code and stop at a fixed number, such as 10.</p><p>The counter lives outside the model, so it works even when the model is confused.</p>`,k:"A step counter is the first and simplest limit.",f:"The number 10 is an example. Choose one that fits your normal tasks."},
{t:"Budgets",tag:"STEP 2",q:"Is counting turns enough?",h:"Time and cost budgets",b:`<p>Turns can be cheap or expensive. So also set a <b>time budget</b> and a <b>cost budget</b>, for example seconds and dollars.</p><p>The run stops at whichever limit is reached first.</p>`,k:"Budget what you cannot afford to run away: steps, time and money.",f:"Limits shown are examples."},
{t:"Loop detection",tag:"STEP 3",q:"Can we stop earlier, when it is clearly stuck?",h:"Spot repeated calls",b:`<p><b>Loop detection</b> compares recent tool calls. The same tool with the same input three times in a row means no progress.</p><p>Then stop, or change something, instead of waiting for the limit.</p>`,k:"Repeated identical calls are a sign the agent is stuck.",f:"Three repeats is an example rule."},
{t:"Graceful stop",tag:"STEP 4",q:"What happens when a limit is hit?",h:"End with a clear message",b:`<p>Do not just cut the run off. Ask the model for a short summary: what is done, what is not, and who takes over.</p><p>A person or another system can then continue from there.</p>`,k:"A graceful stop reports progress and hands over."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what happens to the stuck run now?",h:"Stopped early, handed over",b:`<p>The detector saw the third identical call and stopped the run after 3 turns instead of 40.</p><p>It cost $0.06 at the example price, and the user got a clear message.</p>`,k:"Limits turn a runaway loop into a short, explained stop.",f:"Prices and turn counts are examples."}];
const LEARN=["Why loops run away","Max steps","Time and cost budgets","Loop detection","Graceful stop"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["Stop when the same call repeats, and report what was done",1,"Right. Detect the loop, stop, and hand over with a summary."],["Wait until the model decides to stop",0,"No. A confused model may never stop."],["Delete the history and start again",0,"No. Restarting loses progress and may loop again."]];
