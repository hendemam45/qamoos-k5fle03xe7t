/* Qamoos add-on: six value features. Loaded after the inline app script (shares its globals). */
(function(){
'use strict';
if(window.__qfx)return;window.__qfx=1;

/* ---------- helpers ---------- */
S.days=S.days||{};S.stk=S.stk||{};
function qday(){return new Date().toISOString().slice(0,10)}
function qroll(){var d=qday();
 if(S.qd!==d){
  if(S.qd){S.days[S.qd]=(S.stars-(S.qs0||0));
   var y=new Date();y.setDate(y.getDate()-1);var yd=y.toISOString().slice(0,10);
   var yn=S.days[yd]||0;
   S.streak=yn>=5?(S.streak||0)+1:0;}
  S.qd=d;S.qs0=S.stars;save();}}
function qtoday(){return Math.max(0,S.stars-(S.qs0||0))}
function qmet(){return qtoday()>=5}
function allW(){var r=[];CATS.forEach(function(c){c.w.forEach(function(w){r.push({w:w,c:c})})});return r}
function wById(id){var f=null;CATS.forEach(function(c){c.w.forEach(function(w){if(w.id===id)f={w:w,c:c}})});return f}
function firstLet(s){return String(s).replace(/[ً-ْٰ]/g,'').trim().charAt(0)}
function dialText(w){return S.dialect==='eg'?w.eg:S.dialect==='gu'?w.gu:w.ar}

/* ---------- styles ---------- */
var st=document.createElement('style');st.textContent=
'.qov{position:fixed;inset:0;background:rgba(60,40,20,.45);display:grid;place-items:center;z-index:60;padding:20px}'+
'.qovc{background:#fffdf8;border-radius:26px;padding:26px 20px;max-width:330px;width:100%;text-align:center;box-shadow:0 18px 40px rgba(0,0,0,.25);animation:qpop .35s ease}'+
'@keyframes qpop{from{transform:scale(.7);opacity:0}to{transform:scale(1);opacity:1}}'+
'.qburst{position:relative;width:120px;height:120px;margin:0 auto 8px;display:grid;place-items:center}'+
'.qdot{position:absolute;width:10px;height:10px;border-radius:50%;animation:qfly 1.1s ease-out infinite}'+
'@keyframes qfly{0%{transform:translate(0,0) scale(.4);opacity:1}80%{opacity:1}100%{transform:translate(var(--dx),var(--dy)) scale(1);opacity:0}}'+
'.qring{display:flex;align-items:center;gap:12px}'+
'.qrecb{display:flex;gap:8px;justify-content:center;margin-top:8px}'+
'.qstk{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:10px}'+
'.qstki{border-radius:18px;padding:10px 4px;text-align:center;background:#F6F1E6}'+
'.qstki.lock{opacity:.45;filter:grayscale(1)}'+
'.qstki b{display:block;margin-top:4px;font-size:13px}'+
'.qrecitem{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 0;border-bottom:1px solid #F2ECDF}'+
'.qwotd{display:flex;align-items:center;gap:14px}'+
'.qltr{font-size:30px;font-weight:900;width:64px;height:64px;border-radius:18px;border:2px solid #E6DCC8;background:#fff;display:grid;place-items:center}'+
'.qltr.right{background:#E4F5E9;border-color:#3FA66A;color:#23794A}'+
'.qltr.wrong{background:#FBE7E3;border-color:#D2523F;color:#B03A28}'+
'.qart img{width:78%;height:78%;object-fit:contain}'+
'.qstki img{width:46px;height:46px;object-fit:contain}'+
'.qburst img{width:76px;height:76px}';
document.head.appendChild(st);

/* ---------- overlay ---------- */
function ov(html){var d=document.createElement('div');d.className='qov';d.id='qov';d.innerHTML='<div class="qovc">'+html+'</div>';document.body.appendChild(d)}
function closeOv(){var d=document.getElementById('qov');if(d)d.remove()}
function burst(){var cols=['#f2c14e','#e8935a','#3f8f6f','#c7746a','#8a7aa6','#6fb7e9'];var d='';for(var i=0;i<12;i++){var a=i/12*Math.PI*2,r=64+(i%3)*14;d+='<i class="qdot" style="background:'+cols[i%6]+';--dx:'+Math.round(Math.cos(a)*r)+'px;--dy:'+Math.round(Math.sin(a)*r*.8)+'px;animation-delay:'+(i%4)*.12+'s"></i>'}
 return '<div class="qburst">'+d+ic('star')+'</div>'}

/* ---------- 3) sticker album: celebration when a category completes ---------- */
function checkStk(){CATS.forEach(function(c){
 if(c.w.every(function(w){return S.done['w'+w.id]})&&!S.stk[c.id]){S.stk[c.id]=1;save();
  setTimeout(function(){ov(burst()+'<h2 style="margin:0 0 6px">مِلصَقٌ جَديد!</h2><p class="mut" style="margin:0 0 14px">أَكمَلَ قِسمَ «'+c.ar+'» كُلَّه</p><button class="btn" data-qx="close">أُكمل</button>')},600)}})}

/* ---------- 5) daily goal ring + streak ---------- */
function ring(){var n=Math.min(5,qtoday()),C=2*Math.PI*26;
 return '<div class="qring"><svg width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="32" r="26" fill="none" stroke="#F1EADA" stroke-width="8"/>'+
 '<circle cx="32" cy="32" r="26" fill="none" stroke="url(#qrg)" stroke-width="8" stroke-linecap="round" stroke-dasharray="'+C+'" stroke-dashoffset="'+(C*(1-n/5))+'" transform="rotate(-90 32 32)"/>'+
 '<defs><linearGradient id="qrg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3FA66A"/><stop offset="1" stop-color="#7CCB96"/></linearGradient></defs>'+
 '<text x="32" y="37" text-anchor="middle" font-size="16" font-weight="900" fill="#23794A">'+ar(n)+'/'+ar(5)+'</text></svg>'+
 '<div><div class="b2">هَدَفُ اليَوم</div><div class="mut">'+(qmet()?'أَنجَزتَ الهَدَف! ':'بَقي '+ar(5-qtoday())+' من ٥')+'</div>'+
 '<div class="mut">الأَيّام المُتَتالِية: '+ar((S.streak||0)+(qmet()?1:0))+'</div></div></div>'}

/* ---------- 2) word of the day ---------- */
function wotd(){var all=allW();var doy=Math.floor((Date.now()-new Date(new Date().getFullYear(),0,0))/864e5);var it=all[doy%all.length];
 return '<div class="card"><div class="b2" style="margin-bottom:8px">كَلِمَةُ اليَوم</div><div class="qwotd">'+
 '<span class="art" style="background:'+it.c.col+';width:76px;height:76px;border-radius:22px;display:grid;place-items:center;flex:none">'+ic(it.w.p)+'</span>'+
 '<div style="flex:1"><div style="font-size:24px;font-weight:900">'+it.w.ar+'</div><div class="mut">مِن قِسمِ '+it.c.ar+'</div></div>'+
 '<button class="say" aria-label="استمع" data-say="'+esc(dialText(it.w))+'">'+ic('speaker')+'</button></div>'+
 '<button class="btn light" style="margin-top:10px" data-go="#/word/'+it.c.id+'">أَتَعَلَّمُها</button></div>'}

/* ---------- wrap home ---------- */
var _vHome=vHome;
vHome=function(){qroll();
 if(route()==='cword')return vCword();
 var h=_vHome();
 var ins=wotd()+'<div class="card" style="margin-bottom:8px">'+ring()+'</div>';
 var j=h.indexOf('<div class="grid2">');
 if(j<0){j=h.lastIndexOf('</main>');return h.slice(0,j)+ins+h.slice(j)}
 checkStk();
 return h.slice(0,j)+ins+h.slice(j)};
var _navHtml=navHtml;
navHtml=function(){var h=_navHtml();
 if(route()==='cword')h=h.replace('<a href="#/par" class="on">','<a href="#/par" class="">').replace('<a href="#/ex" class="','<a href="#/ex" class="on ');
 return h};

/* ---------- 1) record-the-word loop ---------- */
var RKEY='qamoos_rec';
function recs(){try{return JSON.parse(localStorage.getItem(RKEY)||'{}')}catch(e){return {}}}
function saveRecs(r){try{localStorage.setItem(RKEY,JSON.stringify(r));return true}catch(e){return false}}
var REC=null,MR=null,CH=[];
function recBtn(w){return '<button class="btn light" data-qx="rec" data-id="'+w.id+'" style="margin-top:8px">قَلِّد ثُمَّ قارِن</button>'}
var _vWords=vWords;
vWords=function(cid){var h=_vWords(cid);
 return h.replace(/<button class="btn light" data-word="(w\d+)">/g,function(m,id){return recBtn({id:id})+m})};
function recModal(id){var it=wById(id);if(!it)return;var w=it.w;
 if(!S.micOK){ov('<h2 style="margin:0 0 8px">تَسجيلُ صَوتِ الطِّفل</h2><p class="mut" style="margin:0 0 8px">يُمكِنُ للطِّفل تَسجيلُ صَوتِه وهُوَ يَقولُ الكَلِمَة، ثُمَّ يَسمَعُه مَعَ النَّموذَج.</p><p class="mut" style="margin:0 0 14px">التَّسجيلُ يَبقى على الجِهازِ فَقَط ولا يُرسَل. لِتَفعيلِهِ، افعَلهُ مِن صَفحَةِ الأَهل.</p><button class="btn" data-qx="close">حَسَنًا</button>');return}
 var has=recs()[id];
 ov('<h2 style="margin:0 0 4px">'+w.ar+'</h2><p class="mut" style="margin:0 0 12px">قُلِ الكَلِمَة وسَجِّل صَوتَك، ثُمَّ اسمَع وَقارِن</p>'+
 '<div class="qrecb"><button class="btn" data-qx="rr" data-id="'+id+'">'+(has?'أَعِدِ التَّسجيل':'سَجِّل صَوتَك')+'</button>'+
 (has?'<button class="btn light" data-qx="rp" data-id="'+id+'">اِسمَع صَوتَك</button>':'')+'</div>'+
 '<div class="qrecb"><button class="btn light" data-qx="rm" data-id="'+id+'">اِسمَعِ النَّموذَج</button></div>'+
 '<div id="qst" class="mut" style="margin-top:8px"></div>'+
 '<div class="qrecb"><button class="btn light" data-qx="close">إغلاق</button></div>')}
function stopRec(){if(MR&&MR.state!=='inactive')MR.stop()}
function startRec(id){var s=document.getElementById('qst');
 navigator.mediaDevices.getUserMedia({audio:true}).then(function(stm){
  CH=[];MR=new MediaRecorder(stm);
  MR.ondataavailable=function(e){if(e.data.size)CH.push(e.data)};
  MR.onstop=function(){stm.getTracks().forEach(function(t){t.stop()});
   var b=new Blob(CH,{type:MR.mimeType||'audio/webm'});var fr=new FileReader();
   fr.onload=function(){var r=recs();r[id]=fr.result;var ok=saveRecs(r);if(!ok){delete r[id];ov('<h2 style="margin:0 0 8px">المساحة لا تكفي</h2><p class="mut" style="margin:0 0 12px">لم يُحفَظ التسجيل الجديد. امسحي تسجيلًا قديمًا من ألبوم التسجيلات ثم أعيدي المحاولة.</p><div class="qrecb"><button class="btn" data-qx="close">حسنًا</button></div>');return}closeOv();recModal(id)};
   fr.readAsDataURL(b)};
  MR.start();if(s)s.textContent='يُسجَّل الآن… قُلِ الكَلِمَة';
  setTimeout(function(){stopRec();if(s)s.textContent='تَمَّ الحِفظ'},3000);
  setTimeout(function(){if(MR&&MR.state!=='inactive'){stopRec()}},3000);
 }).catch(function(e){if(s)s.textContent='تَعَذَّر الوُصولُ إلى الميكروفون على هذا الجِهاز.'})}

/* ---------- 4) complete-the-word game ---------- */
var CW=null;
function cwItem(){var all=allW();return all[(S.cw||0)%all.length]}
function cwOpts(){var it=cwItem();var cor=firstLet(it.w.ar);
 if(!CW||CW.id!==it.w.id){var pool=[];allW().forEach(function(x){var l=firstLet(x.w.ar);if(l!==cor&&pool.indexOf(l)<0)pool.push(l)});
  pool.sort(function(a,b){return (a.charCodeAt(0)*7+it.w.id.length*3)%5-(b.charCodeAt(0)*7+it.w.id.length*3)%5});
  CW={id:it.w.id,opts:[cor,pool[0],pool[1]].sort(function(a,b){return (a.charCodeAt(0)+cor.charCodeAt(0))%3-(b.charCodeAt(0)+cor.charCodeAt(0))%3}),pick:null};}
 return CW}
function vCword(){var all=allW();
 if((S.cw||0)>=all.length){return head('أَكمِلِ الكَلِمَة','اِختَرِ الحَرفَ النّاقِص','#/ex')+
  '<main class="fade"><div class="card" style="text-align:center"><div style="display:flex;justify-content:center;margin-bottom:8px">'+ic('star')+'</div>'+
  '<h2 style="margin:0 0 6px">أَنهَيتَ اللُّعبَة!</h2><p class="mut">أَكمَلتَ كُلَّ الكَلِماتِ الواحِدة والعِشرين</p>'+
  '<button class="btn" data-qx="cwagain">اِلعَب مِن جَديد</button></div></main>'}
 var it=cwItem(),o=cwOpts();
 return head('أَكمِلِ الكَلِمَة','اِختَرِ الحَرفَ النّاقِص','#/ex')+
 '<main class="fade"><div class="card" style="text-align:center">'+
 '<div class="mut" style="text-align:start">كَلِمَة '+ar((S.cw||0)+1)+' مِن '+ar(all.length)+'</div>'+
 '<div class="art qart" style="width:130px;height:130px;margin:10px auto;border-radius:28px;background:'+it.c.col+';display:grid;place-items:center">'+ic(it.w.p)+'</div>'+
 '<div class="b2" style="font-size:19px;margin-bottom:4px">ما أوَّلُ حَرفٍ في هٰذِهِ الكَلِمَة؟</div>'+
 '<div style="display:flex;gap:10px;justify-content:center;margin-top:10px">'+o.opts.map(function(l){
   var cls='qltr';if(o.pick){if(l===firstLet(it.w.ar))cls+=' right';else if(l===o.pick)cls+=' wrong'}
   return '<button class="'+cls+'" data-qx="cwpick" data-l="'+l+'">'+l+'</button>'}).join('')+'</div>'+
 (o.pick?(o.pick===firstLet(it.w.ar)?'<div class="done" style="margin-top:12px">أَحسَنت! '+it.w.ar+'</div><button class="btn" style="margin-top:10px" data-qx="cwnext">التّالي</button>':'<div style="color:#D2523F;font-weight:800;margin-top:12px">حاوِل مَرَّةً أُخرى</div>'):'')+
 '</div></main>'}

/* ---------- wrap exercises: add the game tile ---------- */
var _vEx=vEx;
vEx=function(){var h=_vEx();var j=h.lastIndexOf('</div></main>');
 if(j<0)return h;
 return h.slice(0,j)+'<button class="tile" data-go="#/cword"><span class="art" style="background:#FDE3E8">'+ic('pencil')+'</span><b>أَكمِلِ الكَلِمَة</b><small class="mut" style="display:block;margin-top:4px">اِختَرِ الحَرفَ النّاقِص</small></button></div></main>'};

/* ---------- wrap achievements: sticker album + recordings album ---------- */
var _vAch=vAch;
vAch=function(){qroll();var h=_vAch();
 var alb='<div class="card"><div class="b2">أَلبومُ المِلصَقات</div><div class="qstk">'+CATS.map(function(c){
  var got=c.w.every(function(w){return S.done['w'+w.id]});
  return '<div class="qstki'+(got?'':' lock')+'">'+ic(c.w[0].p)+'<b>'+c.ar+'</b></div>'}).join('')+'</div></div>';
 var r=recs();var ids=Object.keys(r);
 var recAlb='<div class="card"><div class="row" style="justify-content:space-between"><div class="b2">تَسجيلاتي</div><span class="mut">'+ar(ids.length)+'</span></div>'+
 (ids.length?ids.map(function(id){var it=wById(id);if(!it)return '';return '<div class="qrecitem"><b>'+it.w.ar+'</b><span style="display:flex;gap:6px"><button class="btn light" style="padding:8px 14px" data-qx="rp" data-id="'+id+'">اِسمَع</button><button class="btn light" style="padding:8px 14px" data-qx="rdel" data-id="'+id+'">حَذف</button></span></div>'}).join(''):'<p class="mut" style="margin-top:6px">لا تَسجيلات بَعد. افعَل تَسجيلَ الصَّوتِ مِن صَفحَةِ الأَهل، ثُمَّ قَلِّدِ الكَلِمات.</p>')+'</div>';
 var j=h.lastIndexOf('</main>');
 return h.slice(0,j)+alb+recAlb+h.slice(j)};

/* ---------- 6) parents page: mic toggle + WhatsApp weekly summary ---------- */
function qSummary(){var tot=CATS.reduce(function(a,c){return a+c.w.length},0);
 var got=Object.keys(S.done).length;
 var days=0;for(var i=0;i<7;i++){var d=new Date();d.setDate(d.getDate()-i);if(S.days[d.toISOString().slice(0,10)]>0)days++}
 if(qtoday()>0)days=Math.max(days,1);
 return 'تقرير «قاموس طفلي»: '+(S.name||'الطفل')+'\nالكلمات المتعلمة: '+ar(got)+' من '+ar(tot)+'\nالنجوم: '+ar(S.stars)+'\nأيام النشاط هذا الأسبوع: '+ar(days)+' من ٧\nالأيام المتتالية: '+ar((S.streak||0)+(qmet()?1:0))+'\nاستشيري طبيب التخاطب عند أي قلق.'}
var _vPar=vPar;
vPar=function(){qroll();var h=_vPar();
 var card='<div class="card"><div class="b2">تَسجيلُ صَوتِ الطِّفل</div><p class="mut" style="margin-top:4px">لِيُقَلِّدَ الطِّفلُ الكَلِمَة وَيَسمَعَ صَوتَهُ مَعَ النَّموذَج. التَّسجيلُ يُحفَظُ على الجِهازِ فَقَط ولا يُرسَل.</p>'+
 '<div class="seg" style="margin-top:10px"><button data-qx="mic" class="'+(S.micOK?'on':'')+'">'+(S.micOK?'مَسموح':'غَير مَسموح')+'</button></div></div>'+
 '<div class="card"><div class="b2">مُشارَكَةُ تَقريرِ الأُسبوع</div><p class="mut" style="margin-top:4px">مُلَخَّصٌ جاهِزٌ لِلإرسالِ عَبرَ واتساب لِلأَهلِ أَو لِمُتابَعَةِ التَّقَدُّم.</p>'+
 '<button class="btn light" style="margin-top:10px" data-qx="wago">مُشارَكَة عَبرَ واتساب</button>'+
 '<a id="qwal" href="https://wa.me/?text='+encodeURIComponent(qSummary())+'" target="_blank" rel="noopener" style="display:none">w</a></div>';
 return h.replace('<div class="card"><div class="b2">إعداد ومراجعة',card+'<div class="card"><div class="b2">إعداد ومراجعة')};

/* ---------- events ---------- */
document.addEventListener('click',function(e){
 var t=e.target.closest('[data-qx]');if(!t)return;
 var a=t.dataset.qx,id=t.dataset.id;
 if(a==='close'){closeOv();return}
 if(a==='rec'){recModal(id);return}
 if(a==='rr'){startRec(id);return}
 if(a==='rm'){var it=wById(id);if(it)say(dialText(it.w));return}
 if(a==='rp'){var r=recs()[id];if(r){try{new Audio(r).play()}catch(e){}}return}
 if(a==='rdel'){var rr=recs();delete rr[id];saveRecs(rr);render();return}
 if(a==='mic'){S.micOK=!S.micOK;save();render();return}
 if(a==='wago'){var l=document.getElementById('qwal');if(l)l.click();return}
 if(a==='cwpick'){var o=cwOpts();if(o.pick)return;var it=cwItem();o.pick=t.dataset.l;
  if(o.pick===firstLet(it.w.ar)){S.stars++;save();render()}
  else{render();setTimeout(function(){if(CW){CW.pick=null;render()}},800)}
  return}
 if(a==='cwnext'){S.cw=(S.cw||0)+1;CW=null;save();render();return}
 if(a==='cwagain'){S.cw=0;CW=null;save();render();return}
});
qroll();
render();
})();

;(function(){try{var s=document.createElement('script');s.src='care.js?v=1';document.body.appendChild(s)}catch(e){}})();

/* ==== replacement audio for the original clips (qc7 parts) ==== */
var C7={"qm_ar_w001":[0,10221],"qm_ar_w002":[10221,9645],"qm_ar_w003":[19866,7725],"qm_ar_w004":[27591,5997],"qm_ar_w005":[33588,9069],"qm_ar_w006":[42657,16173],"qm_ar_w007":[58830,7725],"qm_ar_w008":[66555,6957],"qm_ar_w009":[73512,6957],"qm_ar_w010":[80469,8109],"qm_ar_w011":[88578,7149],"qm_ar_w012":[95727,11565],"qm_ar_w013":[107292,14829],"qm_ar_w014":[122121,7725],"qm_ar_w015":[129846,7149],"qm_ar_w016":[136995,10029],"qm_ar_w017":[147024,10413],"qm_ar_w018":[157437,11181],"qm_ar_w019":[168618,9837],"qm_ar_w020":[178455,8301],"qm_ar_w021":[186756,8109],"qm_ar_s001":[194865,15213],"qm_ar_s002":[210078,10797],"qm_ar_s003":[220875,13485],"qm_ar_s004":[234360,13293],"qm_ar_s005":[247653,10797],"qm_ar_s006":[258450,17325],"qm_ar_s007":[275775,11181],"qm_ar_s008":[286956,15597],"qm_ar_u001":[302553,12909],"qm_ar_u002":[315462,10605],"qm_ar_u003":[326067,18477],"qm_ar_u004":[344544,9261],"qm_ar_u005":[353805,13677],"qm_ar_u006":[367482,23661],"qm_ar_u007":[391143,17517],"qm_ar_u008":[408660,13101],"qm_ar_st01":[421761,28845],"qm_ar_tt01":[450606,20013],"qm_ar_st02":[470619,23277],"qm_ar_tt02":[493896,7917],"qm_ar_st03":[501813,20013],"qm_ar_tt03":[521826,11373],"qm_ar_st04":[533199,18093],"qm_ar_tt04":[551292,9837],"qm_ar_st05":[561129,23469],"qm_ar_tt05":[584598,9837],"qm_ar_ui01":[594435,9453],"qm_ar_ui02":[603888,9261],"qm_ar_ui03":[613149,8301],"qm_ar_ui04":[621450,10413],"qm_ar_ui05":[631863,8301],"qm_ar_ui06":[640164,16557],"qm_ar_ui07":[656721,10989],"qm_ar_ui08":[667710,15213],"qm_ar_ui09":[682923,10221],"qm_ar_ui10":[693144,9069],"qm_ar_ui11":[702213,11373],"qm_ar_ui12":[713586,23085],"qm_ar_ui13":[736671,13101],"qm_ar_ui14":[749772,13101],"qm_eg_w001":[762873,9837],"qm_eg_w002":[772710,10221],"qm_eg_w003":[782931,8685],"qm_eg_w004":[791616,9261],"qm_eg_w005":[800877,9837],"qm_eg_w006":[810714,14253],"qm_eg_w007":[824967,7533],"qm_eg_w008":[832500,6381],"qm_eg_w009":[838881,5613],"qm_eg_w010":[844494,9837],"qm_eg_w011":[854331,8301],"qm_eg_w012":[862632,10029],"qm_eg_w013":[872661,9261],"qm_eg_w014":[881922,10029],"qm_eg_w015":[891951,10413],"qm_eg_w016":[902364,7149],"qm_eg_w017":[909513,7725],"qm_eg_w018":[917238,9069],"qm_eg_w019":[926307,8109],"qm_eg_w020":[934416,7149],"qm_eg_w021":[941565,6189],"qm_gu_w001":[947754,11181],"qm_gu_w002":[958935,9453],"qm_gu_w003":[968388,9645],"qm_gu_w004":[978033,10605],"qm_gu_w005":[988638,8493],"qm_gu_w006":[997131,9261],"qm_gu_w007":[1006392,7341],"qm_gu_w008":[1013733,6189],"qm_gu_w009":[1019922,6957],"qm_gu_w010":[1026879,6573],"qm_gu_w011":[1033452,8877],"qm_gu_w012":[1042329,10413],"qm_gu_w013":[1052742,10029],"qm_gu_w014":[1062771,11949],"qm_gu_w015":[1074720,8109],"qm_gu_w016":[1082829,10413],"qm_gu_w017":[1093242,9069],"qm_gu_w018":[1102311,8685],"qm_gu_w019":[1110996,7917],"qm_gu_w020":[1118913,8109],"qm_gu_w021":[1127022,6765]},BUF7=null,LOAD7=false,PEND7=null;
function fetch7(next){if(LOAD7){PEND7=next;return}LOAD7=true;
Promise.all(["qc7a.txt", "qc7b.txt", "qc7c.txt", "qc7d.txt", "qc7e.txt", "qc7f.txt"].map(function(f){return fetch(f,{cache:'force-cache'}).then(function(r){return r.text()})})).then(function(ps){var b=ps.join('').replace(/\s+/g,''),s=atob(b),u=new Uint8Array(s.length);for(var i=0;i<s.length;i++)u[i]=s.charCodeAt(i);BUF7=u;}).catch(function(){}).then(function(){LOAD7=false;var p=PEND7;PEND7=null;if(p)p();else if(next)next();});}
(function(){var _b=blobURL;blobURL=function(id,cb){var c=C7[id];if(!c)return _b(id,cb);
if(!BUF7){fetch7(function(){blobURL(id,cb)});return;}
try{var u=URL.createObjectURL(new Blob([BUF7.slice(c[0],c[0]+c[1])],{type:'audio/mpeg'}));URLS[id]=u;cb(u);}catch(e){cb(null);}};})();
