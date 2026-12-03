/* Qamoos add-on: كبّر الجملة (sentence-expansion game). Loaded after qfx.js; shares the app globals (S, CATS, ic, ar, head, go, render, route, say...). */
(function(){
'use strict';
if(window.__qlad)return;window.__qlad=1;

/* Each ladder: one picture (key p from the app's image set) and the sentence grown one word at a time.
   Level 1 ends at 3 words, level 2 at 4 words, level 3 at 5 words. */
var LV=[
 {n:'المُستوى الأوَّل',d:'كَلِمَة ثُمَّ كَلِمَتان ثُمَّ ثَلاث',col:'#E0F3E7',ink:'#23794A'},
 {n:'المُستوى الثّاني',d:'نَصِلُ إلى أَربَعِ كَلِمات',col:'#E3EBFF',ink:'#2F62D8'},
 {n:'المُستوى الثّالِث',d:'جُملَةٌ مِن خَمسِ كَلِمات',col:'#FFF0D4',ink:'#B57608'}];
var LAD=[
 /* level 1 */
 {id:'l1a',L:0,p:'book',s:[['كِتاب'],['كِتابٌ','كَبير'],['هٰذا','كِتابٌ','كَبير']]},
 {id:'l1b',L:0,p:'cap',s:[['قُبَّعَة'],['قُبَّعَةٌ','جَميلَة'],['هٰذِهِ','قُبَّعَةٌ','جَميلَة']]},
 {id:'l1c',L:0,p:'eye',s:[['عَين'],['عَيني','تَرى'],['عَيني','تَرى','جَيِّدًا']]},
 {id:'l1d',L:0,p:'bed',s:[['سَرير'],['سَريري','كَبير'],['سَريري','كَبيرٌ','جِدًّا']]},
 {id:'l1e',L:0,p:'pencil',s:[['قَلَم'],['قَلَمٌ','جَديد'],['أُريدُ','قَلَمًا','جَديدًا']]},
 /* level 2 */
 {id:'l2a',L:1,p:'backpack',s:[['حَقيبَة'],['حَقيبَتي','الجَديدَة'],['أَحمِلُ','حَقيبَتي','الجَديدَة'],['أَنا','أَحمِلُ','حَقيبَتي','الجَديدَة']]},
 {id:'l2b',L:1,p:'notebook',s:[['دَفتَر'],['دَفتَري','الصَّغير'],['أَفتَحُ','دَفتَري','الصَّغير'],['أَنا','أَفتَحُ','دَفتَري','الصَّغير']]},
 {id:'l2c',L:1,p:'tshirt',s:[['قَميص'],['قَميصٌ','نَظيف'],['أَلبَسُ','قَميصًا','نَظيفًا'],['أَنا','أَلبَسُ','قَميصًا','نَظيفًا']]},
 {id:'l2d',L:1,p:'ear',s:[['أُذُن'],['أُذُني','الصَّغيرَة'],['أُذُني','الصَّغيرَة','تَسمَع'],['أُذُني','الصَّغيرَة','تَسمَعُ','جَيِّدًا']]},
 {id:'l2e',L:1,p:'face_sleepy',s:[['نَعسان'],['أَنا','نَعسان'],['أَنا','نَعسانُ','جِدًّا'],['أَنا','نَعسانُ','جِدًّا','الآن']]},
 /* level 3 */
 {id:'l3a',L:2,p:'face_happy',s:[['سَعيد'],['أَنا','سَعيد'],['أَنا','سَعيدٌ','جِدًّا'],['أَنا','سَعيدٌ','جِدًّا','اليَوم'],['أَنا','سَعيدٌ','جِدًّا','اليَومَ','بِالمَدرَسَة']]},
 {id:'l3b',L:2,p:'clipboard',s:[['لَوح'],['عَلى','اللَّوح'],['أَكتُبُ','عَلى','اللَّوح'],['أَنا','أَكتُبُ','عَلى','اللَّوح'],['أَنا','أَكتُبُ','عَلى','اللَّوحِ','الكَبير']]},
 {id:'l3c',L:2,p:'mouthtalk',s:[['فَم'],['فَمي','الصَّغير'],['أَفتَحُ','فَمي','الصَّغير'],['أَنا','أَفتَحُ','فَمي','الصَّغير'],['أَنا','أَفتَحُ','فَمي','الصَّغيرَ','جِدًّا']]},
 {id:'l3d',L:2,p:'tooth',s:[['سِنّ'],['أُنَظِّفُ','سِنّي'],['أُنَظِّفُ','سِنّي','صَباحًا'],['أَنا','أُنَظِّفُ','سِنّي','صَباحًا'],['أَنا','أُنَظِّفُ','سِنّي','صَباحًا','ومَساءً']]}
];
function txt(l,k){return LAD_S(l,k).join(' ')}
function LAD_S(l,k){return l.s[k]}
function clipFile(l,k){return 'qx/'+l.id+'_'+(k+1)+'.mp3'}
window.__qladList=LAD; /* used by the build script to list the new clips */

function LD(){S.lad=S.lad||{done:{}};S.lad.done=S.lad.done||{};return S.lad}
LD();
var ST={id:null,k:0,fin:false};

/* ---------- audio: step 1 reuses the app's existing word clip; steps 2+ use qx/<id>_<n>.mp3 (Despina) ---------- */
var AU=null;
function playStep(l,k){
 if(k===0){var w=txt(l,0);try{say(w)}catch(e){}return}
 try{if(AU){AU.pause()}AU=new Audio(clipFile(l,k));var pr=AU.play();if(pr&&pr.catch)pr.catch(function(){})}catch(e){}
}

/* ---------- styles ---------- */
var st=document.createElement('style');st.textContent=
'.qlrow{display:flex;gap:6px;justify-content:center;margin:10px 0}'+
'.qldot{width:12px;height:12px;border-radius:50%;background:#E6DCC8}'+
'.qldot.on{background:var(--teal)}.qldot.now{background:var(--coral);transform:scale(1.25)}'+
'.qlw{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:12px 0;min-height:52px}'+
'.qlch{font-size:24px;font-weight:900;padding:8px 16px;border-radius:16px;background:#fff;border:2px solid #E6DCC8;color:var(--ink)}'+
'.qlch.old{background:var(--teal-l);border-color:#B7E0D9}'+
'.qlch.new{background:var(--coral-l);border-color:var(--coral);animation:qpop .35s ease}'+
'.qlcnt{display:inline-block;background:var(--sun-l);color:#7A4A00;font-weight:800;font-size:14px;padding:6px 14px;border-radius:999px}'+
'.qlart{width:150px;height:150px;margin:6px auto;border-radius:30px;display:grid;place-items:center}'+
'.qlart img{width:78%;height:78%;object-fit:contain}'+
'.qllv{display:flex;align-items:center;gap:12px;width:100%;text-align:start}'+
'.qllv .chip{width:54px;height:54px;border-radius:18px;display:grid;place-items:center;font-size:22px;font-weight:900;flex:none}';
document.head.appendChild(st);

var GROW='<svg viewBox="0 0 64 64" width="70%" height="70%" aria-hidden="true"><defs><linearGradient id="qlg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3FC2B0"/><stop offset="1" stop-color="#0E8C7F"/></linearGradient><linearGradient id="qlg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF9A8B"/><stop offset="1" stop-color="#FF6B5B"/></linearGradient></defs><rect x="6" y="38" width="12" height="18" rx="4" fill="url(#qlg1)"/><rect x="22" y="28" width="12" height="28" rx="4" fill="url(#qlg1)"/><rect x="38" y="16" width="12" height="40" rx="4" fill="url(#qlg1)"/><circle cx="50" cy="10" r="9" fill="url(#qlg2)"/><path d="M50 5.5v9M45.5 10h9" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>';
/* ---------- screens ---------- */
function ladsOf(L){return LAD.filter(function(x){return x.L===L})}
function doneN(L){return ladsOf(L).filter(function(x){return LD().done[x.id]}).length}
function vLadHome(){
 return head('كَبِّرِ الجُملَة','نَبدَأ بِكَلِمَة ونَزيدُ كَلِمَةً كُلَّ مَرَّة','#/ex')+
 '<main class="fade"><div class="card"><p class="mut" style="line-height:1.9">تَظهَرُ صورَة، وتَبدَأُ بِكَلِمَة واحِدَة. في كُلِّ خُطوَة تُضافُ كَلِمَة، ويُرَدِّدُ الطِّفلُ الجُملَة مَعَ الكَبير ثُمَّ يَضغَطُ «قُلتُها».</p></div>'+
 LV.map(function(v,L){var n=ladsOf(L).length,d=doneN(L);
  return '<button class="card tap qllv" data-ql="lv" data-l="'+L+'"><span class="chip" style="background:'+v.col+';color:'+v.ink+'">'+ar(L+1)+'</span>'+
  '<span style="flex:1"><b style="font-size:18px">'+v.n+'</b><div class="mut">'+v.d+'</div><div class="mut" style="margin-top:2px">'+ar(d)+' من '+ar(n)+' صور</div></span></button>'}).join('')+
 '</main>'}
function nextLad(L){var a=ladsOf(L);for(var i=0;i<a.length;i++)if(!LD().done[a[i].id])return a[i];return null}
function vLadPlay(id){
 var l=LAD.filter(function(x){return x.id===id})[0];if(!l)return vLadHome();
 var v=LV[l.L],k=ST.id===id?ST.k:0;if(ST.id!==id){ST={id:id,k:0,fin:false};k=0}
 var words=l.s[k],prev=k?l.s[k-1].length:0;
 var chips=words.map(function(w,i){return '<span class="qlch '+(i<prev?'old':'new')+'">'+w+'</span>'}).join('');
 var dots=l.s.map(function(_,i){return '<i class="qldot '+(i<k?'on':i===k?'now':'')+'"></i>'}).join('');
 var last=k===l.s.length-1;
 return head('كَبِّرِ الجُملَة',v.n,'#/lad')+
 '<main class="fade"><div class="card" style="text-align:center"><div class="qlrow">'+dots+'</div>'+
 '<span class="qlcnt">'+(words.length===1?'كَلِمَة واحِدَة':words.length===2?'كَلِمَتان':ar(words.length)+' كَلِمات')+'</span>'+
 '<div class="qlart" style="background:'+v.col+'">'+ic(l.p)+'</div>'+
 '<div class="qlw">'+chips+'</div>'+
 '<button class="say" style="margin:0 auto" data-ql="hear">'+ic('speaker')+'</button>'+
 '<p class="mut" style="margin:10px 0 12px">اِسمَع ثُمَّ رَدِّد مَعَ الكَبير</p>'+
 '<button class="btn" data-ql="said">'+(last?'قُلتُها كامِلَة':'قُلتُها')+'</button></div></main>'}
function vLadDone(id){
 var l=LAD.filter(function(x){return x.id===id})[0];var nx=nextLad(l.L);
 return head('كَبِّرِ الجُملَة','أَحسَنت','#/lad')+
 '<main class="fade"><div class="card" style="text-align:center"><div style="display:flex;justify-content:center;margin-bottom:6px">'+ic('star')+'</div>'+
 '<h2 style="margin:0 0 8px">أَحسَنتَ!</h2><div class="qlw">'+l.s[l.s.length-1].map(function(w){return '<span class="qlch old">'+w+'</span>'}).join('')+'</div>'+
 '<p class="mut" style="margin:6px 0 12px">بَدَأتَ بِكَلِمَة وَوَصَلتَ إِلى جُملَة كامِلَة.</p>'+
 (nx?'<button class="btn" data-ql="next" data-id="'+nx.id+'">الصّورَةُ التّالِيَة</button>':
  '<p class="done" style="margin-bottom:10px">أَنهَيتَ كُلَّ صُوَرِ '+LV[l.L].n+'</p><button class="btn" data-ql="again" data-l="'+l.L+'">أَلعَبُ مِن جَديد</button>')+
 '<button class="btn light" style="margin-top:8px" data-go="#/lad">المُستَويات</button></div></main>'}

/* ---------- routing hooks (wrap the already-wrapped views) ---------- */
var _vHome=vHome;
vHome=function(){var r=route();
 if(r==='lad')return vLadHome();
 if(r.indexOf('lad/play/')===0){var id=r.split('/')[2];return ST.fin&&ST.id===id?vLadDone(id):vLadPlay(id)}
 return _vHome()};
var _navHtml=navHtml;
navHtml=function(){var h=_navHtml();
 if(route().indexOf('lad')===0)h=h.replace('<a href="#/par" class="on">','<a href="#/par" class="">').replace('<a href="#/ex" class="','<a href="#/ex" class="on ');
 return h};
var _vEx=vEx;
vEx=function(){var h=_vEx();var j=h.lastIndexOf('</div></main>');
 if(j<0)return h;
 return h.slice(0,j)+'<button class="tile" data-go="#/lad"><span class="art" style="background:#DDF2EE">'+GROW+'</span><b>كَبِّرِ الجُملَة</b><small class="mut" style="display:block;margin-top:4px">كَلِمَة ثُمَّ جُملَة</small></button>'+h.slice(j)};

/* ---------- clicks ---------- */
document.addEventListener('click',function(e){
 var t=e.target.closest('[data-ql]');if(!t)return;
 var a=t.dataset.ql,l;
 function cur(){return LAD.filter(function(x){return x.id===ST.id})[0]}
 if(a==='lv'){var n=nextLad(+t.dataset.l)||ladsOf(+t.dataset.l)[0];ST={id:n.id,k:0,fin:false};go('#/lad/play/'+n.id);render();setTimeout(function(){var c=cur();if(c)playStep(c,0)},300);return}
 if(a==='hear'){l=cur();if(l)playStep(l,ST.k);return}
 if(a==='said'){l=cur();if(!l)return;
  if(ST.k<l.s.length-1){ST.k++;render();setTimeout(function(){playStep(l,ST.k)},250)}
  else{ST.fin=true;if(!LD().done[l.id]){LD().done[l.id]=1;S.stars++}save();render()}
  return}
 if(a==='next'){var id=t.dataset.id;ST={id:id,k:0,fin:false};go('#/lad/play/'+id);render();setTimeout(function(){var c=cur();if(c)playStep(c,0)},300);return}
 if(a==='again'){var L=+t.dataset.l;ladsOf(L).forEach(function(x){delete LD().done[x.id]});save();var f=ladsOf(L)[0];ST={id:f.id,k:0,fin:false};go('#/lad/play/'+f.id);render();return}
});
})();
