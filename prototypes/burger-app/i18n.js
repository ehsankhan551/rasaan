/* The California Burger: English / Arabic.
   The pages are written in English. In Arabic mode this file switches the page to
   right-to-left, loads the Arabic font, and translates every text node and label,
   including text the pages add later (pop-ups, cart, checkout). */
(function(){
var L='en';
try{var m=location.search.match(/[?&]lang=(ar|en)\b/);if(m)localStorage.setItem('cbLang',m[1]);L=localStorage.getItem('cbLang')||'en'}catch(e){}
window.CB_LANG=L;
window.cbSetLang=function(l){try{localStorage.setItem('cbLang',l)}catch(e){}
  if(/[?&]lang=/.test(location.search)){var q=location.search.replace(/([?&])lang=(ar|en)(&|$)/,'$1').replace(/[?&]$/,'');location.replace(location.pathname+q+location.hash)}else location.reload()};
window.cbTr=function(s){return s};
if(L!=='ar')return;

var H=document.documentElement;H.lang='ar';H.dir='rtl';
var AR=window.CB_AR||{};
var RULES=[
  [/^Lettuce Wrap (\dx\d)$/,'لفّة خس $1'],
  [/^SAR\s?(\d[\d,.]*)$/,'$1 ر.س'],
  [/^\+SAR (\d+)$/,'+$1 ر.س'],
  [/^(.*?)(\d[\d,]*) cal$/,function(_,a,n){return (a?rule(a.trim())+' ':'')+n+' سعرة'}],
  [/^1 item$/,'منتج واحد'],
  [/^(\d+) items?$/,'$1 منتجات'],
  [/^pickup from (.+)$/,function(_,b){return 'استلام من '+rule(b)}],
  [/^delivery to (.+)$/,function(_,b){return 'توصيل إلى '+rule(b)}],
  [/^Order (TCB-\d+)$/,'طلب $1'],
  [/^Add (.+) to cart$/,function(_,n){return 'أضف '+rule(n)+' إلى السلة'}],
  [/^Add (.+) to your order$/,function(_,n){return 'أضف '+rule(n)+' إلى طلبك'}],
  [/^(.+), SAR (\d+)$/,function(_,n,p){return rule(n)+'، '+p+' ر.س'}],
  [/^(.+), view details$/,function(_,n){return rule(n)+'، عرض التفاصيل'}],
  [/^Nothing matches “(.*)”\. Try “fries” or “5x5”\.$/,'لا توجد نتائج لـ “$1”. جرّب “بطاطس” أو “5x5”.'],
  [/^Total$/,'الإجمالي']
];
function rule(p){if(AR[p]!=null)return AR[p];for(var i=0;i<RULES.length;i++){if(RULES[i][0].test(p))return p.replace(RULES[i][0],RULES[i][1])}
  // "Add to order · SAR 33" style pieces with a trailing price
  var m=p.match(/^(.*?)\s*SAR\s?(\d[\d,]*)$/);if(m&&m[1]&&AR[m[1].trim()]!=null)return AR[m[1].trim()]+' '+m[2]+' ر.س';
  return p}
function tr(s){if(!s)return s;var t=s.trim();if(!t||!/[A-Za-z]/.test(t))return s;
  var out;if(AR[t]!=null)out=AR[t];else if(t.indexOf(' · ')>-1)out=t.split(' · ').map(function(x){return rule(x.trim())}).join(' · ');else out=rule(t);
  if(out===t)return s;return s.replace(t,out)}
window.cbTr=function(s){return tr(String(s))};
function txt(n){var p=n.parentNode;if(!p||p.nodeName==='SCRIPT'||p.nodeName==='STYLE'||(p.closest&&p.closest('[translate=no]')))return;var v=n.nodeValue,o=tr(v);if(o!==v)n.nodeValue=o}
var ATTR=['placeholder','aria-label','title','alt'];
function attrs(el){for(var i=0;i<ATTR.length;i++){var a=ATTR[i],v=el.getAttribute&&el.getAttribute(a);if(v){var o=tr(v);if(o!==v)el.setAttribute(a,o)}}}
function walk(root){if(root.nodeType===3){txt(root);return}if(root.nodeType!==1)return;if(root.nodeName==='SCRIPT'||root.nodeName==='STYLE')return;attrs(root);
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT),n;while(n=w.nextNode()){if(n.nodeType===3)txt(n);else attrs(n)}}

/* Arabic font: Tajawal is mapped onto the page's own font names for Arabic letters only,
   so the brand's Latin lettering (Anton, Pacifico) stays exactly as it is. */
var R='unicode-range:U+0600-06FF,U+0750-077F,U+08A0-08FF,U+200C-200E,U+FB50-FDFF,U+FE70-FEFF;font-display:swap';
var F=function(fam,w,file){return "@font-face{font-family:'"+fam+"';font-weight:"+w+";src:url(/fonts/tajawal-"+file+".woff2) format('woff2');"+R+"}"};
var css=[F('Anton',400,900),F('Pacifico',400,800)];
[['DM Sans',[[400,400],[500,500],[600,700],[700,700],[800,800]]],['Plus Jakarta Sans',[[400,400],[500,500],[600,700],[700,700],[800,800],[900,900]]]].forEach(function(f){f[1].forEach(function(w){css.push(F(f[0],w[0],w[1]))})});
css.push('[dir=rtl] *{letter-spacing:0!important}','[dir=rtl] body{line-height:1.6}',
'[dir=rtl] h1,[dir=rtl] h2,[dir=rtl] h3{line-height:1.25}',
'[dir=rtl] .flipx,[dir=rtl] .arw svg,[dir=rtl] .parw svg,[dir=rtl] #dBack svg,[dir=rtl] .bk svg{transform:scaleX(-1)}');
var st=document.createElement('style');st.id='cb-ar';st.textContent=css.join('\n');document.head.appendChild(st);

document.title=tr(document.title);
function start(){walk(document.body);
  new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var m=ms[i];
    if(m.type==='childList'){for(var j=0;j<m.addedNodes.length;j++)walk(m.addedNodes[j])}
    else if(m.type==='characterData')txt(m.target);
    else if(m.type==='attributes')attrs(m.target)}})
  .observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTR})}
if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
})();
