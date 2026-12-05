/* Running example: the query "reset the password" against 5 short help articles. All counts and scores are computed from these 5 articles with k1 = 1.2 and b = 0.75. Real collections have millions of articles, and real analyzers do more. */
const DOCS=["reset your password","how to reset the password on the mobile app","the billing address is shown on the invoice","never reuse the old password: a password must be new","update the profile photo"];
const QW=["reset","the","password"],K1=1.2,B=.75,ND=DOCS.length;
const TK=DOCS.map(d=>d.replace(/[:,]/g,"").toLowerCase().split(/\s+/));
const AVG=TK.reduce((a,t)=>a+t.length,0)/ND;
const DF=w=>TK.filter(t=>t.includes(w)).length;
const IDF=w=>Math.log(1+(ND-DF(w)+.5)/(DF(w)+.5));
const TF=(i,w)=>TK[i].filter(x=>x==w).length;
const PART=(i,w)=>{const tf=TF(i,w);return IDF(w)*tf*(K1+1)/(tf+K1*(1-B+B*TK[i].length/AVG))};
const SCORE=TK.map((t,i)=>QW.reduce((a,w)=>a+PART(i,w),0));
const RANK=SCORE.map((s,i)=>[s,i]).sort((a,b)=>b[0]-a[0]);
const VOC=[...new Set(TK.flat())].sort();
const IDXW=["address","invoice","mobile","password","profile","reset","the","update"];
let ALL=[];const reg=(...e)=>{ALL.push(...e.flat());return e[0]};
const only=(tl,...k)=>{const kk=k.flat();out(tl,ALL.filter(e=>!kk.includes(e)),0,.4)};
const stay=(tl,...k)=>tl.set(k.flat(),{autoAlpha:1},0);
const P=(t,x,y,o)=>{const g=pill(svg,t,o);S(g,{x,y});return reg(g)};
const T=(x,y,s,o)=>reg(txt(svg,x,y,s,o));
const G=()=>reg(mk("g",{},svg));
const DC=["#8fb8e8","#9ccc7e","#f0a56b","#b9a2e6","#e8c64f"];
const hl=(g,s,x,y,o)=>{/* text with query words highlighted not needed */return txt(g,x,y,s,o)};
function buildWorld(){resetWorld();ALL=[];
W.q=P("search: reset the password",300,56,{fs:15,icon:"search",fill:"#fff3d1",stroke:EDGE});
/* 0 */
W.dl=G();panel(W.dl,40,92,520,290,"Help articles (5 shown, imagine 1,000,000)","files");
W.drows=DOCS.map((d,i)=>{const g=mk("g",{},W.dl);const y=150+i*44;mk("rect",{x:52,y:y-18,width:496,height:34,rx:6,fill:DC[i],"fill-opacity":.35},g);txt(g,64,y+4,"D"+(i+1),{fs:14,wt:700});txt(g,108,y+4,d,{fs:13});return g});
W.n0=T(300,420,"To answer, read every article and look for the words?",{fs:13,fill:MUTE,a:"middle"});
W.n0b=T(300,442,"That is slow at a million articles, and it does not say which is best.",{fs:13,fill:MUTE,a:"middle"});
W.n0c=T(300,464,"We need a fast lookup, then a score for each match.",{fs:13,fill:MUTE,a:"middle"});
/* 1 inverted index */
W.ix=G();panel(W.ix,40,92,520,330,"Inverted index: word to articles","book-open");
txt(W.ix,60,160,"word",{fs:12,fill:MUTE,wt:600});txt(W.ix,200,160,"appears in articles",{fs:12,fill:MUTE,wt:600});
W.ixr=IDXW.map((w,i)=>{const g=mk("g",{},W.ix);const y=184+i*28;const isq=QW.includes(w);mk("rect",{x:52,y:y-14,width:496,height:24,rx:5,fill:isq?"#fde68a":"#f2ead9","fill-opacity":isq?.8:.6},g);txt(g,64,y+4,w,{fs:14,wt:700});const ds=TK.map((t,j)=>t.includes(w)?"D"+(j+1):null).filter(Boolean);ds.forEach((d,j)=>{mk("rect",{x:200+j*50,y:y-9,width:42,height:18,rx:5,fill:"#fff",stroke:EDGE,"stroke-width":1.2},g);txt(g,221+j*50,y+4,d,{fs:12.5,wt:700,a:"middle"})});return g});
W.ixd=txt(W.ix,64,412,"... one row for every word in the collection ("+VOC.length+" words here)",{fs:12,fill:MUTE});
W.n1=T(300,450,"Like the index at the back of a book. Built once, when articles are added.",{fs:13,fill:MUTE,a:"middle"});
W.n1b=T(300,472,"A search looks up each query word and reads only those short lists.",{fs:13,fill:MUTE,a:"middle"});
/* 2 tf */
const COLX=[250,340,450];
const tbl=(title,icon,cell,last,lastH)=>{const g=G();panel(g,40,92,520,360,title,icon);txt(g,60,162,"article",{fs:12,fill:MUTE,wt:600});QW.forEach((w,k)=>txt(g,COLX[k],162,w,{fs:13,wt:700,a:"middle"}));if(last)txt(g,540,162,lastH,{fs:12,fill:MUTE,wt:600,a:"end"});
const cells=[];TK.forEach((t,i)=>{const y=204+i*46;const r=mk("g",{},g);mk("rect",{x:52,y:y-20,width:496,height:36,rx:6,fill:DC[i],"fill-opacity":.3},r);txt(r,64,y+4,"D"+(i+1),{fs:14,wt:700});QW.forEach((w,k)=>{const v=cell(i,w);txt(r,COLX[k],y+5,v[0],{fs:15,wt:700,a:"middle",fill:v[1]})});if(last)txt(r,540,y+5,last(i),{fs:15,wt:700,a:"end"});cells.push(r)});return[g,cells]};
[W.tf,W.tfr]=tbl("Term frequency: how often a word appears","hash",(i,w)=>{const v=TF(i,w);return[String(v),v?TXT:"#b8a995"]},i=>String(TK[i].length),"words");
W.n2=T(300,486,"A word that appears more often suggests the article is about it.",{fs:13,fill:MUTE,a:"middle"});
W.n2b=T(300,508,"But the word \"the\" appears everywhere. Is every word equally useful?",{fs:13,fill:MUTE,a:"middle"});
/* 3 idf */
W.id=G();panel(W.id,40,92,520,300,"Inverse document frequency: rare words weigh more","scale");
txt(W.id,60,160,"word",{fs:12,fill:MUTE,wt:600});txt(W.id,150,160,"in how many of 5 articles",{fs:12,fill:MUTE,wt:600});txt(W.id,540,160,"weight",{fs:12,fill:MUTE,wt:600,a:"end"});
W.idr=QW.map((w,i)=>{const g=mk("g",{},W.id);const y=204+i*60;txt(g,60,y,w,{fs:16,wt:700});txt(g,150,y,DF(w)+" of "+ND,{fs:15});mk("rect",{x:150,y:y+10,width:300,height:16,rx:5,fill:"#e8dfd2"},g);const f=mk("rect",{x:150,y:y+10,width:0,height:16,rx:5,fill:i==1?"#e0b052":"#7fae6a"},g);const t=txt(g,540,y+22,"0",{fs:18,wt:700,a:"end"});return{f,t,v:IDF(w)}});
W.idf=G();txt(W.idf,300,414,"weight = ln(1 + (N - n + 0.5) / (n + 0.5))",{fs:12.5,fill:MUTE,a:"middle"});txt(W.idf,300,432,"N = articles in all, n = articles containing the word",{fs:12.5,fill:MUTE,a:"middle"});
W.n3=T(300,462,"A word in few articles says a lot; a word in most says little.",{fs:13,fill:MUTE,a:"middle"});
W.n3b=T(300,484,"TF times IDF is the classic TF-IDF score. BM25 improves on it next.",{fs:13,fill:MUTE,a:"middle"});
/* 4 bm25 */
[W.bm,W.bmr]=tbl("BM25: each word's contribution","calculator",(i,w)=>{const v=PART(i,w);return[v.toFixed(2),v>0?TXT:"#b8a995"]},i=>SCORE[i].toFixed(2),"score");
W.bmh=G();[["Two fixes to TF-IDF: repeating a word helps less each time",476],["(D4 has password twice), and a long article is penalised,",498],["so short D1 beats longer D2 for the same words.",520]].forEach(l=>txt(W.bmh,300,l[1],l[0],{fs:13,fill:MUTE,a:"middle"}));
W.bmhi=G();mk("rect",{x:52,y:204-20,width:496,height:36,rx:6,fill:"none",stroke:GOOD,"stroke-width":2.6},W.bmhi);
/* 5 analyzer */
W.an=G();W.anp=["Resetting Passwords!","lowercase, cut at spaces and punctuation","cut word endings (stemming)","reset password"];
const AN=[["raw text","Resetting Passwords!","type"],["lowercase and split","resetting  passwords","split"],["stemming: cut endings by rules","reset  password","scissors"],["same steps for the query","a query of resets matches reset","search"]];
AN.forEach((r,i)=>{const y=130+i*86;const b=mk("g",{},W.an);box(b,40,y,520,66,{fill:i==2?GREENBG:PAPER});txt(b,58,y+24,r[0],{fs:12,fill:MUTE,wt:600});txt(b,58,y+50,r[1],{fs:i<3?19:14,wt:700});if(i<3)arrow(W.an,300,y+68,300,y+84)});
W.n5=T(300,500,"An analyzer turns text into the words stored in the index.",{fs:13,fill:MUTE,a:"middle"});
W.n5b=T(300,522,"Documents and queries must use the same one, or words will not match.",{fs:13,fill:MUTE,a:"middle"});
/* 6 limits */
W.lm=G();box(W.lm,40,110,520,150,{fill:PAPER});txt(W.lm,60,140,"Query",{fs:12,fill:MUTE,wt:600});txt(W.lm,60,166,"I forgot how to log in",{fs:17,wt:700});txt(W.lm,60,204,"Matching article",{fs:12,fill:MUTE,wt:600});txt(W.lm,60,230,"D1: reset your password",{fs:17,wt:700});
W.lmx=pill(W.lm,"BM25 score 0: no shared word",{fs:14,icon:"x",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD});S(W.lmx,{x:410,y:190});
W.lm2=G();box(W.lm2,40,280,520,110,{fill:"#e6f1dc"});txt(W.lm2,60,310,"Where keyword search shines",{fs:13.5,wt:700,fill:"#2c4a17"});txt(W.lm2,60,336,"exact names, error codes and product ids, such as ERR-4012",{fs:13});txt(W.lm2,60,360,"A rare exact word weighs a lot, so the right article wins.",{fs:13,fill:MUTE});
W.n6=T(300,430,"BM25 matches words, not meaning. Searching by meaning is Semantic search.",{fs:13,fill:MUTE,a:"middle"});
W.n6b=T(300,452,"Using both together is the next lesson.",{fs:13,fill:MUTE,a:"middle"});
/* 7 ranking */
W.rk=G();panel(W.rk,40,92,520,330,"Ranking for: reset the password","list-ordered");
W.rkr=RANK.map((r,j)=>{const g=mk("g",{},W.rk);const y=150+j*52;txt(g,60,y,String(j+1),{fs:16,wt:700,fill:MUTE});txt(g,86,y,"D"+(r[1]+1)+"  "+DOCS[r[1]],{fs:12,wt:700});mk("rect",{x:86,y:y+10,width:380,height:14,rx:5,fill:"#e8dfd2"},g);const f=mk("rect",{x:86,y:y+10,width:0,height:14,rx:5,fill:j==0?"#7fae6a":"#e0b052"},g);const t=txt(g,540,y+22,"0",{fs:16,wt:700,a:"end"});return{f,t,v:r[0]}});
W.n7=T(300,456,"Short D1, with reset and password, ranks first. No article was scanned,",{fs:13,fill:MUTE,a:"middle"});
W.n7b=T(300,478,"only the index lists of three words, then three small sums per article.",{fs:13,fill:MUTE,a:"middle"});
hid(ALL);
}
const STEPS=[
tl=>{only(tl,[W.q,W.dl,W.n0,W.n0b,W.n0c]);inn(tl,W.q,.3,{x:300,y0:56});tl.to(W.dl,{autoAlpha:1,duration:.5},.8);W.drows.forEach((g,i)=>inn(tl,g,1.2+i*.3));inn(tl,W.n0,3.2);inn(tl,W.n0b,3.9);inn(tl,W.n0c,4.7)},
tl=>{only(tl,[W.q,W.ix,W.n1,W.n1b]);stay(tl,W.q);tl.to(W.ix,{autoAlpha:1,duration:.5},.4);W.ixr.forEach((g,i)=>tl.fromTo(g,{autoAlpha:0,x:16},{autoAlpha:1,x:0,duration:.35},.9+i*.3));tl.fromTo(W.ixd,{autoAlpha:0},{autoAlpha:1,duration:.4},3.4);inn(tl,W.n1,4.2);inn(tl,W.n1b,4.9)},
tl=>{only(tl,[W.q,W.tf,W.n2,W.n2b]);stay(tl,W.q);tl.to(W.tf,{autoAlpha:1,duration:.5},.4);W.tfr.forEach((g,i)=>tl.fromTo(g,{autoAlpha:0,x:16},{autoAlpha:1,x:0,duration:.4},.9+i*.35));inn(tl,W.n2,3.2);inn(tl,W.n2b,3.9)},
tl=>{only(tl,[W.q,W.id,W.idf,W.n3,W.n3b]);stay(tl,W.q);tl.to(W.id,{autoAlpha:1,duration:.5},.4);W.idr.forEach((r,i)=>{const at=1.0+i*.9;tl.to(r.f,{attr:{width:300*Math.min(1,r.v)},duration:.7,ease:"power2.out"},at);count(tl,r.t,0,r.v,at,.7,v=>v.toFixed(2))});inn(tl,W.idf,4.2);inn(tl,W.n3,4.9);inn(tl,W.n3b,5.5)},
tl=>{only(tl,[W.q,W.bm,W.bmh]);stay(tl,W.q);tl.to(W.bm,{autoAlpha:1,duration:.5},.4);W.bmr.forEach((g,i)=>tl.fromTo(g,{autoAlpha:0,x:16},{autoAlpha:1,x:0,duration:.4},.9+i*.35));inn(tl,W.bmh,3.4)},
tl=>{only(tl,[W.an,W.n5,W.n5b]);tl.to(W.an,{autoAlpha:1,duration:.5},.4);inn(tl,W.n5,2.6);inn(tl,W.n5b,3.3)},
tl=>{only(tl,[W.lm,W.lm2,W.n6,W.n6b]);tl.to(W.lm,{autoAlpha:1,duration:.5},.4);inn(tl,W.lmx,1.4,{x:410,y0:190});tl.to(W.lm2,{autoAlpha:1,duration:.5},2.6);inn(tl,W.n6,4.2);inn(tl,W.n6b,4.9)},
tl=>{only(tl,[W.q,W.rk,W.n7,W.n7b]);stay(tl,W.q);tl.to(W.rk,{autoAlpha:1,duration:.5},.4);W.rkr.forEach((r,j)=>{const at=1.0+j*.6;tl.fromTo(r.f,{attr:{width:0}},{attr:{width:380*r.v/RANK[0][0]},duration:.6,ease:"power2.out"},at);count(tl,r.t,0,r.v,at,.6,v=>v.toFixed(2))});inn(tl,W.n7,4.6);inn(tl,W.n7b,5.2)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"How do we find articles that contain the words we typed?",h:"Search for \"reset the password\"",b:`<p>We have help articles, 5 of them in the picture and a million in real life. A user searches for <b>reset the password</b>.</p><p>Reading every article is slow, and finding words does not tell us which article is best.</p>`,k:"Keyword search needs a fast lookup and a score.",f:"Five short articles stand in for a large collection."},
{t:"Index",tag:"STEP 1",q:"How do we look words up without reading everything?",h:"An inverted index lists articles per word",b:`<p>An <b>inverted index</b> flips the data. Instead of article then words, it stores each word then the articles containing it.</p><p>For "reset" it says D1 and D2, found without reading any article.</p>`,k:"Inverted index: word to list of articles.",f:"We show 8 of the "+VOC.length+" words."},
{t:"TF",tag:"STEP 2",q:"How do we tell which match is better?",h:"Count how often each word appears",b:`<p><b>Term frequency</b> (TF) is how many times a word appears in an article. D4 has "password" twice.</p><p>But "the" appears in most articles. Counting alone gives common words too much say.</p>`,k:"Term frequency: more occurrences suggest more relevance.",f:"Counts are taken from the 5 articles shown."},
{t:"IDF",tag:"STEP 3",q:"How do we stop common words from winning?",h:"Rare words weigh more",b:`<p><b>Inverse document frequency</b> (IDF) gives each word a weight from how many articles contain it: ${DF("reset")} of 5 for "reset", ${DF("the")} of 5 for "the".</p><p>"reset" gets weight ${IDF("reset").toFixed(2)}, "the" only ${IDF("the").toFixed(2)}.</p>`,k:"IDF: the fewer articles contain a word, the more it counts.",f:"With 5 articles the weights are small and rough. Real collections give steadier numbers."},
{t:"BM25",tag:"STEP 4",q:"Can the score be fairer to short and long articles?",h:"BM25 refines TF-IDF",b:`<p><b>BM25</b> multiplies each word's weight by a saturating count: repeating a word helps less each time. It also lowers the score of long articles.</p><p>Adding the three words gives D1 <b>${SCORE[0].toFixed(2)}</b>, D2 ${SCORE[1].toFixed(2)}, D4 ${SCORE[3].toFixed(2)}.</p>`,k:"BM25: word weight, saturating count, length adjustment.",f:"We use the common settings k1 = 1.2 and b = 0.75."},
{t:"Analyzer",tag:"STEP 5",q:"What if the user types \"resets\"?",h:"Analyzers make words match",b:`<p>An <b>analyzer</b> prepares text before indexing: lowercase, split into words, and <b>stem</b> each word, which means cutting endings by rules so "resetting" and "resets" become "reset".</p><p>The query goes through the same steps.</p>`,k:"Same analyzer for documents and queries.",f:"Our toy example only lowercases. Real analyzers also handle languages, accents and stop words."},
{t:"Limits",tag:"STEP 6",q:"When does keyword search fail?",h:"It matches words, not meaning",b:`<p>A user who types "I forgot how to log in" shares no word with "reset your password", so BM25 scores it 0.</p><p>But for exact names, codes and ids it is excellent, because a rare exact word weighs a lot.</p>`,k:"Strong on exact words, blind to synonyms.",f:"Vector search handles meaning; see Semantic search. The next lesson combines both."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what did our search return?",h:"A ranked list, found by lookup",b:`<p>For "reset the password", D${RANK[0][1]+1} ranks first at ${RANK[0][0].toFixed(2)}, then D${RANK[1][1]+1} at ${RANK[1][0].toFixed(2)}, then D${RANK[2][1]+1}.</p><p>Only the index lists of three words were read, not the articles.</p>`,k:"Index for speed, TF and IDF for relevance, BM25 for fairness.",f:"Scores come from the 5 articles shown, with the settings in step 4."}];
const LEARN=["Why scanning articles is slow","What an inverted index is","What term frequency is","Why rare words weigh more","How BM25 scores","Why analyzers and stemming matter","Where keyword search fails"];
const LMAP=[0,1,2,3,4,5,6,7];
const MQ=[["Words rare in the collection get a higher weight",1,"Right. IDF gives rare words more weight than common ones."],["Words that appear in every article get the highest weight",0,"No. That is the opposite: common words get the lowest weight."],["Longer articles always rank higher",0,"No. BM25 reduces the score of long articles."]];
