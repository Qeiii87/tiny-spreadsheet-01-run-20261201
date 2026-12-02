import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR,O=process.env.MAKEFUN_OUTPUT_DIR;
const K=['#VALUE!','#DIV/0!','#NUM!','#REF!','#N/A','#NAME?','#CIRC!'];
const NR=/^([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)(%)?$/;
const E=i=>{throw{e:i}},X=v=>v&&typeof v==='object';
let ED=[];
function tk(s){const t=[];let m;const R=/\s+|(\d*\.?\d+)|"((?:[^"]|"")*)"|([A-Za-z$][\w$]*)|(<=|>=|<>|[<>=&+*\/^%(),:-])/g;while(m=R.exec(s)){if(m[1])t.push(['n',+m[1]]);else if(m[2])t.push(['s',m[2].replace(/""/g,'"')]);else if(m[3]){const w=m[3].toUpperCase(),q=/^\$?([A-Z])\$?(\d+)$/.exec(w);if(q)t.push(['r',q[1].charCodeAt(0)-64,+q[2]]);else t.push(['w',w])}else if(m[4])t.push(['o',m[4]])}return t}
function ps(t){let p=0;const k=()=>t[p],q=()=>t[p++],is=o=>{const x=t[p];return x&&x[0]==='o'&&x[1]===o};
const Q={'=':1,'<':1,'>':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function ex(m){let l=un(),o;while((o=k())&&o[0]==='o'&&Q[o[1][0]]>=m){q();l=['o',o[1],l,ex(Q[o[1][0]]+1)]}return l}
function un(){if(is('-')){q();return['u',un()]}if(is('+')){q();return un()}let e=pr();while(is('%')){q();e=['p',e]}return e}
function pr(){const x=q();if(x[0]==='n'||x[0]==='s')return x;if(x[0]==='r'){let n=x;if(is(':')){q();const y=q();n=['g',Math.min(x[1],y[1]),Math.min(x[2],y[2]),Math.max(x[1],y[1]),Math.max(x[2],y[2])]}ED.push(n);return n}if(x[0]==='w'){if(is('(')){q();const a=[];while(!is(')')){a.push(ex(1));if(is(','))q()}q();return['c',x[1],a]}return['w',x[1]]}const e=ex(1);q();return e}
return ex(1)}
function rn(c,r){return String.fromCharCode(64+c)+r}
function num(v){if(typeof v!=='string')return typeof v==='number'?v:v?1:0;const m=NR.exec(v.trim());if(!m)E(0);return Number(m[1])/(m[4]?100:1)}
function txt(v){return typeof v==='string'?v:typeof v==='number'?''+Number(v.toPrecision(15)):v===null?'':v?'TRUE':'FALSE'}
function bol(v){if(typeof v!=='string')return!!v;const u=v.toLowerCase();return u==='true'?true:u==='false'?false:E(0)}
function it(v){return Math.trunc(num(v))}
function fi(x){return Number.isFinite(x)?x:E(2)}
function ac(A,a,b){if(A.length<a||A.length>b)E(0)}
function cs(a,b){if(typeof a==='string'){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
function bl(v){return typeof v==='number'?0:typeof v==='string'?'':false}
function cv(a,b){if(a===null)a=bl(b);if(b===null)b=bl(a);const x=typeof a==='number'?0:typeof a==='string'?1:2,y=typeof b==='number'?0:typeof b==='string'?1:2;return x!==y?x<y?-1:1:cs(a,b)}
function sv(lines){
const C=new Map(),F=[];
for(const l of lines){if(!l)continue;const[r,c]=l.split('\t');
if(c[0]==='='){ED=[];C.set(r,['f',ps(tk(c.slice(1))),ED]);F.push(r)}else C.set(r,c[0]==="'"?c.slice(1):c==='TRUE'||c==='FALSE'?c==='TRUE':/^-?\d+(\.\d+)?$/.test(c)?+c:c)}
for(const r of F){const s=new Set();for(const n of C.get(r)[2]){if(n[0]==='r')s.add(rn(n[1],n[2]));else for(const f of F){const x=f.charCodeAt(0)-64,y=+f.slice(1);if(x>=n[1]&&x<=n[3]&&y>=n[2]&&y<=n[4])s.add(f)}}C.get(r)[2]=[...s]}
const CY=new Set();
for(const r of F){const sn=new Set(),st=[...C.get(r)[2]];while(st.length){const x=st.pop();if(x===r){CY.add(r);break}if(sn.has(x))continue;sn.add(x);const e=C.get(x);if(Array.isArray(e))for(const y of e[2])st.push(y)}}
function vl(r){const c=C.get(r);if(c===undefined)return null;if(Array.isArray(c)){if(CY.has(r))E(6);let v;try{v=ev(c[1])}catch(e){C.set(r,e);throw e}C.set(r,v);return v}if(X(c))throw c;return c}
function vc(r){try{return vl(r)}catch(e){return e}}
function rc(n){if(n[0]==='r')return[vc(rn(n[1],n[2]))];const o=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(vc(rn(c,r)));return o}
function rr(t){if(t[0]!=='r'&&t[0]!=='g')E(0);return t[0]==='r'?[t[1],t[2],t[1],t[2]]:t.slice(1)}
function lk(v,cl,ty){let b=-1,i=-1;for(const c of cl){i++;if(c===null||X(c)||typeof c!==typeof v)continue;const d=cs(c,v);if(d*ty<=0){if(ty===0){if(d===0)return i}else b=i}else if(ty)break}return b}
function ev(n){switch(n[0]){case'n':case's':return n[1];case'w':return n[1]==='TRUE'?true:n[1]==='FALSE'?false:E(5);case'r':return vl(rn(n[1],n[2]));case'g':E(0);case'p':return num(ev(n[1]))/100;case'u':return-num(ev(n[1]));case'o':return bn(n);case'c':return(D[n[1]]||(()=>{E(5)}))(n[1],n[2])}E(0)}
function bn(n){const o=n[1],a=ev(n[2]),b=ev(n[3]);if(o==='&')return txt(a)+txt(b);if(o[0]==='='||o[0]==='<'||o[0]==='>'){const c=cv(a,b);return{'=':c===0,'<>':c!==0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}const x=num(a),y=num(b);if(o==='^'){if(x===0&&y<=0)E(y===0?2:1);return fi(Math.pow(x,y))}return fi(o==='+'?x+y:o==='-'?x-y:o==='*'?x*y:y===0?E(1):x/y)}
function ag(f,A){ac(A,1,99);let s=0,c=0,mn=1/0,mx=-1/0;for(const a of A){const vs=a[0]==='r'||a[0]==='g'?rc(a):[num(ev(a))];for(const v of vs){if(X(v))throw v;if(typeof v==='number'){s+=v;c++;mn=v<mn?v:mn;mx=v>mx?v:mx}}}if(f==='SUM')return fi(s);if(f==='AVERAGE')return c?fi(s/c):E(1);return f==='MIN'?(c?mn:0):c?mx:0}
function lr(f,A){ac(A,1,2);const t=txt(ev(A[0])),n=A.length===2?it(ev(A[1])):1;if(n<0)E(0);return f==='LEFT'?t.slice(0,n):n===0?'':t.slice(-n)}
function yd(f,A){ac(A,1,1);const s=Math.floor(num(ev(A[0])));if(s<61||s>2958465)E(2);const d=new Date(s*864e5-2209161600000);return f==='YEAR'?d.getUTCFullYear():f==='MONTH'?d.getUTCMonth()+1:d.getUTCDate()}
const D={
SUM:ag,AVERAGE:ag,MIN:ag,MAX:ag,LEFT:lr,RIGHT:lr,YEAR:yd,MONTH:yd,DAY:yd,
COUNT:(f,A)=>{ac(A,1,99);let c=0;for(const a of A){const rf=a[0]==='r'||a[0]==='g';let vs;try{vs=rf?rc(a):[ev(a)]}catch(e){continue}for(const v of vs){if(typeof v==='number')c++;else if(!rf&&typeof v==='boolean')c++;else if(!rf&&typeof v==='string'&&NR.test(v.trim()))c++}}return c},
IF:(f,A)=>{ac(A,2,3);const b=bol(ev(A[0]));return b?ev(A[1]):A.length===3?ev(A[2]):false},
VLOOKUP:(f,A)=>{ac(A,3,4);const v=ev(A[0]);if(v===null)E(4);const g=rr(A[1]),ci=it(ev(A[2])),ap=A.length===4?bol(ev(A[3])):true;if(ci<1)E(0);if(ci>g[2]-g[0]+1)E(3);const p=lk(v,rc(['g',g[0],g[1],g[0],g[3]]),ap?1:0);if(p<0)E(4);return vl(rn(g[0]+ci-1,g[1]+p))},
INDEX:(f,A)=>{ac(A,2,3);const g=rr(A[0]);let ri=it(ev(A[1])),ci=1;if(A.length===3)ci=it(ev(A[2]));else if(g[3]===g[1]&&g[2]>g[0])ci=ri,ri=1;if(ri<1||ci<1)E(0);if(ri>g[3]-g[1]+1||ci>g[2]-g[0]+1)E(3);return vl(rn(g[0]+ci-1,g[1]+ri-1))},
MATCH:(f,A)=>{ac(A,2,3);const v=ev(A[0]);if(v===null)E(4);const g=rr(A[1]),ty=A.length===3?Math.sign(it(ev(A[2]))):1;if(g[3]>g[1]&&g[2]>g[0])E(4);const p=lk(v,rc(A[1]),ty);return p<0?E(4):p+1},
CONCAT:(f,A)=>{ac(A,1,99);let s='';for(const a of A){const vs=a[0]==='r'||a[0]==='g'?rc(a):[ev(a)];for(const v of vs){if(X(v))throw v;s+=txt(v)}}return s},
DATE:(f,A)=>{ac(A,3,3);const y=it(ev(A[0])),m=it(ev(A[1])),d=it(ev(A[2]));if(y<1900||y>9999)E(2);const s=(Date.UTC(y,m-1,d)+2209161600000)/864e5;if(!Number.isFinite(s)||s<61||s>2958465)E(2);return s},
LEN:(f,A)=>{ac(A,1,1);return txt(ev(A[0])).length}};
return F.map(r=>{let v;try{v=vl(r)}catch(e){v=e}return r+'\t'+(v===null?'0':typeof v==='number'||typeof v==='string'?JSON.stringify(v):typeof v==='boolean'?(v?'TRUE':'FALSE'):K[v.e])}).join('\n')+'\n'}
for(const id of fs.readdirSync(I)){const s=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n'),o=O+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',sv(s))}
