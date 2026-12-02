/* Running example: company assistant. Ben (sales) asks "what are the salary bands". Documents and groups are examples. */
function buildWorld(){resetWorld();
W.q=pill(svg,"Ben asks: what are the salary bands",{fs:14,icon:"user"});S(W.q,{x:300,y:50});
/* 1 */
W.res=panel(svg,40,100,520,180,"Top results by meaning","search");
const R=[["0.92","Salary bands by level (HR only)",1],["0.71","Handbook: how pay is reviewed",0]];
W.rr=R.map((r,i)=>{const y=160+i*54,g=mk("g",{},W.res);box(g,56,y,488,44,{flat:1,fill:r[2]?"#fde9d6":PAPER,stroke:r[2]?BAD:EDGE});txt(g,70,y+27,r[0],{fs:15,wt:700});txt(g,122,y+27,r[1],{fs:13.5});return g});
W.mdl=pill(svg,"LLM",{fs:16,w:70,icon:"brain",fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"});S(W.mdl,{x:300,y:350});W.a1=arrow(svg,300,282,300,324);
W.x1=pill(svg,"Ben is in sales, but the answer quotes HR data",{fs:13,icon:"x",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD});S(W.x1,{x:300,y:410});
W.n1=txt(svg,300,460,"Search ranks by meaning. It does not know",{fs:13.5,fill:MUTE,a:"middle"});W.n1b=txt(svg,300,482,"who is allowed to read what.",{fs:13.5,fill:MUTE,a:"middle"});
/* 2 */
W.tb=panel(svg,40,90,520,300,"Chunks with allowed groups","shield");
txt(W.tb,56,146,"chunk",{fs:12,fill:MUTE,wt:600});txt(W.tb,330,146,"allowed groups",{fs:12,fill:MUTE,wt:600});
const T=[["Salary bands by level",["hr"]],["Sales playbook",["sales"]],["Handbook: how pay is reviewed",["everyone"]],["Board minutes",["board"]]];
W.tr=T.map((r,i)=>{const y=176+i*50,g=mk("g",{},W.tb);box(g,54,y-6,492,40,{flat:1});txt(g,66,y+19,r[0],{fs:13});r[1].forEach((s,j)=>{const p=pill(g,s,{fs:12.5,fill:"#dbe7ff",stroke:"#1d4ed8",tc:"#1d3a8a"});S(p,{x:380+j*70,y:y+14})});return g});
W.cp=pill(svg,"copied from the source system when indexing",{fs:13,icon:"copy",fill:AMBER,stroke:"#b4561c",tc:"#7a3410"});S(W.cp,{x:300,y:440});
W.cn=txt(svg,300,490,"The groups are metadata, as in the last lesson.",{fs:13.5,fill:MUTE,a:"middle"});
/* 3 */
const FL=[["Ben signs in","log-in","The sign-in gives a verified identity"],["Look up his groups","users","sales, everyone"],["Search with a filter","filter","groups include sales or everyone"]];
W.fs=FL.map((r,i)=>{const y=110+i*130,g=mk("g",{},svg);box(g,60,y,480,100);const ic=iconEl(r[1],26);ic.setAttribute("x",80);ic.setAttribute("y",y+16);g.appendChild(ic);txt(g,122,y+36,r[0],{fs:16,wt:700});txt(g,122,y+64,r[2],{fs:13,fill:MUTE});if(i<2)arrow(g,300,y+102,300,y+128,{sw:1.8});return g});
W.fn=txt(svg,300,510,"Identity comes from the sign-in, never from the prompt.",{fs:13.5,fill:MUTE,a:"middle",wt:600});W.fn2=txt(svg,300,534,"The user cannot talk their way into another group.",{fs:12.5,fill:MUTE,a:"middle"});
/* 4 */
function col(x,name,groups,items){const g=mk("g",{},svg);box(g,x,100,250,330);txt(g,x+16,132,name,{fs:16,wt:700});txt(g,x+16,154,"groups: "+groups,{fs:12,fill:MUTE});
items.forEach((it,i)=>{const y=180+i*62;box(g,x+12,y,226,50,{flat:1,fill:it[1]?GREENBG:"#f0e8da",stroke:it[1]?GOOD:"#cfc4b3"});txt(g,x+24,y+30,it[0],{fs:12.5,fill:it[1]?TXT:"#a79d8e",wt:it[1]?700:500});if(!it[1]){txt(g,x+226,y+30,"hidden",{fs:11.5,fill:MUTE,a:"end"})}});return g}
W.ca=col(40,"Ana","hr, everyone",[["Salary bands",1],["Sales playbook",0],["Handbook: pay review",1],["Board minutes",0]]);
W.cb=col(310,"Ben","sales, everyone",[["Salary bands",0],["Sales playbook",1],["Handbook: pay review",1],["Board minutes",0]]);
W.c4=txt(svg,300,475,"The filter runs inside the search. A hidden chunk",{fs:13.5,fill:MUTE,a:"middle"});W.c4b=txt(svg,300,497,"is never ranked and never given to the model.",{fs:13.5,fill:MUTE,a:"middle"});
W.c4c=txt(svg,300,525,"An instruction like do not reveal salaries is not a control.",{fs:12.5,fill:MUTE,a:"middle"});
/* 5 */
W.tm=panel(svg,40,90,520,260,"A permission changes (example timeline)","clock");
W.tl1=mk("g",{},W.tm);txt(W.tl1,58,162,"Source system",{fs:13,wt:700});mk("rect",{x:58,y:172,width:200,height:22,fill:"#cfe5b4",stroke:EDGE,"stroke-width":1.5},W.tl1);txt(W.tl1,66,188,"hr only",{fs:12});mk("rect",{x:258,y:172,width:284,height:22,fill:"#dbe7ff",stroke:EDGE,"stroke-width":1.5},W.tl1);txt(W.tl1,266,188,"everyone",{fs:12});
W.tl2=mk("g",{},W.tm);txt(W.tl2,58,232,"Search index",{fs:13,wt:700});mk("rect",{x:58,y:242,width:340,height:22,fill:"#cfe5b4",stroke:EDGE,"stroke-width":1.5},W.tl2);txt(W.tl2,66,258,"hr only (stale)",{fs:12});mk("rect",{x:398,y:242,width:144,height:22,fill:"#dbe7ff",stroke:EDGE,"stroke-width":1.5},W.tl2);txt(W.tl2,406,258,"everyone",{fs:12});
W.gap=mk("rect",{x:258,y:166,width:140,height:104,fill:"none",stroke:BAD,"stroke-width":2.5,"stroke-dasharray":"6 4",rx:6},W.tm);
W.gapT=txt(W.tm,328,300,"gap while the index lags",{fs:12.5,fill:BAD,a:"middle",wt:700});
W.f1=pill(svg,"re-index on change events",{fs:13,icon:"refresh-cw",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.f1,{x:150,y:400});
W.f2=pill(svg,"full permission sync on a schedule",{fs:13,icon:"calendar-clock",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.f2,{x:430,y:400});
W.f1.querySelector("rect");
W.f3=txt(svg,300,460,"Here a document became visible to more people.",{fs:13,fill:MUTE,a:"middle"});W.f4=txt(svg,300,482,"Removing access is the urgent case: until the index",{fs:13,fill:MUTE,a:"middle"});W.f5=txt(svg,300,504,"updates, people may still see a document they lost.",{fs:13,fill:MUTE,a:"middle"});
/* 6 */
W.fq=pill(svg,"filter: groups include sales or everyone",{fs:13,icon:"filter",fill:"#dbe7ff",stroke:"#1d4ed8",tc:"#1d3a8a",ic:"#1d4ed8"});S(W.fq,{x:300,y:150});
W.fa=arrow(svg,300,78,300,122);W.fb=arrow(svg,300,178,300,222);
W.fr=panel(svg,40,230,520,130,"Top results for Ben","circle-check",{head:"#cfe5b4"});
W.fg=mk("g",{},W.fr);box(W.fg,56,290,488,44,{flat:1,fill:GREENBG,stroke:GOOD});txt(W.fg,70,317,"0.71",{fs:15,wt:700});txt(W.fg,122,317,"Handbook: how pay is reviewed",{fs:13.5});
W.fx=txt(svg,300,400,"The HR salary document is never retrieved,",{fs:13.5,fill:MUTE,a:"middle"});W.fx2=txt(svg,300,422,"so the model cannot quote it.",{fs:13.5,fill:MUTE,a:"middle"});
W.fz=pill(svg,"retrieve only what this user may read",{fs:13.5,icon:"shield-check",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.fz,{x:300,y:490});
hid(W.q,W.res,W.mdl,W.a1,W.x1,W.n1,W.n1b,W.tb,W.cp,W.cn,...W.fs,W.fn,W.fn2,W.ca,W.cb,W.c4,W.c4b,W.c4c,W.tm,W.f1,W.f2,W.f3,W.f4,W.f5,W.fq,W.fa,W.fb,W.fr,W.fx,W.fx2,W.fz);
}
const STEPS=[
tl=>{inn(tl,W.q,.3,{y0:50});inn(tl,W.res,1.0);W.rr.forEach((g,i)=>inn(tl,g,1.6+i*.4));tl.to(W.a1,{autoAlpha:1,duration:.4},2.8);tl.to(W.mdl,{autoAlpha:1,duration:.4},3.0);inn(tl,W.x1,3.8,{y0:410});inn(tl,W.n1,4.6);inn(tl,W.n1b,5.0)},
tl=>{out(tl,[W.q,W.res,W.mdl,W.a1,W.x1,W.n1,W.n1b],0,.4);inn(tl,W.tb,.6);W.tr.forEach((g,i)=>inn(tl,g,1.1+i*.4));inn(tl,W.cp,3.4,{y0:440});inn(tl,W.cn,4.2)},
tl=>{out(tl,[W.tb,W.cp,W.cn],0,.4);W.fs.forEach((g,i)=>inn(tl,g,.6+i*1.4));inn(tl,W.fn,4.8);inn(tl,W.fn2,5.4)},
tl=>{out(tl,[...W.fs,W.fn,W.fn2],0,.4);inn(tl,W.ca,.6);inn(tl,W.cb,1.8);inn(tl,W.c4,3.6);inn(tl,W.c4b,4.0);inn(tl,W.c4c,4.8)},
tl=>{out(tl,[W.ca,W.cb,W.c4,W.c4b,W.c4c],0,.4);inn(tl,W.tm,.6);inn(tl,W.f1,3.8,{y0:400,x:150});inn(tl,W.f2,4.4,{y0:400,x:430});inn(tl,W.f3,5.2);inn(tl,W.f4,5.6);inn(tl,W.f5,6.0)},
tl=>{out(tl,[W.tm,W.f1,W.f2,W.f3,W.f4,W.f5],0,.4);inn(tl,W.q,.6,{y0:50});draw(tl,W.fa,1.2,.5);inn(tl,W.fq,1.6,{y0:150});draw(tl,W.fb,2.2,.5);inn(tl,W.fr,2.6);inn(tl,W.fg,3.2);inn(tl,W.fx,4.2);inn(tl,W.fx2,4.6);inn(tl,W.fz,5.4,{y0:490})}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Can search leak a document?",h:"Search does not know who is asking",b:`<p>Ben works in sales and asks <b>"what are the salary bands"</b>. The best match by meaning is an HR-only document, so the model would quote it.</p><p>Retrieval ranks by meaning, not by permission.</p>`,k:"Without a check, the best match wins even if the user may not read it."},
{t:"Groups",tag:"STEP 1",q:"How does the store know who may read a chunk?",h:"Store the allowed groups on each chunk",b:`<p>When a chunk is indexed, we copy its permissions from the source system as a field: for example <b>hr</b>, <b>sales</b> or <b>everyone</b>. A group is a named set of people.</p><p>These fields are metadata, as in the last lesson.</p>`,k:"Each chunk carries a list of who may read it.",f:"Groups and documents are examples. Some systems store individual users or other rules instead."},
{t:"Identity",tag:"STEP 2",q:"How do we know who is asking?",h:"Filter by the signed-in user",b:`<p>The app already knows Ben from his sign-in and can look up his groups: sales and everyone.</p><p>It adds a filter "groups include sales or everyone" to the search. The identity comes from the sign-in, never from text the user types.</p>`,k:"Take identity from the sign-in, not from the prompt."},
{t:"Trimmed",tag:"STEP 3",q:"What does the filter change?",h:"Forbidden chunks are never ranked",b:`<p>Ana, in HR, sees the salary document. Ben does not: it is filtered out before ranking, so it never reaches the model.</p><p>Telling the model "do not reveal salaries" is not a control, because the model has already seen the text.</p>`,k:"Filter in the search, so forbidden text never reaches the model."},
{t:"Staying in sync",tag:"STEP 4",q:"What if permissions change later?",h:"Keep the index permissions fresh",b:`<p>The index holds a copy of the permissions. If someone changes the source, the copy is stale until it is updated, and for a while the index and source disagree.</p><p>Re-index on change events and also run a regular full sync. Losing access is the urgent case.</p>`,k:"A stale permission copy is a leak waiting to happen.",f:"The timeline is an example. Some engines can check permissions at query time against the source instead; that is a design choice with its own cost."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what does Ben get now?",h:"Only what Ben may read",b:`<p>The same question now runs with Ben's filter. The HR salary document is never retrieved.</p><p>He gets the handbook page on how pay is reviewed, and nothing secret.</p>`,k:"Retrieve only what this user may read."}];
const LEARN=["Why search can leak","Groups stored on chunks","Filtering by identity","Why the filter must be in the search","Keeping permissions in sync"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["The model has already seen the text, and a prompt can be bypassed",1,"Right. Only the search filter keeps forbidden text away from the model."],["Models cannot read instructions",0,"No. They read instructions, but they do not enforce them reliably."],["Prompts are too long to include",0,"No. Length is not the issue; enforcement is."]];
