import*as fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Z]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const V={e:'#VALUE!'},D={e:'#DIV/0!'},F={e:'#REF!'},A={e:'#N/A'},N={e:'#NUM!'},H={e:'#NAME?'},C={e:'#CIRC!'},TH=v=>{throw v},fi=x=>isFinite(x)?x:TH(N),EB=-22091616e5,W=Math.trunc;
const NP=v=>{let s=v.trim(),p=s.at(-1)==='%';s=p?s.slice(0,-1).trim():s;return/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(s)?p?+s/100:+s:null};
const TN=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(typeof v=='boolean')return v?1:0;let n=NP(v);return n===null?TH(V):n};
const TT=v=>typeof v=='string'?v:v===null?'':v?.e?TH(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):+v.toPrecision(15)+'';
const TB=v=>{if(typeof v=='boolean')return v;if(v===null)return false;if(typeof v=='number')return v!==0;return/^(TRUE|FALSE)$/i.test(v)?/^TRUE$/i.test(v):TH(V)};
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const Z=(v,o)=>v??(typeof o=='number'?0:typeof o=='string'?'':false);
const Q=(a,b)=>{a=Z(a,b);b=Z(b,a);let x=K(a),y=K(b);if(x!==y)return x<y?-1:1;if(x===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return+a<+b?-1:+a>+b?1:0};
let T,i,S,L,Y,J;
const P=s=>{T=[];R.lastIndex=0;
while(R.lastIndex<s.length)T.push(R.exec(s));
i=0;
const op=v=>T[i]?.[5]===v;
const bi=(n,o)=>()=>{let a=n();while(o.includes(T[i]?.[5]))a=['b',T[i++][5],a,n()];return a};
const pr=()=>{let t=T[i++];
if(t[1]||t[2])return['l',t[1]?+t[1]:t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){let[p,q=p]=t[3].replaceAll('$','').split(':').map(a=>[a.charCodeAt(0)-64,+a.slice(1)]),A=Math.min(p[0],q[0]),B=Math.min(p[1],q[1]),U=Math.max(p[0],q[0]),W2=Math.max(p[1],q[1]);for(let r=B;r<=W2;r++)for(let c=A;c<=U;c++)J.push(r*32+c);return['g',A,B,U,W2]}
if(t[4]){let w=t[4].toUpperCase();
if(op('(')){i++;let a=[];for(;!op(')');){a.push(cm());if(op(','))i++;else break}i++;return['f',w,a]}
return w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['n',w]}
let e=cm();i++;return e};
const un=()=>('-+'.includes(T[i]?.[5])?['u',T[i++][5],un()]:pr());
const pc=()=>{let a=un();while(op('%')){i++;a=['p',a]}return a};
let cm=pc;for(let o of['^','*/','+-','&','<>=<><='])cm=bi(cm,o);
return cm()};
const G=(c,r)=>{let k=r*32+c,x=S[k];if(!x)return null;if(!x.f)return x.v;if(Y[k])return C;if(x.v===undefined){try{x.v=ev(x.a)??0}catch(e){x.v=e}}return x.v};
const rc=n=>n[0]==='g'?n:null;
const AR=(a,l,h,i)=>a.length<l||a.length>h?V:rc(a[i])||V;
const WN=(a,i)=>W(TN(ev(a[i])));
function*cs(q){for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)yield G(c,r)}
const nm=a=>{let o=[];for(let n of a){let q=rc(n);if(q){for(let v of cs(q)){v?.e&&TH(v);if(v===+v)o.push(v)}}else o.push(TN(ev(n)))}return o};
const lk=(v,l,t)=>{let f=-1,k=0;for(let x of l){if(x==null||x?.e||K(x)!==K(v)){k++;continue}let o=Q(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break;k++}return f};
function bn(o,a,b){
if(o==='&')return TT(a)+TT(b);
if('*/+-^'.includes(o)){let x=TN(a),y=TN(b);if(o==='/'){if(y===0)TH(D);return fi(x/y)}if(o==='^'){if(x===0&&y===0)TH(N);if(x===0&&y<0)TH(D);let p=x**y;if(Number.isNaN(p))TH(N);return fi(p)}return fi(o==='+'?x+y:o==='-'?x-y:x*y)}
let r=Q(a,b);return{'=':r===0,'<>':r!==0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o]}
function side(a,l){if(!a.length||a.length>2)return V;let t=TT(ev(a[0]));let n=a.length===2?WN(a,1):1;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n)}
function part(a,k){if(a.length!==1)return V;let n=W(TN(ev(a[0])));if(n<61||n>2958465)return N;let d=new Date(EB+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const FN={
SUM:a=>fi(nm(a).reduce((s,v)=>s+v,0)),
AVERAGE:a=>{let x=nm(a);return x.length?fi(x.reduce((s,v)=>s+v,0)/x.length):D},
MIN:a=>{let x=nm(a);return x.length?Math.min(...x):0},
MAX:a=>{let x=nm(a);return x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(let t of a){let q=rc(t);if(q){for(let v of cs(q))if(v===+v)n++}else{let v;try{v=ev(t)}catch(e){v=e}if(v===+v||typeof v=='boolean'||(typeof v=='string'&&NP(v)!==null))n++}}return n},
IF:a=>{if(a.length<2||a.length>3)return V;let c=TB(ev(a[0]));return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{let v=ev(a[0]);if(v===null)return A;let q=AR(a,3,4,1);if(q===V)return V;let col=WN(a,2);let ap=a.length===4?TB(ev(a[3])):true;if(col<1)return V;if(col>q[3]-q[1]+1)return F;let k=lk(v,cs(['g',q[1],q[2],q[1],q[4]]),ap?1:0);return k<0?A:G(q[1]+col-1,q[2]+k)},
INDEX:a=>{let q=AR(a,2,3,0);if(q===V)return V;let row=WN(a,1);let col=1;if(a.length===3)col=WN(a,2);else if(q[2]===q[4]&&q[3]>q[1]){col=row;row=1}if(row<1||col<1)return V;if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return F;return G(q[1]+col-1,q[2]+row-1)},
MATCH:a=>{let v=ev(a[0]);if(v===null)return A;let q=AR(a,2,3,1);if(q===V)return V;let t=Math.sign(a.length===3?WN(a,2):1);if(q[2]!==q[4]&&q[1]!==q[3])return A;let k=lk(v,cs(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(let t of a){let q=rc(t);for(let v of q?cs(q):[ev(t)])s+=TT(v)}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{if(a.length!==1)return V;return TT(ev(a[0])).length},
DATE:a=>{if(a.length!==3)return V;let[y,m,d]=a.map(t=>W(TN(ev(t))));if(y<1900||y>9999)return N;let s=(Date.UTC(y,m-1,d)-EB)/864e5;return s>=61&&s<=2958465?s:N},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function ev(n){
switch(n[0]){
case 'l':return n[1];
case 'g':{let v=n[1]===n[3]&&n[2]===n[4]?G(n[1],n[2]):V;return v?.e?TH(v):v}
case 'n':return H;
case 'u':{let v=ev(n[2]);if(n[1]==='+')return v;return-TN(v)||0}
case 'p':return TN(ev(n[1]))/100;
case 'f':{let f=FN[n[1]];if(!f)TH(H);let r=f(n[2]);r?.e&&TH(r);return r}
case 'b':{let a=ev(n[2]);if('+-*/^'.includes(n[1]))TN(a);return bn(n[1],a,ev(n[3]))}}}
const fv=v=>v?.e?v.e:v===true?'TRUE':v===false?'FALSE':typeof v=='string'?JSON.stringify(v):v+'';
for(let id of fs.readdirSync(I).sort()){
S={};L=[];let o=[];
for(let line of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){
if(!line)continue;
let[ref,s]=line.split('\t'),k=+ref.slice(1)*32+ref.charCodeAt(0)-64;
if(s[0]==='='){J=[];S[k]={f:1,a:P(s.slice(1)),d:J};L.push(k);o.push(ref)}
else S[k]={v:s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s}}
Y={};
for(let k of L){let st=[...S[k].d],sn=new Set();while(st.length){let z=st.pop();if(z===k){Y[k]=1;break}if(!S[z]?.f||sn.has(z))continue;sn.add(z);for(let u of S[z].d)st.push(u)}}
fs.mkdirSync(O+'/'+id,{recursive:true});
fs.writeFileSync(O+'/'+id+'/values.txt',o.map(ref=>ref+'\t'+fv(G(ref.charCodeAt(0)-64,+ref.slice(1)))+'\n').join(''))}
