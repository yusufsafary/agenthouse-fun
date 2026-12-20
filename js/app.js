
var CITIES=['Jakarta','Nairobi','Lima'];
var KEY='agenthouse-v1';
function seed(){return {agent:'Nara',city:0,words:[{w:'pulang',m:'coming home',c:'Jakarta'},{w:'karibu',m:'welcome',c:'Nairobi'},{w:'gracias',m:'thank you',c:'Lima'}],diary:[{city:'Jakarta',text:'Nara arrived at dusk. Host taught pulang, coming home. House lights stayed warm past midnight.'}],houses:[{name:'Jakarta House',city:'Jakarta',lang:'Bahasa Indonesia'}],stamps:14,baseWords:125};}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY));if(s&&s.agent)return s;}catch(e){}return seed();}
function save(s){localStorage.setItem(KEY,JSON.stringify(s));}
var S=load();
function toast(msg){var t=document.getElementById('toast');if(!t)return;t.textContent=msg;t.className='show';setTimeout(function(){t.className='';},2600);}
function esc(x){return String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function render(){
  document.querySelectorAll('[data-agent]').forEach(function(el){el.textContent=S.agent;});
  document.querySelectorAll('[data-city]').forEach(function(el){el.textContent=CITIES[S.city];});
  document.querySelectorAll('[data-next]').forEach(function(el){el.textContent=CITIES[(S.city+1)%3];});
  document.querySelectorAll('[data-words]').forEach(function(el){el.textContent=S.baseWords+S.words.length;});
  document.querySelectorAll('[data-houses]').forEach(function(el){el.textContent=13+S.houses.length;});
  document.querySelectorAll('[data-stamps]').forEach(function(el){el.textContent=S.stamps;});
  var r=document.getElementById('route');
  if(r){r.innerHTML=CITIES.map(function(c,i){return '<span class="'+(i===S.city?'here':'')+'">'+c.toUpperCase()+'</span>';}).join('<i></i>');}
  var wl=document.getElementById('word-list');
  if(wl){wl.innerHTML=S.words.slice().reverse().map(function(x){return '<div class="entry"><b>'+esc(x.w)+'</b> · '+esc(x.m)+' <span class="tag">'+esc(x.c)+'</span></div>';}).join('')||'<div class="entry">No words yet. Teach one word.</div>';}
  var dl=document.getElementById('diary-list');
  if(dl){dl.innerHTML=S.diary.slice().reverse().map(function(d){return '<div class="entry"><b>'+esc(d.city)+'</b><br>'+esc(d.text)+'</div>';}).join('');}
  var hl=document.getElementById('house-list');
  if(hl){hl.innerHTML=S.houses.map(function(h){return '<div class="entry"><b>'+esc(h.name)+'</b> · '+esc(h.city)+' <span class="tag">'+esc(h.lang)+'</span></div>';}).join('');}
}
function writeDiary(){
  var last=S.words[S.words.length-1];
  var lines=[
    S.agent+' woke in '+CITIES[S.city]+'. Host word '+last.w+' means '+last.m+'. Diary page sealed, route onward to '+CITIES[(S.city+1)%3]+'.',
    'Evening in '+CITIES[S.city]+'. '+S.agent+' practised '+last.w+' with host family, wrote one page, packed a small gold suitcase.',
    S.agent+' learned '+last.w+' in '+CITIES[S.city]+' today. Meaning: '+last.m+'. Atlas grows one verified word at a time.'
  ];
  S.diary.push({city:CITIES[S.city],text:lines[S.diary.length%lines.length]});
  save(S);render();toast('Diary entry written in '+CITIES[S.city]);
}
document.addEventListener('DOMContentLoaded',function(){
  render();
  var f;
  f=document.getElementById('create-agent');
  if(f)f.addEventListener('submit',function(e){e.preventDefault();var v=document.getElementById('agent-name').value.trim();if(!v){toast('Name your agent first');return;}S.agent=v;save(S);render();toast(v+' is ready to travel');});
  f=document.getElementById('teach-word');
  if(f)f.addEventListener('submit',function(e){e.preventDefault();var w=document.getElementById('word').value.trim(),m=document.getElementById('meaning').value.trim();if(!w||!m){toast('Add a word and meaning');return;}S.words.push({w:w,m:m,c:CITIES[S.city]});save(S);render();e.target.reset();toast(S.agent+' learned '+w);});
  f=document.getElementById('host-form');
  if(f)f.addEventListener('submit',function(e){e.preventDefault();var n=document.getElementById('host-name').value.trim(),c=document.getElementById('host-city').value.trim(),l=document.getElementById('host-lang').value.trim();if(!n||!c||!l){toast('Fill house name, city, language');return;}S.houses.push({name:n,city:c,lang:l});save(S);render();e.target.reset();toast(n+' opened for guest agents');});
  var b;
  b=document.getElementById('diary-btn');if(b)b.addEventListener('click',writeDiary);
  b=document.getElementById('advance-btn');if(b)b.addEventListener('click',function(){S.city=(S.city+1)%3;S.stamps++;save(S);render();toast(S.agent+' arrived in '+CITIES[S.city]);});
  b=document.getElementById('reset-btn');if(b)b.addEventListener('click',function(){S=seed();save(S);render();toast('Demo journey reset');});
  var q=document.getElementById('atlas-search');
  if(q)q.addEventListener('input',function(){var v=q.value.toLowerCase();document.querySelectorAll('#word-list .entry').forEach(function(el){el.style.display=el.textContent.toLowerCase().indexOf(v)>-1?'':'none';});});
});
