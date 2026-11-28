(function(){
"use strict";
var KEY=(window.SITE&&window.SITE.demo)?"squh_ot_training_demo":"squh_ot_training_v2";
var S=window.SITE, M=window.MODULES, SRC=window.SRC;
var app=document.getElementById("app");

/* ================= helpers ================= */
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function nl(s){return esc(s).replace(/\n/g,"<br>")}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function pct(a,b){return b?Math.round(a/b*100):0}
function today(){var d=new Date();return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)}
function fmtDate(iso){return new Date(iso).toLocaleDateString("en-GB",{day:"2-digit",month:"long",year:"numeric"})}
function hash(str){var h=0;for(var i=0;i<str.length;i++){h=(h*31+str.charCodeAt(i))>>>0}return h.toString(36).toUpperCase().padStart(6,"0").slice(-6)}
function byId(id){return M.filter(function(m){return m.id===id})[0]}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY));if(s&&s.mods)return s}catch(e){}return {name:"",staffId:"",mods:{},exams:{policy:null,wi:null},xp:0,days:[],gp:{}}}
var st=load(); if(!st.exams){st.exams={policy:null,wi:null}; if(st.exam){st.exams.wi=st.exam;} } delete st.exam; if(!st.days)st.days=[]; if(!st.gp)st.gp={}; if(!st.xp)st.xp=0;
function save(){try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}}
function ms(id){return st.mods[id]||(st.mods[id]={seen:{},checks:{},best:0,passed:false,attempts:0})}
function learned(m){if(S.demo)return true;var n=window.Lessons.of(m).length,s=ms(m.id).seen,c=0;for(var k in s)if(s[k])c++;return c>=n}
function passedCount(){return M.filter(function(m){return ms(m.id).passed}).length}
function allPassed(){return M.length>0&&passedCount()===M.length}
function toast(msg){var t=document.getElementById("toast");t.textContent=msg;t.className="toast show";clearTimeout(toast.t);toast.t=setTimeout(function(){t.className="toast"},2200)}
function addXP(n,why,key){ if(key){ if(st.gp[key])return; st.gp[key]=1 } st.xp+=n; save(); toast("+"+n+" XP · "+why) }
function touchDay(){var t=today();if(st.days.indexOf(t)<0){st.days.push(t);st.days=st.days.slice(-60);save()}}
function streak(){var s=0,d=new Date();for(;;){var k=d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);if(st.days.indexOf(k)>=0){s++;d.setDate(d.getDate()-1)}else if(s===0){d.setDate(d.getDate()-1);var k2=d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);if(st.days.indexOf(k2)>=0)continue;break}else break}return s}
function level(){var xp=st.xp;return Math.floor(xp/100)+1}

/* ================= document data helpers ================= */
function rowsOf(m){ // all rows with resolved rationale
  var out=[],d=SRC[m.id];
  d.sections.forEach(function(s){ if(s.type!=="procedure")return;
    s.groups.forEach(function(g,gi){var prev="";
      g.rows.forEach(function(r){ var why=r.r==="="?"":r.r; if(r.r&&r.r!=="=")prev=r.r;
        out.push({row:r,g:g,gi:gi,why:why,ref:r.n}); }); }); });
  return out;
}
function whyQuestions(m){
  if(m._why)return m._why;
  var rs=rowsOf(m).filter(function(x){return x.why&&x.why.length>12&&!x.row.noGame});
  var cnt={};rs.forEach(function(x){cnt[x.why]=(cnt[x.why]||0)+1});
  var ok=rs.filter(function(x){return cnt[x.why]===1});
  var pool=ok.map(function(x){return x.why});
  m._why=ok.map(function(x){
    var dis=shuffle(pool.filter(function(p){return p!==x.why})).slice(0,3);
    var p=x.row.p.length>170?x.row.p.slice(0,167)+"…":x.row.p;
    return {q:"Why is this step done?  “"+p+"”",o:[x.why].concat(dis),a:0,why:"The document gives this reason: "+x.why,_g:x.g.title};
  }).filter(function(q){return q.o.length>=3});
  return m._why;
}
function miniCheck(m,L){
  var d=SRC[m.id];
  if(L.kind==="group"){
    var qs=whyQuestions(m).filter(function(q){return q._g===L.full});
    if(qs.length)return shuffle(qs)[0];
  }
  if(L.kind==="list"){var s=d.sections[L.si];if(s.check)return s.check}
  return null;
}

/* ================= tracks ================= */
var TRACKS={
  policy:{key:"policy",title:"Must Know Policies",short:"Policies",desc:"Hospital and department policies every theatre nurse and technician must know. Study each policy, pass its quiz, then sit the Policies final exam.",cert:"Must Know Policies",pre:"PL"},
  wi:{key:"wi",title:"OT Work Instructions",short:"Work Instructions",desc:"Step-by-step theatre work instructions with the reason behind every step. Study each instruction, pass its quiz, then sit the Work Instructions final exam.",cert:"OT Work Instructions",pre:"WI"}
};
function modsOf(t){return M.filter(function(m){return m.section===t})}
function trackPassed(t){var l=modsOf(t);if(S.demo)return l.length>0;return l.length>0&&l.every(function(m){return ms(m.id).passed})}
function trackCount(t){return modsOf(t).filter(function(m){return ms(m.id).passed}).length}
function exOf(t){return st.exams[t]}
function exPassed(t){return !!(st.exams[t]&&st.exams[t].passed)}
function refreshDue(t){var e=st.exams[t];if(!(e&&e.passed&&e.date))return false;var d=new Date(e.date);d.setMonth(d.getMonth()+S.refreshMonths);return d<new Date()}
function trackProgress(t){var l=modsOf(t),tot=0,seen=0;l.forEach(function(m){var n=window.Lessons.of(m).length;tot+=n;for(var k in ms(m.id).seen)if(ms(m.id).seen[k])seen++});return {pct:l.length?pct(seen,tot):0,tot:tot,seen:seen}}
function anyPassed(){return passedCount()>0}

/* ================= chrome ================= */
function renderChrome(){
  var w=document.getElementById("who");
  w.innerHTML=st.name?('<a href="#/profile" class="user"><span class="av">'+esc(st.name.charAt(0).toUpperCase())+'</span><span><b>'+esc(st.name)+'</b><small>ID '+esc(st.staffId)+'</small></span></a>'):'<a href="#/profile" class="btn sm light">Enter your details</a>';
  document.getElementById("foot").innerHTML=esc(S.credit)+' · <a href="#" id="reset">Reset my progress on this device</a>';
  document.getElementById("reset").onclick=function(e){e.preventDefault();if(confirm("Delete all progress and details saved on this device?")){localStorage.removeItem(KEY);st=load();location.hash="#/";route()}};
  var h=location.hash||"#/";
  var act="home"; if(h.indexOf("#/t/policy")===0||/^#\/m\/.*/.test(h)&&curTrack()==="policy"||h.indexOf("#/exam/policy")===0||h.indexOf("#/cert/policy")===0)act="policy";
  else if(h.indexOf("#/t/wi")===0||/^#\/m\/.*/.test(h)&&curTrack()==="wi"||h.indexOf("#/exam/wi")===0||h.indexOf("#/cert/wi")===0)act="wi";
  else if(h.indexOf("#/search")===0||h.indexOf("#/ask")===0)act="search";
  document.querySelectorAll(".nav a[data-n]").forEach(function(a){a.classList.toggle("on",a.dataset.n===act)});
  document.getElementById("fab").style.display=(h.indexOf("#/search")===0||h.indexOf("#/ask")===0)?"none":"";
}
function curTrack(){var p=(location.hash||"").split("/");var m=byId(p[2]);return m?m.section:""}

/* ================= home ================= */
var BADGES=[
  {id:"first",ico:"🌱",t:"First lesson",d:"Finish any lesson",f:function(){return M.some(function(m){return Object.keys(ms(m.id).seen).length>0})}},
  {id:"pass",ico:"✅",t:"Module passed",d:"Pass any module quiz",f:anyPassed},
  {id:"perfect",ico:"💯",t:"Perfect score",d:"Score 100% on a quiz",f:function(){return M.some(function(m){return ms(m.id).best===100})}},
  {id:"streak",ico:"🔥",t:"3-day streak",d:"Study 3 days in a row",f:function(){return streak()>=3}},
  {id:"track",ico:"🏅",t:"Track complete",d:"Pass every module in a track",f:function(){return trackPassed("policy")||trackPassed("wi")}},
  {id:"cert",ico:"🎓",t:"Certified",d:"Pass a final exam",f:function(){return exPassed("policy")||exPassed("wi")}}
];
function statusBadge(m){var s=ms(m.id);if(s.passed)return '<span class="badge ok">Passed · '+s.best+'%</span>';var n=Object.keys(s.seen).length;if(n||s.attempts)return '<span class="badge prog">In progress</span>';return '<span class="badge">Not started</span>'}
function trackCard(t){
  var T=TRACKS[t], l=modsOf(t), tp=trackProgress(t), ex=exPassed(t);
  var status=!l.length?'<span class="badge lock">Coming soon</span>':(ex?'<span class="badge ok">Certified ✓</span>':(trackPassed(t)?'<span class="badge prog">Exam ready</span>':(tp.seen?'<span class="badge prog">In progress</span>':'<span class="badge">Not started</span>')));
  return '<a class="card track '+t+'" href="#/t/'+t+'"><div class="trk-band"><span class="trk-emoji">'+(t==="policy"?"📋":"🧰")+'</span><div><span class="trk-kicker">'+(t==="policy"?"Policies":"Work instructions")+'</span><h2>'+esc(T.title)+'</h2></div></div><div class="trk-body"><div class="trk-top">'+status+'<span class="mut small">'+l.length+' '+(l.length===1?"module":"modules")+' · '+trackCount(t)+' passed</span></div><p>'+esc(T.desc)+'</p><div class="bar"><i style="width:'+(l.length?tp.pct:0)+'%"></i></div><div class="trk-foot"><span class="small mut">Final exam: '+(ex?'<b class="okc">passed '+exOf(t).score+'%</b>':'not taken')+'</span><span class="trk-go">'+(l.length?"Open →":"View →")+'</span></div></div></a>';
}
function home(){
  touchDay();
  var h='<section class="hero"><div><span class="eyebrow">'+esc(S.hospital)+' · '+esc(S.department)+'</span><h1>Learn it. Refresh it. Prove it.</h1><p>For every theatre nurse and technician — new or experienced. Study each policy and work instruction step by step with the reasons behind it, practise with games, ask the AI assistant, pass the quizzes (<b>'+S.passMark+'%</b>) and earn your <b>theory certificates</b>.</p><div class="row"><a class="btn big" href="#/search/ask">💬 Ask AI</a><a class="btn big ghostw" href="#/search">🔎 Search documents</a></div></div><div class="stats"><div><b>Lv '+level()+'</b><small>'+st.xp+' XP</small></div><div><b>'+streak()+'🔥</b><small>day streak</small></div><div><b>'+passedCount()+'/'+M.length+'</b><small>modules</small></div></div></section>';
  if(!st.name)h+='<div class="notice"><b>Step 1:</b> enter your name and staff ID so they appear on your certificates. <a class="btn sm" href="#/profile">Enter details</a></div>';
  ["policy","wi"].forEach(function(t){if(refreshDue(t))h+='<div class="notice warn"><b>Refresher due — '+esc(TRACKS[t].title)+'.</b> Your certificate is over '+S.refreshMonths+' months old. Review the modules and retake the final exam to renew it.</div>'});
  h+='<h2 class="sh">Choose what to review</h2><div class="tracks">'+trackCard("policy")+trackCard("wi")+'</div>';
  h+='<h2 class="sh">Your progress</h2><div class="card"><div class="badges">'+BADGES.map(function(b){var on=b.f();return '<span class="bdg'+(on?" on":"")+'" title="'+esc(b.d)+'"><i>'+b.ico+'</i>'+esc(b.t)+'</span>'}).join("")+'</div></div>';
  h+='<h2 class="sh">Find an answer fast</h2><a class="card findbar" href="#/search"><span class="fb-ico">🔎</span><span><b>Search all policies and work instructions</b><small>Keyword search across every document, plus an AI assistant that answers from the documents and shows its sources.</small></span><span class="btn sm">Open Search &amp; Ask AI</span></a>';
  app.innerHTML=h;
}

/* ================= track page ================= */
function trackPage(t){
  var T=TRACKS[t]; if(!T){location.hash="#/";return}
  touchDay();
  var l=modsOf(t), ok=trackPassed(t), ex=exOf(t), exp=exPassed(t);
  var h='<div class="crumb"><a href="#/">Home</a> › '+esc(T.title)+'</div><div class="pagehead"><span class="trk-ic lg '+t+'">'+(t==="policy"?"📋":"🧰")+'</span><div><h1>'+esc(T.title)+'</h1><p class="lead">'+esc(T.desc)+'</p></div></div>';
  if(refreshDue(t))h+='<div class="notice warn"><b>Refresher due.</b> Your '+esc(T.short)+' certificate is over '+S.refreshMonths+' months old. Retake the final exam to renew it.</div>';
  h+='<div class="kpis"><div class="kpi"><small>Modules passed</small><b>'+trackCount(t)+' / '+l.length+'</b></div><div class="kpi"><small>Final exam</small><b>'+(exp?ex.score+"% · passed":(ok?"Ready":"Locked"))+'</b></div><div class="kpi"><small>Certificate</small><b>'+(exp?"Available":"Not yet")+'</b></div></div>';
  h+='<h2 class="sh">Modules</h2>';
  if(!l.length)h+='<div class="empty"><b>No modules have been added to this area yet.</b><br>'+(t==="policy"?"Must Know Policies will appear here as soon as the policy documents are loaded. Search will include them automatically.":"Work instructions will appear here as they are added.")+'</div>';
  else h+='<div class="grid">'+l.map(function(m){var n=window.Lessons.of(m).length,sx=ms(m.id),seen=0;for(var k in sx.seen)if(sx.seen[k])seen++;
    return '<a class="card mod mc" href="#/m/'+m.id+'"><div class="modtop"><span class="ico">'+(m.icon||"📘")+'</span><span class="code">'+esc(m.code)+'</span>'+statusBadge(m)+'</div><h3>'+esc(m.title)+'</h3><p>'+esc(m.summary)+'</p><div class="bar"><i style="width:'+pct(seen,n)+'%"></i></div><div class="meta">'+n+' lessons · games · quiz · ~'+m.minutes+' min'+(sx.best?' · best '+sx.best+'%':'')+'</div></a>'}).join("")+'</div>';
  h+='<h2 class="sh">Final exam and certificate</h2><div class="two"><div class="card"><div class="trk-top"><b>Final exam</b>'+(exp?'<span class="badge ok">Passed · '+ex.score+'%</span>':(ok?'<span class="badge prog">Ready</span>':'<span class="badge lock">Locked</span>'))+'</div><p class="mut">'+S.examQuestions+' questions drawn from every '+esc(T.short.toLowerCase())+' module. Pass mark '+S.passMark+'%. Unlimited retries.'+(l.length?(ok?'':' Pass every module quiz above to unlock it.'):' Available once modules are added.')+'</p><a class="btn" '+(ok?'href="#/exam/'+t+'"':'style="pointer-events:none;opacity:.45"')+'>'+(exp?"Retake exam":"Start exam")+'</a></div><div class="card"><div class="trk-top"><b>Certificate</b>'+(exp?'<span class="badge ok">Available</span>':'<span class="badge lock">Locked</span>')+'</div><p class="mut">A separate printable certificate for '+esc(T.title)+', signed by the Head Nurse. Theory only — practical competency is assessed by your supervisor.</p><a class="btn" '+(exp?'href="#/cert/'+t+'"':'style="pointer-events:none;opacity:.45"')+'>Open certificate</a></div></div>';
  if(S.demo&&l.length)h+='<div class="notice" style="margin-top:14px"><b>Demo mode.</b> All lessons and exams are unlocked so you can try everything. <button class="btn sm" id="demoCert">Generate sample certificate now</button> <span class="small mut">(skips the exam; the certificate is stamped “DEMO”)</span></div>';
  app.innerHTML=h;
  var dc=document.getElementById("demoCert");if(dc)dc.onclick=function(){if(!st.name)st.name="Sample Nurse";if(!st.staffId)st.staffId="00000";st.exams[t]={best:100,passed:true,attempts:1,date:new Date().toISOString(),score:100};save();location.hash="#/cert/"+t};
}

/* ================= profile ================= */
function profile(){
  app.innerHTML='<div class="crumb"><a href="#/">Home</a> › Your details</div><h1>Your details</h1><div class="card narrow"><p class="lead">These appear on your certificates and are saved only on this device.</p><div class="formgrid"><div><label for="n">Full name</label><input type="text" id="n" value="'+esc(st.name)+'" autocomplete="name"></div><div><label for="i">Staff ID</label><input type="text" id="i" value="'+esc(st.staffId)+'"></div></div><br><button class="btn" id="sv">Save</button> <a class="btn ghost" href="#/">Cancel</a></div>';
  document.getElementById("sv").onclick=function(){var n=document.getElementById("n").value.trim(),i=document.getElementById("i").value.trim();if(!n||!i){alert("Please enter both your full name and staff ID.");return}st.name=n;st.staffId=i;save();location.hash="#/"};
}

/* ================= verbatim rendering ================= */
function items(arr){return '<ul class="vlist">'+arr.map(function(x){return '<li>'+nl(x)+'</li>'}).join("")+'</ul>'}
function listHTML(s){
  return '<div class="orig">'+s.items.map(function(it){
    return '<p class="oi">'+(it.n?'<b class="on">'+esc(it.n)+'</b> ':'')+nl(it.t)+'</p>'+(it.sub?'<ul class="vlist sub">'+it.sub.map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ul>':'');
  }).join("")+'</div>';
}
function metaCard(m){
  var d=SRC[m.id].meta, h='<div class="card meta"><div class="kv"><span>Document no.</span><b>'+esc(d.docNo)+'</b></div>';
  if(d.name)h+='<div class="kv"><span>Title</span><b>'+esc(d.name)+'</b></div>';
  if(d.version)h+='<div class="kv"><span>Version</span><b>'+esc(d.version)+'</b></div>';
  if(d.issued)h+='<div class="kv"><span>Originated</span><b>'+esc(d.issued)+'</b></div>';
  if(d.due)h+='<div class="kv"><span>Due revision</span><b>'+esc(d.due)+'</b></div>';
  if(d.division)h+='<div class="kv"><span>Division / section</span><b>'+esc(d.division)+'</b></div>';
  (d.people||[]).forEach(function(p){h+='<div class="kv"><span>'+esc(p[0])+'</span><b>'+esc(p[1])+'</b></div>'});
  return h+'</div>';
}
function stepCard(x,hide){
  var r=x.row, why=r.r==="="?"":r.r;
  var h='<div class="step"><div class="sn">'+esc(r.n||"•")+'</div><div class="sb"><div class="sp">'+nl(r.p)+'</div>';
  if(r.sub)h+='<ul class="vlist sub">'+r.sub.map(function(s){return '<li>'+esc(s)+'</li>'}).join("")+'</ul>';
  if(r.r==="=")h+='<div class="why same">Reason: same as the step above</div>';
  else if(why){
    h+='<div class="why'+(hide?' cov':'')+'"'+(hide?' tabindex="0" role="button"':'')+'><span class="wl">💡 Reason</span><span class="wt">'+nl(why)+'</span>'+(hide?'<span class="rv">Tap to reveal</span>':'')+'</div>';
  }
  return h+'</div></div>';
}

/* ================= module + lessons ================= */
var hideWhy=false;
function crumb(m,extra){var T=TRACKS[m.section];return '<div class="crumb no-print"><a href="#/">Home</a> › <a href="#/t/'+m.section+'">'+esc(T.title)+'</a> › <a href="#/m/'+m.id+'">'+esc(m.code)+'</a>'+(extra?' › '+extra:'')+'</div>'}
function sidebar(m,cur){
  var Ls=window.Lessons.of(m), s=ms(m.id), id=m.id;
  return '<details class="sd"><summary>Lessons &amp; tools</summary><div class="side-h">Lessons</div><ol class="sl">'+Ls.map(function(L,i){return '<li><a href="#/m/'+id+'/l/'+i+'" class="'+(i===cur?"cur":"")+'"><span class="tn">'+(s.seen[i]?'✓':(i+1))+'</span><span>'+esc(L.title)+'</span></a></li>'}).join("")+'</ol><div class="side-h">Practise and test</div><ul class="st"><li><a href="#/m/'+id+'/cards">Flashcards</a></li><li><a href="#/m/'+id+'/order">Order the steps</a></li><li><a href="#/m/'+id+'/quiz">Module quiz</a></li><li><a href="#/m/'+id+'/doc">Full document</a></li></ul></details>';
}
function moduleHome(m){
  var s=ms(m.id), Ls=window.Lessons.of(m), done=0;for(var k in s.seen)if(s.seen[k])done++;
  var d=SRC[m.id].meta;
  var h='<div class="modhead"><div class="mh-top"><span class="mh-ico">'+(m.icon||"📘")+'</span><h1>'+esc(m.title)+'</h1></div><p class="lead">'+esc(m.summary)+'</p><div class="chips"><span>'+esc(d.docNo)+'</span>'+(d.version?'<span>Version '+esc(d.version)+'</span>':'')+'<span>'+Ls.length+' lessons</span><span>~'+m.minutes+' min</span>'+statusBadge(m)+'</div></div>';
  h+='<div class="row" style="margin:14px 0"><a class="btn" href="#/m/'+m.id+'/l/'+(done>=Ls.length?0:Math.min(done,Ls.length-1))+'">'+(done?'Continue lessons':'Start lessons')+'</a><a class="btn ghost" href="#/m/'+m.id+'/doc">📄 Read the full document</a></div>';
  h+='<h2 class="sh">Must-know numbers</h2><div class="facts">'+m.facts.map(function(f){return '<div class="fact"><small>'+esc(f.k)+'</small><b>'+esc(f.v)+'</b></div>'}).join("")+'</div>';
  h+='<h2 class="sh">Practise and test</h2><div class="grid"><a class="card mod small" href="#/m/'+m.id+'/cards"><div class="modtop"><span class="ico">🃏</span></div><h3>Flashcards</h3><p>Flip each step to recall its reason. Shuffle and self-test.</p></a><a class="card mod small" href="#/m/'+m.id+'/order"><div class="modtop"><span class="ico">🔢</span></div><h3>Put the steps in order</h3><p>Rebuild a procedure from memory, step by step.</p></a><a class="card mod small" href="#/m/'+m.id+'/quiz"><div class="modtop"><span class="ico">🎯</span></div><h3>Module quiz</h3><p>Scenario and “why do we…?” questions. '+S.passMark+'% to pass.'+(learned(m)?'':' Finish all lessons first.')+'</p></a></div>';
  app.innerHTML=crumb(m)+'<div class="modlayout"><aside class="side">'+sidebar(m,-1)+'</aside><div class="lmain">'+h+'</div></div>'; openSide();
}
function openSide(){var d=document.querySelector(".sd");if(d)d.open=window.innerWidth>900}
function lessonPage(m,i){
  var Ls=window.Lessons.of(m), L=Ls[i], d=SRC[m.id];
  if(!L){location.hash="#/m/"+m.id;return}
  var s=ms(m.id); touchDay();
  if(!s.seen[i]){s.seen[i]=true;save();addXP(10,"lesson done","l:"+m.id+":"+i)}
  var h='<div class="steps">'+Ls.map(function(_,k){return '<a href="#/m/'+m.id+'/l/'+k+'" class="'+(s.seen[k]&&k!==i?"done":k===i?"cur":"")+'" title="'+esc(Ls[k].title)+'"></a>'}).join("")+'</div><div class="lesson"><small class="mut">Lesson '+(i+1)+' of '+Ls.length+'</small><h2>'+esc(L.kind==="group"?L.full:L.title)+'</h2>';
  if(L.kind==="overview"){
    h+=metaCard(m);
    d.sections.forEach(function(x){ if(x.type==="text"&&x.id!=="6"&&x.id!=="7"&&x.id!=="8"&&x.id!=="3"||(x.id==="3"&&x.type==="text")) h+='<div class="card"><h4>'+esc(x.id+". "+x.title)+'</h4>'+items(x.items)+'</div>'});
    h+='<div class="facts">'+m.facts.map(function(f){return '<div class="fact"><small>'+esc(f.k)+'</small><b>'+esc(f.v)+'</b></div>'}).join("")+'</div>';
  } else if(L.kind==="list"){
    var sec=d.sections[L.si];
    h+='<div class="card"><h4>'+esc(sec.id+". "+sec.title)+'</h4>'+listHTML(sec)+'</div>';
    if(sec.tip)h+='<div class="tip">🧠 <b>Memory aid</b> (study aid, not part of the document) — '+esc(sec.tip)+'</div>';
  } else if(L.kind==="group"){
    var sec=d.sections[L.si], g=sec.groups[L.gi];
    if(L.gi===0&&sec.pre)h+='<div class="card"><h4>'+esc(sec.pre.title)+'</h4>'+items(sec.pre.items)+'</div>';
    h+='<div class="row between"><span class="mut small">'+esc(sec.id+". "+sec.title)+(sec.sub?" · "+esc(sec.sub):"")+'</span><label class="sw"><input type="checkbox" id="hw" '+(hideWhy?"checked":"")+'> Hide reasons (test yourself)</label></div>';
    var rs=rowsOf(m).filter(function(x){return x.g===g});
    h+=rs.map(function(x){return stepCard(x,hideWhy)}).join("");
    if(g.why)h+='<div class="why grp'+(hideWhy?' cov':'')+'"'+(hideWhy?' tabindex="0" role="button"':'')+'><span class="wl">💡 Reason (applies to the steps above)</span><span class="wt">'+nl(g.why)+'</span>'+(hideWhy?'<span class="rv">Tap to reveal</span>':'')+'</div>';
    if(g.tip)h+='<div class="tip">🧠 <b>Memory aid</b> (study aid, not part of the document) — '+esc(g.tip)+'</div>';
  } else if(L.kind==="tail"){
    d.sections.forEach(function(x){ if(["6","7","8"].indexOf(x.id)>=0) h+='<div class="card"><h4>'+esc(x.id+". "+x.title)+'</h4>'+items(x.items)+'</div>' });
  }
  h+='</div>';
  var q=(L.kind==="group"||L.kind==="list")?miniCheck(m,L):null;
  if(q) h+='<div id="mc"></div>';
  if(L.kind==="group"&&sec.groups[L.gi].rows.length>=3) h+='<div class="note">🎮 Want to lock this in? <a href="#/m/'+m.id+'/order/'+i+'"><b>Put this procedure in order</b></a></div>';
  var last=i===Ls.length-1;
  h+='<div class="row between" style="margin-top:16px">'+(i>0?'<a class="btn ghost" href="#/m/'+m.id+'/l/'+(i-1)+'">← Back</a>':'<span></span>')+(last?'<a class="btn" href="#/m/'+m.id+'/done">Finish lessons ✓</a>':'<a class="btn" href="#/m/'+m.id+'/l/'+(i+1)+'">Next →</a>')+'</div>';
  app.innerHTML=crumb(m,'Lesson '+(i+1))+'<div class="modlayout"><aside class="side">'+sidebar(m,i)+'</aside><div class="lmain">'+h+'</div></div>'; window.scrollTo(0,0); openSide();
  var hw=document.getElementById("hw"); if(hw)hw.onchange=function(){hideWhy=hw.checked;lessonPage(m,i)};
  app.querySelectorAll(".why.cov").forEach(function(el){var f=function(){el.classList.remove("cov")};el.onclick=f;el.onkeydown=function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();f()}}});
  if(q)renderMini(m,i,q);
}
function renderMini(m,i,q){
  var box=document.getElementById("mc"), o=shuffle(q.o.map(function(t,k){return {t:t,c:k===q.a}}));
  box.innerHTML='<div class="card mini"><b>⚡ Quick check</b><p class="q">'+esc(q.q)+'</p>'+o.map(function(x,k){return '<button class="opt" data-k="'+k+'">'+esc(x.t)+'</button>'}).join("")+'<div id="mfb"></div></div>';
  var done=false;box.querySelectorAll(".opt").forEach(function(b){b.onclick=function(){
    if(done)return;done=true;var ok=o[+b.dataset.k].c;
    box.querySelectorAll(".opt").forEach(function(x,k){x.disabled=true;if(o[k].c)x.classList.add("right");else if(x===b)x.classList.add("wrong")});
    document.getElementById("mfb").innerHTML='<div class="fb '+(ok?"ok":"bad")+'"><b>'+(ok?"Correct.":"Not quite.")+'</b> '+esc(q.why)+'</div>';
    if(ok)addXP(5,"quick check","c:"+m.id+":"+i);
  }});
}
function lessonsDone(m){
  var s=ms(m.id);var Ls=window.Lessons.of(m);
  if(!learned(m)){location.hash="#/m/"+m.id+"/l/"+Math.max(0,Ls.length-1);return}
  addXP(20,"all lessons complete","ld:"+m.id);
  app.innerHTML=crumb(m)+'<div class="card center"><h1>Lessons complete 🎉</h1><p>Lock it in with a game, then take the quiz. You need <b>'+S.passMark+'%</b> and can retry as often as you like.</p><div class="row" style="justify-content:center"><a class="btn" href="#/m/'+m.id+'/quiz">Take the quiz</a><a class="btn ghost" href="#/m/'+m.id+'/cards">Flashcards</a><a class="btn ghost" href="#/m/'+m.id+'/order">Order the steps</a></div></div>';
}

/* ================= full original document ================= */
function docPage(m){
  var d=SRC[m.id], h='<div class="no-print">'+crumb(m,"Full document")+'<div class="row"><button class="btn" onclick="window.print()">🖨 Print / save as PDF</button><a class="btn ghost" href="#/m/'+m.id+'">Back to lessons</a></div><p class="note">This is the complete text of the document, with every procedure and reason, as written.</p></div><article class="docfull"><h1>'+esc(d.meta.docNo)+' — '+esc(d.meta.name)+'</h1>';
  h+=metaCard(m);
  d.sections.forEach(function(s){
    h+='<h2>'+esc(s.id+". "+s.title)+'</h2>';
    if(s.type==="text")h+=items(s.items);
    else if(s.type==="list")h+=listHTML(s);
    else{
      if(s.sub)h+='<h3>'+esc(s.sub)+'</h3>';
      if(s.pre)h+='<h3>'+esc(s.pre.title)+'</h3>'+items(s.pre.items);
      s.groups.forEach(function(g){
        h+='<h3>'+esc(g.title)+'</h3><table class="tbl"><thead><tr><th>No.</th><th>Procedure</th><th>Rationale</th></tr></thead><tbody>';
        var prev="";
        g.rows.forEach(function(r){var why=r.r==="="?"(same as above)":r.r;
          h+='<tr><td>'+esc(r.n)+'</td><td>'+nl(r.p)+(r.sub?'<ul class="vlist sub">'+r.sub.map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ul>':'')+'</td><td>'+nl(why)+'</td></tr>'});
        if(g.why)h+='<tr><td></td><td><i>(all steps above)</i></td><td>'+nl(g.why)+'</td></tr>';
        h+='</tbody></table>';
      });
    }
  });
  app.innerHTML=h+'</article>'; window.scrollTo(0,0);
}

/* ================= flashcards ================= */
function cardsPage(m){
  var deck=[];
  rowsOf(m).forEach(function(x){ if(x.row.noGame)return; var why=x.row.r==="="?"":x.row.r; if(!why&&x.g.why)why=x.g.why; if(!why)return;
    deck.push({f:x.row.p,b:why,ref:(x.row.n?"Step "+x.row.n+" · ":"")+x.g.title,kind:"Why is this step done?"}) });
  m.facts.forEach(function(f){deck.push({f:f.k+"?",b:f.v,ref:"Key number",kind:"Key number"})});
  deck=shuffle(deck); var i=0, known={}, flipped=false;
  function show(){
    var c=deck[i], kn=Object.keys(known).length;
    app.innerHTML=crumb(m,"Flashcards")+'<div class="qhead"><span>Card '+(i+1)+' of '+deck.length+'</span><span>'+kn+' marked “I know this”</span></div><div class="bar"><i style="width:'+pct(i+1,deck.length)+'%"></i></div><div class="flip'+(flipped?' on':'')+'" id="fl" tabindex="0" role="button"><div class="face front"><small>'+esc(c.kind)+' · '+esc(c.ref)+'</small><p>'+nl(c.f)+'</p><span class="hint">Tap to flip</span></div><div class="face back"><small>Answer</small><p>'+nl(c.b)+'</p></div></div><div class="row" style="justify-content:center;margin-top:14px"><button class="btn ghost" id="pv">← Prev</button><button class="btn ghost" id="kn">'+(known[i]?"✓ Known":"I know this")+'</button><button class="btn" id="nx">Next →</button><button class="btn ghost" id="sh">Shuffle</button></div>';
    var f=document.getElementById("fl"); var flip=function(){flipped=!flipped;f.classList.toggle("on")};
    f.onclick=flip;f.onkeydown=function(e){if(e.key===" "||e.key==="Enter"){e.preventDefault();flip()}};
    document.getElementById("pv").onclick=function(){i=(i+deck.length-1)%deck.length;flipped=false;show()};
    document.getElementById("nx").onclick=function(){i=(i+1)%deck.length;flipped=false;show()};
    document.getElementById("kn").onclick=function(){known[i]=!known[i];if(!known[i])delete known[i];if(Object.keys(known).length===deck.length)addXP(15,"deck mastered","fc:"+m.id);show()};
    document.getElementById("sh").onclick=function(){deck=shuffle(deck);i=0;flipped=false;known={};show()};
  }
  touchDay(); show();
}

/* ================= order the steps ================= */
function orderPage(m,pick){
  var gs=[]; var Ls=window.Lessons.of(m);
  Ls.forEach(function(L,idx){ if(L.kind==="group"){var g=SRC[m.id].sections[L.si].groups[L.gi]; if(g.rows.length>=3&&g.rows.length<=8) gs.push({idx:idx,g:g,L:L})} });
  if(!gs.length){app.innerHTML=crumb(m,"Order")+'<div class="empty">No ordering exercise is available for this module.</div>';return}
  var cur=null; if(pick!==undefined&&pick!=="") cur=gs.filter(function(x){return x.idx===+pick})[0];
  if(!cur){
    app.innerHTML=crumb(m,"Order the steps")+'<h1>🔢 Put the steps in order</h1><p class="lead">Choose a procedure. Tap the steps in the correct order.</p><div class="card nopad"><ol class="toc">'+gs.map(function(x){return '<li><a href="#/m/'+m.id+'/order/'+x.idx+'"><span class="tn">▶</span><span>'+esc(x.g.title)+' <small class="mut">('+x.g.rows.length+' steps)</small></span></a></li>'}).join("")+'</ol></div>';return;
  }
  var steps=cur.g.rows.map(function(r,k){return {k:k,t:r.p,n:r.n}}), pool=shuffle(steps), ans=[];
  function draw(res){
    app.innerHTML=crumb(m,'<a href="#/m/'+m.id+'/order">Order</a>')+'<h2 style="margin-top:.2em">'+esc(cur.g.title)+'</h2><p class="lead">Tap the steps in the order they should be done.</p><div class="card"><b>Your order</b><ol class="ans">'+(ans.length?ans.map(function(x,pos){return '<li class="'+(res?(x.k===pos?"right":"wrong"):"")+'" data-pos="'+pos+'">'+esc(x.t)+'</li>'}).join(""):'<li class="ph">Tap a step below to begin…</li>')+'</ol></div><div class="card"><b>Steps</b>'+(pool.length?pool.map(function(x){return '<button class="opt chip" data-k="'+x.k+'">'+esc(x.t)+'</button>'}).join(""):'<p class="mut">All steps placed.</p>')+'</div><div id="res"></div><div class="row"><button class="btn" id="chk"'+(pool.length||res?" disabled":"")+'>Check order</button><button class="btn ghost" id="rst">Start again</button><a class="btn ghost" href="#/m/'+m.id+'/l/'+cur.idx+'">Back to lesson</a></div>';
    app.querySelectorAll(".chip").forEach(function(b){b.onclick=function(){var k=+b.dataset.k;var x=pool.filter(function(p){return p.k===k})[0];pool=pool.filter(function(p){return p.k!==k});ans.push(x);draw()}});
    if(!res)app.querySelectorAll(".ans li[data-pos]").forEach(function(li){li.onclick=function(){var x=ans.splice(+li.dataset.pos,1)[0];pool.push(x);draw()}});
    document.getElementById("rst").onclick=function(){pool=shuffle(steps);ans=[];draw()};
    var chk=document.getElementById("chk"); chk.onclick=function(){
      var ok=ans.every(function(x,p){return x.k===p});
      draw(true);
      document.getElementById("res").innerHTML=ok?'<div class="fb ok"><b>Perfect order!</b></div>':'<div class="fb bad"><b>Not quite.</b> Green steps are in the right place. The correct order is:<ol>'+steps.map(function(s){return '<li>'+esc((s.n?s.n+" ":"")+s.t)+'</li>'}).join("")+'</ol></div>';
      if(ok)addXP(10,"order solved","or:"+m.id+":"+cur.idx);
    };
  }
  touchDay(); draw();
}

/* ================= quiz engine ================= */
function runQuiz(opts){
  var qs=shuffle(opts.pool).slice(0,opts.count).map(function(q){
    var idx=shuffle(q.o.map(function(_,k){return k}));
    return {q:q.q,o:idx.map(function(k){return q.o[k]}),a:idx.indexOf(q.a),why:q.why};
  });
  var n=0,score=0,answers=[];
  function show(){
    var q=qs[n],picked=null,checked=false;
    app.innerHTML=opts.crumb+'<div class="card"><div class="qhead"><span>Question '+(n+1)+' of '+qs.length+'</span><span>'+score+' correct so far</span></div><div class="bar"><i style="width:'+pct(n,qs.length)+'%"></i></div><p class="q">'+esc(q.q)+'</p><div id="opts">'+q.o.map(function(t,k){return '<button class="opt" data-k="'+k+'">'+esc(t)+'</button>'}).join("")+'</div><div id="fb"></div><br><button class="btn" id="nx" disabled>'+(opts.instant?"Check answer":(n===qs.length-1?"Finish":"Next"))+'</button></div>';
    window.scrollTo(0,0);
    var btns=app.querySelectorAll(".opt"),nx=document.getElementById("nx");
    btns.forEach(function(b){b.onclick=function(){if(checked)return;picked=+b.dataset.k;btns.forEach(function(x){x.classList.remove("sel")});b.classList.add("sel");nx.disabled=false}});
    nx.onclick=function(){
      if(opts.instant&&!checked){
        checked=true;var ok=picked===q.a;
        btns.forEach(function(b,k){b.disabled=true;if(k===q.a)b.classList.add("right");else if(k===picked)b.classList.add("wrong")});
        document.getElementById("fb").innerHTML='<div class="fb '+(ok?"ok":"bad")+'"><b>'+(ok?"Correct.":"Not quite.")+'</b> '+esc(q.why)+'</div>';
        nx.textContent=(n===qs.length-1)?"See results":"Next question";return;
      }
      if(picked===q.a)score++;answers.push({q:q,picked:picked});
      n++;if(n<qs.length)show();else finish();
    };
  }
  function finish(){
    var p=pct(score,qs.length),pass=p>=S.passMark;
    opts.onDone(p,pass);
    var h=opts.crumb+'<div class="card center"><p class="score '+(pass?"ok":"bad")+'">'+p+'%</p><h2 style="margin-top:0">'+(pass?"Passed":"Not passed yet")+'</h2><p>'+score+' of '+qs.length+' correct · pass mark '+S.passMark+'%</p><div class="row" style="justify-content:center">'+opts.after(pass)+'</div></div>';
    var wrong=answers.filter(function(a){return a.picked!==a.q.a});
    if(wrong.length)h+='<h2>Review your mistakes</h2><div class="card">'+wrong.map(function(a){return '<div class="rev"><b>'+esc(a.q.q)+'</b><br><b class="x">Your answer:</b> '+esc(a.q.o[a.picked])+'<br><b class="v">Correct answer:</b> '+esc(a.q.o[a.q.a])+'<br><span class="mut">'+esc(a.q.why)+'</span></div>'}).join("")+'</div>';
    app.innerHTML=h;window.scrollTo(0,0);
    var rt=document.getElementById("retry");if(rt)rt.onclick=function(){runQuiz(opts)};
  }
  show();
}
function pool(m){return m.questions.map(function(q){return {q:q.q,o:q.o,a:q.a,why:q.why,m:m.id}}).concat(whyQuestions(m).map(function(q){return {q:q.q,o:q.o,a:q.a,why:q.why,m:m.id,w:1}}))}
function moduleQuiz(m){
  var s=ms(m.id);
  if(!learned(m)){app.innerHTML=crumb(m,"Quiz")+'<div class="card center"><h2>Finish the lessons first</h2><p>The quiz unlocks once you have opened every lesson in this module.</p><a class="btn" href="#/m/'+m.id+'">Go to lessons</a></div>';return}
  var P=pool(m), man=shuffle(P.filter(function(q){return !q.w})).slice(0,6), why=shuffle(P.filter(function(q){return q.w})).slice(0,4);
  var chosen=man.concat(why); if(chosen.length<10) chosen=chosen.concat(shuffle(P.filter(function(q){return chosen.indexOf(q)<0})).slice(0,10-chosen.length));
  runQuiz({crumb:crumb(m,"Quiz"),pool:chosen,count:Math.min(10,chosen.length),instant:true,
    onDone:function(p,pass){s.attempts++;if(p>s.best)s.best=p;if(pass){s.passed=true;addXP(50,"module passed","mp:"+m.id);if(p===100)addXP(25,"perfect score","pf:"+m.id)}save()},
    after:function(pass){return (pass?'':'<button class="btn" id="retry">Try again</button><a class="btn ghost" href="#/m/'+m.id+'">Review lessons</a>')+'<a class="btn'+(pass?'':' ghost')+'" href="#/">'+(pass?"Back to modules":"Home")+'</a>'}});
}
function examPage(t){
  var T=TRACKS[t]; if(!T||!trackPassed(t)){location.hash="#/t/"+(T?t:"wi");return}
  var L=modsOf(t), per=Math.max(1,Math.floor(S.examQuestions/L.length)),pick=[],rest=[];
  L.forEach(function(m){var p=shuffle(pool(m));pick=pick.concat(p.slice(0,per));rest=rest.concat(p.slice(per))});
  pick=pick.concat(shuffle(rest).slice(0,Math.max(0,S.examQuestions-pick.length)));
  runQuiz({crumb:'<div class="crumb"><a href="#/">Home</a> › <a href="#/t/'+t+'">'+esc(T.title)+'</a> › Final exam</div>',pool:pick,count:S.examQuestions,instant:false,
    onDone:function(p,pass){var e=st.exams[t]||(st.exams[t]={best:0,passed:false,attempts:0});e.attempts++;if(p>e.best)e.best=p;if(pass){e.passed=true;e.date=new Date().toISOString();e.score=p;addXP(100,T.short+" exam passed")}save()},
    after:function(pass){return pass?'<a class="btn" href="#/cert/'+t+'">Open my certificate</a><a class="btn ghost" href="#/t/'+t+'">Back to '+esc(T.short)+'</a>':'<button class="btn" id="retry">Retake exam</button><a class="btn ghost" href="#/t/'+t+'">Review modules</a>'}});
}

/* ================= certificate (one per track) ================= */
function certPage(t){
  var T=TRACKS[t]; if(!T){location.hash="#/";return}
  if(!exPassed(t)){location.hash="#/t/"+t;return}
  if(!st.name||!st.staffId){location.hash="#/profile";return}
  var e=st.exams[t], date=fmtDate(e.date), no=T.pre+"-"+e.date.slice(0,10).replace(/-/g,"")+"-"+hash(st.name+"|"+st.staffId+"|"+t+"|"+e.date+"|"+e.score);
  var rd=new Date(e.date);rd.setMonth(rd.getMonth()+S.refreshMonths);
  var list=modsOf(t).map(function(m){return '<div>• '+esc(m.code)+' – '+esc(m.title)+'</div>'}).join("");
  app.innerHTML='<div class="crumb no-print"><a href="#/">Home</a> › <a href="#/t/'+t+'">'+esc(T.title)+'</a> › Certificate</div><div class="no-print row" style="margin-bottom:14px"><button class="btn" onclick="window.print()">Print certificate</button><a class="btn ghost" href="#/t/'+t+'">Back</a><span class="small mut">Choose “A4 · Landscape” and “Save as PDF”. Then give it to the Head Nurse to sign.</span></div>'+
  '<div class="cert">'+(S.demo?'<div class="wm">DEMO – NOT A VALID CERTIFICATE</div>':'')+'<div><div class="org">'+esc(S.hospital)+' · '+esc(S.department)+'</div><h1>Certificate of Theory Completion</h1><div class="trkname">'+esc(T.cert)+'</div><p>This is to certify that</p><div class="nm">'+esc(st.name)+'</div><p class="small">Staff ID: '+esc(st.staffId)+'</p></div>'+
  '<div><p>has successfully completed the <b>'+esc(T.cert)+'</b> theory modules of the <b>'+esc(S.title)+'</b> and passed the final theory examination with a score of <b>'+e.score+'%</b> on <b>'+date+'</b>.</p><div class="mods">'+list+'</div><p><span class="theory">THEORY ONLY – practical competency is assessed and signed off in the department by the supervisor</span></p></div>'+
  '<div><div class="sigs"><div class="sig">Head Nurse (name &amp; signature)</div><div class="sig">Date signed</div></div><p class="small" style="margin-top:12px">Certificate No. '+esc(no)+' · Theory refresher due by '+fmtDate(rd.toISOString())+' · '+esc(S.credit)+'</p></div></div>';
}

/* ================= Search & Ask AI ================= */
var SR={q:"",scope:"all",tab:"search"}, chatLog=[];
var SUGGEST=["How long do I soak a scope in Cidex-OPA?","How do I read the Cidex test strip?","What can’t go in the plasma sterilizer?","When is flash sterilization allowed?","How do I calculate blood loss from sponges?","Cidex splashed in my eye — what do I do?"];
function hl(text,qt){
  var set={};(qt||[]).forEach(function(t){set[t]=1});
  return esc(text).replace(/\n/g,"<br>").replace(/[A-Za-z0-9°’']+/g,function(w){var t=window.Chat.tokens(w);return (t.length&&set[t[0]])?'<mark>'+w+'</mark>':w});
}
function clip(t,n){return t.length>n?t.slice(0,n).replace(/\s+\S*$/,"")+" …":t}
function refLabel(c){var rf=c.ref||c.label;return c.mod.code+" · "+(/^[0-9][0-9.a-z]*$/i.test(rf)?"§"+rf:rf)}
function hitHTML(x,qt,num){
  var c=x.c;
  return '<div class="hit">'+'<div class="href">'+(num?'<span class="num">'+num+'</span>':'')+'<span class="chip2">'+esc(refLabel(c))+'</span><small>'+esc(c.label)+'</small></div><blockquote>'+hl(clip(c.q,420),qt)+'</blockquote>'+(c.r?'<div class="hwhy"><b>Reason in the document:</b> '+hl(clip(c.r,300),qt)+'</div>':'')+'<div class="row"><a class="btn sm ghost" href="#/m/'+c.mid+'/l/'+c.lesson+'">Open lesson</a><a class="btn sm ghost" href="#/m/'+c.mid+'/doc">Full document</a></div></div>';
}
function scopeOptions(){
  var o='<option value="all">All documents</option>';
  ["policy","wi"].forEach(function(t){var l=modsOf(t);o+='<optgroup label="'+esc(TRACKS[t].title)+'"><option value="'+t+'">All '+esc(TRACKS[t].short.toLowerCase())+(l.length?'':' (none loaded yet)')+'</option>'+l.map(function(m){return '<option value="'+m.id+'">'+esc(m.code+" — "+m.title)+'</option>'}).join("")+'</optgroup>'});
  return o;
}
function callAI(q,res){
  var ctrl=new AbortController(), tm=setTimeout(function(){ctrl.abort()},30000);
  var passages=res.results.map(function(x){return {ref:refLabel(x.c)+" — "+x.c.label,text:x.c.q+(x.c.r?"\nReason: "+x.c.r:"")}});
  var history=chatLog.filter(function(m){return m.txt}).slice(-4).map(function(m){return {role:m.cls==="me"?"user":"assistant",content:m.txt}});
  return fetch(S.aiEndpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:q,passages:passages,history:history}),signal:ctrl.signal})
   .then(function(r){clearTimeout(tm);if(!r.ok)throw new Error("http "+r.status);return r.json()})
   .then(function(j){if(!j||!j.answer)throw new Error("empty");return j.answer});
}
function aiHTML(ans,res){
  var h=esc(ans).replace(/\n/g,"<br>").replace(/\[(\d)\](?!\d)/g,function(m,n){return res.results[+n-1]?'<a class="cite" href="#src'+n+'" data-n="'+n+'">'+n+'</a>':m});
  return '<div class="ai">'+h+'</div><details class="srcs"><summary>Sources used ('+res.results.length+')</summary>'+res.results.map(function(x,i){return '<div id="src'+(i+1)+'">'+hitHTML(x,res.qt,i+1)+'</div>'}).join("")+'</details><p class="small mut">AI-generated from the passages above. Check the original document before acting.</p>';
}
function searchPage(tab){
  touchDay(); if(tab)SR.tab=tab;
  var aiOn=!!S.aiEndpoint;
  app.innerHTML='<div class="crumb"><a href="#/">Home</a> › Search &amp; Ask AI</div><div class="pagehead"><div><h1>Search &amp; Ask AI</h1><p class="lead">Search every policy and work instruction, or ask the AI assistant a question. Answers come only from the documents loaded on this site.</p></div></div>'+
  '<div class="card sbox"><div class="srow"><div class="sfield"><span class="sico"></span><input type="text" id="sq" placeholder="Search or ask — e.g. Cidex soak time, flash sterilization, blood loss" autocomplete="off" value="'+esc(SR.q)+'"></div><select id="ss" aria-label="Where to search">'+scopeOptions()+'</select></div></div>'+
  '<div class="tabs" role="tablist"><button data-t="search" class="'+(SR.tab==="search"?"on":"")+'">🔎 Search results</button><button data-t="ask" class="'+(SR.tab==="ask"?"on":"")+'">💬 Ask AI assistant <span class="pill '+(aiOn?"live":"")+'">'+(aiOn?"AI connected":"Document mode")+'</span></button></div><div id="pane"></div>';
  var sq=document.getElementById("sq"), ss=document.getElementById("ss"), pane=document.getElementById("pane");
  ss.value=SR.scope;
  app.querySelectorAll(".tabs button").forEach(function(b){b.onclick=function(){SR.tab=b.dataset.t;history.replaceState(null,"","#/search"+(SR.tab==="ask"?"/ask":""));searchPage()}});
  ss.onchange=function(){SR.scope=ss.value;if(SR.tab==="search")drawResults()};
  function drawResults(){
    var q=SR.q.trim();
    if(!q){pane.innerHTML='<div class="empty">Type a word or phrase to search all documents.<div class="sug" style="justify-content:center;margin-top:10px">'+SUGGEST.map(function(x){return '<button class="chipbtn">'+esc(x)+'</button>'}).join("")+'</div></div>';
      pane.querySelectorAll(".chipbtn").forEach(function(b){b.onclick=function(){SR.q=b.textContent;sq.value=SR.q;drawResults()}});return}
    var f=window.Chat.find(q,SR.scope,20);
    if(!f.results.length){pane.innerHTML='<div class="empty"><b>No matches in the documents.</b><br>Try different or fewer words'+(f.missing.length?' (not found anywhere: “'+esc(f.missing.join("”, “"))+'”)':'')+'.'+(SR.scope!=="all"?'<br>You are searching a single area — switch to “All documents”.':'')+'</div>';return}
    var docs={};f.results.forEach(function(x){docs[x.c.mid]=1});
    pane.innerHTML='<p class="mut small">'+f.results.length+' result'+(f.results.length===1?"":"s")+' in '+Object.keys(docs).length+' document'+(Object.keys(docs).length===1?"":"s")+', best match first.</p>'+f.results.map(function(x){return hitHTML(x,f.qt)}).join("")+'<div class="note">Want a direct answer? <a href="#/search/ask" id="goask"><b>Ask the AI assistant</b></a>.</div>';
    var ga=document.getElementById("goask");if(ga)ga.onclick=function(e){e.preventDefault();SR.tab="ask";history.replaceState(null,"","#/search/ask");searchPage()};
  }
  function drawAsk(){
    pane.innerHTML='<div class="card chat"><div id="log" class="log"></div><div class="sug" id="sug"></div><form id="cf" class="cf"><input type="text" id="cq" placeholder="Ask a question about the policies or work instructions" autocomplete="off"><button class="btn" type="submit">Ask</button></form></div><p class="note">'+(aiOn?'The assistant answers only from passages found in the documents and shows its sources.':'AI is not connected yet, so answers are exact quotes from the documents (document mode). See <b>ai-worker/README.md</b> to switch the AI on.')+' Do not type patient information. Always check the original document before acting.</p>';
    var log=document.getElementById("log");
    function bubble(cls,html){var d=document.createElement("div");d.className="msg "+cls;d.innerHTML=html;log.appendChild(d);if(cls==="bot")log.scrollTop=Math.max(0,d.offsetTop-log.offsetTop-10);else log.scrollTop=log.scrollHeight;return d}
    bubble("bot","Hello. Ask me anything about the policies and work instructions on this site"+(SR.scope!=="all"?" (searching the area selected above)":"")+". Try one of the suggestions below.");
    chatLog.forEach(function(x){bubble(x.cls,x.html)});
    document.getElementById("sug").innerHTML=SUGGEST.map(function(x){return '<button class="chipbtn">'+esc(x)+'</button>'}).join("");
    function push(cls,html,txt){chatLog.push({cls:cls,html:html,txt:txt||""});return bubble(cls,html)}
    function ask(q){
      q=q.trim();if(!q)return;
      push("me",'<b>'+esc(q)+'</b>',q);
      var f=window.Chat.find(q,SR.scope,6), docsList=M.map(function(m){return esc(m.code)}).join(", ");
      if(!f.results.length){
        var t="I couldn’t find that in the policies and work instructions on this site, so I won’t guess."; 
        push("bot",'<p>'+t+'</p><p class="small">I can only answer from the loaded documents ('+docsList+'). Try different words, or ask your supervisor or the document owner.</p>'+(f.missing.length?'<p class="small mut">Not found in the documents: “'+esc(f.missing.join("”, “"))+'”.</p>':''),t);return}
      function docMode(note){
        var top=f.results.slice(0,3);
        var html='<p>Here is what the documents say:</p>'+top.map(function(x){return hitHTML(x,f.qt)}).join("")+(note?'<p class="small mut">'+note+'</p>':'')+'<p class="small mut">Quoted from the original documents. Check the original before acting.</p>';
        push("bot",html,top.map(function(x){return x.c.q}).join(" "));
      }
      if(!aiOn){docMode("");return}
      var typing=bubble("bot",'<span class="typing"><i></i><i></i><i></i></span> Checking the documents…');
      callAI(q,f).then(function(ans){
        typing.remove();
        if(/^I could not find this/i.test(ans.trim())){push("bot",'<p>'+esc(ans)+'</p><p class="small">Below are the closest passages I found.</p>'+f.results.slice(0,2).map(function(x){return hitHTML(x,f.qt)}).join(""),ans);return}
        push("bot",aiHTML(ans,f),ans);
      }).catch(function(){typing.remove();docMode("The AI assistant could not be reached, so exact document quotes are shown instead.")});
    }
    document.getElementById("cf").onsubmit=function(e){e.preventDefault();var i=document.getElementById("cq");var v=i.value;i.value="";ask(v)};
    pane.querySelectorAll(".chipbtn").forEach(function(b){b.onclick=function(){ask(b.textContent)}});
    if(SR.q.trim()&&!chatLog.length){document.getElementById("cq").value=SR.q}
  }
  function draw(){ if(SR.tab==="ask")drawAsk(); else drawResults(); }
  var tmo;sq.oninput=function(){SR.q=sq.value;clearTimeout(tmo);tmo=setTimeout(function(){if(SR.tab==="search")drawResults();else{var c=document.getElementById("cq");if(c&&!c.value)c.placeholder="Press Enter in the question box to ask"}},120)};
  sq.onkeydown=function(e){if(e.key==="Enter"){e.preventDefault();if(SR.tab==="ask"){var c=document.getElementById("cq");if(c){c.value=SR.q;c.form.dispatchEvent(new Event("submit",{cancelable:true}))}}}};
  draw();
}

/* ================= router ================= */
function route(){
  var h=location.hash||"#/", p=h.replace(/^#\/?/,"").split("/");
  renderChrome(); window.scrollTo(0,0);
  if(p[0]===""||p[0]==="home")return home();
  if(p[0]==="profile")return profile();
  if(p[0]==="search")return searchPage(p[1]==="ask"?"ask":"search");
  if(p[0]==="ask")return searchPage("ask");
  if(p[0]==="t")return trackPage(p[1]);
  if(p[0]==="exam")return examPage(p[1]||"wi");
  if(p[0]==="cert")return certPage(p[1]||"wi");
  if(p[0]==="m"){
    var m=byId(p[1]); if(!m){location.hash="#/";return}
    var a=p[2];
    if(!a)return moduleHome(m);
    if(a==="l")return lessonPage(m,+p[3]||0);
    if(a==="done")return lessonsDone(m);
    if(a==="doc")return docPage(m);
    if(a==="cards")return cardsPage(m);
    if(a==="order")return orderPage(m,p[3]);
    if(a==="quiz")return moduleQuiz(m);
    return moduleHome(m);
  }
  home();
}
window.addEventListener("hashchange",route);
route();
})();
