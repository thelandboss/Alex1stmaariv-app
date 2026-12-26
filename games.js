/* Siddur on Screen: games and puzzles. Free, offline, no ads.
   Copyright 2026 Acres Global LTD. All rights reserved. */
(function(){
"use strict";
var CSS=""+
"#gm{position:fixed;inset:0;z-index:200;background:var(--bg);color:var(--fg);display:none;flex-direction:column;font-family:inherit}"+
"#gm.on{display:flex}"+
"#gm header.gh{display:flex;align-items:center;gap:8px;padding:calc(env(safe-area-inset-top,0px) + 8px) 10px 8px;border:0;border-bottom:2px solid #e8b23a;margin:0;position:static;background:var(--solid)}"+
"#gm .gh b{flex:1;text-align:center;font-size:18px}"+
"#gm button{font-family:inherit;color:var(--fg);background:var(--card);border:1px solid var(--line);border-radius:12px;min-height:40px;padding:6px 12px;font-size:15px;cursor:pointer;margin:0;width:auto}"+
"#gm button.pri{background:linear-gradient(#ffd25a,#f0b429);color:#111;border-color:#f0b429;font-weight:700}"+
"#gm button.sel{border-color:#ffd25a;box-shadow:0 0 0 2px #ffd25a inset}"+
"#gmb{flex:1;overflow:auto;padding:10px 10px calc(env(safe-area-inset-bottom,0px) + 16px);max-width:620px;width:100%;margin:0 auto;box-sizing:border-box}"+
".g-row{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:8px 0}"+
".g-card{display:block;width:100%!important;text-align:left;margin:0 0 8px!important;padding:12px 14px!important}"+
".g-card b{display:block;font-size:17px}.g-card small{color:var(--muted)}"+
".g-nums{display:grid;grid-template-columns:repeat(9,1fr);gap:3px;margin:8px 0}#gm .g-nums button{padding:0;font-size:20px;min-height:46px}"+
".g-h{margin:14px 0 8px;font-size:14px;color:var(--accent);text-transform:uppercase;letter-spacing:.08em}"+
".g-stat{text-align:center;color:var(--muted);font-size:14px;margin:4px 0;min-height:20px}"+
".g-win{text-align:center;border:2px solid #ffd25a;border-radius:14px;padding:12px;margin:10px 0;background:var(--card);font-size:17px}"+
".g-grid{display:grid;gap:2px;margin:0 auto;width:100%;max-width:min(100%,62vh);touch-action:manipulation}"+
"#gm .g-grid button{min-height:0;min-width:0;padding:0;border-radius:4px;aspect-ratio:1/1;width:100%;font-weight:700;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;line-height:1}"+
".g-grid.sdk button{font-size:clamp(16px,5.4vw,26px)}"+
".g-notes{display:grid;grid-template-columns:repeat(3,1fr);width:100%;height:100%;font-size:9px;font-weight:400;place-items:center}"+
"#gm .cw button.blk{visibility:hidden}"+
"#gm .cw button.wrd{background:var(--cue)}#gm .cw button.cur{background:#e8b23a;color:#111}"+
"#gm .cw button.wrong{color:#ff8a8a}#gm .cw button.cur.wrong{color:#8a0010}"+
".cw button i{position:absolute;top:1px;inset-inline-start:2px;font-size:8px;font-style:normal;font-weight:400}"+
".g-clue{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:8px 10px;margin:8px 0;text-align:center;min-height:22px}"+
".g-kb{display:flex;flex-wrap:wrap;gap:4px;justify-content:center;margin:6px 0}"+
"#gm .g-kb button{padding:0;min-width:30px;width:8.6%;max-width:46px;min-height:42px;font-size:18px}"+
".g-list{font-size:14px;line-height:1.5}.g-list p{margin:3px 0;cursor:pointer}.g-list p.done{opacity:.5;text-decoration:line-through}"+
"#gm .ws button.hit{background:#1f7a4d;color:#fff}"+
".g-tiles{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:10px 0;min-height:52px}"+
"#gm .g-tiles button{min-width:46px;min-height:50px;font-size:26px}"+
"#gm .g-tiles button.used{visibility:hidden}"+
".g-two{display:grid;grid-template-columns:1fr 1fr;gap:8px}"+
"#gm .g-two button,#gm .g-cards button{width:100%;min-height:52px}"+
"#gm button.gone{opacity:.25;pointer-events:none}#gm button.no{background:#a3232f;color:#fff}#gm button.yes{background:#1f7a4d;color:#fff}"+
".g-cards{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}"+
"#gm .g-cards button{min-height:72px;font-size:15px;padding:4px;overflow-wrap:anywhere}"+
"#gm .g-pad{display:grid;gap:8px;max-width:340px;margin:10px auto}"+
"#gm .g-pad button{aspect-ratio:1/1;width:100%}#gm .g-pad button.lit{background:#ffd25a}"+
"#gm[data-sk=neon]{--bg:#04100a;--fg:#d9f7e6;--muted:#9fc9b0;--accent:#7ef0b0;--card:#0a1c12;--solid:#071710;--line:#1f5c3c;--sc:#08180f;--sg:#d9f7e6;--su:#4df29a;--sp:#0f2c1c;--ss:#1c5c39;--sst:#f0fff6;--scur:#4df29a;--scut:#03150b;--sbox:#3fae73;--sgl:0 0 7px rgba(77,242,154,.65)}"+
"#gm[data-sk=calm]{--bg:#0e1512;--fg:#cfdcd4;--muted:#9db0a5;--accent:#93d5ae;--card:#17211c;--solid:#131c18;--line:#33473c;--sc:#151f1a;--sg:#cfdcd4;--su:#93d5ae;--sp:#1e2c25;--ss:#2f4a3b;--sst:#eef7f1;--scur:#93d5ae;--scut:#0b1a12;--sbox:#64806f;--sgl:none}"+
"#gm[data-sk=royal]{--sc:rgba(12,24,64,.75);--sg:#ffd25a;--su:#eef1fb;--sp:#1d3570;--ss:#2a4a9a;--sst:#fff;--scur:#ffd25a;--scut:#111;--sbox:#5fd0ff;--sgl:none}"+
"#gm[data-sk=day]{--bg:#f4f3ec;--fg:#16241c;--muted:#465a4f;--accent:#0b6b3a;--card:#fff;--solid:#e9ece4;--line:#9fb0a5;--sc:#fff;--sg:#16241c;--su:#0b6b3a;--sp:#e3efe6;--ss:#bfe3cc;--sst:#0c2416;--scur:#0b6b3a;--scut:#fff;--sbox:#33443a;--sgl:none}"+
".g-board{position:relative;max-width:min(100%,62vh);margin:0 auto}.g-board .g-grid{max-width:100%;border:2px solid var(--sbox);border-radius:10px;padding:3px}"+
"#gm[data-sk=neon] .g-board .g-grid{box-shadow:0 0 18px rgba(77,242,154,.35),inset 0 0 14px rgba(77,242,154,.12)}"+
"#gm .g-grid.sdk button{background:var(--sc);color:var(--su);border:1px solid var(--line);text-shadow:var(--sgl);border-radius:6px;transition:background-color .15s}"+
"#gm .sdk button.giv{color:var(--sg);text-shadow:none}"+
"#gm .sdk button.peer{background:var(--sp)}"+
"#gm .sdk button.same{background:var(--ss);color:var(--sst)}"+
"#gm .sdk button.cur{background:var(--scur);color:var(--scut);text-shadow:none;box-shadow:0 0 12px var(--scur)}"+
"#gm .sdk button.bad{background:#5a1a20;color:#ffd0c9;text-decoration:underline wavy;text-shadow:none}"+
"#gm .sdk button:nth-child(9n+3),#gm .sdk button:nth-child(9n+6){margin-right:3px;box-shadow:4px 0 0 -1px var(--sbox)}"+
"#gm .sdk button:nth-child(n+19):nth-child(-n+27),#gm .sdk button:nth-child(n+46):nth-child(-n+54){margin-bottom:3px}"+
"#gm .sdk button.cur .g-notes{color:var(--scut)}.g-notes .hi{font-weight:800;color:var(--su);font-size:11px}"+
"@keyframes gpop{0%{transform:scale(.6)}60%{transform:scale(1.18)}100%{transform:scale(1)}}@keyframes gshake{20%,60%{transform:translateX(-3px)}40%,80%{transform:translateX(3px)}}"+
"@keyframes gsweep{40%{background:var(--su);color:var(--scut);transform:scale(1.1)}}"+
"#gm .sdk button.pop{animation:gpop .3s ease-out}#gm .sdk button.shake{animation:gshake .4s}#gm .sdk button.sweep{animation:gsweep .55s ease-out}"+
".g-veil{display:none!important}.paused .g-veil{display:block!important;position:absolute;inset:0;width:100%!important;background:var(--solid)!important;font-size:18px!important}.paused .g-grid{visibility:hidden}"+
".g-bar{height:5px;border-radius:3px;background:var(--line);max-width:min(100%,62vh);margin:4px auto 8px;overflow:hidden}.g-bar i{display:block;height:100%;width:0;background:var(--su,#4df29a);box-shadow:var(--sgl);transition:width .3s}"+
"#gm .g-nums button span{display:block;font-size:22px;font-weight:700;color:var(--su,inherit)}.g-nums small{display:block;font-size:9px;color:var(--muted)}#gm .g-nums button.full{opacity:.45}"+
".g-looks{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}"+
".g-burst{position:absolute;inset:0;pointer-events:none;overflow:hidden}.g-burst i{position:absolute;top:-10px;width:8px;height:12px;border-radius:2px;animation:gfall linear forwards}@keyframes gfall{to{transform:translateY(105vh) rotate(540deg)}}"+
"@media (prefers-reduced-motion:reduce){#gm *{animation:none!important;transition:none!important}}"+
".g-he{font-family:'Frank Ruhl Libre','David Libre','Noto Serif Hebrew',serif}";

var st0={best:{},days:[],sdk:null};
var store=st0;
try{var j=JSON.parse(localStorage.getItem("siddur-games")||"null");if(j&&j.best)store=j;}catch(e){}
function save(){try{localStorage.setItem("siddur-games",JSON.stringify(store));}catch(e){}}

function today(){var d=new Date();return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);}
function streak(){var n=0,d=new Date();function k(x){return x.getFullYear()+"-"+("0"+(x.getMonth()+1)).slice(-2)+"-"+("0"+x.getDate()).slice(-2);}
  if(store.days.indexOf(k(d))<0)d.setDate(d.getDate()-1);
  while(store.days.indexOf(k(d))>=0){n++;d.setDate(d.getDate()-1);}return n;}
function solvedDaily(){var t=today();if(store.days.indexOf(t)<0){store.days.push(t);store.days=store.days.slice(-400);save();}}
/* seeded random numbers so the daily puzzle is the same on every phone */
function rng(seed){var h=2166136261;for(var i=0;i<seed.length;i++){h^=seed.charCodeAt(i);h=Math.imul(h,16777619);}
  return function(){h+=0x6D2B79F5;var t=h;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};}
function free(){return rng(String(Date.now())+Math.random());}
function shuf(a,R){a=a.slice();for(var i=a.length-1;i>0;i--){var k=Math.floor(R()*(i+1)),t=a[i];a[i]=a[k];a[k]=t;}return a;}
function fmt(s){return Math.floor(s/60)+":"+("0"+(s%60)).slice(-2);}
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;}
function btn(text,fn,cls){var b=el("button",cls,text);b.type="button";b.onclick=fn;return b;}
function row(){var r=el("div","g-row");for(var i=0;i<arguments.length;i++)r.appendChild(arguments[i]);return r;}

var root,body,title,stack=[],timer=null,keyFn=null;
function stopTimer(){if(timer){clearInterval(timer);timer=null;}}
/* counts only while the games screen is visible */
function clock(node,start,onTick){var s=start||0;stopTimer();node.textContent=fmt(s);
  timer=setInterval(function(){if(document.hidden)return;s++;node.textContent=fmt(s);if(onTick)onTick(s);},1000);
  return function(){return s;};}
function record(key,val,lower){var old=store.best[key];if(old==null||(lower?val<old:val>old)){store.best[key]=val;save();return true;}return false;}
function screen(name,draw){stopTimer();keyFn=null;root.removeAttribute("data-sk");title.textContent=name;body.innerHTML="";body.scrollTop=0;draw();}
function go(name,draw){stack.push([name,draw]);screen(name,draw);}
function back(){stack.pop();if(!stack.length){close();return;}var t=stack[stack.length-1];screen(t[0],t[1]);}
function again(){var t=stack[stack.length-1];screen(t[0],t[1]);}
function win(msg,next){stopTimer();var w=el("div","g-win");w.appendChild(el("div",null,msg));w.appendChild(row(btn("Play again",next||again,"pri"),btn("All games",menu)));body.insertBefore(w,body.firstChild);body.scrollTop=0;}
function menu(){stack=[];go("Games and puzzles",home);}
function levels(name,list,play){go(name,function(){list.forEach(function(l){var b=btn("",function(){go(name+": "+l[0],function(){play(l[1],l[0]);});},"g-card");
  b.appendChild(el("b",null,l[0]));var bk=store.best[name+"|"+l[0]];b.appendChild(el("small",null,l[2]+(bk!=null?" · Best "+(l[3]==="pts"?bk:fmt(bk)):"")));body.appendChild(b);});});}

/* ---------- Words ---------- */
var FIN={"ך":"כ","ם":"מ","ן":"נ","ף":"פ","ץ":"צ"};
function bare(s){return s.replace(/[\u0591-\u05C7]/g,"").replace(/[ךםןףץ]/g,function(c){return FIN[c];});}
var SACRED=["יהוה","אלהימ","אדני","אל","שדי","אלוה","אלהינו","אלהי","צבאות","אהיה","יה","אלקימ","השמ"];
var HW=null;
function hebWords(){if(HW)return HW;var seen={},out=[];
  (typeof DICT!=="undefined"?DICT:[]).forEach(function(d){
    var h=d[0];if(/\s|־|[׳״'"]/.test(h))return;var w=bare(h);
    if(!/^[א-ת]{2,8}$/.test(w)||seen[w]||SACRED.indexOf(w)>=0)return;
    var m=hp(String(d[2])).split(/[;,(]/)[0].trim();
    if(!m||m.length>26||/\b(God|Higher Power|Hashem|Almighty|Name|Lord|Master)\b/i.test(m)||/^(and|in|from|with|for|that|who|as|of) /i.test(m))return;
    seen[w]=1;out.push({w:w,h:h,m:m,t:d[1]});});
  HW=out;return out;}
var EN=("TORAH:The five books of Moses|SHABBAT:The weekly day of rest|SIDDUR:The daily prayer book|MACHZOR:Prayer book for the High Holy Days|SHEMA:Declaration of one HaShem, said morning and night|AMIDAH:The standing prayer|KADDISH:Prayer of praise said by mourners|KIDDUSH:Blessing over wine that sanctifies the day|HAVDALAH:Ceremony that ends Shabbat|CHALLAH:Braided loaf for Shabbat|MATZAH:Unleavened bread|MAROR:Bitter herbs at the Seder|CHAROSET:Sweet Seder mix that recalls mortar|SEDER:Ordered Passover meal|HAGGADAH:Book read at the Passover table|PESACH:Festival of freedom from Egypt|SHAVUOT:Festival of the giving of the Torah|SUKKOT:Festival of booths|SUKKAH:Booth roofed with branches|LULAV:Palm branch waved in autumn|ETROG:Fragrant citron|SHOFAR:Ram's horn|PURIM:Holiday of Esther|ESTHER:Queen who saved her people|MORDECHAI:Esther's cousin and guardian|CHANUKAH:Eight nights of light|MENORAH:Seven-branched lamp of the Temple|DREIDEL:Four-sided spinning top|TEFILLIN:Boxes and straps worn at weekday prayer|TALLIT:Prayer shawl|TZITZIT:Fringes on a four-cornered garment|MEZUZAH:Scroll fixed to a doorpost|KIPPAH:Head covering|SYNAGOGUE:House of prayer and gathering|MINYAN:Quorum of ten for public prayer|RABBI:Teacher of Torah|CANTOR:Leader of sung prayer|PSALMS:Book of 150 sacred songs|DAVID:Shepherd who became king|SOLOMON:Builder of the First Temple|MOSES:He led Israel out of Egypt|AARON:First High Priest|MIRIAM:She sang at the sea|ABRAHAM:First of the patriarchs|SARAH:First of the matriarchs|ISAAC:Son whose name means laughter|REBECCA:She drew water at the well|JACOB:He was renamed Israel|RACHEL:She is remembered near Bethlehem|LEAH:Mother of Judah|JOSEPH:Dreamer who rose in Egypt|JUDAH:Son of Jacob whose name means thanks|SINAI:Mountain of the Ten Commandments|JERUSALEM:City toward which Jews pray|ZION:Poetic name for Jerusalem|ISRAEL:Name given after wrestling through the night|GALILEE:Northern region with a famous sea|CARMEL:Mountain where Elijah stood|ELIJAH:Prophet welcomed at the Seder|JORDAN:River crossed to enter the land|NEGEV:Southern desert|EDEN:The first garden|NOAH:He built the ark|EXODUS:Going out from Egypt|COVENANT:Binding promise, brit in Hebrew|MITZVAH:A commandment|TZEDAKAH:Righteous giving|TESHUVAH:Return and repentance|SHALOM:Peace, hello and goodbye|AMEN:Response that affirms a blessing|BLESSING:A bracha, in English|PRAYER:Tefillah, in English|FAST:Going without food, as on Yom Kippur|OMER:Count kept between two spring festivals|PSALM:One song of praise from Tehillim|PROPHET:One who carries a message from HaShem|TEMPLE:The holy house in Jerusalem|LEVITE:Member of the tribe that sang in the Temple|SCROLL:Rolled parchment|SCRIBE:A sofer, in English|HEBREW:Language of this prayer book|HONEY:Dipped with apples for a sweet year|APPLE:Fruit dipped on Rosh Hashanah|WINE:Poured for Kiddush|CANDLES:Lit before Shabbat begins|LAMP:It gives light|OLIVE:Its oil lit the Temple lamp|DOVE:It returned to the ark with a leaf|MANNA:Food that fell in the wilderness|DESERT:Where Israel wandered forty years|TRIBE:One of twelve families of Israel|PEACE:What Shalom means|LIGHT:First thing called into being|WISDOM:What Solomon asked for|MERCY:Rachamim, in English|JUSTICE:Pursue it, says Deuteronomy|KINDNESS:Chesed, in English|STUDY:Learning, a daily duty").split("|").map(function(x){var p=x.split(":");return{w:p[0],m:p[1]};});

/* ---------- Sudoku ---------- */
function candidates(g,i){var used=0,r=Math.floor(i/9),c=i%9,br=r-r%3,bc=c-c%3;
  for(var k=0;k<9;k++){used|=1<<g[r*9+k];used|=1<<g[k*9+c];used|=1<<g[(br+Math.floor(k/3))*9+bc+k%3];}
  return ~used&1022;}
function solve(g,limit,R){var best=-1,bm=0,bn=10;
  for(var i=0;i<81;i++){if(g[i])continue;var m=candidates(g,i),n=0,x=m;while(x){x&=x-1;n++;}
    if(n<bn){best=i;bm=m;bn=n;if(n<2)break;}}
  if(best<0)return 1;var ds=[];for(var d=1;d<10;d++)if(bm&(1<<d))ds.push(d);if(R)ds=shuf(ds,R);
  var found=0;for(var j=0;j<ds.length;j++){g[best]=ds[j];found+=solve(g,limit-found,R);if(found>=limit){if(R)return found;break;}}
  g[best]=0;return found;}
function makeSudoku(clues,R){var full=new Array(81).fill(0);solve(full,1,R);var p=full.slice(),left=81;
  var order=shuf(Array.from({length:81},function(_,i){return i;}),R);
  for(var k=0;k<81&&left>clues;k++){var i=order[k],v=p[i];if(!v)continue;p[i]=0;
    if(solve(p.slice(),2)!==1)p[i]=v;else left--;}
  return{p:p,s:full};}
/* Sudoku looks. Text is kept well above the 4.5 to 1 contrast guideline; night looks avoid pure white on pure black. */
var LOOKS=[["auto","Auto"],["neon","Neon night"],["calm","Calm night"],["royal","Royal"],["day","Day"]];
function lookNow(){var k=store.look||"auto";if(k!=="auto")return k;var h=new Date().getHours();return(h>=19||h<7)?"neon":"royal";}
function calm(){try{return matchMedia("(prefers-reduced-motion: reduce)").matches;}catch(e){return false;}}
function buzz(p){try{if(navigator.vibrate&&!calm())navigator.vibrate(p);}catch(e){}}
var UNITS=(function(){var u=[];for(var i=0;i<9;i++){var r=[],c=[],b=[];for(var k=0;k<9;k++){r.push(i*9+k);c.push(k*9+i);b.push((Math.floor(i/3)*3+Math.floor(k/3))*9+(i%3)*3+k%3);}u.push(r,c,b);}return u;})();
function peersOf(i){var o={};UNITS.forEach(function(u){if(u.indexOf(i)>=0)u.forEach(function(k){if(k!==i)o[k]=1;});});return Object.keys(o).map(Number);}
function burst(){if(calm())return;var box=el("div","g-burst");for(var i=0;i<60;i++){var s=el("i");s.style.left=Math.random()*100+"%";s.style.animationDelay=Math.random()*.5+"s";s.style.animationDuration=1.3+Math.random()+"s";s.style.background=["#39e58c","#ffd25a","#5fd0ff","#d7f5e3"][i%4];box.appendChild(s);}root.appendChild(box);setTimeout(function(){box.remove();},2800);}
function sudoku(clues,label,daily,resume){
  var R=daily?rng("sdk"+today()):free(),g;
  if(resume&&store.sdk){g=store.sdk;}else{var m=makeSudoku(clues,R);g={p:m.p,s:m.s,v:m.p.slice(),n:{},t:0,label:label,daily:daily?today():null,done:false,miss:0};}
  var cur=-1,pick=0,notes=false,paused=false,hist=[];
  root.setAttribute("data-sk",lookNow());
  var looks=el("div","g-looks");LOOKS.forEach(function(l){var b=btn(l[1],function(){store.look=l[0];save();root.setAttribute("data-sk",lookNow());marks();});b.dataset.k=l[0];looks.appendChild(b);});
  function marks(){Array.prototype.forEach.call(looks.children,function(b){b.classList.toggle("sel",b.dataset.k===(store.look||"auto"));});}
  var stat=el("div","g-stat"),time=el("span"),info=el("span");stat.appendChild(time);stat.appendChild(info);body.appendChild(stat);
  var bar=el("div","g-bar"),fill=el("i");bar.appendChild(fill);body.appendChild(bar);
  var wrap=el("div","g-board");body.appendChild(wrap);
  var grid=el("div","g-grid sdk");grid.style.gridTemplateColumns="repeat(9,1fr)";grid.dir="ltr";wrap.appendChild(grid);
  var veil=btn("Paused. Tap to go on.",function(){pause(false);},"g-veil");wrap.appendChild(veil);
  var cells=[];for(var i=0;i<81;i++){(function(i){var b=btn("",function(){tap(i);});b.setAttribute("aria-label","Row "+(Math.floor(i/9)+1)+", column "+(i%9+1));cells.push(b);grid.appendChild(b);})(i);}
  var pad=el("div","g-nums"),keys=[];for(var d=1;d<=9;d++){(function(d){var b=btn("",function(){num(d);});b.appendChild(el("span",null,d));b.appendChild(el("small"));keys.push(b);pad.appendChild(b);})(d);}body.appendChild(pad);
  var nb=btn("Notes off",function(){notes=!notes;nb.textContent=notes?"Notes on":"Notes off";nb.classList.toggle("sel",notes);});
  var pb=btn("Pause",function(){pause(!paused);});
  body.appendChild(row(nb,btn("Erase",function(){put(0);}),btn("Undo",undo),btn("Hint",hint),btn("Fill notes",fillNotes),pb));
  body.appendChild(el("div","g-h","Look"));body.appendChild(looks);marks();
  var secs=clock(time,g.t,function(s){g.t=s;keep();}),run=true;
  function keep(){store.sdk=g.done?null:g;save();}
  function pause(on){if(g.done||on===paused)return;paused=on;wrap.classList.toggle("paused",on);pb.textContent=on?"Resume":"Pause";
    if(on){g.t=secs();stopTimer();time.textContent=fmt(g.t);keep();}else secs=clock(time,g.t,function(s){g.t=s;keep();});}
  function tap(i){cur=i;if(g.v[i])pick=g.v[i];else if(pick&&armed)put(pick);paint();}
  /* tap a number first, then tap squares, or tap a square first, then a number */
  var armed=false;
  function num(d){if(cur>=0&&!g.p[cur]&&!armed&&g.v[cur]!==g.s[cur]){pick=d;put(d);}else{armed=!(armed&&pick===d);pick=d;cur=-1;paint();}}
  function put(d){if(g.done||paused||cur<0||g.p[cur])return;var i=cur,h={i:i,v:g.v[i],n:(g.n[i]||[]).slice(),peers:[]};
    if(d&&!notes&&g.v[i]===d)return;hist.push(h);
    if(notes&&d){var a=g.n[i]||[],at=a.indexOf(d);if(at<0)a.push(d);else a.splice(at,1);g.n[i]=a;g.v[i]=0;keep();paint();return;}
    g.v[i]=d;delete g.n[i];
    if(d&&d!==g.s[i]){g.miss++;keep();paint();anim([i],"shake");buzz(60);return;}
    if(d){peersOf(i).forEach(function(k){var a=g.n[k];if(a&&a.indexOf(d)>=0){h.peers.push([k,a.slice()]);a.splice(a.indexOf(d),1);}});}
    keep();paint();if(d){anim([i],"pop");buzz(12);glow(i);check();}}
  function glow(i){var done=[];UNITS.forEach(function(u){if(u.indexOf(i)>=0&&u.every(function(k){return g.v[k]===g.s[k];}))u.forEach(function(k,n){done.push([k,n]);});});
    if(!done.length)return;buzz([20,30,20]);done.forEach(function(x){var b=cells[x[0]];setTimeout(function(){anim([x[0]],"sweep");},x[1]*45);});}
  function anim(list,cls){if(calm())return;list.forEach(function(k){var b=cells[k];b.classList.remove(cls);void b.offsetWidth;b.classList.add(cls);setTimeout(function(){b.classList.remove(cls);},700);});}
  function undo(){if(g.done||paused)return;var h=hist.pop();if(!h)return;cur=h.i;g.v[h.i]=h.v;g.n[h.i]=h.n;h.peers.forEach(function(p){g.n[p[0]]=p[1];});keep();paint();}
  function fillNotes(){if(g.done||paused)return;for(var i=0;i<81;i++){if(g.v[i])continue;var used={};peersOf(i).forEach(function(k){if(g.v[k]===g.s[k])used[g.v[k]]=1;});g.n[i]=[1,2,3,4,5,6,7,8,9].filter(function(d){return !used[d];});}keep();paint();}
  function hint(){if(g.done||paused)return;if(cur<0||g.v[cur]===g.s[cur]){cur=-1;var bestN=10;for(var i=0;i<81;i++){if(g.v[i]===g.s[i])continue;var c=candidates(g.v.map(function(v,k){return v===g.s[k]?v:0;}),i),n=0;while(c){c&=c-1;n++;}if(n<bestN){bestN=n;cur=i;}}}
    if(cur<0)return;var was=notes;notes=false;pick=g.s[cur];put(g.s[cur]);notes=was;}
  function paint(){var sel=cur>=0&&g.v[cur]?g.v[cur]:pick,count=[0,0,0,0,0,0,0,0,0,0],right=0;
    cells.forEach(function(b,i){var v=g.v[i];var keepc=["pop","shake","sweep"].filter(function(c){return b.classList.contains(c);});b.className=keepc.join(" ");b.textContent="";
      if(v){b.textContent=v;if(v===g.s[i]){count[v]++;right++;}}else if(g.n[i]&&g.n[i].length){var nn=el("span","g-notes");for(var d=1;d<=9;d++){var s=el("span",null,g.n[i].indexOf(d)>=0?d:"");if(d===sel)s.className="hi";nn.appendChild(s);}b.appendChild(nn);}
      if(g.p[i])b.classList.add("giv");
      if(cur>=0){var sr=Math.floor(i/9)===Math.floor(cur/9),sc=i%9===cur%9,sb=Math.floor(i/27)===Math.floor(cur/27)&&Math.floor(i%9/3)===Math.floor(cur%9/3);if(sr||sc||sb)b.classList.add("peer");}
      if(sel&&v===sel)b.classList.add("same");if(v&&v!==g.s[i])b.classList.add("bad");if(i===cur)b.classList.add("cur");});
    keys.forEach(function(k,n){var left=9-count[n+1];k.lastChild.textContent=left?left+" left":"✓";k.classList.toggle("full",!left);k.classList.toggle("sel",armed&&pick===n+1);});
    fill.style.width=Math.round(right/81*100)+"%";
    info.textContent=" · "+g.label+" · Mistakes "+g.miss;}
  function check(){if(g.v.every(function(v,i){return v===g.s[i];})){g.done=true;store.sdk=null;var t=secs();
    var nw=record("Sudoku|"+g.label,t,true);if(g.daily===today())solvedDaily();save();burst();buzz([40,60,40,60,120]);win("Solved in "+fmt(t)+(nw?". A new best!":".")+(g.miss?"":" Flawless, no mistakes."),menu);}}
  keyFn=function(e){var k=e.key;if(k>="1"&&k<="9"){e.preventDefault();if(cur>=0)put(+k);}else if(k==="Backspace"||k==="Delete"){e.preventDefault();put(0);}
    else if(k.indexOf("Arrow")===0){e.preventDefault();if(cur<0)cur=0;else cur=(cur+({ArrowLeft:80,ArrowRight:1,ArrowUp:72,ArrowDown:9})[k])%81;armed=false;paint();}};
  paint();}

/* ---------- Crossword ---------- */
function layout(words,N,max,R){
  var best=null;
  for(var tries=0;tries<30;tries++){
    var g=new Array(N*N).fill(""),placed=[],pool=shuf(words.filter(function(w){return w.w.length>=3&&w.w.length<=N;}),R).slice(0,260);
    var first=pool.slice(0,40).sort(function(a,b){return b.w.length-a.w.length;})[0];if(!first)break;
    put(first,Math.floor(N/2),Math.floor((N-first.w.length)/2),0);
    for(var pass=0;pass<2;pass++)for(var i=0;i<pool.length&&placed.length<max;i++){var it=pool[i];
      if(placed.some(function(p){return p.it.w===it.w;}))continue;var opts=[];
      placed.forEach(function(p){for(var a=0;a<p.it.w.length;a++)for(var b=0;b<it.w.length;b++){if(p.it.w[a]!==it.w[b])continue;
        var d=1-p.d,r=p.r+(p.d?a:0)-(d?b:0),c=p.c+(p.d?0:a)-(d?0:b),x=fits(it.w,r,c,d);if(x>0)opts.push([x+R(),r,c,d]);}});
      if(opts.length){opts.sort(function(a,b){return b[0]-a[0];});put(it,opts[0][1],opts[0][2],opts[0][3]);}}
    if(!best||placed.length>best.placed.length)best={g:g,placed:placed};
    if(placed.length>=max)break;
  }
  function at(r,c){return r<0||c<0||r>=N||c>=N?"":g[r*N+c];}
  function fits(w,r,c,d){var dr=d?1:0,dc=d?0:1,n=w.length,cross=0;
    if(r<0||c<0||r+dr*(n-1)>=N||c+dc*(n-1)>=N)return 0;
    if(at(r-dr,c-dc)||at(r+dr*n,c+dc*n))return 0;
    for(var k=0;k<n;k++){var y=r+dr*k,x=c+dc*k,v=g[y*N+x];
      if(v){if(v!==w[k])return 0;if(placed.some(function(p){return p.d===d&&covers(p,y,x);}))return 0;cross++;}
      else if(at(y+dc,x+dr)||at(y-dc,x-dr))return 0;}
    return cross&&cross<n?cross:0;}
  function covers(p,y,x){var k=p.d?y-p.r:x-p.c;return(p.d?x===p.c:y===p.r)&&k>=0&&k<p.it.w.length;}
  function put(it,r,c,d){for(var k=0;k<it.w.length;k++)g[(r+(d?k:0))*N+c+(d?0:k)]=it.w[k];placed.push({it:it,r:r,c:c,d:d});}
  return best;}
function crossword(cfg,label,he,daily){
  var N=cfg[0],max=cfg[1],R=daily?rng("cw"+(he?"h":"e")+today()):free();
  var L=layout(he?hebWords():EN,N,max,R);
  var num={},n=0,clues=[];
  L.placed.slice().sort(function(a,b){return a.r-b.r||a.c-b.c;}).forEach(function(p){var i=p.r*N+p.c;if(!num[i])num[i]=++n;
    p.n=num[i];p.cells=[];for(var k=0;k<p.it.w.length;k++)p.cells.push(i+k*(p.d?N:1));clues.push(p);});
  var v={},wrong={},cur=clues[0].cells[0],word=clues[0],done=false;
  var time=el("div","g-stat");body.appendChild(time);
  var grid=el("div","g-grid cw"+(he?" g-he":""));grid.style.gridTemplateColumns="repeat("+N+",1fr)";grid.dir=he?"rtl":"ltr";body.appendChild(grid);
  var cells=[];for(var i=0;i<N*N;i++){(function(i){var b=btn("",function(){tap(i);},L.g[i]?"":"blk");cells.push(b);grid.appendChild(b);})(i);}
  var clue=el("div","g-clue");body.appendChild(clue);
  var kb=el("div","g-kb"+(he?" g-he":""));kb.dir=he?"rtl":"ltr";
  (he?"אבגדהוזחטיכלמנסעפצקרשת":"QWERTYUIOPASDFGHJKLZXCVBNM").split("").forEach(function(ch){kb.appendChild(btn(ch,function(){type(ch);}));});
  kb.appendChild(btn("⌫",erase));body.appendChild(kb);
  body.appendChild(row(btn("Check",function(){wrong={};Object.keys(v).forEach(function(i){if(v[i]&&v[i]!==L.g[i])wrong[i]=1;});paint();}),
    btn("Reveal letter",function(){if(done)return;v[cur]=L.g[cur];delete wrong[cur];step(1);paint();check();})));
  var list=el("div","g-list");[0,1].forEach(function(d){list.appendChild(el("div","g-h",d?"Down":"Across"));
    clues.filter(function(p){return p.d===d;}).forEach(function(p){var e=el("p",null,p.n+". "+p.it.m);e.onclick=function(){word=p;cur=p.cells[0];paint();body.scrollTop=0;};list.appendChild(e);p.el=e;});});
  body.appendChild(list);
  var secs=clock(time,0);
  function at(i){return clues.filter(function(p){return p.cells.indexOf(i)>=0;});}
  function tap(i){var w=at(i);if(!w.length)return;if(i===cur&&w.length>1)word=w[0]===word?w[1]:w[0];else if(w.indexOf(word)<0)word=w[0];cur=i;paint();}
  function step(s){var k=word.cells.indexOf(cur)+s;if(k>=0&&k<word.cells.length)cur=word.cells[k];}
  function type(ch){if(done)return;v[cur]=ch;delete wrong[cur];step(1);paint();check();}
  function erase(){if(done)return;if(!v[cur])step(-1);delete v[cur];delete wrong[cur];paint();}
  function paint(){cells.forEach(function(b,i){if(!L.g[i])return;b.className=(word.cells.indexOf(i)>=0?"wrd ":"")+(i===cur?"cur ":"")+(wrong[i]?"wrong":"");
    b.textContent=v[i]||"";if(num[i])b.appendChild(el("i",null,num[i]));});
    clue.textContent=word.n+(word.d?" Down: ":" Across: ")+word.it.m+" ("+word.it.w.length+")";
    clues.forEach(function(p){p.el.classList.toggle("done",p.cells.every(function(i){return v[i]===L.g[i];}));});}
  function check(){for(var i=0;i<N*N;i++)if(L.g[i]&&v[i]!==L.g[i])return;done=true;var t=secs();
    var nw=record((he?"Hebrew crossword":"English crossword")+"|"+label,t,true);if(daily)solvedDaily();win("Solved in "+fmt(t)+(nw?". A new best!":"."),daily?menu:again);}
  keyFn=function(e){if(e.key==="Backspace"){e.preventDefault();erase();}else if(e.key.length===1){var ch=he?e.key:e.key.toUpperCase();if((he?/[א-ת]/:/[A-Z]/).test(ch))type(FIN[ch]||ch);}};
  paint();}

/* ---------- Word search ---------- */
function wordSearch(cfg,label,he){
  var N=cfg[0],count=cfg[1],dirs=cfg[2],R=free(),ab=he?"אבגדהוזחטיכלמנסעפצקרשת":"ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  var g=new Array(N*N).fill(""),words=[];
  shuf((he?hebWords():EN).filter(function(w){return w.w.length>=3&&w.w.length<=N;}),R).forEach(function(it){
    if(words.length>=count||words.some(function(w){return w.w.indexOf(it.w)>=0||it.w.indexOf(w.w)>=0;}))return;
    for(var t=0;t<80;t++){var d=dirs[Math.floor(R()*dirs.length)],r=Math.floor(R()*N),c=Math.floor(R()*N),ok=true,cs=[];
      for(var k=0;k<it.w.length;k++){var y=r+d[0]*k,x=c+d[1]*k;if(y<0||x<0||y>=N||x>=N||(g[y*N+x]&&g[y*N+x]!==it.w[k])){ok=false;break;}cs.push(y*N+x);}
      if(ok){cs.forEach(function(i,k){g[i]=it.w[k];});words.push({w:it.w,m:it.m,h:it.h,found:false});return;}}});
  for(var i=0;i<N*N;i++)if(!g[i])g[i]=ab[Math.floor(R()*ab.length)];
  var time=el("div","g-stat");body.appendChild(time);
  var grid=el("div","g-grid ws"+(he?" g-he":""));grid.style.gridTemplateColumns="repeat("+N+",1fr)";grid.dir=he?"rtl":"ltr";body.appendChild(grid);
  var start=-1,cells=[];g.forEach(function(ch,i){var b=btn(ch,function(){pick(i);});cells.push(b);grid.appendChild(b);});
  body.appendChild(el("div","g-stat","Tap the first letter, then the last letter."));
  var list=el("div","g-list");words.forEach(function(w){w.el=el("p",null,he?w.h+"  "+w.m:w.w+": "+w.m);list.appendChild(w.el);});body.appendChild(list);
  var secs=clock(time,0);
  function line(a,b){var r=Math.floor(a/N),c=a%N,dr=Math.floor(b/N)-r,dc=b%N-c,n=Math.max(Math.abs(dr),Math.abs(dc));
    if(!n||(dr&&dc&&Math.abs(dr)!==Math.abs(dc)))return null;var out=[];for(var k=0;k<=n;k++)out.push((r+Math.sign(dr)*k)*N+c+Math.sign(dc)*k);return out;}
  function pick(i){if(start<0){start=i;cells[i].classList.add("cur");return;}var a=start;start=-1;cells[a].classList.remove("cur");
    var cs=line(a,i);if(!cs)return;var s=cs.map(function(k){return g[k];}).join(""),rev=s.split("").reverse().join("");
    var w=words.filter(function(w){return !w.found&&(w.w===s||w.w===rev);})[0];if(!w)return;w.found=true;w.el.classList.add("done");
    cs.forEach(function(k){cells[k].classList.add("hit");});
    if(words.every(function(x){return x.found;})){var t=secs(),nw=record((he?"Hebrew word search":"English word search")+"|"+label,t,true);win("All found in "+fmt(t)+(nw?". A new best!":"."));}}}

/* ---------- Anagrams ---------- */
function anagrams(cfg,label){
  var R=free(),list=shuf(hebWords().filter(function(w){return w.w.length>=cfg[0]&&w.w.length<=cfg[1];}),R).slice(0,10),k=0,score=0;
  var stat=el("div","g-stat"),clue=el("div","g-clue"),ans=el("div","g-tiles g-he"),tiles=el("div","g-tiles g-he");ans.dir=tiles.dir="rtl";
  [stat,clue,ans,tiles].forEach(function(e){body.appendChild(e);});
  body.appendChild(row(btn("Clear",function(){draw();}),btn("Hint",function(){clue.textContent=list[k].m+" · "+list[k].t+" · starts with "+list[k].w[0];}),btn("Skip",function(){reveal(false);})));
  var picked,letters,lock=false;
  function next(){k++;if(k>=list.length){record("Anagrams|"+label,score,false);win("You solved "+score+" of "+list.length+".");return;}set();}
  function set(){lock=false;var w=list[k].w;letters=shuf(w.split(""),R);if(letters.join("")===w)letters.reverse();draw();}
  function draw(){if(lock)return;picked=[];var it=list[k];stat.textContent="Word "+(k+1)+" of "+list.length+" · Solved "+score;
    clue.textContent=cfg[2]?"Meaning: "+it.m:"Tap Hint to see the meaning";ans.innerHTML="";tiles.innerHTML="";
    letters.forEach(function(ch){var b=btn(ch,function(){if(lock)return;b.classList.add("used");picked.push(ch);
      var a=btn(ch,function(){if(lock)return;b.classList.remove("used");picked.splice(Array.prototype.indexOf.call(ans.children,a),1);a.remove();});ans.appendChild(a);
      if(picked.length===letters.length){if(picked.join("")===list[k].w)reveal(true);else clue.textContent="Not yet. Tap a letter above to take it back.";}});tiles.appendChild(b);});}
  function reveal(ok){if(lock||k>=list.length)return;lock=true;if(ok)score++;var it=list[k];ans.innerHTML="";tiles.innerHTML="";ans.appendChild(btn(it.h,null,ok?"yes":""));
    clue.textContent=(ok?"Yes! ":"The word was ")+it.t+": "+it.m;var me=ans.firstChild;setTimeout(function(){if(me.isConnected)next();},1500);}
  if(list.length)set();}

/* ---------- Match the meaning ---------- */
function match(cfg,label){
  var R=free(),pool=shuf(hebWords(),R),set=[],ms={};
  pool.forEach(function(w){var m=w.m.toLowerCase();if(set.length<cfg[0]&&!ms[m]){ms[m]=1;set.push(w);}});
  var time=el("div","g-stat");body.appendChild(time);var two=el("div","g-two"),a=el("div"),b=el("div");two.appendChild(a);two.appendChild(b);body.appendChild(two);
  var sel=null,left=set.length;
  set.forEach(function(w){var x=btn(w.h,function(){if(sel)sel.b.classList.remove("sel");sel={w:w,b:x};x.classList.add("sel");},"g-he");x.style.fontSize="24px";x.style.marginBottom="8px";a.appendChild(x);});
  shuf(set,R).forEach(function(w){var y=btn(w.m,function(){if(!sel)return;if(sel.w===w){sel.b.className="g-he yes gone";y.className="yes gone";sel=null;
      if(!--left){var t=secs(),nw=record("Match the meaning|"+label,t,true);win("Matched in "+fmt(t)+(nw?". A new best!":"."));}}
    else{y.classList.add("no");setTimeout(function(){y.classList.remove("no");},500);}});y.style.marginBottom="8px";b.appendChild(y);});
  var secs=clock(time,0);}

/* ---------- Memory pairs ---------- */
function memory(cfg,label){
  var R=free(),set=[],ms={};shuf(hebWords().filter(function(w){return w.m.length<=16&&w.w.length<=6;}),R).forEach(function(w){var m=w.m.toLowerCase();if(set.length<cfg[0]&&!ms[m]){ms[m]=1;set.push(w);}});
  var cards=[];set.forEach(function(w,i){cards.push({i:i,s:w.h,he:1});cards.push({i:i,s:w.m});});cards=shuf(cards,R);
  var stat=el("div","g-stat"),time=el("span"),mv=el("span");stat.appendChild(time);stat.appendChild(mv);body.appendChild(stat);
  var box=el("div","g-cards");body.appendChild(box);body.appendChild(el("div","g-stat","Pair each Hebrew word with its meaning."));
  var open=[],moves=0,left=set.length;mv.textContent=" · Moves 0";
  cards.forEach(function(c){var b=btn("✡",function(){if(open.length>1||b===(open[0]&&open[0].b)||b.classList.contains("gone"))return;
    b.textContent=c.s;if(c.he){b.classList.add("g-he");b.style.fontSize="24px";}open.push({c:c,b:b});if(open.length<2)return;moves++;mv.textContent=" · Moves "+moves;
    var p=open;if(p[0].c.i===p[1].c.i){setTimeout(function(){p.forEach(function(o){o.b.classList.add("yes","gone");});open=[];
        if(!--left){var t=secs(),nw=record("Memory pairs|"+label,t,true);win("All pairs in "+moves+" moves, "+fmt(t)+(nw?". A new best time!":"."));}},350);}
    else setTimeout(function(){p.forEach(function(o){o.b.textContent="✡";o.b.style.fontSize="";o.b.classList.remove("g-he");});open=[];},900);});box.appendChild(b);});
  var secs=clock(time,0);}

/* ---------- Sequence recall ---------- */
function recall(cfg,label){
  var N=cfg[0],speed=cfg[1],stat=el("div","g-stat","Watch the lights, then tap them in the same order.");body.appendChild(stat);
  var pad=el("div","g-pad");pad.style.gridTemplateColumns="repeat("+N+",1fr)";body.appendChild(pad);
  var seq=[],at=0,busy=true,over=false,cells=[];
  for(var i=0;i<N*N;i++){(function(i){var b=btn("",function(){tap(i);});cells.push(b);pad.appendChild(b);})(i);}
  var sb=btn("Start",function(){sb.remove();grow();},"pri");body.appendChild(row(sb));
  function flash(i){cells[i].classList.add("lit");setTimeout(function(){cells[i].classList.remove("lit");},speed*.6);}
  function grow(){if(!pad.isConnected)return;busy=true;at=0;seq.push(Math.floor(Math.random()*N*N));stat.textContent="Watch: "+seq.length;
    seq.forEach(function(c,k){setTimeout(function(){if(pad.isConnected)flash(c);},500+k*speed);});
    setTimeout(function(){if(pad.isConnected){busy=false;stat.textContent="Your turn: "+seq.length;}},500+seq.length*speed);}
  function tap(i){if(busy||over)return;flash(i);if(i!==seq[at]){over=true;var s=seq.length-1,nw=record("Sequence recall|"+label,s,false);win("You remembered "+s+" in a row"+(nw&&s?". A new best!":"."));return;}
    if(++at===seq.length){busy=true;setTimeout(grow,600);}}}

/* ---------- Number patterns ---------- */
function pattern(lv,R){function n(a,b){return a+Math.floor(R()*(b-a+1));}
  var kinds=lv===0?["add","sub","dbl"]:lv===1?["mul","grow","square","fib","alt"]:["inter","muladd","grow","cube","fib","diff2"],k=kinds[n(0,kinds.length-1)],s=[],i,a,d,why;
  if(k==="add"){a=n(1,20);d=n(2,9);for(i=0;i<6;i++)s.push(a+d*i);why="Add "+d+" each time.";}
  else if(k==="sub"){d=n(2,9);a=n(50,90);for(i=0;i<6;i++)s.push(a-d*i);why="Subtract "+d+" each time.";}
  else if(k==="dbl"){a=n(1,7);for(i=0;i<6;i++)s.push(a*Math.pow(2,i));why="Double each time.";}
  else if(k==="mul"){a=n(1,4);for(i=0;i<6;i++)s.push(a*Math.pow(3,i));why="Multiply by 3 each time.";}
  else if(k==="grow"){a=n(1,15);d=n(1,5);s=[a];for(i=0;i<5;i++)s.push(s[i]+d+i);why="The step grows by 1 each time, starting at "+d+".";}
  else if(k==="square"){a=n(1,6);d=n(0,4);for(i=0;i<6;i++)s.push((a+i)*(a+i)+d);why="Square numbers"+(d?" plus "+d:"")+".";}
  else if(k==="cube"){a=n(1,4);for(i=0;i<6;i++)s.push(Math.pow(a+i,3));why="Cube numbers.";}
  else if(k==="fib"){s=[n(1,6),n(2,9)];for(i=2;i<6;i++)s.push(s[i-1]+s[i-2]);why="Each number is the sum of the two before it.";}
  else if(k==="alt"){a=n(5,20);d=n(5,9);var e=n(1,4);s=[a];for(i=0;i<5;i++)s.push(s[i]+(i%2?-e:d));why="Add "+d+", then subtract "+e+", and repeat.";}
  else if(k==="inter"){a=n(2,12);d=n(2,7);var b=n(30,60),f=n(2,6);for(i=0;i<4;i++){s.push(a+d*i);s.push(b-f*i);}s=s.slice(0,7);why="Two patterns take turns: one adds "+d+", one subtracts "+f+".";}
  else if(k==="muladd"){a=n(1,5);d=n(1,3);s=[a];for(i=0;i<5;i++)s.push(s[i]*2+d);why="Double, then add "+d+".";}
  else{a=n(2,9);var step=n(3,6),inc=n(2,4);s=[a];for(i=0;i<5;i++){s.push(s[i]+step);step+=inc;}why="The step grows by "+inc+" each time.";}
  var ans=s.pop(),set=[ans];while(set.length<4){var w=ans+[-10,-6,-4,-3,-2,-1,1,2,3,4,6,10][n(0,11)];if(w>=0&&set.indexOf(w)<0)set.push(w);}
  return{s:s,a:ans,o:shuf(set,R),why:why};}
function numbers(lv,label){
  var R=free(),k=0,score=0;
  function q(){body.innerHTML="";if(k===10){record("Number patterns|"+label,score,false);win("You got "+score+" of 10.");return;}
    var p=pattern(lv,R);body.appendChild(el("div","g-stat","Question "+(k+1)+" of 10 · Correct "+score));
    var c=el("div","g-clue",p.s.join(",  ")+",  ?");c.style.fontSize="22px";c.dir="ltr";body.appendChild(c);
    var two=el("div","g-two"),done=false,note=el("div","g-stat");
    p.o.forEach(function(o){var b=btn(String(o),function(){if(done)return;done=true;k++;if(o===p.a){score++;b.classList.add("yes");}else{b.classList.add("no");Array.prototype.forEach.call(two.children,function(x){if(x.textContent===String(p.a))x.classList.add("yes");});}
      note.textContent=p.why;body.appendChild(row(btn(k===10?"See score":"Next",q,"pri")));});two.appendChild(b);});
    body.appendChild(two);body.appendChild(note);}
  q();}

/* ---------- Lights out ---------- */
function lights(cfg,label){
  var N=cfg[0],R=free(),on=new Array(N*N).fill(0),moves=0;
  function press(i){var r=Math.floor(i/N),c=i%N;[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var y=r+d[0],x=c+d[1];if(y>=0&&x>=0&&y<N&&x<N)on[y*N+x]^=1;});}
  do{shuf(Array.from({length:N*N},function(_,i){return i;}),R).slice(0,cfg[1]).forEach(press);}while(on.every(function(v){return !v;}));
  var from=on.slice(),stat=el("div","g-stat"),pad=el("div","g-pad"),done=false;body.appendChild(stat);pad.style.gridTemplateColumns="repeat("+N+",1fr)";body.appendChild(pad);
  var cells=on.map(function(_,i){var b=btn("",function(){if(done)return;press(i);moves++;paint();if(on.every(function(v){return !v;})){done=true;var nw=record("Lights out|"+label,-moves,false);win("All dark in "+moves+" moves"+(nw?". A new best!":"."));}});pad.appendChild(b);return b;});
  function paint(){cells.forEach(function(b,i){b.classList.toggle("lit",!!on[i]);});stat.textContent="Turn every light off. A tap also flips its neighbors. Moves "+moves;}
  body.appendChild(row(btn("Start over",function(){if(done)return;on=from.slice();moves=0;paint();})));paint();}

/* ---------- Home ---------- */
var SDK=[["Easy",40,"40 starting numbers"],["Medium",33,"33 starting numbers"],["Hard",28,"28 starting numbers"],["Expert",23,"As few starting numbers as one solution allows"]];
var CW=[["Easy",[9,8],"Small grid"],["Medium",[11,13],"Medium grid"],["Hard",[13,18],"Large grid"]];
var WS=[["Easy",[8,6,[[0,1],[1,0]]],"Across and down"],["Medium",[10,9,[[0,1],[1,0],[1,1]]],"Adds diagonals"],["Hard",[12,12,[[0,1],[1,0],[1,1],[-1,1],[0,-1],[-1,0],[-1,-1],[1,-1]]],"All directions, backward too"]];
function card(name,desc,fn){var b=btn("",fn,"g-card");b.appendChild(el("b",null,name));b.appendChild(el("small",null,desc));body.appendChild(b);}
function head(t){body.appendChild(el("div","g-h",t));}
function home(){
  var s=streak();body.appendChild(el("div","g-stat",s?"Daily puzzle streak: "+s+(s===1?" day":" days"):"Solve a daily puzzle to start a streak."));
  head("Today's puzzles");
  card("Daily Sudoku","A new one every day",function(){go("Daily Sudoku",function(){var r=store.sdk&&store.sdk.daily===today();sudoku(32,"Daily",true,r);});});
  card("Daily Hebrew crossword","Clues in English, answers in Hebrew",function(){go("Daily Hebrew crossword",function(){crossword([11,12],"Daily",true,true);});});
  card("Daily English crossword","Torah, festivals and Jewish life",function(){go("Daily English crossword",function(){crossword([11,12],"Daily",false,true);});});
  head("Puzzles");
  if(store.sdk)card("Continue Sudoku",store.sdk.label+" · "+fmt(store.sdk.t),function(){go("Sudoku",function(){sudoku(0,store.sdk?store.sdk.label:"Easy",false,true);if(!store.sdk)back();});});
  card("Sudoku","Easy to expert, with notes and hints",function(){levels("Sudoku",SDK,function(c,l){sudoku(c,l);});});
  card("Hebrew crossword","From the app's prayer word dictionary",function(){levels("Hebrew crossword",CW,function(c,l){crossword(c,l,true);});});
  card("English crossword","Original clues",function(){levels("English crossword",CW,function(c,l){crossword(c,l,false);});});
  head("Hebrew word games");
  card("Hebrew word search","Find the words in the letters",function(){levels("Hebrew word search",WS,function(c,l){wordSearch(c,l,true);});});
  card("English word search","Jewish words and places",function(){levels("English word search",WS,function(c,l){wordSearch(c,l,false);});});
  card("Anagrams","Put the Hebrew letters in order",function(){levels("Anagrams",[["Easy",[3,3,true],"Three letters, meaning shown","pts"],["Medium",[4,5,true],"Four and five letters","pts"],["Hard",[5,8,false],"Longer words, meaning hidden","pts"]],anagrams);});
  card("Match the meaning","Pair words with English",function(){levels("Match the meaning",[["Easy",[5],"Five pairs"],["Medium",[7],"Seven pairs"],["Hard",[10],"Ten pairs"]],match);});
  head("Brain games");
  card("Memory pairs","Turn cards to find word and meaning",function(){levels("Memory pairs",[["Easy",[6],"12 cards"],["Medium",[8],"16 cards"],["Hard",[10],"20 cards"]],memory);});
  card("Sequence recall","Repeat a growing pattern of lights",function(){levels("Sequence recall",[["Easy",[3,650],"9 squares","pts"],["Medium",[4,520],"16 squares","pts"],["Hard",[5,400],"25 squares, faster","pts"]],recall);});
  card("Number patterns","IQ-style: what comes next?",function(){levels("Number patterns",[["Easy",0,"Simple steps","pts"],["Medium",1,"Trickier rules","pts"],["Hard",2,"Hidden rules","pts"]],numbers);});
  card("Lights out","A logic puzzle",function(){go("Lights out",function(){[["Easy",[3,4]],["Medium",[4,7]],["Hard",[5,11]]].forEach(function(l){card(l[0],l[1][0]+" by "+l[1][0],function(){go("Lights out: "+l[0],function(){lights(l[1],l[0]);});});});});});
}

/* ---------- Open and close ---------- */
function build(){
  var s=document.createElement("style");s.textContent=CSS;document.head.appendChild(s);
  root=el("div");root.id="gm";root.setAttribute("role","dialog");root.setAttribute("aria-label","Games and puzzles");
  var h=el("header","gh");h.appendChild(btn("‹ Back",function(){history.back();}));title=el("b");h.appendChild(title);h.appendChild(btn("Close",close));root.appendChild(h);
  body=el("div");body.id="gmb";root.appendChild(body);document.body.appendChild(root);
  /* the phone's Back button steps back one screen */
  window.addEventListener("popstate",function(){if(!root.classList.contains("on"))return;if(stack.length>1){back();history.pushState({gm:1},"");}else hide();});
  document.addEventListener("keydown",function(e){if(!root.classList.contains("on"))return;if(e.key==="Escape"){history.back();return;}if(keyFn&&!e.ctrlKey&&!e.metaKey){e.stopPropagation();keyFn(e);}},true);
}
function hide(){stopTimer();keyFn=null;root.classList.remove("on");body.innerHTML="";stack=[];document.documentElement.style.overflow="";}
function close(){var had=history.state&&history.state.gm;hide();if(had)history.back();}
function open(){if(!root)build();root.classList.add("on");document.documentElement.style.overflow="hidden";history.pushState({gm:1},"");menu();}
window.SiddurGames={open:open,_test:{makeSudoku:makeSudoku,solve:solve,layout:layout,hebWords:hebWords,EN:EN,rng:rng,pattern:pattern}};
var b=document.getElementById("bGames");if(b)b.onclick=open;
})();
