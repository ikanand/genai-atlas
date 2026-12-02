/* Running example: a support bot sends 1,200 input tokens and gets 300 output tokens per call, 10,000 calls a day.
   All prices and counts are examples, not real price lists. */
const show=(tl,e,at,d=.5)=>tl.to(e,{autoAlpha:1,duration:d},at);
const AM="#fde9d6",BL="#dbe7ff",IB="#1d4ed8",DK="#4b4339",CU="#fff1c2",GR="#cfe5b4";
const gp=(t,o={})=>pill(svg,t,{fs:o.fs||14,icon:o.icon||"circle-check",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD});
const bd=(t,fs)=>pill(svg,t,{fs:fs||14,icon:"x",fill:AM,stroke:BAD,tc:BAD,ic:BAD});
const nt=(t,y,w)=>txt(svg,300,y,t,{fs:13,fill:MUTE,a:"middle",wt:w||500});
const track=(p,x,y,w)=>mk("rect",{x,y,width:w,height:16,rx:5,fill:"#e8dfd2"},p);
const fillr=(p,x,y,w,c)=>mk("rect",{x,y,width:w,height:16,rx:5,fill:c},p);
const money=(v,d)=>"$"+v.toFixed(d);
function buildWorld(){resetWorld();
/* 0 problem */
W.h0=pill(svg,"Support bot: 10,000 calls a day (example)",{fs:14,icon:"headphones",fill:BL,stroke:EDGE});S(W.h0,{x:300,y:60});
W.rc=mk("g",{},svg);panel(W.rc,100,110,400,160,"Daily bill (example)","receipt");
W.rcn=txt(W.rc,300,213,"$0.00",{fs:44,wt:700,a:"middle"});txt(W.rc,300,248,"per day, and it grows with traffic",{fs:13,fill:MUTE,a:"middle"});
W.b0=[["no limit on prompt size",330],["no view of which team spends it",380]].map(b=>{const p=bd(b[0]);S(p,{x:300,y:b[1]});return p});
W.n0=nt("Cost is tokens times price. Let us take it apart.",450);
/* 1 counting */
W.pa=mk("g",{},svg);panel(W.pa,40,40,520,140,"Before the call: count with a tokenizer","scissors");
const TK=["What","is","the","capital","of","France","?"];let cx=60;
W.tk=TK.map(w=>{const wd=w.length*8.4+18;const g=mk("g",{},svg);box(g,cx,96,wd,32,{fill:BL,flat:true});txt(g,cx+wd/2,117,w,{fs:13.5,a:"middle",wt:600});cx+=wd+6;return g});
W.tc=txt(svg,60,160,"7 tokens (example split)",{fs:13,wt:700,fill:IB});
W.pb=mk("g",{},svg);panel(W.pb,40,210,520,140,"After the call: read usage in the response","calculator");
txt(W.pb,60,268,"prompt_tokens",{fs:14,wt:700});txt(W.pb,540,268,"1,200",{fs:20,wt:700,a:"end"});txt(W.pb,60,308,"completion_tokens",{fs:14,wt:700});txt(W.pb,540,308,"300",{fs:20,wt:700,a:"end"});txt(W.pb,60,336,"our support bot's call (example numbers)",{fs:12,fill:MUTE});
W.n1=nt("The same text can count differently with different tokenizers.",392);W.n1b=nt("What a token is was covered in Token.",416);
/* 2 pricing */
W.pp=mk("g",{},svg);panel(W.pp,40,25,520,120,"Price list: per 1 million tokens (example)","tag");
txt(W.pp,60,92,"input",{fs:14,wt:700});txt(W.pp,540,92,"$2.00",{fs:18,wt:700,a:"end"});txt(W.pp,60,126,"output",{fs:14,wt:700});txt(W.pp,540,126,"$8.00",{fs:18,wt:700,a:"end"});
W.pc=mk("g",{},svg);panel(W.pc,40,165,520,235,"Cost of one call","calculator");
txt(W.pc,60,222,"1,200 input x $2 / 1,000,000",{fs:13});W.c1=txt(W.pc,540,222,"$0.0000",{fs:16,wt:700,a:"end"});
txt(W.pc,60,260,"300 output x $8 / 1,000,000",{fs:13});W.c2=txt(W.pc,540,260,"$0.0000",{fs:16,wt:700,a:"end"});
mk("line",{x1:60,y1:276,x2:540,y2:276,stroke:EDGE,"stroke-width":1.5},W.pc);
txt(W.pc,60,306,"one call",{fs:14,wt:700});W.c3=txt(W.pc,540,306,"$0.0000",{fs:20,wt:700,a:"end"});
txt(W.pc,60,350,"10,000 calls a day",{fs:14,wt:700});W.c4=txt(W.pc,540,350,"$0.00",{fs:20,wt:700,a:"end",fill:BAD});
W.n2=nt("Output tokens usually cost more than input tokens.",432);W.n2b=nt("Prices are examples. Read your provider's current price page.",456);
/* 3 budget per request */
W.bp=mk("g",{},svg);panel(W.bp,40,30,520,250,"Token budget per request (example)","gauge");
txt(W.bp,60,126,"normal",{fs:13,wt:700});track(W.bp,130,114,360);W.bf1=fillr(W.bp,130,114,0,"#3f7a22");txt(W.bp,540,126,"1,200",{fs:14,wt:700,a:"end"});
txt(W.bp,60,176,"long",{fs:13,wt:700});track(W.bp,130,164,360);W.bf2=fillr(W.bp,130,164,0,"#b91c1c");txt(W.bp,540,176,"2,400",{fs:14,wt:700,a:"end"});
W.cap=mk("g",{},svg);mk("line",{x1:355,y1:104,x2:355,y2:192,stroke:DK,"stroke-width":2,"stroke-dasharray":"5 4"},W.cap);txt(W.cap,355,98,"input cap 1,500",{fs:12,wt:700,a:"middle"});
txt(W.bp,60,218,"Too long: trim history or retrieved text before sending.",{fs:12.5,fill:BAD});
txt(W.bp,60,258,"Output cap: max_tokens 300 stops the answer at 300 tokens.",{fs:12.5});
W.wc=gp("Worst case per call: $0.0030 + $0.0024 = $0.0054",{fs:13});S(W.wc,{x:300,y:330});
W.n3=nt("Input cap: 1,500 x $2 / 1M = $0.0030.",376);W.n3b=nt("Output cap: 300 x $8 / 1M = $0.0024.",400);W.n3c=nt("max_tokens is covered in Max tokens and stop sequences.",424);
/* 4 smaller models */
function mcard(x,title,lines,fillw,c){const g=mk("g",{},svg);panel(g,x,40,260,230,title,"brain");lines.forEach((l,i)=>txt(g,x+18,100+i*30,l,{fs:13.5,wt:i==2?700:500}));txt(g,x+18,196,"cost of one call",{fs:12,fill:MUTE});track(g,x+18,208,224);g.f=fillr(g,x+18,208,0,c);g.fw=fillw;g.t=txt(g,x+18,252,"",{fs:18,wt:700});return g}
W.ml=mcard(20,"Large model (example)",["input $2 per 1M","output $8 per 1M"],224,"#b45309");W.ms=mcard(320,"Small model (example)",["input $0.20 per 1M","output $0.80 per 1M"],22.4,"#3f7a22");
W.ml.t.textContent="$0.0048";W.ms.t.textContent="$0.00048";
W.n4=nt("Same 1,200 in and 300 out: the small model costs a tenth here.",322);W.n4b=nt("Smaller models are usually less capable.",346);W.n4c=nt("Choosing is covered in Model choice criteria.",370);
/* 5 caching */
W.t5=txt(svg,300,60,"Our 1,200 input tokens",{fs:14,wt:700,a:"middle"});
W.s5=mk("g",{},svg);box(W.s5,60,80,320,44,{fill:BL,flat:true});txt(W.s5,220,108,"800 repeated every call",{fs:14,a:"middle",wt:600});box(W.s5,380,80,160,44,{fill:CU,flat:true});txt(W.s5,460,108,"400 new",{fs:14,a:"middle",wt:600});
W.l5=txt(svg,220,150,"rules and fixed examples",{fs:12,fill:MUTE,a:"middle"});W.l5b=txt(svg,460,150,"this user's question",{fs:12,fill:MUTE,a:"middle"});
W.cp=mk("g",{},svg);panel(W.cp,40,185,520,140,"Input price with the repeated part cached","archive");
txt(W.cp,60,248,"800 cached x $0.20 / 1M",{fs:13});txt(W.cp,540,248,"$0.00016",{fs:15,wt:700,a:"end"});txt(W.cp,60,282,"400 new x $2 / 1M",{fs:13});txt(W.cp,540,282,"$0.00080",{fs:15,wt:700,a:"end"});
W.r5=gp("One call: $0.0048 down to $0.00336",{fs:14});S(W.r5,{x:300,y:370});
W.n5=nt("Example: cached tokens cost a tenth. Real discounts vary.",418);W.n5b=nt("It works when the start of the prompt is identical. See Prompt caching.",442);
/* 6 teams */
W.tp=mk("g",{},svg);panel(W.tp,30,30,540,245,"Monthly token budget by team (example)","users");
const TM=[["Support",70,"35M of 50M","#3f7a22"],["Search",40,"12M of 30M","#3f7a22"],["Sales",95,"19M of 20M","#b91c1c"]];
W.tb=TM.map((r,i)=>{const y=118+i*42;txt(W.tp,50,y+5,r[0],{fs:14,wt:700});track(W.tp,140,y-9,260);const f=fillr(W.tp,140,y-9,0,r[3]);txt(W.tp,550,y+5,r[2],{fs:12.5,wt:600,a:"end"});return{f,w:260*r[1]/100}});
W.al=mk("g",{},svg);mk("line",{x1:348,y1:98,x2:348,y2:226,stroke:DK,"stroke-width":2,"stroke-dasharray":"5 4"},W.al);txt(W.al,348,92,"alert at 80%",{fs:12,wt:700,a:"middle"});
txt(W.tp,50,258,"Sales is near its limit and gets an alert.",{fs:12.5,fill:BAD});
W.f6=[["API key per team","key-round"],["gateway counts usage","server"],["alert or block at the limit","bell"]].map((r,i)=>{const p=pill(svg,r[0],{fs:13,icon:r[1],fill:BL,stroke:EDGE});S(p,{x:300,y:300+i*52});return p});
W.fa=[0,1].map(i=>arrow(svg,300,316+i*52,300,334+i*52));
W.n6=nt("Gateways and cost dashboards are covered in AI gateway and Cost tracking.",476);
/* 7 solved */
W.sp=mk("g",{},svg);panel(W.sp,40,30,520,170,"Daily bill (example)","receipt");
W.sb=[["before",48,"#b45309"],["after",12.43,"#3f7a22"]].map((r,i)=>{const y=100+i*50;txt(W.sp,60,y+5,r[0],{fs:14,wt:700});track(W.sp,140,y-9,280);const f=fillr(W.sp,140,y-9,0,r[2]);const t=txt(W.sp,540,y+6,"$0.00",{fs:20,wt:700,a:"end"});return{f,t,v:r[1],w:280*r[1]/48}});
W.g7=[["input and output capped per request","gauge"],["repeated prompt part cached","archive"],["70% of calls go to the small model","brain"]].map((r,i)=>{const p=gp(r[0],{fs:13.5,icon:r[1]});S(p,{x:300,y:250+i*50});return p});
W.n7=nt("Example numbers from the earlier steps: about three quarters less.",420);W.n7b=nt("Caps do not shrink this average; they stop rare huge calls.",444);
W.ALL=[W.h0,W.rc,...W.b0,W.n0,W.pa,...W.tk,W.tc,W.pb,W.n1,W.n1b,W.pp,W.pc,W.n2,W.n2b,W.bp,W.cap,W.wc,W.n3,W.n3b,W.n3c,W.ml,W.ms,W.n4,W.n4b,W.n4c,W.t5,W.s5,W.l5,W.l5b,W.cp,W.r5,W.n5,W.n5b,W.tp,W.al,...W.f6,...W.fa,W.n6,W.sp,...W.g7,W.n7,W.n7b];
hid(W.ALL);
}
const keep=(...k)=>W.ALL.filter(e=>!k.flat().includes(e));
const bar=(tl,b,at,d=1)=>tl.to(b.f||b,{attr:{width:b.w},duration:d,ease:"power2.out"},at);
const STEPS=[
tl=>{inn(tl,W.h0,.3,{x:300,y0:60});show(tl,W.rc,1);count(tl,W.rcn,0,48,1.4,1.6,v=>money(v,2));W.b0.forEach((p,i)=>inn(tl,p,3.4+i*.9,{x:300,y0:[330,380][i]}));inn(tl,W.n0,5.6)},
tl=>{out(tl,keep(W.pa,W.tk,W.tc,W.pb,W.n1,W.n1b),0);show(tl,W.pa,.4);W.tk.forEach((g,i)=>show(tl,g,.9+i*.3,.3));show(tl,W.tc,3.2);show(tl,W.pb,4);inn(tl,W.n1,5.6);inn(tl,W.n1b,6)},
tl=>{out(tl,keep(W.pp,W.pc,W.n2,W.n2b),0);show(tl,W.pp,.4);show(tl,W.pc,1.6);count(tl,W.c1,0,.0024,2.2,.8,v=>money(v,4));count(tl,W.c2,0,.0024,3.4,.8,v=>money(v,4));count(tl,W.c3,0,.0048,4.6,.8,v=>money(v,4));count(tl,W.c4,0,48,5.8,.9,v=>money(v,2));inn(tl,W.n2,6.8);inn(tl,W.n2b,7.2)},
tl=>{out(tl,keep(W.bp,W.cap,W.wc,W.n3,W.n3b,W.n3c),0);tl.set(W.bf1,{attr:{width:0}},0);tl.set(W.bf2,{attr:{width:0}},0);show(tl,W.bp,.4);bar(tl,{f:W.bf1,w:180},1,.8);bar(tl,{f:W.bf2,w:360},2,1);show(tl,W.cap,3);inn(tl,W.wc,4.6,{x:300,y0:330});inn(tl,W.n3,5.8);inn(tl,W.n3b,6.2);inn(tl,W.n3c,6.6)},
tl=>{out(tl,keep(W.ml,W.ms,W.n4,W.n4b,W.n4c),0);tl.set([W.ml.f,W.ms.f],{attr:{width:0}},0);show(tl,W.ml,.4);bar(tl,{f:W.ml.f,w:224},1.2,.9);show(tl,W.ms,2.4);bar(tl,{f:W.ms.f,w:22.4},3.2,.9);inn(tl,W.n4,5);inn(tl,W.n4b,5.5);inn(tl,W.n4c,5.9)},
tl=>{out(tl,keep(W.t5,W.s5,W.l5,W.l5b,W.cp,W.r5,W.n5,W.n5b),0);show(tl,W.t5,.3);show(tl,W.s5,.8);show(tl,W.l5,1.8);show(tl,W.l5b,2.2);show(tl,W.cp,3.2);inn(tl,W.r5,5,{x:300,y0:370});inn(tl,W.n5,6);inn(tl,W.n5b,6.4)},
tl=>{out(tl,keep(W.tp,W.al,W.f6,W.fa,W.n6),0);W.tb.forEach(b=>tl.set(b.f,{attr:{width:0}},0));show(tl,W.tp,.4);W.tb.forEach((b,i)=>bar(tl,b,.9+i*.6,.8));show(tl,W.al,3);W.f6.forEach((p,i)=>{inn(tl,p,3.8+i*.9,{x:300,y0:300+i*52});if(i<2)show(tl,W.fa[i],4.4+i*.9)});inn(tl,W.n6,7)},
tl=>{out(tl,keep(W.sp,W.g7,W.n7,W.n7b),0);W.sb.forEach(b=>tl.set(b.f,{attr:{width:0}},0));show(tl,W.sp,.4);W.sb.forEach((b,i)=>{bar(tl,b,1+i*1.2,1);count(tl,b.t,0,b.v,1+i*1.2,1,v=>money(v,2))});W.g7.forEach((p,i)=>inn(tl,p,3.6+i*.8,{x:300,y0:250+i*50}));inn(tl,W.n7,6.4);inn(tl,W.n7b,6.8)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why does the bill keep growing?",h:"Nobody can see or limit the spend",b:`<p>Our support bot makes <b>10,000 calls a day</b>. At the end of the day the bill says <b>$48</b>.</p><p>Nothing limits how big a prompt may be, and nobody knows which team spent what.</p>`,k:"LLM cost is tokens times price, so control the tokens.",f:"The bot, call volume and every price in this lesson are examples."},
{t:"Counting",tag:"STEP 1",q:"How do you know how many tokens a call uses?",h:"Counting tokens",b:`<p>Before a call, a <b>tokenizer</b> splits your text into tokens, so you can count them. After the call, the response reports the real counts in <b>usage</b>.</p><p>Our bot's call: <b>1,200</b> tokens in, <b>300</b> out.</p>`,k:"Count before you send; read usage after.",f:"The 7-token split is an example. Real counts depend on the tokenizer of the model."},
{t:"Pricing",tag:"STEP 2",q:"How do tokens turn into dollars?",h:"Pricing per million tokens",b:`<p>Providers publish a price <b>per 1 million tokens</b>, one for <b>input</b> and a higher one for <b>output</b>.</p><p>Cost = input tokens x input price + output tokens x output price. Our call costs <b>$0.0048</b>, so <b>$48</b> a day.</p>`,k:"Cost of a call = tokens x price, for input and output.",f:"Prices are made-up examples. Real prices differ by model and change, so read the provider's current price page."},
{t:"Per request",tag:"STEP 3",q:"How do you stop one huge call?",h:"Token budgets per request",b:`<p>Set a <b>budget</b> for each request: a cap on input tokens and a cap on output tokens. Trim or reject anything over the input cap, and set <b>max_tokens</b> for the output.</p><p>Now the worst-case cost of one call is known: <b>$0.0054</b>.</p>`,k:"A cap on both sides makes the worst case predictable.",f:"The 1,500 and 300 caps are examples."},
{t:"Smaller model",tag:"STEP 4",q:"Can the same job cost less?",h:"Smaller models",b:`<p>A <b>smaller model</b> has lower prices per million tokens. In our example it is <b>10 times cheaper</b>: $0.00048 per call.</p><p>Send easy questions to it and keep the large model for hard ones.</p>`,k:"Use the cheapest model that does the job well.",f:"The 10x gap is an example; real gaps vary."},
{t:"Caching",tag:"STEP 5",q:"What about text we send again and again?",h:"Caching the repeated part",b:`<p>Most of our input is the same every call: rules and examples. A provider can <b>cache</b> that part, meaning it reuses work already done, and charge less for it.</p>`,k:"Repeated prompt parts can be cheaper.",f:"The tenth-price rate is an example; discounts and rules differ by provider. Covered in Prompt caching."},
{t:"Per team",tag:"STEP 6",q:"How do you stop one team using it all?",h:"Budgets per team",b:`<p>Give each team its own <b>API key</b>. A gateway counts the tokens used by each key and compares them with a <b>monthly budget</b>.</p><p>It alerts at 80% and blocks or asks for approval at 100%.</p>`,k:"Budgets by team make spending visible and limited.",f:"Team names, budgets and thresholds are examples."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"What does our bill look like now?",h:"The same bot for less",b:`<p>With <b>caps</b>, a <b>cached</b> prompt and <b>70%</b> of calls on the small model, the daily bill falls from <b>$48</b> to about <b>$12.43</b>.</p><p>Team budgets keep it from growing unseen.</p>`,k:"Count, price, cap, route, cache, budget.",f:"Example numbers only. The 70% share is assumed; real results depend on your traffic and quality needs."}];
const LEARN=["Why spend grows unseen","How tokens are counted","How price per million works","How per-request caps work","Why smaller models help","How caching saves tokens","How team budgets work"];
const LMAP=[0,1,2,3,4,5,6,7];
const MQ=[["Input tokens x input price, plus output tokens x output price",1,"Right. Each side is priced per million tokens."],["Only the number of calls",0,"No. A call's size in tokens matters too."],["Only the output tokens",0,"No. Input tokens are billed as well."]];
