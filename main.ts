import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:IN='/input',MAKEFUN_OUTPUT_DIR:OU='/output'}=process.env;
const DV='#DIV/0!',VL='#VALUE!',RF='#REF!',NM='#NAME?',NA='#N/A',NU='#NUM!',CI='#CIRC!';
const E=c=>({e:c}),X=v=>v!==null&&typeof v==='object';
const N=v=>{if(v===null)return 0;if(typeof v==='number')return v;if(typeof v==='boolean')return v?1:0;if(X(v))return v;const t=v.trim(),p=t.endsWith('%'),n=Number(p?t.slice(0,-1):t);return t===''||isNaN(n)?E(VL):p?n/100:n;};
const T=v=>v===null?'':typeof v==='string'?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):X(v)?v:+(v.toPrecision(15))+'';
const B=v=>X(v)?v:v===null?false:typeof v==='boolean'?v:typeof v==='number'?v!==0:((t)=>t==='true'?true:t==='false'?false:E(VL))(v.toLowerCase());
const I=v=>{const n=N(v);return X(n)?n:Math.trunc(n);};
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const z=(v,o)=>v===null?(o===null?0:typeof o==='number'?0:typeof o==='string'?'':false):v;
const C=(a,b)=>{if(X(a))return a;if(X(b))return b;let x=z(a,b),y=z(b,a);const p=rk(x),q=rk(y);if(p!==q)return p<q?-1:1;if(p===1){x=x.toLowerCase();y=y.toLowerCase();}return x<y?-1:x>y?1:0;};
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const K=s=>(s.match(/\s|\$?[A-Za-z]+\$?\d*|\d+(?:\.\d+)?|"(?:[^"]|"")*"|<>|<=|>=|./g)||[]).filter(t=>t.trim());
const rv=(x,g)=>x===undefined?E(VL):Array.isArray(x)?x.length===2?g(x[0],x[1]):E(VL):x;
const ap=(o,a,b,g)=>{
a=rv(a,g);if(X(a))return a;b=rv(b,g);if(X(b))return b;
if(o==='&')return T(a)+T(b);
if(BP[o]===1){const c=C(a,b);return{'=':c===0,'<>':c!==0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o];}
const x=N(a),y=N(b);if(X(x))return x;if(X(y))return y;
if(o==='/'&&y===0)return E(DV);
const r={'+':x+y,'-':x-y,'*':x*y,'/':x/y,'^':x===0&&y===0?NaN:x**y}[o];
return isFinite(r)?r:E(NU);};
const RC=y=>{const m=y.match(/^(\$?)([A-Za-z]+)(\$?)(\d+)$/);if(!m)return null;let c=0;for(const ch of m[2].toUpperCase())c=c*26+ch.charCodeAt(0)-64;return[c-1,+m[4]];};
const P=(s,g)=>{
const t=K(s);let i=0;
const pk=()=>t[i];
const op=x=>pk()===x;
const be=p=>{let l=un();while(pk()&&BP[pk()]>=p){const o=pk();i++;const r=be(BP[o]+1);l=ap(o,l,r,g);}return l;};
const un=()=>{if(op('+')){i++;return ap('+',0,un(),g);}if(op('-')){i++;return ap('-',0,un(),g);}let e=prim();while(op('%')){i++;e=ap('/',e,100,g);}return e;};
const prim=()=>{const y=pk();if(y===undefined)return E(VL);
if(y[0]==='"'){i++;return y.slice(1,-1).replace(/""/g,'"');}
if(y[0]>='0'&&y[0]<='9'){i++;return+y;}
if(y==='('){i++;const e=be(1);i++;return e;}
const rc=RC(y);
if(rc){i++;
if(op(':')){i++;const rc2=RC(pk());i++;return[rc[0],rc[1],rc2[0],rc2[1]];}
return rc;}
const nm=y.toUpperCase();i++;
if(op('(')){i++;const a=[];while(!op(')')){a.push(be(1));if(op(','))i++;}i++;return call(nm,a,g);}
if(nm==='TRUE')return true;if(nm==='FALSE')return false;return E(NM);};
return rv(be(1),g);};
const Z0=Date.UTC(1899,11,30);
const GA=(a,g,f)=>{for(let j in a){a[j]=rv(a[j],g);if(X(a[j]))return a[j];}return f(a);};
const L=(q,gt,n,ty)=>{
let s=-1;
for(let i=0;i<n;i++){
const v=gt(i);
if(v===null||X(v)||typeof v!==typeof q)continue;
const c=C(v,q);
if(c===0)return i;
if(ty===1){if(c>0)break;s=i;}}
return ty===0?-1:s;};
const call=(m,a,g)=>{
if(m==='IF'){const c=B(rv(a[0],g));if(X(c))return c;if(c)return rv(a[1],g);return rv(a[2],g);}
if('SUM AVERAGE MIN MAX COUNT CONCAT'.includes(m)){
if(!a.length)return E(VL);
let s=m==='MIN'?Infinity:m==='MAX'?-Infinity:m==='CONCAT'?'':0,n=0;
const one=(v,cl)=>{if(X(v)){if(m==='COUNT')return;return v;}if(m==='CONCAT'){s+=T(v);return;}let q;if(cl){if(typeof v!=='number')return;q=v;}else{if(m==='COUNT'){if(v!==null&&!X(N(v)))n++;return;}q=N(v);if(X(q))return q;}n++;if(m==='COUNT')return;s=m==='MIN'?Math.min(s,q):m==='MAX'?Math.max(s,q):s+q;};
for(const x of a){let w;if(Array.isArray(x)){if(x.length===2)w=one(g(x[0],x[1]),true);else Q:for(let r=x[1];r<=x[3];r++)for(let c=x[0];c<=x[2];c++){w=one(g(c,r),true);if(w!==undefined)break Q;}}else w=one(x,false);if(w!==undefined)return w;}
if(m==='CONCAT')return s;if(m==='COUNT')return n;if(m==='MIN'||m==='MAX')return n?s:0;if(!isFinite(s))return E(NU);if(m==='SUM')return s;if(!n)return E(DV);const v=s/n;return isFinite(v)?v:E(NU);}
if('VLOOKUP INDEX MATCH'.includes(m)){
const tn=m==='INDEX'?a[0]:a[1],d=Array.isArray(tn)?tn.length===4?tn:[tn[0],tn[1],tn[0],tn[1]]:[0,0,-1,-1],w=d[2]-d[0]+1,h=d[3]-d[1]+1;
if(m==='INDEX'){const p=I(rv(a[1],g));if(X(p))return p;let r,c;if(a.length===2){r=p;c=1;}else{r=p;c=I(rv(a[2],g));if(X(c))return c;}if(r<1||c<1)return E(VL);if(r>h||c>w)return E(RF);return g(d[0]+c-1,d[1]+r-1);}
const q=rv(a[0],g);if(X(q))return q;
if(m==='MATCH'){const t=a.length===3?I(rv(a[2],g)):1;if(X(t))return t;if(t!==0&&t!==1)return E(VL);if(h>1&&w>1)return E(NA);if(q===null)return E(NA);const i=L(q,j=>h>1?g(d[0],d[1]+j):g(d[0]+j,d[1]),h>1?h:w,t);return i<0?E(NA):i+1;}
let ap=true;if(a.length===4){const b=B(rv(a[3],g));if(X(b))return b;ap=b;}const ci=I(rv(a[2],g));if(X(ci))return ci;if(ci<1)return E(VL);if(ci>w)return E(RF);if(q===null)return E(NA);const i=L(q,j=>g(d[0],d[1]+j),h,ap?1:0);return i<0?E(NA):g(d[0]+ci-1,d[1]+i);}
if(m==='LEFT'||m==='RIGHT'){return GA(a,g,a=>{const s=T(a[0]);let n=1;if(a.length>1){n=I(a[1]);if(X(n))return n;if(n<0)return E(VL);}return m==='LEFT'?s.slice(0,n):s.slice(-n);});}
if(m==='LEN'){return GA(a,g,a=>T(a[0]).length);}
if(m==='DATE'){return GA(a,g,a=>{const y=I(a[0]),mo=I(a[1]),d=I(a[2]);if(X(y))return y;if(X(mo))return mo;if(X(d))return d;if(y<1900||y>9999)return E(NU);const s=(Date.UTC(y,mo-1,d)-Z0)/86400000;if(s<61||s>2958465)return E(NU);return s;});}
if('YEAR MONTH DAY'.includes(m)){
return GA(a,g,a=>{const s=I(a[0]);if(X(s))return s;if(s<61||s>2958465)return E(NU);const dt=new Date(Z0+s*86400000).toJSON();return m==='YEAR'?+dt.slice(0,4):m==='MONTH'?+dt.slice(5,7):+dt.slice(8,10);});}
return E(NM);};
const LT=t=>t[0]==='='?{f:t.slice(1)}:t[0]==="'"?{v:t.slice(1)}:t==='TRUE'?{v:true}:t==='FALSE'?{v:false}:/^-?\d+(\.\d+)?$/.test(t)?{v:Number(t)}:{v:t};
function book(txt){const cs={},od=[];
for(const ln of txt.split('\n')){if(!ln)continue;const i=ln.indexOf('\t'),rf=ln.slice(0,i);cs[rf]=LT(ln.slice(i+1));od.push(rf);}
const mm={};
const g=(c,r)=>vl(String.fromCharCode(65+c)+r);
const VIS=[];
function vl(k){const m=mm[k];if(m!==undefined)return m===VIS?E(CI):m;const cl=cs[k];if(!cl)return null;if(!cl.f)return cl.v;mm[k]=VIS;const v=P(cl.f,g);mm[k]=v;return v;}
const out=[];
for(const k of od)if(cs[k].f){const v=vl(k);out.push(k+'\t'+(X(v)?v.e:v===null?'0':typeof v==='number'?v+'':typeof v==='boolean'?(v?'TRUE':'FALSE'):JSON.stringify(v)));}
return out.join('\n')+(out.length?'\n':'');}
for(const id of fs.readdirSync(IN)){fs.mkdirSync(OU+'/'+id,{recursive:true});fs.writeFileSync(OU+'/'+id+'/values.txt',book(fs.readFileSync(IN+'/'+id+'/workbook.txt','utf8')));}
