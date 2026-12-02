const kids=g=>Array.from(g.children);
const mkG=p=>mk("g",{},p||svg);
const DK={fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"};
const BADP={fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD};
const GOODP={fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD};
const BLUEP={fill:"#dbe7ff",stroke:"#1d4ed8",tc:"#1e3a8a",ic:"#1d4ed8"};
const AMBP={fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:"#b4561c"};
const P=(g,text,x,y,o)=>{const p=pill(g,text,o);S(p,{x,y});return p};
function lane(g,x,top,bot,name,icon,o){mk("line",{x1:x,y1:top+16,x2:x,y2:bot,stroke:EDGE,"stroke-width":1.5,"stroke-dasharray":"5 5"},g);return P(g,name,x,top,{fs:14,icon,...o})}
function msg(g,x1,x2,y,label,o={}){const m=mkG(g);arrow(m,x1,y,x2,y,{stroke:o.stroke});txt(m,(x1+x2)/2,y-8,label,{fs:o.fs||13,fill:o.fill||TXT,a:"middle",wt:600});if(o.sub)txt(m,(x1+x2)/2,y+17,o.sub,{fs:12,fill:MUTE,a:"middle"});return m}
function note(g,x,y,lines,o={}){const m=mkG(g);lines.forEach((s,i)=>txt(m,x,y+i*(o.lh||20),s,{fs:o.fs||13.5,fill:o.fill||MUTE,a:o.a||"middle",wt:o.wt||500}));return m}
function card(g,x,y,w,h,o={}){const m=mkG(g);box(m,x,y,w,h,{fill:o.fill||PAPER,flat:o.flat});return m}
/* Running example: a remote notes server at https://notes.example.com/mcp (example address). Scope names are examples. */
let GS=[];
function buildWorld(){resetWorld();GS=[];
/* 0 */
let pn;let g=mkG();GS.push(g);
P(g,"https://notes.example.com/mcp",300,60,{fs:15,icon:"plug",...BLUEP});
[["a stranger",110,"user"],["a script",300,"terminal"],["the real user",490,"user"]].forEach(([s,x,ic])=>{P(g,s,x,250,{fs:14,icon:ic});arrow(g,x,226,300+(x-300)*0.5,94,{stroke:GOOD})});
note(g,300,340,["The server does not check who calls.","Anyone who finds the address can","read and change the notes."],{fs:14});
P(g,"no sign-in, no limits",300,450,{fs:15,icon:"x",...BADP});
/* 1 roles */
g=mkG();GS.push(g);
P(g,"MCP client",130,90,{fs:15,icon:"bot",...DK});P(g,"MCP server",470,90,{fs:15,icon:"plug",...BLUEP});P(g,"Authorization server",300,300,{fs:15,icon:"key",...GOODP});
msg(g,200,400,84,"calls with a token");
arrow(g,150,115,260,276);txt(g,120,215,"asks for a token",{fs:13,wt:600});
arrow(g,450,115,340,276,{dash:true});txt(g,480,215,"trusts its tokens",{fs:13,wt:600,a:"end"});
note(g,300,390,["The server is the resource server: it holds the notes.","The authorization server signs people in and issues","an access token, a short-lived pass for one server."],{fs:13.5});
note(g,300,490,["Authorization is optional. This is for HTTP servers;","a local stdio server uses its own environment."],{fs:13});
/* 2 discovery */
g=mkG();GS.push(g);
lane(g,110,50,360,"Client","bot",DK);lane(g,490,50,360,"Notes server","plug",BLUEP);
msg(g,110,490,120,"request without a token");
msg(g,490,110,190,"401 + link to its metadata");
msg(g,110,490,260,"GET the protected resource metadata");
msg(g,490,110,325,"authorization_servers: [one address]");
note(g,300,410,["The 401 reply tells the client where to look.","The metadata (RFC 9728) names the authorization","server to sign in with."],{fs:13.5});
/* 3 token */
g=mkG();GS.push(g);
lane(g,110,50,390,"Client","bot",DK);lane(g,490,50,390,"Auth server","key",GOODP);
msg(g,110,490,115,"authorization request",{sub:"resource: notes.example.com/mcp"});
P(g,"user signs in and approves",300,185,{fs:14,icon:"user",...AMBP});
msg(g,490,110,240,"authorization code");
msg(g,110,490,300,"code + PKCE proof");
msg(g,490,110,360,"access token for that server");
note(g,300,435,["PKCE is a one-time secret that proves the same","client that asked is the one using the code."],{fs:13.5});
note(g,300,490,["The resource field names the server the token is for."],{fs:13.5});
/* 4 audience */
g=mkG();GS.push(g);
let k=card(g,40,60,520,120);txt(k,60,94,"Token A",{fs:14,wt:700});txt(k,60,124,"audience: notes.example.com/mcp",{fs:14.5});txt(k,60,152,"scope: notes:read",{fs:13.5,fill:MUTE});
let p=pill(k,"accepted",{fs:14,icon:"check",...GOODP});S(p,{x:470,y:120});
k=card(g,40,210,520,120);txt(k,60,244,"Token B",{fs:14,wt:700});txt(k,60,274,"audience: files.example.com/mcp",{fs:14.5});txt(k,60,302,"scope: files:read",{fs:13.5,fill:MUTE});
p=pill(k,"rejected",{fs:14,icon:"x",...BADP});S(p,{x:470,y:270});
note(g,300,390,["The audience is the server a token was issued for.","The notes server must reject any token whose","audience is not itself, even if it is genuine."],{fs:13.5});
P(g,"check the audience on every request",300,490,{fs:14,icon:"shield",...GOODP});
/* 5 registration */
g=mkG();GS.push(g);
[["Client ID metadata document","the client_id is an https address of a file","describing the client",60],["Dynamic client registration","the client registers itself with the server","optional; deprecated in revision 2026-07-28",165],["Pre-registration","an admin sets the client up by hand","simple when you control both sides",270]].forEach(([a,b,d,y])=>{const c=card(g,40,y,520,90);txt(c,60,y+30,a,{fs:15.5,wt:700});txt(c,60,y+54,b,{fs:13.5,fill:MUTE});txt(c,60,y+73,d,{fs:13.5,fill:MUTE})});
note(g,300,400,["The authorization server must know which client","is asking. These are three ways to tell it."],{fs:14});
P(g,"which one depends on the revision",300,480,{fs:14,icon:"triangle-alert",...AMBP});
/* 6 scopes */
g=mkG();GS.push(g);
pn=panel(g,40,50,520,170,"Scopes (example names)","key");
[["notes:read","search_tasks",112],["notes:write","create_task, delete_task",164]].forEach(([a,b,y])=>{txt(pn,60,y+10,a,{fs:15,wt:700});txt(pn,260,y+10,b,{fs:14})});
msg(g,110,490,300,"create_task with a read-only token");
msg(g,490,110,365,"403 insufficient scope");
note(g,300,430,["A scope is a named permission inside the token.","Ask for the least you need, and ask for more","only when a call needs it."],{fs:13.5});
/* 7 solved */
g=mkG();GS.push(g);
lane(g,110,50,300,"Client","bot",DK);lane(g,490,50,300,"Notes server","plug",BLUEP);
msg(g,110,490,125,"request + access token");
msg(g,490,110,215,"200: the tools list");
["token is valid and not expired","audience is this server","scope allows the call"].forEach((s,i)=>P(g,s,300,350+i*50,{fs:14,icon:"check",...GOODP}));
note(g,300,510,["The same request now has a known caller."],{fs:13.5});
hid(GS.flatMap(kids));
}
const NSTEP=8;
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Who is allowed to call a remote server?",h:"Anyone with the address gets in",b:`<p>Our notes server lives at a public address. A stranger, a script and the real user all send the same request, and the server answers all three.</p><p>It needs to know who is calling and what they may do.</p>`,k:"A remote server must check every caller."},
{t:"Roles",tag:"STEP 1",q:"Who checks, and who hands out passes?",h:"Three roles",b:`<p>The MCP server holds the notes and acts as the <b>resource server</b>. A separate <b>authorization server</b> signs the user in and issues an <b>access token</b>, a short-lived pass.</p><p>The client carries that token on every call.</p>`,k:"Sign-in lives in the authorization server, not in the MCP server.",f:"OAuth 2.1 is the base. At the time of writing it was still an IETF draft, not a final RFC."},
{t:"Discovery",tag:"STEP 2",q:"How does the client find the sign-in?",h:"The 401 reply points the way",b:`<p>The client calls without a token and gets <b>401</b>, meaning not authorized. The reply links to the server's <b>protected resource metadata</b>.</p><p>That file names the authorization server to use.</p>`,k:"The client learns where to sign in from the server itself.",f:"Real flows also read the authorization server's own metadata, left out here."},
{t:"Token",tag:"STEP 3",q:"How does the client get a token?",h:"Sign in once, receive a token",b:`<p>The client sends the user to the authorization server, using the <b>authorization code</b> flow with <b>PKCE</b>. It also states which server the token is for with a <b>resource</b> field.</p><p>The user approves, and the client trades a code for an access token.</p>`,k:"The token is requested for one named server.",f:"Redirects, state values and refresh tokens are left out."},
{t:"Audience",tag:"STEP 4",q:"What stops a token for another server working here?",h:"The server checks the audience",b:`<p>Every token has an <b>audience</b>, the server it was issued for. The notes server accepts only tokens made for itself.</p><p>A genuine token for a different server is rejected.</p>`,k:"A valid token is not enough; it must be for this server.",f:"Addresses are examples."},
{t:"Registration",tag:"STEP 5",q:"How does the authorization server know the client?",h:"Clients must identify themselves",b:`<p>The authorization server needs a <b>client ID</b> for each client. A client ID metadata document uses an https address as the ID. Dynamic registration lets a client sign up by itself. An admin can also register one by hand.</p>`,k:"Metadata documents are the newer route; dynamic registration is fading.",f:"Revision 2025-11-25 says servers and clients should support metadata documents and may support dynamic registration. A later page marks dynamic registration deprecated."},
{t:"Scopes",tag:"STEP 6",q:"How is access limited?",h:"Scopes limit what a token allows",b:`<p>A <b>scope</b> is a named permission inside the token. A read-only token can search but not create.</p><p>If a call needs more, the server answers 403 and the client can ask the user for the extra scope.</p>`,k:"Ask for the least you need.",f:"Scope names are examples; each server defines its own."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how is the original request handled now?",h:"The same request, now checked",b:`<p>The client sends the request with its access token. The server checks that the token is valid, made for this server and allows the call.</p><p>Strangers get 401; wrong-audience tokens are rejected.</p>`,k:"Sign in, get a token for this server, send it, check it."}];
const LEARN=["Why remote servers need checks","The three roles","How discovery works","How a token is obtained","What audience checks do","How clients identify themselves","What scopes do"];
const LMAP=[0,1,2,3,4,5,6,7];
const MQ=[["It was issued for a different server, so this server must reject it",1,"Right. The audience must be this server."],["Because it is expired",0,"No. The example token is valid; the problem is who it was made for."],["Because OAuth forbids more than one token",0,"No. A client can hold several tokens, one per server."]];
const STEPS=Array.from({length:NSTEP},(_,i)=>tl=>{if(i>0)out(tl,kids(GS[i-1]),0,.4);kids(GS[i]).forEach((k,j)=>tl.to(k,{autoAlpha:1,duration:.5},.5+j*(i==0?.5:.65)));if(typeof XTRA!=="undefined"&&XTRA[i])XTRA[i](tl)});
