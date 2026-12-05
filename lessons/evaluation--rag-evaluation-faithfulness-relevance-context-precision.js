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
const ST=["Question","Retriever","Context","Generator","Answer"];
const strip=(g,hl)=>{ST.forEach((s,i)=>{const x=30+i*111,on=hl.includes(i);mk("rect",{x,y:96,width:96,height:42,rx:10,fill:on?"#fde9d6":"#fbf5ea",stroke:on?"#b4561c":"#d6ccbb","stroke-width":on?3:1.4},g);txt(g,x+48,122,s,{fs:12.5,wt:700,a:"middle"});if(i<4)arrow(g,x+98,117,x+109,117,{sw:1.6})})};
const ctxs=["Shipping times","Return window: 30 days","Item must be unused"];
/* 0 */
let g=grp();strip(g,[]);panel(g,30,160,540,260,"Question to answer","message-square");
K.a=[rowc(g,46,210,508,36,"Q: Can I return a jacket after 40 days?"),rowc(g,46,254,508,36,"Context: 3 chunks, see next steps"),rowc(g,46,298,508,50,"A: Window is 30 days. Items must be unused. Shipping is refunded.",{fs:12,fill:BADF})];
K.a.push(tk(g,300,384,"The answer is wrong. Retriever or generator?",{fs:14,wt:700,a:"middle"}));
/* 1 faithfulness */
g=grp();strip(g,[2,4]);panel(g,30,160,540,260,"Faithfulness","shield-check");
K.f=[rowc(g,46,206,508,34,"Context: Return window is 30 days. Item must be unused.",{fs:12}),tk(g,46,266,"Claims in the answer",{fs:12,fill:MUTE,wt:600}),rowc(g,46,274,508,32,"1. Return window is 30 days",{fill:GOODF,icon:"check",ic:GOOD}),rowc(g,46,312,508,32,"2. Items must be unused",{fill:GOODF,icon:"check",ic:GOOD}),rowc(g,46,350,508,32,"3. Shipping is refunded",{fill:BADF,icon:"x",ic:BAD})];
const fs_=kid(g);txt(fs_,46,408,"faithfulness = supported claims / all claims = 2 of 3",{fs:12.5,fill:MUTE});K.fv=txt(fs_,554,410,"0.00",{fs:24,wt:700,a:"end"});K.f.push(fs_);
/* 2 relevance */
g=grp();strip(g,[0,4]);panel(g,30,160,540,260,"Answer relevance","target");
K.r=[rowc(g,46,206,508,34,"Asked: Can I return a jacket after 40 days?",{fs:12.5}),tk(g,46,266,"Questions this answer would fit (made by a judge)",{fs:12,fill:MUTE,wt:600}),rowc(g,46,274,508,32,"What is the return window?",{icon:"minus",ic:MUTE}),rowc(g,46,312,508,32,"What condition must items meet?",{icon:"minus",ic:MUTE}),rowc(g,46,350,508,32,"Is shipping refunded?",{icon:"minus",ic:MUTE})];
const rs=kid(g);txt(rs,46,408,"None is close to the asked question: answer relevance is low",{fs:12.5,fill:MUTE});K.r.push(rs);
/* 3 context */
g=grp();strip(g,[0,2]);panel(g,30,160,540,260,"Context precision and recall","search");
K.c=[tk(g,46,220,"Retrieved chunks, best match first",{fs:12,fill:MUTE,wt:600}),rowc(g,46,228,508,32,"1. "+ctxs[0],{fill:BADF,icon:"x",ic:BAD}),rowc(g,46,266,508,32,"2. "+ctxs[1],{fill:GOODF,icon:"check",ic:GOOD}),rowc(g,46,304,508,32,"3. "+ctxs[2],{fill:GOODF,icon:"check",ic:GOOD})];
const cs=kid(g);txt(cs,46,366,"precision: useful chunks / retrieved = 2 of 3",{fs:12.5,fill:MUTE});K.pv=txt(cs,554,368,"0.00",{fs:20,wt:700,a:"end"});txt(cs,46,396,"recall: needed points found / needed = 2 of 2",{fs:12.5,fill:MUTE});K.rv=txt(cs,554,398,"0.00",{fs:20,wt:700,a:"end"});K.c.push(cs);
/* 4 grid */
g=grp();panel(g,30,90,540,330,"Read the scores together","table-2");
txt(g,238,154,"faithfulness high",{fs:12,fill:MUTE,wt:600,a:"middle"});txt(g,455,154,"faithfulness low",{fs:12,fill:MUTE,wt:600,a:"middle"});
txt(g,46,216,"context",{fs:11.5,fill:MUTE,wt:600});txt(g,46,230,"recall high",{fs:11.5,fill:MUTE,wt:600});txt(g,46,334,"context",{fs:11.5,fill:MUTE,wt:600});txt(g,46,350,"recall low",{fs:11.5,fill:MUTE,wt:600});
const cell=(x,y,t1,t2,hl)=>{const k=kid(g);mk("rect",{x,y,width:208,height:108,rx:10,fill:hl?"#fde9d6":"#fbf5ea",stroke:hl?"#b4561c":"#d6ccbb","stroke-width":hl?3:1.4},k);txt(k,x+12,y+42,t1,{fs:14,wt:700});txt(k,x+12,y+66,t2[0],{fs:11.5});txt(k,x+12,y+84,t2[1],{fs:11.5});return k};
K.g=[cell(134,166,"Healthy",["Check answer relevance","and completeness"]),cell(352,166,"Generator problem",["Model adds claims; fix","prompt, model, guardrails"],1),cell(134,284,"Retriever problem",["Needed chunks missing;","fix chunking and search"]),cell(352,284,"Both",["Fix retrieval first, then","re-check the generator"])];
/* 5 solved */
g=grp();panel(g,30,90,540,330,"Same question, before and after (example)","gauge");
txt(g,330,152,"before",{fs:12,fill:MUTE,wt:600,a:"middle"});txt(g,470,152,"after fix",{fs:12,fill:MUTE,wt:600,a:"middle"});
const SC=[["Context recall",1,1],["Context precision",.67,.67],["Faithfulness",.67,1],["Answer relevance",.33,1]];
K.s=SC.map((r,i)=>{const k=kid(g),y=164+i*50;txt(k,46,y+22,r[0],{fs:14,wt:700});txt(k,330,y+22,r[1].toFixed(2),{fs:18,wt:700,a:"middle"});txt(k,470,y+22,r[2].toFixed(2),{fs:18,wt:700,a:"middle",fill:r[2]>r[1]?GOOD:TXT});return k});
const sn=kid(g);K.s.push(sn);txt(sn,46,386,"Context was fine, so only the prompt changed: use only the",{fs:12.5,wt:700});txt(sn,46,404,"context and answer the asked question.",{fs:12.5,wt:700});
hid(G,KIDS);
}
const STEPS=[
tl=>stage(tl,0,K.a),
tl=>{stage(tl,1,K.f);count(tl,K.fv,0,2/3,3.4,.7)},
tl=>stage(tl,2,K.r),
tl=>{stage(tl,3,K.c);count(tl,K.pv,0,2/3,2.8,.6);count(tl,K.rv,0,1,3.6,.6)},
tl=>stage(tl,4,K.g),
tl=>stage(tl,5,K.s)
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"A RAG bot gave a wrong answer. Where did it break?",h:"A RAG system has two parts that can fail",b:`<p>RAG means the <b>retriever</b> finds chunks of text and the <b>generator</b> (the LLM) writes an answer from them. For the jacket question the answer is wrong.</p><p>One overall score would not say which part to fix.</p>`,k:"Score the retriever and the generator separately.",f:"Question, chunks and answer are made-up examples. RAG itself is covered in RAG end to end."},
{t:"Faithfulness",tag:"STEP 1",q:"Does the answer stick to the retrieved context?",h:"Faithfulness: is the answer supported?",b:`<p><b>Faithfulness</b> compares the answer with the retrieved context. Split the answer into claims and count those the context supports.</p><p>Two of three are supported, so faithfulness is 0.67. The shipping claim was invented.</p>`,k:"Faithfulness = claims supported by the context, divided by all claims.",f:"Same idea as groundedness in Answer metrics. RAG papers and libraries usually say faithfulness."},
{t:"Answer relevance",tag:"STEP 2",q:"Does the answer address the question?",h:"Answer relevance: is it on topic?",b:`<p>A judge reads the answer and writes questions it would fit. If those are far from the question that was asked, the answer is off target.</p><p>None here asks about 40 days, so relevance is low.</p>`,k:"Answer relevance compares the answer with the question, not with the context.",f:"This follows the idea in the RAGAS paper in simplified form. Libraries compute a similarity score, so check your version."},
{t:"Context",tag:"STEP 3",q:"Was the retrieved context itself any good?",h:"Context precision and recall judge the chunks",b:`<p><b>Context precision</b> asks how many retrieved chunks were useful: 2 of 3, or 0.67. <b>Context recall</b> asks whether the needed points were in the context at all: 2 of 2, or 1.00.</p><p>These use the golden dataset, as in Retrieval metrics.</p>`,k:"Precision is about junk in the context. Recall is about missing facts.",f:"Library versions weight the rank of each chunk. This is the plain count version."},
{t:"Together",tag:"STEP 4",q:"How do the scores tell me what to fix?",h:"The pattern of scores points to the part",b:`<p>High context recall with low faithfulness means the right facts were there and the model strayed: a generator problem.</p><p>Low recall means the facts never arrived, so look at retrieval first.</p>`,k:"Context scores blame the retriever, faithfulness blames the generator.",f:"Real systems can have both problems at once, as the last cell shows."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what do we change for the jacket question?",h:"The context was fine, so fix the prompt",b:`<p>Context recall was 1.00, so retrieval had what it needed. Faithfulness was 0.67 and relevance low: the generator added a claim and skipped the question.</p><p>Changing the prompt to use only the context and answer the question lifts both to 1.00.</p>`,k:"Diagnose with the scores, then change only the part that failed.",f:"After scores are an example, not a measurement of a real system. Context precision stays 0.67 because retrieval did not change."}];
const LEARN=["Why split retriever and generator","What faithfulness measures","What answer relevance measures","What context precision and recall measure","How to read the scores together","How to pick what to fix"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["The generator: the facts were there but the answer strayed",1,"Right. Full context recall with low faithfulness points at generation."],["The retriever, because recall is high",0,"No. High recall means the retriever found the needed facts."],["The golden dataset, because faithfulness is low",0,"No. Faithfulness measures the answer against the context."]];
