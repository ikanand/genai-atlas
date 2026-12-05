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
const bx=(p,x,y,w,h,s,o={})=>{const k=kid(p);box(k,x,y,w,h,{flat:true,fill:o.fill});if(o.icon)ic(k,o.icon,x+w/2,y+22,20,TXT);txt(k,x+w/2,y+h-(o.icon?12:h/2-5),s,{fs:o.fs||12.5,wt:700,a:"middle"});return k};
const fat=(p,x1,x2,y,label)=>{mk("rect",{x:x1,y:y-5,width:x2-x1-14,height:10,fill:"#5c5248"},p);mk("polygon",{points:`${x2-16},${y-11} ${x2},${y} ${x2-16},${y+11}`,fill:"#5c5248"},p);txt(p,(x1+x2)/2,y-16,label,{fs:12,wt:700,a:"middle"})};
const lines=(g,xs)=>{xs.forEach(x=>mk("line",{x1:x,y1:176,x2:x,y2:400,stroke:"#c8bfae","stroke-width":2,"stroke-dasharray":"6 5"},g))};
/* 0 */
let g=grp();panel(g,30,90,540,330,"A 300 MB file through the API","server");
K.a=[bx(g,46,150,100,64,"Client",{icon:"user"}),bx(g,250,150,100,64,"API server",{icon:"server"}),bx(g,454,150,100,64,"Storage",{icon:"hard-drive"})];
const fa=kid(g);fat(fa,150,246,182,"300 MB");fat(fa,354,450,182,"300 MB");K.a.push(fa);
K.a.push(rowc(g,46,248,508,36,"The server holds the upload in memory and keeps the request open",{fs:12,fill:BADF,icon:"x",ic:BAD}),tk(g,46,318,"100 users uploading at once: 100 x 300 MB = 30 GB through the API.",{fs:12.5,wt:700}),tk(g,46,340,"(example arithmetic)",{fs:12,fill:MUTE}),tk(g,46,372,"The API server is built for small requests, not big files.",{fs:12.5}));
/* 1 direct */
g=grp();panel(g,30,90,540,330,"Straight to object storage","hard-drive");
K.d=[bx(g,250,146,100,60,"API server",{icon:"server"}),bx(g,46,290,100,60,"Client",{icon:"user"}),bx(g,454,290,100,60,"Storage",{icon:"hard-drive"})];
const fd=kid(g);arrow(fd,96,288,248,206,{sw:1.8});txt(fd,46,236,"small request",{fs:12,wt:600,fill:MUTE});arrow(fd,252,216,120,288,{sw:1.8,dash:true});fat(fd,150,450,322,"300 MB goes here");K.d.push(fd);
K.d.push(tk(g,46,376,"Object storage keeps files as objects under a key and is built for",{fs:12.5,wt:700}),tk(g,46,396,"big uploads. The API only decides who may upload where.",{fs:12.5,wt:700}));
/* 2 presigned */
g=grp();panel(g,30,90,540,330,"Pre-signed URL","link");lines(g,[100,300,500]);
txt(g,100,164,"Client",{fs:13,wt:700,a:"middle"});txt(g,300,164,"API",{fs:13,wt:700,a:"middle"});txt(g,500,164,"Storage",{fs:13,wt:700,a:"middle"});
const sq=(y,x1,x2,s,col,dash)=>{const k=kid(g);arrow(k,x1,y,x2,y,{stroke:col||"#5c5248",dash});txt(k,(x1+x2)/2,y-8,s,{fs:12,wt:600,a:"middle"});halo(k);return k};
const nt=(x,y,s,al)=>{const k=kid(g);txt(k,x,y,s,{fs:12,fill:MUTE,wt:600,a:al});halo(k);return k};
K.p=[sq(198,100,300,"1 may I upload report.pdf?"),nt(312,220,"checks who you are"),sq(246,300,100,"2 signed URL, 10 min","#3f7a22"),sq(298,100,500,"3 PUT the file to that URL"),nt(488,322,"checks signature and expiry","end"),sq(358,500,100,"4 200 OK","#3f7a22"),sq(392,100,300,"5 upload finished")];
/* 3 multipart */
g=grp();panel(g,30,90,540,330,"Multipart upload","layers");
K.m=[rowc(g,46,142,508,36,"report.pdf   300 MB, cut into 3 parts of 100 MB",{fs:12.5})];
const pt=(i,label,fill,stroke)=>{const x=46+i*174,k=kid(g);mk("rect",{x,y:200,width:160,height:70,rx:8,fill,stroke,"stroke-width":1.8},k);txt(k,x+12,226,"part "+(i+1),{fs:13,wt:700});txt(k,x+12,250,label,{fs:12.5});return k};
K.m.push(pt(0,"done",GOODF,GOOD),pt(2,"done",GOODF,GOOD));
K.pf=pt(1,"failed",BADF,BAD);K.po=pt(1,"retried: done",GOODF,GOOD);
K.m2=[rowc(g,46,292,508,34,"Parts go in parallel; only the failed part is sent again",{fs:12,fill:AMBER}),rowc(g,46,332,508,34,"Complete: storage joins the 3 parts into one object",{fs:12,fill:GOODF,icon:"check",ic:GOOD}),tk(g,46,394,"A retry costs 100 MB, not 300 MB (example sizes).",{fs:12,fill:MUTE})];
/* 4 scan */
g=grp();panel(g,30,90,540,330,"Scan and limit","shield");
const PS=[["Upload",BLUE],["Quarantine",AMBER],["Scan",AMBER],["Ready",GOODF]];
const pb=PS.map((s,i)=>bx(g,46+i*132,146,110,46,s[0],{fill:s[1],fs:13}));
K.sa=[0,1,2].map(i=>{const a=kid(g);arrow(a,46+i*132+112,169,46+i*132+130,169,{sw:1.8});return a});
K.rj=kid(g);{const k=K.rj;box(k,310,212,110,40,{flat:true,fill:BADF});txt(k,365,237,"Rejected",{fs:13,wt:700,a:"middle",fill:BAD});arrow(k,365,194,365,210,{stroke:BAD,sw:1.8})}
K.s=[...pb];
K.s.push(...K.sa,K.rj);
K.s.push(rowc(g,46,276,508,32,"Size limit, for example 500 MB",{fs:12}),rowc(g,46,312,508,32,"Type checked by content, not only by file name",{fs:12}),rowc(g,46,348,508,32,"Nothing is processed until the scan passes",{fs:12}));
/* 5 solved */
g=grp();panel(g,30,90,540,330,"The same 300 MB upload (example)","circle-check");
txt(g,300,152,"through the API",{fs:12,fill:MUTE,wt:700,a:"middle"});txt(g,460,152,"direct to storage",{fs:12,fill:MUTE,wt:700,a:"middle"});
const CP=[["bytes through the API","300 MB","a few KB"],["sent again after a failure","300 MB","100 MB"],["scanned before use","no","yes"]];
K.z=CP.map((r,i)=>{const k=kid(g),y=164+i*52;mk("rect",{x:46,y,width:508,height:42,rx:8,fill:i%2?"#f3ebdd":"#fbf5ea"},k);txt(k,58,y+26,r[0],{fs:12.5,wt:700});txt(k,300,y+26,r[1],{fs:13,a:"middle",fill:BAD,wt:700});txt(k,460,y+26,r[2],{fs:13,a:"middle",fill:GOOD,wt:700});return k});
K.z.push(tk(g,46,352,"Then a background job processes it (covered in Background jobs).",{fs:12.5,wt:700}),tk(g,46,376,"The API stays small and fast, and the file is safe to use.",{fs:12.5,wt:700}),tk(g,46,400,"Sizes are examples.",{fs:12,fill:MUTE}));
hid(G,KIDS,K.pf,K.po);
}
const STEPS=[
tl=>stage(tl,0,K.a,.4),
tl=>stage(tl,1,K.d,.45),
tl=>stage(tl,2,K.p,.55),
tl=>{stage(tl,3,K.m,.35);inn(tl,K.pf,1.8);out(tl,[K.pf],3.6);inn(tl,K.po,3.9);K.m2.forEach((k,i)=>inn(tl,k,4.6+i*.4))},
tl=>stage(tl,4,K.s,.3),
tl=>stage(tl,5,K.z,.5)
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What happens when a 300 MB file goes through the API?",h:"Big files clog the API server",b:`<p>A user uploads a 300 MB PDF. The API server receives all of it and then passes it on to storage, holding memory and a connection open the whole time.</p><p>Many users at once means gigabytes through a server built for small requests.</p>`,k:"Do not carry large files with the server that runs your logic.",f:"File and user numbers are examples."},
{t:"Direct",tag:"STEP 1",q:"Where should the file go instead?",h:"Upload straight to object storage",b:`<p><b>Object storage</b> is a service that keeps files as objects, each under a key, and is built to take large uploads. The client sends the file there directly.</p><p>The API only answers small requests, such as who may upload what.</p>`,k:"The API decides, storage carries the bytes.",f:"S3-style stores are the common example. Names vary by provider."},
{t:"Signed URL",tag:"STEP 2",q:"How does storage know the upload is allowed?",h:"A pre-signed URL carries the permission",b:`<p>The API checks the user, then asks storage to make a <b>pre-signed URL</b>: a link with a signature that allows one upload to one object key until it expires.</p><p>The client uploads to that URL. Storage checks the signature and expiry itself.</p>`,k:"A short-lived link lets a client upload without ever holding your credentials.",f:"Anyone holding the link can use it until it expires, so keep the time short."},
{t:"Multipart",tag:"STEP 3",q:"What if a big upload fails halfway?",h:"Send big files in parts",b:`<p>With <b>multipart upload</b> the client cuts the file into parts and uploads them, often in parallel. Storage joins them when the client says complete.</p><p>If one part fails, only that part is sent again.</p>`,k:"Parts make large uploads faster and cheaper to retry.",f:"Part size limits depend on the storage service. Check its documentation."},
{t:"Scan",tag:"STEP 4",q:"Can we trust what was uploaded?",h:"Scan, check and limit every upload",b:`<p>Treat uploads as untrusted. Put each file in a quarantine area, scan it, check its real type and size, and only then mark it ready. Files that fail are rejected.</p><p>Never process a file before it has passed.</p>`,k:"Uploads are untrusted until checked.",f:"Scanning tools and limits are your choice. The OWASP file upload guide lists common risks."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what did the 300 MB upload cost the API?",h:"The API barely noticed",b:`<p>Only a few kilobytes of requests reached the API. The file went straight to storage in three parts, and one failed part cost 100 MB to resend.</p><p>It was scanned, then handed to a background job for processing.</p>`,k:"Direct, signed, in parts, then checked.",f:"The sizes are examples, not measurements."}];
const LEARN=["Why not through the API","Uploading straight to storage","How pre-signed URLs work","Multipart upload","Scanning and limits","The whole flow"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["It limits who can upload what for a short time, so a leak does little harm",1,"Right. A signed URL is a bearer link, so it is kept short-lived."],["It never needs to expire, because the signature is secret",0,"No. Anyone with the link can use it until it expires."],["It lets the client use your storage credentials",0,"No. The URL grants one narrow action, not your credentials."]];
