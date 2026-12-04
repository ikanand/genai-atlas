/* Running example: a query and two candidate sentences. Word-overlap numbers are computed from the sentences. Embedding, cross-encoder and judge outputs are labelled examples, not from a real model. */
const Q="How do I reset my password",B="I forgot my login details",CT="How do I reset my router";
const WS=s=>[...new Set(s.toLowerCase().split(/\s+/))];
const jac=(a,b)=>{const A=WS(a),Bs=WS(b);const i=A.filter(w=>Bs.includes(w)).length;const u=new Set([...A,...Bs]).size;return{i,u,v:i/u}};
const JB=jac(Q,B),JC=jac(Q,CT);
const COS=[.74,.62],CE=[.91,.12];
let ALL=[];const reg=(...e)=>{ALL.push(...e.flat());return e[0]};
const only=(tl,...k)=>{const kk=k.flat();out(tl,ALL.filter(e=>!kk.includes(e)),0,.4)};
const P=(t,x,y,o)=>{const g=pill(svg,t,o);S(g,{x,y});return reg(g)};
const T=(x,y,s,o)=>reg(txt(svg,x,y,s,o));
const G=()=>reg(mk("g",{},svg));
const sentCard=(g,x,y,w,tag,s,fill)=>{box(g,x,y,w,58,{fill:fill||PAPER});txt(g,x+14,y+22,tag,{fs:12,fill:MUTE,wt:700});txt(g,x+14,y+44,s,{fs:15,wt:700})};
function chips(g,words,shared,x,y){let cx=x;words.forEach(w=>{const wd=w.length*8.4+18;const on=shared.includes(w);mk("rect",{x:cx,y:y,width:wd,height:30,rx:7,fill:on?"#fde68a":"#f2ead9",stroke:on?EDGE:"#d9cdbb","stroke-width":on?1.8:1.2},g);txt(g,cx+wd/2,y+20,w,{fs:14,wt:700,a:"middle",fill:on?TXT:MUTE});cx+=wd+6})}
function buildWorld(){resetWorld();ALL=[];
/* 0 */
W.s0=G();sentCard(W.s0,40,96,520,"QUERY",Q+"?","#fff3d1");sentCard(W.s0,40,200,520,"CANDIDATE B",B,GREENBG);sentCard(W.s0,40,278,520,"CANDIDATE C",CT+"?","#fde9d6");
W.n0=T(300,390,"Which candidate is more similar to the query?",{fs:14,fill:TXT,a:"middle",wt:700});
W.n0b=T(300,414,"B asks for the same thing in other words. C shares words but is about",{fs:13,fill:MUTE,a:"middle"});
W.n0c=T(300,436,"a router. We need a way to score similarity. There are several.",{fs:13,fill:MUTE,a:"middle"});
/* 1 jaccard */
W.t1=P("words in common: Jaccard overlap",300,56,{fs:15,icon:"text-select",fill:BLUE,stroke:EDGE});
W.j=G();const rows=[["QUERY",Q,null],["C",CT,JC],["B",B,JB]];
rows.forEach((r,i)=>{const y=100+i*108;txt(W.j,50,y,r[0]+": "+r[1],{fs:12.5,fill:MUTE,wt:700});chips(W.j,WS(r[1]),i==0?[]:WS(Q).filter(w=>WS(r[1]).includes(w)),50,y+10);if(r[2])txt(W.j,50,y+68,"shared "+r[2].i+" of "+r[2].u+" different words = ",{fs:14,wt:700})});
W.jv=[JC,JB].map((r,i)=>{const t=txt(svg,0,0,"",{});svg.removeChild(t);const g=pill(svg,r.v.toFixed(2),{fs:16,fill:"#fff3d1",stroke:EDGE,w:36});S(g,{x:400,y:100+(i+1)*108+63});return reg(g)});
W.n1=T(300,432,"Jaccard = words in both texts divided by all different words used.",{fs:13,fill:MUTE,a:"middle"});
W.n1b=T(300,454,"It picks C, the wrong one. BM25 (earlier lesson) also scores by shared",{fs:13,fill:MUTE,a:"middle"});
W.n1c=T(300,476,"words, so it shares the blind spot: it cannot see that B means the same.",{fs:13,fill:MUTE,a:"middle"});
/* 2 cosine */
W.t2=P("meaning as vectors: cosine similarity",300,56,{fs:15,icon:"scatter-chart",fill:BLUE,stroke:EDGE});
W.cs=G();panel(W.cs,40,92,520,250,"Cosine similarity with the query (example numbers)","ruler");
[["B  "+B,COS[0],"#7fae6a"],["C  "+CT,COS[1],"#e0b052"]].forEach((r,i)=>{const y=166+i*80;txt(W.cs,60,y,r[0],{fs:14,wt:700});mk("rect",{x:60,y:y+12,width:400,height:20,rx:6,fill:"#e8dfd2"},W.cs);r[3]=mk("rect",{x:60,y:y+12,width:0,height:20,rx:6,fill:r[2]},W.cs);r[4]=txt(W.cs,540,y+28,"0",{fs:18,wt:700,a:"end"});W["cb"+i]=[r[3],r[4],r[1]]});
W.n2=T(300,380,"Each sentence becomes a vector (Embedding), and cosine measures the angle",{fs:13,fill:MUTE,a:"middle"});
W.n2b=T(300,402,"between two vectors (Similarity and distance). Same meaning, small angle.",{fs:13,fill:MUTE,a:"middle"});
W.n2c=T(300,424,"B wins here. Real models can still be fooled by near-copies: test yours.",{fs:13,fill:MUTE,a:"middle"});
/* 3 cross encoder */
W.t3=P("cross-encoder: read both texts together",300,56,{fs:15,icon:"git-merge",fill:BLUE,stroke:EDGE});
W.ce=G();[[B,CE[0],"B","#e6f1dc",GOOD],[CT,CE[1],"C","#fde9d6",BAD]].forEach((r,i)=>{const y=110+i*130;box(W.ce,30,y,250,86,{fill:PAPER});txt(W.ce,44,y+32,"Q: "+Q,{fs:12.5,fill:MUTE});txt(W.ce,44,y+58,r[2]+": "+r[0],{fs:12.5,wt:700});arrow(W.ce,284,y+43,330,y+43);
const m=pill(W.ce,"model",{fs:14,icon:"brain",fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3",w:60});S(m,{x:392,y:y+43});arrow(W.ce,444,y+43,480,y+43);const sc=pill(W.ce,r[1].toFixed(2),{fs:18,fill:r[3],stroke:r[4],w:40});S(sc,{x:530,y:y+43})});
W.n3=T(300,390,"The model reads the query and the candidate together, so it can tell that",{fs:13,fill:MUTE,a:"middle"});
W.n3b=T(300,412,"router is not password. It is accurate, but needs one model run per pair.",{fs:13,fill:MUTE,a:"middle"});
W.n3c=T(300,434,"So it re-orders a short list (see Reranking). Scores are examples.",{fs:13,fill:MUTE,a:"middle"});
/* 4 llm judge */
W.t4=P("LLM as judge: ask a model to compare",300,56,{fs:15,icon:"scale",fill:BLUE,stroke:EDGE});
W.jp=G();box(W.jp,40,96,520,126,{fill:"#fff3d1"});txt(W.jp,56,120,"Prompt",{fs:12,fill:MUTE,wt:700});["Do these two questions ask for the same thing?","Answer yes or no, then give one reason.","1: "+Q+"?","2: "+B].forEach((l,i)=>txt(W.jp,56,146+i*20,l,{fs:13}));
W.jr=G();box(W.jr,40,240,520,112,{fill:GREENBG});txt(W.jr,56,264,"Reply for B (example)",{fs:12,fill:MUTE,wt:700});txt(W.jr,56,290,"Yes. Both want to get back into their account.",{fs:13.5,wt:700});txt(W.jr,56,318,"Reply for C: No. It is about a router, not an account.",{fs:13.5,wt:700,fill:"#7a3410"});
W.n4=T(300,392,"A language model reads both texts and explains its verdict.",{fs:13,fill:MUTE,a:"middle"});
W.n4b=T(300,414,"Flexible for nuance and rubrics, but slowest and costliest, and answers can",{fs:13,fill:MUTE,a:"middle"});
W.n4c=T(300,436,"vary. Mostly used to evaluate systems (LLM-as-judge, later in the course).",{fs:13,fill:MUTE,a:"middle"});
/* 5 compare */
W.cp=G();const CPR=[["","Looks at","Speed"],["Jaccard / BM25","shared words","very fast"],["Cosine (vectors)","meaning, per text","fast, vectors stored"],["Cross-encoder","both texts","one run per pair"],["LLM as judge","both, with a rubric","slowest, costliest"]];
box(W.cp,40,96,520,290,{fill:PAPER});CPR.forEach((r,i)=>{const y=130+i*56;if(i>0)mk("line",{x1:52,y1:y-24,x2:548,y2:y-24,stroke:"#d9cdbb","stroke-width":1.2},W.cp);txt(W.cp,56,y,r[0],{fs:i?13:12,wt:700,fill:i?TXT:MUTE});txt(W.cp,222,y,r[1],{fs:12.5,wt:i?500:700,fill:i?TXT:MUTE});txt(W.cp,392,y,r[2],{fs:12.5,wt:i?700:700,fill:i?"#b4561c":MUTE})});
W.n5=T(300,424,"Roughly: the more accurate the method, the more it costs per comparison.",{fs:13,fill:MUTE,a:"middle"});
W.n5b=T(300,446,"Qualitative ranking, not a benchmark. Measure on your own data.",{fs:13,fill:MUTE,a:"middle"});
/* 6 pick */
W.pk=G();[["Find candidates among millions","BM25, cosine on embeddings, or both (Hybrid search)","#dbe7ff","search"],["Order the top 20 to 100","Cross-encoder reranker","#cfe5b4","list-ordered"],["Check quality offline","LLM as judge on a sample of results","#fff3d1","scale"]].forEach((o,i)=>{const y=100+i*104;box(W.pk,40,y,520,88,{fill:o[2]});const ic=iconEl(o[3],20);ic.setAttribute("x",58);ic.setAttribute("y",y+14);W.pk.appendChild(ic);txt(W.pk,92,y+30,o[0],{fs:15,wt:700});txt(W.pk,60,y+60,o[1],{fs:13})});
W.n6=T(300,430,"Pick by the job, not by the fanciest method. They combine in one pipeline.",{fs:13,fill:MUTE,a:"middle"});
/* 7 solved */
W.sv=G();panel(W.sv,40,92,520,300,"Same pair, every method (B versus C)","check-check");
[["Jaccard","picks C","wrong",JC.v.toFixed(2)+" vs "+JB.v.toFixed(2)],["Cosine on embeddings","picks B","right",COS[0].toFixed(2)+" vs "+COS[1].toFixed(2)+" (example)"],["Cross-encoder","picks B","right",CE[0].toFixed(2)+" vs "+CE[1].toFixed(2)+" (example)"],["LLM as judge","picks B","right","with a reason"]].forEach((r,i)=>{const y=166+i*52;const ok=r[2]=="right";mk("rect",{x:52,y:y-20,width:496,height:42,rx:7,fill:ok?"#e6f1dc":"#fde9d6"},W.sv);txt(W.sv,64,y+4,r[0],{fs:14,wt:700});txt(W.sv,250,y+4,r[1],{fs:14,wt:700,fill:ok?GOOD:BAD});txt(W.sv,540,y+4,r[3],{fs:12.5,a:"end",fill:MUTE})});
W.n7=T(300,430,"Only the methods that read meaning picked B, the same-intent sentence.",{fs:13,fill:MUTE,a:"middle"});
W.n7b=T(300,452,"Jaccard values are computed; the others are example numbers.",{fs:13,fill:MUTE,a:"middle"});
hid(ALL);
}
const STEPS=[
tl=>{only(tl,[W.s0,W.n0,W.n0b,W.n0c]);tl.to(W.s0,{autoAlpha:1,duration:.6},.3);inn(tl,W.n0,2.4);inn(tl,W.n0b,3.2);inn(tl,W.n0c,3.9)},
tl=>{only(tl,[W.t1,W.j,W.jv,W.n1,W.n1b,W.n1c]);inn(tl,W.t1,.3,{x:300,y0:56});tl.to(W.j,{autoAlpha:1,duration:.6},.8);W.jv.forEach((g,i)=>inn(tl,g,2.4+i*.8,{x:400,y0:100+(i+1)*108+63}));inn(tl,W.n1,4.4);inn(tl,W.n1b,5.1);inn(tl,W.n1c,5.8)},
tl=>{only(tl,[W.t2,W.cs,W.n2,W.n2b,W.n2c]);inn(tl,W.t2,.3,{x:300,y0:56});tl.to(W.cs,{autoAlpha:1,duration:.5},.8);[W.cb0,W.cb1].forEach((r,i)=>{const at=1.6+i*.9;tl.to(r[0],{attr:{width:400*r[2]},duration:.7,ease:"power2.out"},at);count(tl,r[1],0,r[2],at,.7,v=>v.toFixed(2))});inn(tl,W.n2,3.8);inn(tl,W.n2b,4.5);inn(tl,W.n2c,5.2)},
tl=>{only(tl,[W.t3,W.ce,W.n3,W.n3b,W.n3c]);inn(tl,W.t3,.3,{x:300,y0:56});tl.to(W.ce,{autoAlpha:1,duration:.7},.8);inn(tl,W.n3,2.8);inn(tl,W.n3b,3.5);inn(tl,W.n3c,4.2)},
tl=>{only(tl,[W.t4,W.jp,W.jr,W.n4,W.n4b,W.n4c]);inn(tl,W.t4,.3,{x:300,y0:56});tl.to(W.jp,{autoAlpha:1,duration:.5},.8);tl.to(W.jr,{autoAlpha:1,duration:.5},2.2);inn(tl,W.n4,3.6);inn(tl,W.n4b,4.3);inn(tl,W.n4c,5.0)},
tl=>{only(tl,[W.cp,W.n5,W.n5b]);tl.to(W.cp,{autoAlpha:1,duration:.5},.4);inn(tl,W.n5,2.4);inn(tl,W.n5b,3.1)},
tl=>{only(tl,[W.pk,W.n6]);tl.to(W.pk,{autoAlpha:1,duration:.5},.4);inn(tl,W.n6,2.6)},
tl=>{only(tl,[W.sv,W.n7,W.n7b]);tl.to(W.sv,{autoAlpha:1,duration:.5},.4);inn(tl,W.n7,2.4);inn(tl,W.n7b,3.1)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"How do we measure how similar two texts are?",h:"Which sentence is closer to the query?",b:`<p>The query is <b>${Q}?</b>. Candidate B, "${B}", asks for the same thing in other words. Candidate C, "${CT}?", shares words but is about a router.</p><p>Which one is more similar? It depends on the method.</p>`,k:"There is no single similarity: each method measures something different.",f:"Two sentences stand in for whole documents."},
{t:"Words",tag:"STEP 1",q:"What is the simplest measure?",h:"Count shared words",b:`<p><b>Jaccard overlap</b> is the number of words the two texts share divided by the number of different words they use together. C scores <b>${JC.v.toFixed(2)}</b>, B only <b>${JB.v.toFixed(2)}</b>.</p><p>It prefers C. BM25 from the earlier lesson also relies on shared words.</p>`,k:"Word-matching methods see words, not meaning.",f:"Jaccard values are computed from the lowercased words of the sentences."},
{t:"Cosine",tag:"STEP 2",q:"How do we compare meaning?",h:"Cosine similarity on embeddings",b:`<p>An embedding model turns each sentence into a vector. <b>Cosine similarity</b> measures how close two vectors point: nearer to 1 means closer in meaning.</p><p>Here B scores higher than C, as a person would judge.</p>`,k:"Cosine on embeddings is fast and sees meaning, since vectors are computed once.",f:"The cosine numbers are examples, not output of a real model."},
{t:"Cross-encoder",tag:"STEP 3",q:"Can we be more accurate?",h:"A model that reads both texts together",b:`<p>A <b>cross-encoder</b> is a model that takes the query and a candidate as one input and outputs a relevance score. It can notice that "router" does not fit "password".</p><p>It needs one run per pair, so it re-orders a short list instead of searching millions.</p>`,k:"Cross-encoder: most accurate on a shortlist, too slow for everything.",f:"The scores 0.91 and 0.12 are examples."},
{t:"LLM judge",tag:"STEP 4",q:"What about subtle cases?",h:"Ask a language model to judge",b:`<p>An <b>LLM as judge</b> is a prompt that asks a language model to compare texts against a rule, and to explain.</p><p>It handles nuance, but it is the slowest and costliest, and answers can vary. It is covered in LLM-as-judge.</p>`,k:"A judge model suits nuanced checks on a sample, not bulk search.",f:"The replies are example text."},
{t:"Compare",tag:"STEP 5",q:"How do they differ in cost?",h:"More accurate usually means more cost",b:`<p>Word matching and stored vectors are cheap per comparison. A cross-encoder needs a model run per pair. A judge needs a full language model call.</p><p>That cost decides where each method can be used.</p>`,k:"Match the method's cost to the number of comparisons.",f:"This is a qualitative ranking. Real speed depends on models and hardware."},
{t:"Pick",tag:"STEP 6",q:"Which one do I pick?",h:"Pick by the job",b:`<p>To find candidates among millions, use BM25, cosine on embeddings, or both. To order the top 20 to 100, use a cross-encoder. To check quality offline, use an LLM judge on a sample.</p><p>They are stages of one pipeline, not rivals.</p>`,k:"Cheap methods find, accurate methods order, judges evaluate.",f:"Stage sizes are rules of thumb. Measure your own system."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So which sentence was closer?",h:"B, for every method that reads meaning",b:`<p>Jaccard picked C because of shared words. Cosine, the cross-encoder and the judge picked <b>B</b>, the sentence with the same intent.</p><p>Now you know which tool answers which similarity question.</p>`,k:"Words, vectors, pairs, judges: choose the similarity that fits the job.",f:"Only the Jaccard numbers are computed; the others are labelled examples."}];
const LEARN=["Why one similarity is not enough","What word overlap measures","What cosine on embeddings measures","What a cross-encoder adds","When an LLM judge fits","How to pick for the job"];
const LMAP=[0,1,2,3,4,5,5,6];
const MQ=[["A cross-encoder, because it reads query and candidate together",1,"Right. It is accurate but needs a run per pair, so use it on a shortlist."],["Jaccard overlap, because it understands meaning",0,"No. Jaccard only counts shared words."],["Cosine on raw word counts",0,"No. Cosine is used on embeddings here, and the cross-encoder is the more accurate step."]];
