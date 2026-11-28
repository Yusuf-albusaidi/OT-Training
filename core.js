/* ===== Shared helpers: lesson map + document-only search (no server, no AI generation) ===== */
(function(){
"use strict";
var M=window.MODULES, SRC=window.SRC;

/* ---- lesson list for a module (built from the verbatim document) ---- */
function lessonsOf(m){
  var d=SRC[m.id]; if(!d) return [];
  var L=[{title:"About this document",kind:"overview"}];
  d.sections.forEach(function(s,si){
    if(s.type==="procedure"){
      s.groups.forEach(function(g,gi){ L.push({title:g.title.replace(/^\d+\s*·\s*/,""),kind:"group",si:si,gi:gi,full:g.title}) });
    } else if(s.type==="list" && s.id!=="3"){
      L.push({title:s.title.charAt(0)+s.title.slice(1).toLowerCase(),kind:"list",si:si});
    } else if(s.type==="list" && s.id==="3"){
      L.push({title:"Definitions",kind:"list",si:si});
    }
  });
  L.push({title:"Responsibility, references and records",kind:"tail"});
  return L;
}
function lessonIndex(m,si,gi){
  var L=lessonsOf(m);
  for(var i=0;i<L.length;i++){ var x=L[i]; if(x.si===si && (gi===undefined || x.gi===gi)) return i; }
  return 0;
}
window.Lessons={of:lessonsOf,index:lessonIndex};

/* ---- search index ---- */
var STOP={};("a an the is are was were be been of to in for on at by with from and or but if then so as it its this that these those i me my we our you your what which who whom whose how when where why do does did done can could should would shall must may might will not no yes please tell about any some than too very also into out up down over per each there their them they he she his her one more most other such only own same just s t long many much go goes going get got make made need needs happen happens happened cant dont wont isnt doesnt cannot tell give show please use scope").split(" ").forEach(function(w){STOP[w]=1});
var SYN={whole:["complete"],full:["complete"],entire:["complete"],long:["minut","second","hour","day"],duration:["minut","second","hour","day"],often:["daily","day","once","every"],frequently:["daily","day","every"],allowed:["only","used","immediate"],permitted:["only","used"],allow:["used"],put:["place"],where:["place","locat"],store:["stor"],keep:["stor"],colour:["color"],anaesthetist:["anesthetist"],reuse:["reus"],reused:["reus"],temp:["temperature"],hld:["high","level","disinfect"],ci:["chemical","indicator"],bi:["biological","indicator"],sterrad:["plasma"],opa:["cidex"],autoclave:["steam"],emergency:["flash"],immediate:["flash"],expiry:["expir"],soak:["immers"],soaking:["immers"],wash:["clean"],washing:["clean"],gauze:["sponge"],swab:["sponge"],swabs:["sponge"],"mins":["minut"],min:["minut"],"sec":["second"],secs:["second"],throw:["dispos","discard"],bin:["discard"],dump:["dispos"],dangerous:["hazard"],glove:["ppe"],gloves:["ppe"],mask:["ppe"],gown:["ppe"],apron:["ppe"],doctor:["surgeon"],patients:["patient"],hours:["hour"],log:["log"],logbook:["log","book"],strips:["strip"],strip:["strip"],tyvek:["tyvek","pouch"]};
function stem(w){
  w=w.toLowerCase().replace(/[^a-z0-9°]/g,"").replace(/colour/g,"color").replace(/anaesthe/g,"anesthe").replace(/litre/g,"liter");
  if(!w) return "";
  w=w.replace(/is(e|ed|es|ing|ation|ations|er|ers)$/,"iz$1");
  if(/^steril/.test(w)) return "steril";
  if(/^disinfect/.test(w)) return "disinfect";
  if(/^expir/.test(w)) return "expir";
  if(/^immers/.test(w)) return "immers";
  if(/^dispos/.test(w)) return "dispos";
  if(/^weigh/.test(w)) return "weigh";
  if(/^indicat/.test(w)) return "indicat";
  if(/^packag|^pack(s|ed|ing)?$/.test(w)) return "pack";
  var suf=["ations","ation","ings","ing","ied","ies","ed","es","ly","ion","s"];
  for(var i=0;i<suf.length;i++){ var s=suf[i]; if(w.length-s.length>=4 && w.slice(-s.length)===s){ w=w.slice(0,-s.length); break } }
  if(w.length>4 && w.slice(-1)==="e") w=w.slice(0,-1);
  return w;
}
function tokens(text){
  var out=[], raw=String(text).toLowerCase().replace(/[’']/g,"").split(/[^a-z0-9°]+/);
  raw.forEach(function(w){ if(!w||STOP[w]) return; var s=stem(w); if(s) out.push(s) });
  return out;
}
function expand(q){
  var base=String(q).toLowerCase().replace(/[’']/g,"").split(/[^a-z0-9°]+/), out=[], extra=[], groups=[];
  base.forEach(function(w){
    if(!w) return;
    var alts=[];
    if(SYN[w]) SYN[w].forEach(function(x){ var t=stem(x); if(t){ extra.push(t); alts.push(t) } });
    var s=STOP[w]?"":stem(w); if(s) out.push(s);
    if(s||alts.length) groups.push({t:s,alts:alts});
  });
  return {core:out,extra:extra,groups:groups};
}

var CH=null, DF={}, AVG=0, VOCAB={};
function refOf(r,g,s){
  var pre=(g.title.match(/^\s*(\d+(?:\.\d+)*)/)||[])[1]||"";
  if(!r.n) return pre||g.title;
  if(/\./.test(r.n)||/^\d+[a-z]$/.test(r.n)) return r.n;
  return pre?pre+"."+r.n:r.n;
}
var MODKEY={};
function build(){
  CH=[]; DF={}; VOCAB={};
  M.forEach(function(m){
    var d=SRC[m.id]; if(!d) return;
    var L=lessonsOf(m);
    var tag=m.code+" "+m.title;
    function add(o){
      o.mod=m; o.mid=m.id;
      var body=(o.q||"")+" "+(o.a||"")+" "+(o.r||"");
      var tk=tokens(body+" "+(o.group||""));
      var tt=tokens(tag); // module words count once
      o.tk=tk.concat(tt); CH.push(o);
    }
    d.sections.forEach(function(s,si){
      if(s.type==="text"){
        add({ref:"§"+s.id,label:s.title,q:s.items.join("\n"),lesson:0,kind:"text"});
      } else if(s.type==="list"){
        var li=lessonIndex(m,si);
        s.items.forEach(function(it){
          var txt=((it.n?it.n+" ":"")+it.t+(it.sub?"\n"+it.sub.join("\n"):"")).trim();
          add({ref:it.n&&/^\d/.test(it.n)?it.n.replace(/[:.]$/,""):("§"+s.id),label:s.title,q:txt,lesson:li,kind:"list"});
        });
      } else if(s.type==="procedure"){
        if(s.pre) add({ref:s.pre.title.split(" ")[0],label:s.pre.title,q:s.pre.items.join("\n"),lesson:lessonIndex(m,si,0),kind:"pre"});
        s.groups.forEach(function(g,gi){
          var li=lessonIndex(m,si,gi), prev="";
          g.rows.forEach(function(r){
            var why=r.r==="="?prev:r.r; if(r.r && r.r!=="=") prev=r.r;
            if(!why && g.why) why=g.why;
            var txt=r.p+(r.sub?"\n• "+r.sub.join("\n• "):"");
            add({ref:refOf(r,g,s),label:g.title,group:g.title,q:txt,r:why,lesson:li,kind:"step"});
          });
        });
      }
    });
  });
  var cnt={};M.forEach(function(m){tokens(m.code+" "+m.title).forEach(function(t){cnt[t]=(cnt[t]||0)+1})});
  M.forEach(function(m){tokens(m.code+" "+m.title).forEach(function(t){ if(cnt[t]===1 && !/^\d|^wi|^nwi/.test(t)) MODKEY[t]=m.id })});
  MODKEY.opa="wi-024";MODKEY.sterrad="wi-025";MODKEY.plasma="wi-025";MODKEY.flash="wi-026";MODKEY.cidex="wi-024";
  var N=CH.length, tot=0;
  CH.forEach(function(c){ var seen={}; tot+=c.tk.length; c.tf={}; c.tk.forEach(function(t){ c.tf[t]=(c.tf[t]||0)+1; VOCAB[t]=1; if(!seen[t]){seen[t]=1;DF[t]=(DF[t]||0)+1} }) });
  AVG=tot/Math.max(1,N);
}
function bm25(c,qt){
  var k1=1.4,b=0.7,s=0,N=CH.length,len=c.tk.length;
  qt.forEach(function(t){
    var f=c.tf[t]; if(!f) return;
    var n=DF[t]||0, idf=Math.log(1+(N-n+0.5)/(n+0.5));
    s+=idf*(f*(k1+1))/(f+k1*(1-b+b*len/AVG));
  });
  return s;
}
function rank(question,scope){
  if(!CH) build();
  var out={scored:[],qt:[],missing:[],need:1};
  var ex=expand(question), core=[]; ex.core.forEach(function(t){ if(core.indexOf(t)<0) core.push(t) });
  if(!core.length&&!ex.groups.length){out.empty=true;return out}
  var coreKnown=core.filter(function(t){return VOCAB[t]}); out.missing=core.filter(function(t){return !VOCAB[t]});
  if(!coreKnown.length&&!ex.extra.some(function(a){return VOCAB[a]})) return out;
  var G=ex.groups.filter(function(g){return (g.t&&VOCAB[g.t])||g.alts.some(function(a){return VOCAB[a]})});
  var known=coreKnown.slice(); ex.extra.forEach(function(t){ if(VOCAB[t]&&known.indexOf(t)<0) known.push(t) });
  var boostMods={};known.forEach(function(t){if(MODKEY[t])boostMods[MODKEY[t]]=1});
  scope=scope||"all";
  out.scored=CH.filter(function(c){return scope==="all"||c.mod.section===scope||c.mid===scope}).map(function(c){
    var cov=0; G.forEach(function(g){ if((g.t&&c.tf[g.t])||g.alts.some(function(a){return c.tf[a]})) cov++ });
    var sc=bm25(c,known); if(boostMods[c.mid]) sc*=1.7; if(c.kind==="step") sc*=1.1;
    return {c:c,s:sc,cov:cov/G.length};
  }).filter(function(x){return x.s>0}).sort(function(a,b){return b.s-a.s});
  out.qt=known; out.need=G.length>=2?0.5:1;
  return out;
}
function search(question,scope){
  var r=rank(question,scope);
  if(r.empty) return {empty:true,hits:[],missing:[]};
  if(!r.scored.length) return {hits:[],missing:r.missing,qt:r.qt};
  var top=r.scored[0];
  if(top.cov<r.need || top.s<1.2) return {hits:[],missing:r.missing,weak:true,qt:r.qt};
  var hits=[top];
  for(var i=1;i<r.scored.length&&hits.length<3;i++){ if(r.scored[i].s>=top.s*0.6 && r.scored[i].cov>=r.need) hits.push(r.scored[i]) }
  return {hits:hits,missing:r.missing,qt:r.qt};
}
/* ranked list for the Search tab and for the AI assistant */
function find(question,scope,limit){
  var r=rank(question,scope);
  var res=r.scored.filter(function(x){return x.cov>=r.need && x.s>=1.2}).slice(0,limit||20);
  return {results:res,qt:r.qt,missing:r.missing,empty:!!r.empty};
}
window.Chat={search:search,find:find,build:build,tokens:tokens};
})();
