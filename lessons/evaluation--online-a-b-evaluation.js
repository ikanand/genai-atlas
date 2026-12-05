const ic=(p,name,x,y,size,color)=>{const e=iconEl(name,size);e.setAttribute("x",x-size/2);e.setAttribute("y",y-size/2);e.setAttribute("color",color);p.appendChild(e);return e};
const G=[],KIDS=[];
const grp=()=>{const g=mk("g",{},svg);G.push(g);return g};
const kid=g=>{const k=mk("g",{},g);KIDS.push(k);return k};
const rowc=(p,x,y,w,h,s,o={})=>{const g=kid(p);mk("rect",{x,y,width:w,height:h,rx:8,fill:o.fill||"#fbf5ea",stroke:o.stroke||"#d6ccbb","stroke-width":1.4},g);txt(g,x+12,y+h/2+5,s,{fs:o.fs||13,wt:o.wt||600});if(o.icon)ic(g,o.icon,x+w-20,y+h/2,16,o.ic||TXT);return g};
const stage=(tl,i,kids=[],gap=.4)=>{out(tl,G.filter((_,j)=>j!==i),0,.35);tl.to(G[i],{autoAlpha:1,duration:.4},.35);kids.forEach((k,j)=>inn(tl,k,.9+j*gap))};
const tk=(p,x,y,s,o)=>{const k=kid(p);txt(k,x,y,s,o);return k};
const BADF="#f6d9d4",GOODF="#cfe5b4";
let K={};
const AB=["A","B","A","A","B","B","A","B","A","B"];
function buildWorld(){resetWorld();G.length=0;KIDS.length=0;K={};
/* 0 */
let g=grp();panel(g,30,90,540,330,"Offline says B is better","gauge");
K.a=[rowc(g,46,140,508,40,"A: current prompt     offline pass rate 90%",{fs:13}),rowc(g,46,192,508,40,"B: new prompt         offline pass rate 92%",{fs:13,fill:GOODF}),tk(g,46,274,"But the golden cases are a sample we chose.",{fs:13,wt:700}),tk(g,46,300,"Real users ask other things, in other ways.",{fs:13,wt:700}),tk(g,46,336,"Will real users prefer B? Only real users can tell us.",{fs:12.5,fill:MUTE})];
/* 1 split */
g=grp();panel(g,30,90,540,330,"Traffic split","split");
K.d=AB.map((a,i)=>{const k=kid(g);const c=mk("circle",{cx:70+i*46,cy:178,r:11,fill:"#c8bfae",stroke:"#fff","stroke-width":3},k);c.ab=a;return c});
K.dk=K.d.map(c=>c.parentNode);
txt(g,46,156,"10 users arrive (example)",{fs:12,fill:MUTE,wt:600});
const la=kid(g),lb=kid(g);txt(la,46,222,"A: current prompt (control)",{fs:12.5,wt:700});txt(lb,46,302,"B: new prompt (variant)",{fs:12.5,wt:700});
K.l=[la,lb];
let ia=0,ib=0;K.pos=AB.map(a=>a=="A"?[70+(ia++)*46,252]:[70+(ib++)*46,332]);
K.t1=[tk(g,46,372,"Random assignment makes the two groups alike. The same",{fs:12.5,fill:MUTE}),tk(g,46,390,"user always gets the same version, for example by hashing the id.",{fs:12.5,fill:MUTE})];
/* 2 user metrics */
g=grp();panel(g,30,90,540,330,"User metrics","thumbs-up");
txt(g,330,152,"A",{fs:12.5,fill:MUTE,wt:700,a:"middle"});txt(g,410,152,"B",{fs:12.5,fill:MUTE,wt:700,a:"middle"});txt(g,500,152,"change",{fs:12,fill:MUTE,wt:600,a:"middle"});
const tbl=(rows,y0)=>rows.map((r,i)=>{const k=kid(g),y=y0+i*50;mk("rect",{x:46,y,width:508,height:42,rx:8,fill:i%2?"#f3ebdd":"#fbf5ea"},k);txt(k,58,y+26,r[0],{fs:12.5,wt:700});txt(k,330,y+26,r[1],{fs:13,a:"middle"});txt(k,410,y+26,r[2],{fs:13,wt:700,a:"middle"});txt(k,500,y+26,r[3],{fs:12.5,wt:700,a:"middle",fill:r[4]?GOOD:BAD});return k});
K.u=tbl([["thumbs-up rate","61%","64%","+3 pts",1],["asked again within a minute","18%","14%","-4 pts",1],["chat abandoned","9%","9%","same",1]],164);
K.u.push(tk(g,46,336,"Thumbs-up is direct but few people click it. Retries and",{fs:12.5,fill:MUTE}),tk(g,46,354,"abandoning are signals users give without trying. Example numbers.",{fs:12.5,fill:MUTE}));
/* 3 business */
g=grp();panel(g,30,90,540,330,"Business KPIs","coins");
txt(g,330,152,"A",{fs:12.5,fill:MUTE,wt:700,a:"middle"});txt(g,410,152,"B",{fs:12.5,fill:MUTE,wt:700,a:"middle"});txt(g,500,152,"change",{fs:12,fill:MUTE,wt:600,a:"middle"});
K.k=tbl([["solved without a human","71%","74%","+3 pts",1],["cost per conversation","$0.012","$0.016","+33%",0],["median response time","2.1 s","2.4 s","+0.3 s",0]],164);
K.k.push(tk(g,46,336,"A KPI is a number the business cares about. B helps users but",{fs:12.5,fill:MUTE}),tk(g,46,354,"costs more and is slower, so a trade-off appears. Example numbers.",{fs:12.5,fill:MUTE}));
/* 4 interval */
g=grp();panel(g,30,90,540,330,"Is the gap real? thumbs-up, B minus A","chart-line");
const XX=v=>90+(v+8)*20;
mk("line",{x1:XX(-8),y1:300,x2:XX(14),y2:300,stroke:"#d6ccbb","stroke-width":1.5},g);
for(let v=-8;v<=14;v+=4)txt(g,XX(v),320,(v>0?"+":"")+v,{fs:11.5,fill:MUTE,a:"middle"});
mk("line",{x1:XX(0),y1:150,x2:XX(0),y2:306,stroke:EDGE,"stroke-width":2.4},g);txt(g,XX(0),144,"no difference",{fs:11.5,wt:700,a:"middle"});
const IV=[["200 users per group",-6.6,12.6,190,BAD],["5,000 users per group",1.1,4.9,250,GOOD]];
K.iv=IV.map(r=>{const k=kid(g);txt(k,46,r[3]-18,r[0],{fs:12.5,wt:700});mk("line",{x1:XX(r[1]),y1:r[3],x2:XX(r[2]),y2:r[3],stroke:r[4],"stroke-width":5,"stroke-linecap":"round"},k);mk("circle",{cx:XX(3),cy:r[3],r:8,fill:"#e0b052",stroke:"#fff","stroke-width":3},k);return k});
K.iv.push(tk(g,46,352,"Same +3 points. With 200 users the range includes zero: it",{fs:12.5,wt:700}),tk(g,46,370,"could be luck. With 5,000 it does not.",{fs:12.5,wt:700}),tk(g,46,394,"Ranges: 95% interval, normal approximation, rates near 60%.",{fs:12,fill:MUTE}));
/* 5 solved */
g=grp();panel(g,30,90,540,330,"Decide and roll out","rocket");
const RP=["5%","25%","100%"];
K.rp=RP.map((r,i)=>{const k=kid(g),x=46+i*176;box(k,x,142,156,56,{flat:true});txt(k,x+78,176,r+" of users",{fs:14,wt:700,a:"middle"});if(i<2)arrow(k,x+158,170,x+174,170,{sw:1.8});return k});
K.rp.push(rowc(g,46,214,508,34,"Guardrails: cost, latency, error rate stay in range",{fs:12.5}),rowc(g,46,254,508,34,"Any guardrail breaks: roll back to A",{fs:12.5,fill:BADF}));
const ds=kid(g);K.rp.push(ds);mk("rect",{x:46,y:304,width:508,height:92,rx:10,fill:GOODF,stroke:GOOD,"stroke-width":2},ds);txt(ds,60,330,"Verdict (example): B wins on user metrics and solved rate.",{fs:12.5,wt:700});txt(ds,60,352,"It costs 33% more per chat, so the team weighs that,",{fs:12.5,wt:700});txt(ds,60,374,"decided in advance, and ships B.",{fs:12.5,wt:700});
hid(G,KIDS);
}
const STEPS=[
tl=>stage(tl,0,K.a),
tl=>{stage(tl,1,[...K.dk,...K.l,...K.t1],.15);K.d.forEach((c,i)=>{tl.to(c,{attr:{fill:AB[i]=="A"?"#e0b052":"#7aa6e0"},duration:.3},1.9+i*.05);tl.to(c,{attr:{cx:K.pos[i][0],cy:K.pos[i][1]},duration:.7,ease:"power2.inOut"},2.6+i*.08)})},
tl=>stage(tl,2,K.u),
tl=>stage(tl,3,K.k),
tl=>stage(tl,4,K.iv,.5),
tl=>stage(tl,5,K.rp,.4)
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Offline scores say B is better. Will users agree?",h:"Offline cases are only a sample",b:`<p>The new prompt B scores 92% on the golden cases and the current prompt A scores 90%.</p><p>But those cases are ones we chose. Real users ask other things, so we also test with real traffic.</p>`,k:"Offline evals predict, online tests confirm.",f:"Scores and prompts are made-up examples."},
{t:"Split",tag:"STEP 1",q:"How do we compare fairly?",h:"Split live traffic at random",b:`<p>An <b>A/B test</b> sends some users to the current version A, called control, and others to the new version B. The choice is random, so the groups are alike.</p><p>Each user always sees the same version. Start with a small share of users for B.</p>`,k:"Random, consistent assignment is what makes the comparison fair.",f:"Ten users are drawn for the picture. Real tests need many more."},
{t:"User metrics",tag:"STEP 2",q:"What do we measure about the answers?",h:"User metrics show what people think",b:`<p>Measure what users do: thumbs-up rate, how often they ask again within a minute, and how often they abandon the chat.</p><p>Here B gets more thumbs up and fewer retries than A.</p>`,k:"Behaviour is evidence of quality that offline cases cannot show.",f:"All numbers in this lesson's tables are examples."},
{t:"Business KPIs",tag:"STEP 3",q:"Does it help the business too?",h:"Business KPIs add cost and results",b:`<p>A <b>KPI</b> is a number the business tracks, such as the share of questions solved without a human, cost per conversation and response time.</p><p>B solves more, but costs 33% more per conversation and is 0.3 seconds slower.</p>`,k:"Quality gains must be weighed against cost and speed.",f:"$0.012 to $0.016 is a 33% rise. Costs and times are examples."},
{t:"Enough data",tag:"STEP 4",q:"Is a gap of 3 points real or luck?",h:"A small test can fool you",b:`<p>With only 200 users per group, a +3 point gap has a 95% range from about -7 to +13, so zero is possible. With 5,000 users per group the range is about +1 to +5.</p><p>Decide the number of users first, and do not stop at the first good-looking moment.</p>`,k:"More users shrink the range of doubt around a difference.",f:"Ranges are computed for rates near 60% with a normal approximation. Real tools may use other methods."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So do we ship B?",h:"Ramp up with guardrails and a rule",b:`<p>Roll B out in steps, such as 5%, 25% and 100%, while guardrail metrics like cost, latency and errors stay in range. If one breaks, roll back to A.</p><p>B wins on the user metrics, so the team decides whether the extra cost is worth it, using a rule written beforehand.</p>`,k:"Ship on evidence from live users, not on offline scores alone.",f:"The 5, 25 and 100 steps are an example. The cost decision is a business judgement, not a metric."}];
const LEARN=["Why offline evals are not enough","How a traffic split works","Which user metrics to read","Which business KPIs to read","Why sample size matters","How to roll out safely"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Too few users: the gap may be luck, so wait for the planned sample",1,"Right. Small samples give a wide range that includes zero."],["It is real because B scored higher",0,"No. A higher number in a small sample can be chance."],["Switch all users to B right away",0,"No. Roll out gradually with guardrails and a rollback."]];
