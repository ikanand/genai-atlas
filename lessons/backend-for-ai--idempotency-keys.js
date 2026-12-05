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
const halo=k=>k.querySelectorAll("text").forEach(t=>{t.setAttribute("stroke","#fffaf3");t.setAttribute("stroke-width",5);t.setAttribute("paint-order","stroke")});
const seqg=g=>{mk("line",{x1:130,y1:170,x2:130,y2:380,stroke:"#c8bfae","stroke-width":2,"stroke-dasharray":"6 5"},g);mk("line",{x1:470,y1:170,x2:470,y2:380,stroke:"#c8bfae","stroke-width":2,"stroke-dasharray":"6 5"},g);txt(g,130,156,"Client",{fs:14,wt:700,a:"middle"});txt(g,470,156,"Server",{fs:14,wt:700,a:"middle"})};
const sq=(g,y,x1,x2,s,col,dash)=>{const k=kid(g);arrow(k,x1,y,x2,y,{stroke:col||"#5c5248",dash});txt(k,300,y-8,s,{fs:12,wt:600,a:"middle",fill:col==BAD?BAD:TXT});halo(k);return k};
const note=(g,x,y,s,o={})=>{const k=kid(g);txt(k,x,y,s,{fs:12,wt:o.wt||600,fill:o.fill||MUTE,a:o.a});halo(k);return k};
/* 0 */
let g=grp();panel(g,30,90,540,330,"One click, two charges","coins");seqg(g);
K.a=[sq(g,184,130,470,"POST /summaries"),note(g,300,214,"server: charge 1 credit, call the LLM",{fill:TXT,a:"middle"}),sq(g,244,470,130,"200 OK  (lost on the way)",BAD,true),note(g,142,272,"timeout: no answer, so retry"),sq(g,300,130,470,"POST /summaries  (retry)"),note(g,300,330,"server: charge again, call the LLM again",{fill:BAD,a:"middle",wt:700}),sq(g,358,470,130,"200 OK"),tk(g,46,402,"One click, two credits, two LLM calls.",{fs:13,wt:700})];
/* 1 two scenarios */
g=grp();panel(g,30,90,540,330,"Why the client must retry","circle-help");
const sc=(x,title,line,lost)=>{const k=kid(g);box(k,x,140,246,170,{flat:true});txt(k,x+12,164,title,{fs:13,wt:700});
box(k,x+12,184,70,34,{flat:true});txt(k,x+47,206,"Client",{fs:12,wt:700,a:"middle"});box(k,x+164,184,70,34,{flat:true});txt(k,x+199,206,"Server",{fs:12,wt:700,a:"middle"});
if(lost=="req"){arrow(k,x+84,201,x+162,201,{stroke:BAD});ic(k,"x",x+123,201,22,BAD)}else{arrow(k,x+84,193,x+162,193);arrow(k,x+162,210,x+84,210,{stroke:BAD,dash:true});ic(k,"x",x+123,210,22,BAD)}
txt(k,x+12,248,line,{fs:12.5,wt:700});txt(k,x+12,272,"client sees: no answer",{fs:12.5,fill:MUTE});txt(k,x+12,294,"",{fs:12});return k};
K.b=[sc(46,"Request lost","server never saw it","req"),sc(308,"Response lost","server did the work","res")];
K.b.push(tk(g,46,342,"Both look the same to the client. It cannot know whether",{fs:12.5,wt:700}),tk(g,46,362,"the work happened, so it retries. The server must make",{fs:12.5,wt:700}),tk(g,46,382,"a retry safe.",{fs:12.5,wt:700}));
/* 2 key */
g=grp();panel(g,30,90,540,330,"A key sent by the client","key");
const rq=(y,title,key)=>{const k=kid(g);box(k,46,y,508,84,{flat:true});txt(k,58,y+22,title,{fs:12,fill:MUTE,wt:600});txt(k,58,y+44,"POST /summaries",{fs:13,wt:700});txt(k,58,y+66,"Idempotency-Key: ",{fs:13});mk("rect",{x:58+17*7.8,y:y+51,width:104,height:22,rx:5,fill:"#fde9d6",stroke:"#b4561c","stroke-width":1.6},k);txt(k,58+17*7.8+8,y+66,key,{fs:13,wt:700});return k};
K.c=[rq(140,"first attempt","7f3a-91c2"),rq(236,"retry after the timeout","7f3a-91c2"),tk(g,46,352,"The client makes a random id, such as a UUID, once for each",{fs:12.5,wt:700}),tk(g,46,372,"user action and reuses it on every retry of that action.",{fs:12.5,wt:700}),tk(g,46,398,"A new action, such as another click later, gets a new key.",{fs:12,fill:MUTE})];
/* 3 store */
g=grp();panel(g,30,90,540,330,"The server keeps results by key","database");
const hd=kid(g);mk("rect",{x:46,y:140,width:508,height:28,rx:6,fill:"#dbe7ff"},hd);txt(hd,58,159,"key",{fs:12,wt:700});txt(hd,200,159,"state",{fs:12,wt:700});txt(hd,300,159,"stored response",{fs:12,wt:700});
const tr=kid(g);mk("rect",{x:46,y:172,width:508,height:34,rx:6,fill:"#fbf5ea"},tr);txt(tr,58,194,"7f3a-91c2",{fs:12.5,wt:700});txt(tr,200,194,"done",{fs:12.5,fill:GOOD,wt:700});txt(tr,300,194,"summary of doc 42",{fs:12.5});
K.s=[hd,tr,rowc(g,46,224,508,36,"Key not seen: save it, do the work, store the result",{fs:12,fill:AMBER}),rowc(g,46,266,508,36,"Key seen and done: return the stored result, no new work",{fs:12,fill:GOODF}),rowc(g,46,308,508,36,"Key seen, still running: tell the client to wait",{fs:12,fill:BLUE}),tk(g,46,372,"Same key with a different body is a client bug: reject it.",{fs:12.5,wt:700}),tk(g,46,394,"Old keys expire, for example after 24 hours (example).",{fs:12,fill:MUTE})];
/* 4 LLM */
g=grp();panel(g,30,90,540,330,"Where it matters for LLM backends","brain");
const WR=[["Credits and billing","never charge a user twice"],["Tool calls with side effects","send the email or create the ticket once"],["Expensive generations","do not pay for the LLM twice"],["Same answer on retry","output varies; the saved text is returned"]];
K.w=WR.map((r,i)=>{const k=kid(g),y=142+i*62;mk("rect",{x:46,y,width:508,height:52,rx:8,fill:i%2?"#f3ebdd":"#fbf5ea"},k);txt(k,58,y+22,r[0],{fs:13.5,wt:700});txt(k,58,y+41,r[1],{fs:12.5,fill:MUTE});return k});
K.w.push(tk(g,46,402,"An LLM can give a different text each time, so redoing is not neutral.",{fs:12,fill:MUTE}));
/* 5 solved */
g=grp();panel(g,30,90,540,330,"The same click with a key (example)","circle-check");
const LG=[["attempt 1","key 7f3a-91c2: processed, response lost",AMBER],["attempt 2","same key: saved result returned",GOODF]];
K.z=LG.map((r,i)=>{const k=kid(g),y=142+i*52;mk("rect",{x:46,y,width:508,height:42,rx:8,fill:r[2],stroke:"#d6ccbb","stroke-width":1.4},k);txt(k,58,y+26,r[0],{fs:13,wt:700});txt(k,160,y+26,r[1],{fs:12.5});return k});
K.zc=[["credits spent",0,1,"1"],["LLM calls made",0,1,"1"],["summaries the user sees",0,1,"1"]];
K.z.push(...K.zc.map((r,i)=>{const k=kid(g),y=262+i*40;txt(k,58,y+16,r[0],{fs:13,wt:700});txt(k,420,y+18,r[3],{fs:22,wt:700,fill:GOOD});return k}));
K.z.push(tk(g,46,394,"Without the key it would have been 2, 2 and 2.",{fs:12.5,fill:MUTE}));
hid(G,KIDS);
}
const STEPS=[
tl=>stage(tl,0,K.a,.5),
tl=>stage(tl,1,K.b,.5),
tl=>stage(tl,2,K.c,.55),
tl=>stage(tl,3,K.s,.4),
tl=>stage(tl,4,K.w,.45),
tl=>stage(tl,5,K.z,.5)
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why was the user charged twice for one click?",h:"A retry did the work again",b:`<p>A user clicks "Summarise". The server charges one credit and calls the LLM, but the reply is lost on the way back.</p><p>The client sees a timeout and retries, so the server charges again and calls the LLM again.</p>`,k:"A retry of a request that already worked repeats its effects.",f:"Endpoint, credits and the timeout are made-up examples."},
{t:"Why retry",tag:"STEP 1",q:"Why can't the client just not retry?",h:"The client cannot tell what happened",b:`<p>If a request is lost, nothing happened. If the response is lost, the work was done. Both look like silence to the client.</p><p>Giving up risks losing the action, so clients retry. The server has to make that safe.</p>`,k:"Retries are unavoidable, so repeats must be harmless.",f:"A request that is safe to repeat is called idempotent: doing it twice has the effect of once."},
{t:"Key",tag:"STEP 2",q:"How can the server recognise a repeat?",h:"The client labels each action with a key",b:`<p>The client creates a random id, an <b>idempotency key</b>, once per user action and sends it in a header. Every retry of that action sends the same key.</p><p>Same key means same action.</p>`,k:"One key per action, not per attempt.",f:"The header name Idempotency-Key is common but not universal. Check the API you use."},
{t:"Store",tag:"STEP 3",q:"What does the server do with the key?",h:"Store the result under the key",b:`<p>The server looks the key up before doing anything. If it is new, it saves the key, does the work and stores the response.</p><p>If it is already done, the server returns the stored response and does nothing again.</p>`,k:"A repeat gets the saved answer, not new work.",f:"Saving the key and doing the work should be done safely together (see Transactions and ACID)."},
{t:"LLM calls",tag:"STEP 4",q:"Where does this matter in an AI backend?",h:"Credits, tools and expensive generations",b:`<p>It matters wherever a repeat has a cost or a side effect: billing, tool calls that send an email or create a ticket, and long generations.</p><p>An LLM can reply differently each time, so returning the saved text also keeps the user's answer consistent.</p>`,k:"Anything that costs money or changes the world needs a key.",f:"Which requests need keys depends on your API. Pure reads usually do not."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what happens to the retry now?",h:"One click, one charge",b:`<p>The first attempt is processed and its response is lost. The retry carries the same key, so the server returns the saved summary.</p><p>One credit, one LLM call, one summary.</p>`,k:"Idempotency keys turn at-least-once retries into exactly-one effects.",f:"This works because the server stores the first result. Repeated requests while the first is still running need a defined answer."}];
const LEARN=["Why retries repeat work","Why the client must retry","Sending an idempotency key","Storing results by key","Where it matters for LLM calls","The whole flow"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Return the stored response without redoing the work",1,"Right. The key shows the work was already done."],["Do the work again to be safe",0,"No. That would charge and call the LLM twice."],["Reject the request as invalid",0,"No. A repeat with the same body is expected and should succeed."]];
