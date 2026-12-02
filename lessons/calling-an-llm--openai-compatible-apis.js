/* Running example: the one-word message "Hi". Provider A and B formats are invented to show the problem. */
function card(p,x,y,w,title,icon,lines,o={}){const lh=o.lh||18,fs=o.fs||12.5,h=38+lines.length*lh+18;const g=mk("g",{},p);panel(g,x,y,w,h,title,icon,{head:o.head});
const els=lines.map((l,i)=>{const s=Array.isArray(l)?l:[l];const t=txt(g,x+16,y+38+10+lh*(i+.75),s[0],{fs,fill:s[1]||TXT});t.style.whiteSpace="pre";return t});
g.els=els;g.h=h;g.band=(i0,i1,fill)=>{const r=mk("rect",{x:x+6,y:y+38+8+lh*i0,width:w-12,height:lh*(i1-i0+1),rx:4,fill},g);g.insertBefore(r,els[0]);return r};return g}
const show=(tl,e,at,d=.5)=>tl.to(e,{autoAlpha:1,duration:d},at);
const AM="#fde9d6",BL="#dbe7ff";
function buildWorld(){resetWorld();
W.app=pill(svg,"Your app",{fs:16,icon:"terminal",fill:BL});S(W.app,{x:300,y:60});
/* step 0 */
W.cA=card(svg,20,150,270,"Provider A request","file-text",['{','  "prompt": "Hi",','  "max_len": 100','}']);
W.cB=card(svg,310,150,270,"Provider B request","file-text",['{','  "input": [{"text": "Hi"}],','  "limit": 100','}']);
W.aA=arrow(svg,250,84,155,148);W.aB=arrow(svg,350,84,445,148);
W.x0=pill(svg,"two different formats",{fs:14,icon:"x",fill:AM,stroke:BAD,tc:BAD,ic:BAD});S(W.x0,{x:300,y:350});
W.rw=pill(svg,"a new provider means rewriting code",{fs:14,fill:AMBER,stroke:"#b4561c",tc:"#7a3410"});S(W.rw,{x:300,y:410});
W.n0=txt(svg,300,470,"The two formats are invented to show the problem.",{fs:12.5,fill:MUTE,a:"middle"});
/* step 1 */
W.cS=card(svg,40,150,520,"Chat Completions request","message-square",[["POST /v1/chat/completions","#1d4ed8"],'{','  "model": "model-name",','  "messages": [','    {"role": "user", "content": "Hi"}','  ]','}'],{head:"#cfe5b4"});
W.aS=arrow(svg,300,84,300,148);
W.g1=pill(svg,"many providers and local servers accept this",{fs:14,icon:"circle-check",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.g1,{x:300,y:400});
W.n1=txt(svg,300,445,"People say OpenAI-compatible because this shape was",{fs:13,fill:MUTE,a:"middle"});
W.n1b=txt(svg,300,467,"popularised by the OpenAI chat API.",{fs:13,fill:MUTE,a:"middle"});
/* step 2 */
W.cC=card(svg,20,130,270,"Chat Completions","message-square",[["POST /v1/chat/completions","#1d4ed8"],"send: model, messages","get back: choices"],{head:"#cfe5b4"});
W.cR=card(svg,310,130,270,"Responses","sparkles",[["POST /v1/responses","#1d4ed8"],"send: model, input","get back: output"],{head:AM});
W.t2=txt(svg,155,262,"copied by almost every provider",{fs:12.5,fill:MUTE,a:"middle"});
W.t2b=txt(svg,445,262,"newer OpenAI API; copies vary",{fs:12.5,fill:MUTE,a:"middle"});
W.g2=pill(svg,"this chapter uses Chat Completions",{fs:14,icon:"circle-check",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.g2,{x:300,y:350});
W.n2=txt(svg,300,400,"Check which of the two your provider supports.",{fs:13,fill:MUTE,a:"middle"});
/* step 3 */
W.cK=card(svg,30,30,540,"The call in code (simplified)","terminal",['client = Client(','  base_url="https://api.provider-a.example/v1",','  api_key="YOUR_KEY",',')','reply = client.chat.completions.create(','  model="model-name",','  messages=[{"role": "user", "content": "Hi"}],',')']);
W.b1=W.cK.band(1,1,"#fde68a");W.b2=W.cK.band(5,5,"#bcd3ff");
W.bu=mk("g",{},svg);box(W.bu,30,270,255,150,{fill:"#fff4c9",stroke:"#b4561c"});txt(W.bu,46,300,"Base URL",{fs:16,wt:700});["where the request goes:","the address of the","provider or server."].forEach((s,i)=>txt(W.bu,46,330+i*22,s,{fs:13.5,fill:MUTE}));
W.bm=mk("g",{},svg);box(W.bm,315,270,255,150,{fill:"#e6eeff",stroke:BLUE});txt(W.bm,331,300,"Model name",{fs:16,wt:700});["which model answers:","each provider has its","own list of names."].forEach((s,i)=>txt(W.bm,331,330+i*22,s,{fs:13.5,fill:MUTE}));
W.n3=txt(svg,300,470,"Everything else in the call stays the same.",{fs:13.5,fill:MUTE,a:"middle",wt:600});
/* step 4 */
W.app2=pill(svg,"Your app",{fs:16,icon:"terminal",fill:BL});S(W.app2,{x:72,y:270});
const T=[["Cloud provider A","cloud","api.provider-a.example/v1","provider-a-model",100],["Ollama","your laptop","localhost:11434/v1","local-model-1",215],["vLLM","your server","localhost:8000/v1","local-model-2",330]];
W.tg=T.map((t,i)=>{const g=mk("g",{},svg);box(g,230,t[4],350,100);txt(g,246,t[4]+28,t[0],{fs:15,wt:700});const tg=pill(g,t[1],{fs:12,fill:i?GREENBG:BL});S(tg,{x:512,y:t[4]+24});txt(g,246,t[4]+56,"base URL "+t[2],{fs:12,fill:MUTE});txt(g,246,t[4]+78,"model "+t[3],{fs:12,fill:MUTE});return g});
W.ta=T.map(t=>arrow(svg,140,270,228,t[4]+50));
W.g4=pill(svg,"same code, same request body",{fs:14,icon:"circle-check",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.g4,{x:300,y:480});
W.n4=txt(svg,300,525,"Local servers run the model on your own machine.",{fs:13,fill:MUTE,a:"middle"});
W.n4b=txt(svg,300,547,"The data stays inside your network.",{fs:13,fill:MUTE,a:"middle"});
/* step 5 */
W.ck=mk("g",{},svg);panel(W.ck,40,100,520,300,"Check before you switch","list");
const CK=[["Extra parameters","some are ignored or named differently","sliders-horizontal"],["Tool calling and JSON output","support depends on provider and model","wrench"],["Error messages","codes and wording differ","triangle-alert"],["Limits and prices","set by each provider","coins"]];
CK.forEach((c,i)=>{const y=168+i*62;const ic=iconEl(c[2],20);ic.setAttribute("x",62);ic.setAttribute("y",y-14);ic.setAttribute("color",TXT);W.ck.appendChild(ic);txt(W.ck,96,y,c[0],{fs:15,wt:700});txt(W.ck,96,y+22,c[1],{fs:12.5,fill:MUTE})});
W.g5=pill(svg,"compatible does not mean identical",{fs:14,icon:"triangle-alert",fill:AM,stroke:BAD,tc:BAD,ic:BAD});S(W.g5,{x:300,y:455});
W.n5=txt(svg,300,500,"Test with your own prompts before you rely on it.",{fs:13,fill:MUTE,a:"middle"});
/* step 6 */
W.bf=card(svg,40,40,520,"Before: provider A","file-text",['BASE_URL = "https://api.provider-a.example/v1"','MODEL = "provider-a-model"','messages = [{"role": "user", "content": "Hi"}]']);
W.af=card(svg,40,200,520,"After: local server","server",['BASE_URL = "http://localhost:11434/v1"','MODEL = "local-model-1"','messages = [{"role": "user", "content": "Hi"}]'],{head:"#cfe5b4"});
W.bf.band(0,1,"#fde68a");W.af.band(0,1,"#fde68a");
W.ar6=arrow(svg,300,160,300,198);
W.g6=pill(svg,"two lines changed, the request body did not",{fs:14,icon:"circle-check",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.g6,{x:300,y:360});
W.n6=txt(svg,300,405,"Same code works with a cloud provider or a local server.",{fs:13,fill:MUTE,a:"middle"});
hid(W.app,W.cA,W.cB,W.aA,W.aB,W.x0,W.rw,W.n0,W.cS,W.aS,W.g1,W.n1,W.n1b,W.cC,W.cR,W.t2,W.t2b,W.g2,W.n2,W.cK,W.bu,W.bm,W.n3,W.app2,...W.tg,...W.ta,W.g4,W.n4,W.n4b,W.ck,W.g5,W.n5,W.bf,W.af,W.ar6,W.g6,W.n6);
}
const ALL=()=>[W.app,W.cA,W.cB,W.aA,W.aB,W.x0,W.rw,W.n0,W.cS,W.aS,W.g1,W.n1,W.n1b,W.cC,W.cR,W.t2,W.t2b,W.g2,W.n2,W.cK,W.bu,W.bm,W.n3,W.app2,...W.tg,...W.ta,W.g4,W.n4,W.n4b,W.ck,W.g5,W.n5,W.bf,W.af,W.ar6,W.g6,W.n6];
const keep=(...k)=>ALL().filter(e=>!k.includes(e));
const STEPS=[
tl=>{inn(tl,W.app,.3,{x:300,y0:60});show(tl,W.aA,1);show(tl,W.cA,1.2);show(tl,W.aB,2.2);show(tl,W.cB,2.4);inn(tl,W.x0,3.8,{x:300,y0:350});inn(tl,W.rw,5,{x:300,y0:410});inn(tl,W.n0,6)},
tl=>{out(tl,keep(W.app,W.cS,W.aS,W.g1,W.n1,W.n1b),0);show(tl,W.app,0,.1);show(tl,W.aS,.6);show(tl,W.cS,.8);inn(tl,W.g1,2.8,{x:300,y0:400});inn(tl,W.n1,3.8);inn(tl,W.n1b,4.2)},
tl=>{out(tl,keep(W.cC,W.cR,W.t2,W.t2b,W.g2,W.n2),0);show(tl,W.cC,.6);show(tl,W.t2,1.2);show(tl,W.cR,2.6);show(tl,W.t2b,3.2);inn(tl,W.g2,4.6,{x:300,y0:350});inn(tl,W.n2,5.4)},
tl=>{out(tl,keep(W.cK,W.bu,W.bm,W.n3),0);show(tl,W.cK,.6);tl.set([W.b1,W.b2],{autoAlpha:0},0);show(tl,W.b1,2.2);show(tl,W.bu,2.4);show(tl,W.b2,4.2);show(tl,W.bm,4.4);inn(tl,W.n3,6)},
tl=>{out(tl,keep(W.app2,...W.tg,...W.ta,W.g4,W.n4,W.n4b),0);show(tl,W.app2,.5);W.tg.forEach((g,i)=>{show(tl,W.ta[i],1+i*1.4);show(tl,g,1.2+i*1.4)});inn(tl,W.g4,5.4,{x:300,y0:480});inn(tl,W.n4,6.2);inn(tl,W.n4b,6.6)},
tl=>{out(tl,keep(W.ck,W.g5,W.n5),0);show(tl,W.ck,.6);inn(tl,W.g5,3,{x:300,y0:455});inn(tl,W.n5,3.8)},
tl=>{out(tl,keep(W.bf,W.af,W.ar6,W.g6,W.n6),0);show(tl,W.bf,.6);show(tl,W.ar6,2);show(tl,W.af,2.4);inn(tl,W.g6,4.4,{x:300,y0:360});inn(tl,W.n6,5.2)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What happens when you want a different provider?",h:"Every provider speaks its own format",b:`<p>Your app sends one message, <b>"Hi"</b>, to a model over the internet. Provider A and provider B each expect the message wrapped differently.</p><p>Moving from one to the other means rewriting the code that builds and reads every call.</p>`,k:"Without a shared format, each provider needs its own code.",f:"The two formats shown are invented to illustrate the problem."},
{t:"Shared format",tag:"STEP 1",q:"Is there a shared format?",h:"One request shape many providers accept",b:`<p>Yes. You send a <b>model</b> name and a list of <b>messages</b> to a path called <b>/v1/chat/completions</b>. This is the <b>Chat Completions</b> format.</p><p>Many providers and local servers accept it, so it is called <b>OpenAI-compatible</b>.</p>`,k:"A shared request shape lets one codebase talk to many providers."},
{t:"Two APIs",tag:"STEP 2",q:"Is that the only shape?",h:"Chat Completions and Responses",b:`<p>OpenAI also offers a newer API called <b>Responses</b>, sent to /v1/responses with an <b>input</b> instead of messages.</p><p>Chat Completions is the one most providers copy, so this chapter uses it.</p>`,k:"Check which of the two your provider supports.",f:"Support for the Responses shape among other providers varies; read your provider's docs."},
{t:"URL and model",tag:"STEP 3",q:"What do I change to reach another provider?",h:"Base URL and model name",b:`<p>The <b>base URL</b> is the address requests go to. The <b>model name</b> picks which model answers.</p><p>Both are plain settings. The rest of the call stays the same.</p>`,k:"Switching provider is mostly two settings.",f:"Code is simplified; each SDK names things slightly differently."},
{t:"Many targets",tag:"STEP 4",q:"Where can the same call go?",h:"Same code, cloud or local",b:`<p>Point the base URL at a cloud provider and you call its hosted model. Point it at <b>Ollama</b> or <b>vLLM</b>, programs that run models on your own machine, and the same call works.</p><p>Data then stays inside your network.</p>`,k:"One request format, many places to run the model.",f:"Addresses are examples. Ollama's docs show localhost:11434/v1; vLLM serves on port 8000 by default. Local servers may need a placeholder key."},
{t:"Not identical",tag:"STEP 5",q:"Will everything behave the same?",h:"Compatible is not identical",b:`<p>The basic call is shared. Details often differ: extra parameters, tool calling, JSON output, error messages, limits and prices.</p><p>Test with your own prompts before you switch.</p>`,k:"Shared shape, different details.",f:"Which details differ depends on the provider and model."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how do we switch providers now?",h:"Change two lines",b:`<p>Our <b>"Hi"</b> request is the same as before. Only the base URL and the model name change, and a local server answers instead of provider A.</p><p>The code that builds and reads the call stays as it is.</p>`,k:"OpenAI-compatible: one request shape, swap the URL and model."}];
const LEARN=["Why provider formats clash","What OpenAI-compatible means","Chat Completions and Responses","Base URL and model name","Cloud or local with one codebase","Where compatibility ends"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Change the base URL and the model name, then test",1,"Right. The request shape is shared, so those two settings are the main change."],["Rewrite every request in the new provider's own format",0,"Not for OpenAI-compatible providers; the shape is shared."],["Nothing, all providers behave identically",0,"No. Parameters, tools and errors can still differ."]];
