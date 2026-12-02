import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I,MAKEFUN_OUTPUT_DIR:O}=process.env;
const KE='#VALUE! #DIV/0! #NUM! #REF! #N/A #NAME? #CIRC!'.split(' ');
const NP=/^([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)(%)?$/;
const tp=v=>typeof v,er=i=>{throw{e:i}},iO=v=>v&&tp(v)=='object',J=Math,B=2209161600000,V=a=>a[0]=='r'||a[0]=='g',U=s=>s.toLowerCase(),rk=v=>tp(v)[0]=='n'?0:tp(v)[0]=='s'?1:2;
let E=[];
function lx(s){const tk=[];let m;const re=/\s+|(\d*\.?\d+)|"((?:[^"]|"")*)"|([A-Za-z$][\w$]*)|(<=|>=|<>|[<>=&+*\/^%(),:-])/g;while(m=re.exec(s)){if(m[1])tk.push(['n',+m[1]]);else if(m[2])tk.push(['s',m[2].replace(/""/g,'"')]);else if(m[3]){const w=m[3].toUpperCase(),q=/^\$?([A-Z])\$?(\d+)$/.exec(w);if(q)tk.push(['r',q[1].charCodeAt(0)-64,+q[2]]);else tk.push(['w',w])}else if(m[4])tk.push(['o',m[4]])}return tk}
function pa(ts){let p=0;const pk=()=>ts[p],nx=()=>ts[p++],io=o=>ts[p]&&ts[p][0]=='o'&&ts[p][1]==o;const Q=o=>+'111233445'['=<>&+-*/^'.indexOf(o)];function ex(m){let l=un(),o;while((o=pk())&&o[0]=='o'&&Q(o[1][0])>=m){nx();l=['o',o[1],l,ex(Q(o[1][0])+1)]}return l}function un(){if(io('-')){nx();return['u',un()]}if(io('+')){nx();return un()}let e=at();while(io('%')){nx();e=['p',e]}return e}function at(){const x=nx();if(x[0]=='n'||x[0]=='s')return x;if(x[0]=='r'){let n=x;if(io(':')){nx();const y=nx();n=['g',J.min(x[1],y[1]),J.min(x[2],y[2]),J.max(x[1],y[1]),J.max(x[2],y[2])]}E.push(n);return n}if(x[0]=='w'){if(io('(')){nx();const a=[];while(!io(')')){a.push(ex(1));if(io(','))nx()}nx();return['c',x[1],a]}return['w',x[1]]}const e=ex(1);nx();return e}return ex(1)}
function cn(c,r){return String.fromCharCode(64+c)+r}
function nm(v){if(tp(v)[0]!='s')return tp(v)[0]=='n'?v:v?1:0;const m=NP.exec(v.trim());if(!m)er(0);return+m[1]/(m[4]?100:1)}
function tx(v){return tp(v)[0]=='s'?v:tp(v)[0]=='n'?''+(+v.toPrecision(15)):v==null?'':v?'TRUE':'FALSE'}
function tb(v){if(tp(v)[0]!='s')return!!v;const u=U(v);return u=='true'||u=='false'?u=='true':er(0)}
function ti(v){return J.trunc(nm(v))}
function fn(x){return isFinite(x)?x:er(2)}
function ar(A,a,b){if(A.length<a||A.length>b)er(0)}
function cp(a,b){if(tp(a)[0]=='s'){a=U(a);b=U(b)}return a<b?-1:a>b?1:0}
function bk(v){return tp(v)[0]=='n'?0:tp(v)[0]=='s'?'':false}
function vc(a,b){if(a==null)a=bk(b);if(b==null)b=bk(a);const x=rk(a),y=rk(b);return x!=y?x<y?-1:1:cp(a,b)}
function sl(lines){
const C=new Map(),F=[];
for(const l of lines){if(!l)continue;const[r,c]=l.split('\t');if(c[0]=='='){E=[];C.set(r,['f',pa(lx(c.slice(1))),E]);F.push(r)}else C.set(r,c[0]=="'"?c.slice(1):c=='TRUE'||c=='FALSE'?c=='TRUE':/^-?\d+(\.\d+)?$/.test(c)?+c:c)}
for(const r of F){const s=new Set();for(const n of C.get(r)[2]){if(n[0]=='r')s.add(cn(n[1],n[2]));else for(const f of F){const x=f.charCodeAt(0)-64,y=+f.slice(1);if(x>=n[1]&&x<=n[3]&&y>=n[2]&&y<=n[4])s.add(f)}}C.get(r)[2]=[...s]}
const CY=new Set();
for(const r of F){const seen=new Set(),st=[...C.get(r)[2]];while(st.length){const x=st.pop();if(x==r){CY.add(r);break}if(seen.has(x))continue;seen.add(x);const e=C.get(x);if(Array.isArray(e))for(const y of e[2])st.push(y)}}
function va(r){const c=C.get(r);if(c==null)return null;if(Array.isArray(c)){if(CY.has(r))er(6);let v;try{v=el(c[1])}catch(e){C.set(r,e);throw e}C.set(r,v);return v}if(iO(c))throw c;return c}
function vq(r){try{return va(r)}catch(e){return e}}
function rg(n){if(n[0]=='r')return[vq(cn(n[1],n[2]))];const o=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(vq(cn(c,r)));return o}
function rt(t){if(t[0]!='r'&&t[0]!='g')er(0);return t[0]=='r'?[t[1],t[2],t[1],t[2]]:t.slice(1)}
function lu(v,cl,ty){let b=-1,i=-1;for(const c of cl){i++;if(c==null||iO(c)||tp(c)!=tp(v))continue;const d=cp(c,v);if(d*ty<=0){if(ty==0){if(d==0)return i}else b=i}else if(ty)break}return b}
function el(n){switch(n[0]){case'n':case's':return n[1];case'w':return n[1]=='TRUE'?true:n[1]=='FALSE'?false:er(5);case'r':return va(cn(n[1],n[2]));case'g':er(0);case'p':return nm(el(n[1]))/100;case'u':return-nm(el(n[1]));case'o':return bi(n);case'c':return H[n[1]]?H[n[1]](n[1],n[2]):er(5)}er(0)}
function bi(n){const o=n[1],a=el(n[2]),b=el(n[3]);if(o=='&')return tx(a)+tx(b);if('=<>'.includes(o[0])){const c=vc(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}const x=nm(a),y=nm(b);if(o=='^'){if(x==0&&y<=0)er(y==0?2:1);return fn(J.pow(x,y))}return fn(o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:y==0?er(1):x/y)}
function gg(f,A){ar(A,1,99);let s=0,c=0,mn=1/0,mx=-1/0;for(const a of A){const vs=V(a)?rg(a):[nm(el(a))];for(const v of vs){if(iO(v))throw v;if(tp(v)[0]=='n'){s+=v;c++;mn=v<mn?v:mn;mx=v>mx?v:mx}}}return f=='SUM'?fn(s):f=='AVERAGE'?c?fn(s/c):er(1):f=='MIN'?c?mn:0:c?mx:0}
function lt(f,A){ar(A,1,2);const t=tx(el(A[0])),n=A.length==2?ti(el(A[1])):1;if(n<0)er(0);return f=='LEFT'?t.slice(0,n):n==0?'':t.slice(-n)}
function ym(f,A){ar(A,1,1);const s=J.floor(nm(el(A[0])));if(s<61||s>2958465)er(2);const d=new Date(s*864e5-B);return f=='YEAR'?d.getUTCFullYear():f=='MONTH'?d.getUTCMonth()+1:d.getUTCDate()}
const H={SUM:gg,AVERAGE:gg,MIN:gg,MAX:gg,LEFT:lt,RIGHT:lt,YEAR:ym,MONTH:ym,DAY:ym,COUNT:(f,A)=>{ar(A,1,99);let c=0;for(const a of A){const rf=V(a);let vs;try{vs=rf?rg(a):[el(a)]}catch(e){continue}for(const v of vs){if(tp(v)[0]=='n')c++;else if(!rf&&tp(v)[0]=='b')c++;else if(!rf&&tp(v)[0]=='s'&&NP.test(v.trim()))c++}}return c},IF:(f,A)=>{ar(A,2,3);const b=tb(el(A[0]));return b?el(A[1]):A.length==3?el(A[2]):false},VLOOKUP:(f,A)=>{ar(A,3,4);const v=el(A[0]);if(v==null)er(4);const g=rt(A[1]),ci=ti(el(A[2])),ap=A.length==4?tb(el(A[3])):true;if(ci<1)er(0);if(ci>g[2]-g[0]+1)er(3);const p=lu(v,rg(['g',g[0],g[1],g[0],g[3]]),ap?1:0);if(p<0)er(4);return va(cn(g[0]+ci-1,g[1]+p))},INDEX:(f,A)=>{ar(A,2,3);const g=rt(A[0]);let ri=ti(el(A[1])),ci=1;if(A.length==3)ci=ti(el(A[2]));else if(g[3]==g[1]&&g[2]>g[0])ci=ri,ri=1;if(ri<1||ci<1)er(0);if(ri>g[3]-g[1]+1||ci>g[2]-g[0]+1)er(3);return va(cn(g[0]+ci-1,g[1]+ri-1))},MATCH:(f,A)=>{ar(A,2,3);const v=el(A[0]);if(v==null)er(4);const g=rt(A[1]),ty=A.length==3?J.sign(ti(el(A[2]))):1;if(g[3]>g[1]&&g[2]>g[0])er(4);const p=lu(v,rg(A[1]),ty);return p<0?er(4):p+1},CONCAT:(f,A)=>{ar(A,1,99);let s='';for(const a of A){const vs=V(a)?rg(a):[el(a)];for(const v of vs){if(iO(v))throw v;s+=tx(v)}}return s},DATE:(f,A)=>{ar(A,3,3);const y=ti(el(A[0])),m=ti(el(A[1])),d=ti(el(A[2]));if(y<1900||y>9999)er(2);const s=(Date.UTC(y,m-1,d)+B)/864e5;if(!isFinite(s)||s<61||s>2958465)er(2);return s},LEN:(f,A)=>{ar(A,1,1);return tx(el(A[0])).length}};return F.map(r=>{let v;try{v=va(r)}catch(e){v=e}return r+'\t'+(v==null?'0':tp(v)[0]=='n'||tp(v)[0]=='s'?JSON.stringify(v):tp(v)[0]=='b'?(v?'TRUE':'FALSE'):KE[v.e])}).join('\n')+'\n'}
for(const id of fs.readdirSync(I)){const s=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n'),o=O+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',sl(s))}