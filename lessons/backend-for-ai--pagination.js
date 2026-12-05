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
const cells=(g,y,labels,o={})=>{const k=kid(g);labels.forEach((s,i)=>{const x=46+i*62,fill=(o.fills&&o.fills[i])||"#fbf5ea";mk("rect",{x,y,width:54,height:36,rx:8,fill,stroke:(o.strokes&&o.strokes[i])||"#d6ccbb","stroke-width":1.6},k);txt(k,x+27,y+23,s,{fs:14,wt:700,a:"middle"})});return k};
const ring=(g,i0,n,y,col)=>{const k=kid(g);mk("rect",{x:46+i0*62-4,y:y-5,width:n*62-4,height:46,rx:10,fill:"none",stroke:col,"stroke-width":3,"stroke-dasharray":"7 5"},k);return k};
/* 0 */
let g=grp();panel(g,30,90,540,330,"Return everything at once","list");
K.a=[rowc(g,46,140,508,36,"10,000 documents in the list",{fs:12.5}),rowc(g,46,182,508,36,"Each about 2 KB, so one response is about 20 MB (example)",{fs:12})];
const ba=kid(g);txt(ba,46,262,"sent",{fs:12.5,wt:700});mk("rect",{x:110,y:246,width:400,height:22,rx:5,fill:"#e0b052"},ba);txt(ba,516,262,"20 MB",{fs:12,wt:700});
txt(ba,46,298,"shown",{fs:12.5,wt:700});mk("rect",{x:110,y:282,width:2,height:22,rx:1,fill:GOOD},ba);txt(ba,122,298,"20 documents = 40 KB",{fs:12,wt:700,fill:GOOD});K.a.push(ba);
K.a.push(tk(g,46,346,"The screen shows 20 and the server sent 10,000. Slow, costly,",{fs:12.5,wt:700}),tk(g,46,366,"and it can run the server out of memory. Send a page instead.",{fs:12.5,wt:700}));
/* 1 offset */
g=grp();panel(g,30,90,540,330,"Offset and limit","hash");
const L1=["A","B","C","D","E","F","G"],L2=["N","A","B","C","D","E","F","G"];
K.o=[tk(g,46,154,"newest first, request: limit=3, offset=0",{fs:12,fill:MUTE,wt:600}),cells(g,168,L1,{fills:["#cfe5b4","#cfe5b4","#cfe5b4"]}),ring(g,0,3,168,GOOD),tk(g,46,240,"new document N arrives at the front, then: limit=3, offset=3",{fs:12,fill:MUTE,wt:600}),cells(g,252,L2,{fills:[AMBER,0,0,BADF,"#cfe5b4","#cfe5b4"].map(v=>v||"#fbf5ea")}),ring(g,3,3,252,BAD)];
K.o.push(tk(g,46,336,"Page 2 starts at position 3, so C appears again: a repeat.",{fs:12.5,wt:700,fill:BAD}),tk(g,46,362,"Deep offsets are also slow: the database still walks past",{fs:12.5}),tk(g,46,380,"every skipped row. Simple, but weak for big, changing lists.",{fs:12.5}));
/* 2 cursor */
g=grp();panel(g,30,90,540,330,"Cursor paging","bookmark");
K.c=[tk(g,46,154,"request: limit=3  (no cursor)  returns A, B, C and cursor C",{fs:12,fill:MUTE,wt:600}),cells(g,168,L1,{fills:["#cfe5b4","#cfe5b4","#cfe5b4"]}),ring(g,0,3,168,GOOD),tk(g,46,240,"N arrives, then: limit=3, after=C",{fs:12,fill:MUTE,wt:600}),cells(g,252,L2,{fills:[AMBER,0,0,"#fbf5ea","#cfe5b4","#cfe5b4","#cfe5b4"].map(v=>v||"#fbf5ea")}),ring(g,4,3,252,GOOD)];
K.c.push(tk(g,46,336,"Page 2 continues right after C: D, E, F. No repeat.",{fs:12.5,wt:700,fill:GOOD}),tk(g,46,362,"The cursor says where we stopped, not how many to skip.",{fs:12.5}),tk(g,46,380,"With an index the database jumps straight there: fast on any page.",{fs:12.5}));
/* 3 stable order */
g=grp();panel(g,30,90,540,330,"Stable ordering","arrow-down-up");
txt(g,46,152,"4 documents share one timestamp. limit=2",{fs:12,fill:MUTE,wt:600});
const side=(x,title,p1,p2,fill1,fill2,note,col)=>{const k=kid(g);box(k,x,166,246,130,{flat:true});txt(k,x+12,190,title,{fs:12.5,wt:700});txt(k,x+12,216,"page 1:",{fs:12,fill:MUTE});p1.forEach((v,i)=>{mk("rect",{x:x+80+i*50,y:200,width:42,height:24,rx:6,fill:fill1[i],stroke:"#d6ccbb"},k);txt(k,x+101+i*50,217,v,{fs:12.5,wt:700,a:"middle"})});txt(k,x+12,250,"page 2:",{fs:12,fill:MUTE});p2.forEach((v,i)=>{mk("rect",{x:x+80+i*50,y:234,width:42,height:24,rx:6,fill:fill2[i],stroke:"#d6ccbb"},k);txt(k,x+101+i*50,251,v,{fs:12.5,wt:700,a:"middle"})});txt(k,x+12,282,note,{fs:12,wt:700,fill:col});return k};
K.t=[side(46,"sort by time only",["41","43"],["43","42"],["#fbf5ea","#fbf5ea"],[BADF,"#fbf5ea"],"43 twice, 44 missed",BAD),side(308,"sort by time, then id",["41","42"],["43","44"],["#cfe5b4","#cfe5b4"],["#cfe5b4","#cfe5b4"],"each exactly once",GOOD)];
K.t.push(tk(g,46,330,"Ties can be ordered differently on each query. Add a unique",{fs:12.5,wt:700}),tk(g,46,350,"tie-breaker such as the id, so the order is the same every time.",{fs:12.5,wt:700}),tk(g,46,378,"Example ids; the shuffled order shows what ties can do.",{fs:12,fill:MUTE}));
/* 4 search */
g=grp();panel(g,30,90,540,330,"Paging search results","search");
const SRH=[["Deep pages cost more","many engines rank offset + limit results, then drop the first offset"],["Results can move","the index changes between requests, so ranks shift"],["Common practice","cap how deep users can go, or page with a cursor of score and id"]];
K.sr=SRH.map((r,i)=>{const k=kid(g),y=142+i*66;mk("rect",{x:46,y,width:508,height:56,rx:8,fill:i%2?"#f3ebdd":"#fbf5ea"},k);txt(k,58,y+22,r[0],{fs:13.5,wt:700});txt(k,58,y+43,r[1],{fs:11.5,fill:MUTE});return k});
K.sr.push(tk(g,46,356,"For RAG, only the top few chunks go to the model, so deep",{fs:12.5,wt:700}),tk(g,46,376,"paging mostly matters for search screens and exports.",{fs:12.5,wt:700}),tk(g,46,400,"Details depend on the search engine you use.",{fs:12,fill:MUTE}));
/* 5 solved */
g=grp();panel(g,30,90,540,330,"The same list, paged well (example)","circle-check");
K.z=[rowc(g,46,140,508,34,"GET /documents?limit=3",{fs:12.5}),rowc(g,46,178,508,34,"returns A, B, C and next = C",{fs:12.5,fill:GOODF}),rowc(g,46,216,508,34,"GET /documents?limit=3&after=C",{fs:12.5}),rowc(g,46,254,508,34,"returns D, E, F and next = F  (N arrived, no repeat)",{fs:12,fill:GOODF})];
K.z.push(tk(g,46,320,"Ordered by created time, then id. Page size capped,",{fs:12.5,wt:700}),tk(g,46,340,"for example at 100. Fast pages, no repeats, no gaps.",{fs:12.5,wt:700}),tk(g,46,372,"The cursor is an opaque token: clients should not build it.",{fs:12,fill:MUTE}));
hid(G,KIDS);
}
const STEPS=[
tl=>stage(tl,0,K.a,.45),
tl=>stage(tl,1,K.o,.45),
tl=>stage(tl,2,K.c,.45),
tl=>stage(tl,3,K.t,.5),
tl=>stage(tl,4,K.sr,.5),
tl=>stage(tl,5,K.z,.5)
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What if a list has 10,000 items?",h:"Returning everything is too much",b:`<p>An API lists a user's 10,000 documents. At about 2 KB each, one response is around 20 MB, while the screen shows 20.</p><p>It is slow, costs bandwidth and can exhaust the server's memory.</p>`,k:"Send a page at a time, with a way to ask for the next.",f:"Counts and sizes are examples."},
{t:"Offset",tag:"STEP 1",q:"What is the simplest way to page?",h:"Offset and limit",b:`<p><b>Limit</b> is how many items to return and <b>offset</b> is how many to skip. Page 2 of size 3 is offset 3, limit 3.</p><p>But if a new document is added at the front between requests, everything shifts and C shows up twice.</p>`,k:"Offset paging shifts when data changes and slows down when deep.",f:"Fine for small lists that rarely change."},
{t:"Cursor",tag:"STEP 2",q:"How do we avoid the shifting?",h:"Continue after the last item seen",b:`<p>Each page returns a <b>cursor</b>, a marker for the last item. The next request asks for items after it.</p><p>New documents at the front do not move the marker, so there are no repeats, and an index finds the spot quickly.</p>`,k:"A cursor remembers where you stopped, not how far you have counted.",f:"Cursors are often opaque encoded tokens, and some expire."},
{t:"Ordering",tag:"STEP 3",q:"What does the cursor depend on?",h:"The order must be stable",b:`<p>Paging only works if the order is the same on every request. If several rows share a timestamp, the database may order them differently each time.</p><p>Sort by time and then by id, so every row has one fixed place.</p>`,k:"Always sort by a unique combination, such as time then id.",f:"The shuffled order in the example shows what ties can do. Some databases always order ties the same way, but you should not rely on it."},
{t:"Search",tag:"STEP 4",q:"Does this work for search results too?",h:"Search results are harder to page",b:`<p>Results are sorted by relevance score, which can change as the index changes. Many engines also do more work for deep pages.</p><p>So search screens often cap how deep you can go.</p>`,k:"Page search results shallowly, or with a cursor of score and id.",f:"Behaviour differs between search engines and vector stores. Check the one you use."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how do we list the 10,000 documents?",h:"Small pages with a stable cursor",b:`<p>The client asks for 3 items, gets A, B, C and a cursor, then asks for the next 3 after C, even though N arrived in between.</p><p>Each response is small and each item appears exactly once.</p>`,k:"Cap the page size, use a cursor and a unique order.",f:"The page size of 3 is for the picture. Real pages are often 20 to 100 items."}];
const LEARN=["Why not return everything","Offset and limit","Cursor paging","Stable ordering","Paging search results","The whole flow"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Offset paging shifts so an item can repeat; a cursor continues after the last item",1,"Right. The cursor does not depend on positions."],["Nothing, offset paging always works",0,"No. Added rows shift positions between requests."],["The database adds the row to the end of every page",0,"No. The new row changes positions, causing repeats or gaps."]];
