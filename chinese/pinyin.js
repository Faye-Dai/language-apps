/* Pinyin helpers: split pinyin into syllables, read tones, convert tone numbers to marks,
   and check a typed pinyin answer (tone marks or numbers, tones optional). */
(function(root){
const SYL=new Set(("a ai an ang ao ba bai ban bang bao bei ben beng bi bian biao bie bin bing bo bu ca cai can cang cao ce cen ceng cha chai chan chang chao che chen cheng chi chong chou chu chua chuai chuan chuang chui chun chuo ci cong cou cu cuan cui cun cuo "+
"da dai dan dang dao de dei den deng di dia dian diao die ding diu dong dou du duan dui dun duo e ei en eng er fa fan fang fei fen feng fo fou fu ga gai gan gang gao ge gei gen geng gong gou gu gua guai guan guang gui gun guo "+
"ha hai han hang hao he hei hen heng hong hou hu hua huai huan huang hui hun huo ji jia jian jiang jiao jie jin jing jiong jiu ju juan jue jun ka kai kan kang kao ke kei ken keng kong kou ku kua kuai kuan kuang kui kun kuo "+
"la lai lan lang lao le lei leng li lia lian liang liao lie lin ling liu lo long lou lu luan lun luo lv lve ma mai man mang mao me mei men meng mi mian miao mie min ming miu mo mou mu "+
"na nai nan nang nao ne nei nen neng ni nian niang niao nie nin ning niu nong nou nu nuan nuo nv nve o ou pa pai pan pang pao pei pen peng pi pian piao pie pin ping po pou pu "+
"qi qia qian qiang qiao qie qin qing qiong qiu qu quan que qun ran rang rao re ren reng ri rong rou ru rua ruan rui run ruo "+
"sa sai san sang sao se sen seng sha shai shan shang shao she shei shen sheng shi shou shu shua shuai shuan shuang shui shun shuo si song sou su suan sui sun suo "+
"ta tai tan tang tao te teng ti tian tiao tie ting tong tou tu tuan tui tun tuo wa wai wan wang wei wen weng wo wu xi xia xian xiang xiao xie xin xing xiong xiu xu xuan xue xun "+
"ya yan yang yao ye yi yin ying yo yong you yu yuan yue yun za zai zan zang zao ze zei zen zeng zha zhai zhan zhang zhao zhe zhei zhen zheng zhi zhong zhou zhu zhua zhuai zhuan zhuang zhui zhun zhuo zi zong zou zu zuan zui zun zuo").split(" "));
const MARK={"\u0304":1,"\u0301":2,"\u030C":3,"\u0300":4};
const VOW="aeiouv";
/* One character -> {b: base letter (ü = v), t: tone 0-4} or null if not a pinyin letter */
function chr(c){const d=c.normalize("NFD").toLowerCase();const b=d[0];if(!/[a-z]/.test(b))return null;let t=0,base=b;for(const m of d.slice(1)){if(MARK[m])t=MARK[m];else if(m==="\u0308"&&b==="u")base="v"}return {b:base,t}}
/* Split a run of letters (base letters, ü as v) into syllables: returns array of [start,end) or null */
function seg(s){const n=s.length,best=Array(n+1).fill(null);best[0]=[];
 for(let i=0;i<n;i++){if(!best[i])continue;for(let j=Math.min(n,i+7);j>i;j--){let w=s.slice(i,j),ok=SYL.has(w);
   if(!ok&&w.length>2&&w.endsWith("r")&&SYL.has(w.slice(0,-1))&&w!=="er"&&(j===n||!VOW.includes(s[j])))ok=true;
   if(!ok)continue;if(i>0&&"aoe".includes(w[0]))continue;
   const c=best[i].concat([[i,j]]);if(!best[j]||c.length<best[j].length)best[j]=c}}
 return best[n]}
/* Parse a pinyin text into tokens: {w:true, chars:[...], syl:[{a,b,t,base}]} for words, {w:false,text} for the rest */
function parse(text){const out=[];let cur=null;const chars=[...String(text||"").normalize("NFC")];
 const flush=()=>{if(!cur)return;const base=cur.c.map(x=>x.b).join("");const sp=seg(base);
  cur.syl=sp?sp.map(([a,b])=>({a,b,base:base.slice(a,b),t:cur.c.slice(a,b).reduce((t,x)=>t||x.t,0)})):null;out.push(cur);cur=null};
 for(const ch of chars){const r=chr(ch);if(r){if(!cur)cur={w:true,c:[],chars:[]};cur.c.push(r);cur.chars.push(ch)}else{flush();out.push({w:false,text:ch})}}
 flush();return out}
/* All syllables of a text, in order, with the original spelling */
function syllables(text){const r=[];for(const tk of parse(text)){if(!tk.w)continue;if(!tk.syl){r.push({s:tk.chars.join(""),base:tk.c.map(x=>x.b).join(""),t:0,bad:true});continue}
  for(const y of tk.syl)r.push({s:tk.chars.slice(y.a,y.b).join(""),base:y.base,t:y.t})}return r}
/* Put the tone mark on a toneless syllable (base letters, v = ü) */
const MK={a:"āáǎà",e:"ēéěè",i:"īíǐì",o:"ōóǒò",u:"ūúǔù",v:"ǖǘǚǜ"};
function mark(base,t){let s=base;const show=x=>x.replace(/v/g,"ü");if(!(t>=1&&t<=4))return show(s);
 let i=s.indexOf("a");if(i<0)i=s.indexOf("e");if(i<0&&s.includes("ou"))i=s.indexOf("o");
 if(i<0){for(let k=s.length-1;k>=0;k--)if(VOW.includes(s[k])){i=k;break}}
 if(i<0)return show(s);return show(s.slice(0,i))+MK[s[i]][t-1]+show(s.slice(i+1))}
/* Text with tone numbers: "nǐ hǎo" -> "ni3 hao3" */
function toNum(text){return parse(text).map(tk=>{if(!tk.w)return tk.text;if(!tk.syl)return tk.chars.join("");return tk.syl.map(y=>{const o=tk.chars.slice(y.a,y.b).join("").normalize("NFD").replace(/[\u0300\u0301\u0304\u030C]/g,"").normalize("NFC");return o+(y.t||"")}).join("")}).join("")}
/* Without tones: "nǐ hǎo" -> "ni hao" */
const plain=text=>String(text||"").normalize("NFD").replace(/[\u0300\u0301\u0304\u030C]/g,"").normalize("NFC");
/* Convert typed numbers to marks: "ni3 hao3" -> "nǐ hǎo" (unknown parts are kept) */
function fromNum(text){return String(text||"").replace(/([a-zA-ZüÜ:]+?)([1-5])/g,(m,s,d)=>{const lo=s.toLowerCase().replace(/u:|ü/g,"v");if(!SYL.has(lo)&&!(lo.endsWith("r")&&SYL.has(lo.slice(0,-1))))return m;let r=mark(lo,+d===5?0:+d);if(s[0]!==s[0].toLowerCase())r=r[0].toUpperCase()+r.slice(1);return r}).replace(/u:/g,"ü").replace(/v(?=[^a-z]|$)/g,"ü")}
/* Tone key: put tone t on the last syllable of the text being typed */
function applyTone(val,t){const m=String(val).normalize("NFC").match(/([a-zA-Zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüv]+)$/);if(!m)return val;const run=m[1];const cs=[...run].map(c=>chr(c)||{b:c,t:0});const base=cs.map(x=>x.b).join("");
 const sp=seg(base);let a=0;if(sp&&sp.length)a=sp[sp.length-1][0];else{const k=base.search(/[^aeiouv]*[aeiouv]+[^aeiouv]*$/);a=k<0?0:k}
 const head=[...run].slice(0,a).join(""),last=base.slice(a);let r=mark(last,t);if(run[a]&&run[a]!==run[a].toLowerCase())r=r[0].toUpperCase()+r.slice(1);return val.slice(0,val.length-run.length)+head+r}
/* Letters and tones of typed or stored text, for comparing */
function flat(text){const L=[],T=[],D={};const s=String(text||"").normalize("NFD").toLowerCase().replace(/u:/g,"v");
 for(let i=0;i<s.length;i++){const c=s[i];if(/[a-z]/.test(c)){L.push(c==="u"&&s[i+1]==="\u0308"?"v":c);T.push(0)}else if(MARK[c]){if(T.length)T[T.length-1]=MARK[c]}else if(/[0-5]/.test(c)){if(L.length)D[L.length]=+c}}
 return {L:L.join(""),T,D}}
function lev(a,b){const m=a.length,n=b.length;let p=Array.from({length:n+1},(_,i)=>i);for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
const ORD=["neutro","1.º","2.º","3.º","4.º"];
/* Check a typed answer against the pinyin target. strict: tones are required. */
function check(input,target,strict){const g=flat(input),tg=flat(target);if(!g.L)return {ok:false};
 const sy=syllables(target);let pos=0;const spans=sy.map(y=>{const a=pos;pos+=y.base.length;return {a,b:pos,t:y.t,base:y.base,s:y.s}});
 const num=toNum(target).replace(/[，。？！,.?!…]+/g," ").replace(/\s+/g," ").trim();
 if(g.L!==tg.L){if(g.L.replace(/v/g,"u")===tg.L.replace(/v/g,"u"))return {ok:false,note:"Casi: aquí va ü (puedes escribir v). La ü y la u son sonidos distintos.",ue:true};
  const d=lev(g.L,tg.L);if(d===1&&tg.L.length>=8)return {ok:true,note:`Un pequeño error de letras: se escribe «${target}».`};return {ok:false}}
 let any=false;const got=spans.map(sp=>{let t=null;for(let i=sp.a;i<sp.b;i++)if(g.T[i])t=g.T[i];let dg=g.D[sp.b];if(dg==null&&sp.base!=="er"&&sp.base.endsWith("r")&&!SYL.has(sp.base))dg=g.D[sp.b-1];if(t==null&&dg!=null)t=dg===5||dg===0?0:dg;if(t!=null)any=true;return t});
 if(!any){if(strict)return {ok:false,note:`Faltan los tonos: ${target} (${num}).`,tones:true};return {ok:true,note:`Bien, pero sin tonos. Con tonos: ${target} (${num}).`,toneless:true}}
 const wrong=[],notes=[];let missing=0;
 spans.forEach((sp,i)=>{const t=got[i];if(t==null){if(sp.t)missing++;return}if(t===sp.t)return;
  if(sp.t===0){notes.push(`«${sp.s}» es átono (tono neutro).`);return}
  if((sp.base==="bu"||sp.base==="yi")&&[1,2,4].includes(t)){notes.push(`«${sp.s}» cambia de tono según la sílaba siguiente; aquí se dice ${sp.s}.`);return}
  if(sp.t===3&&t===2&&spans[i+1]&&spans[i+1].t===3){notes.push(`Bien oído: ${sp.s} suena como 2.º tono delante de otro 3.º, pero se escribe con 3.º.`);return}
  wrong.push(`«${mark(sp.base,t)}» debería ser «${sp.s}» (${ORD[sp.t]} tono)`)});
 if(wrong.length)return {ok:false,note:`Las letras están bien, pero no los tonos: ${wrong.join("; ")}.`,tones:true};
 if(missing){if(strict)return {ok:false,note:`Faltan tonos: ${target} (${num}).`,tones:true};notes.push(`Faltan algunos tonos: ${target} (${num}).`)}
 return {ok:true,note:notes.join(" ")}}
/* Same letters with other tones: retone("nǐ hǎo",[2,3]) -> "ní hǎo" */
function retone(text,ts){let i=0;return parse(text).map(tk=>{if(!tk.w)return tk.text;if(!tk.syl)return tk.chars.join("");return tk.syl.map(y=>{const t=ts[i++];let r=mark(y.base,t==null?y.t:t);const o=tk.chars[y.a];if(o!==o.toLowerCase())r=r[0].toUpperCase()+r.slice(1);return r}).join("")}).join("")}
const PY={SYL,retone,seg,parse,syllables,mark,toNum,plain,fromNum,applyTone,check,flat};
if(typeof module!=="undefined"&&module.exports)module.exports=PY;else root.PY=PY;
})(typeof window!=="undefined"?window:globalThis);
