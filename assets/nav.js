(function(){
if(document.querySelector('.lcs-h'))return;
var me=document.currentScript,base=new URL('../',me.src);
if(!document.querySelector('link[href$="assets/design-system.css"]')){
 var l=document.createElement('link');l.rel='stylesheet';l.href=new URL('assets/design-system.css',base).href;document.head.appendChild(l);
}
var items=[
  ['index.html','Home'],
  ['biblioteca.html','Biblioteca'],
  ['archivio.html','Archivio'],
  ['museo.html','Museo'],
  ['digital.html','Digital'],
  ['database/index.html','Database'],
  {
    label:'Formazione',
    dir:'enti-istruzione',
    children:[
      ['enti-istruzione/universita.html','Università'],
      ['enti-istruzione/index.html','Competenze']
    ]
  },
  ['sitografia.html','Sitografia'],
  ['blog/index.html','Blog'],
  ['team/team.html','Team']
];
// /x, /x/, /x.html e /x/index.html sono equivalenti
function norm(p){return p.replace(/\/index(\.html)?$/,'/').replace(/\.html$/,'').replace(/\/+$/,'')||'/';}
var here=norm(location.pathname),root=norm(base.pathname);
var links=items.map(function(i,idx){
 if(typeof i==='object'&&i.children){
  var hasActiveChild=false;
  var subHtml=i.children.map(function(ch){
   var u=new URL(ch[0],base),p=norm(u.pathname),cur='';
   if(p===here){cur=' aria-current="page"';hasActiveChild=true;}
   return '<li><a href="'+u.href+'"'+cur+'>'+ch[1]+'</a></li>';
  }).join('');
  var dirPath=norm(new URL(i.dir+'/',base).pathname);
  var inDir=hasActiveChild||here===dirPath||here.indexOf(dirPath+'/')===0;
  var parentCur=inDir?' aria-current="true"':'';
  var ddId='lcs-dd-'+idx;
  return '<li class="lcs-dd'+(inDir?' is-active':'')+'"><button type="button" class="lcs-dd-btn" aria-expanded="false" aria-controls="'+ddId+'"'+parentCur+'>'+i.label+'</button><ul id="'+ddId+'" class="lcs-dd-menu">'+subHtml+'</ul></li>';
 }
 var u=new URL(i[0],base),p=norm(u.pathname),cur='';
 var dir=i[0]==='team.html'?root+'/persone':(/\/index\.html$/.test(i[0])?p:'');
 if(p===here)cur=' aria-current="page"';else if(dir&&here.indexOf(dir+'/')===0)cur=' aria-current="true"';
 return '<li><a href="'+u.href+'"'+cur+'>'+i[1]+'</a></li>';
}).join('');
me.insertAdjacentHTML('beforebegin','<header class="lcs-h"><nav aria-label="Navigazione principale"><a class="logo" href="'+new URL('index.html',base).href+'"><svg width="38" height="34" viewBox="0 0 120 108" aria-hidden="true"><rect x="10" y="8" width="76" height="18" rx="9" fill="#17525A"/><rect x="24" y="32" width="86" height="18" rx="9" fill="#D4552A"/><rect x="10" y="56" width="70" height="18" rx="9" fill="#DC9632"/><rect x="34" y="80" width="76" height="18" rx="9" fill="#1B242B"/></svg><span><b style="font-weight:700">Lcs</b>piemonte</span></a><button type="button" id="lcs-btn" aria-expanded="false" aria-controls="lcs-menu">Menu</button><ul id="lcs-menu">'+links+'</ul></nav></header>');
var b=document.getElementById('lcs-btn'),m=document.getElementById('lcs-menu');
function set(o){m.classList.toggle('open',o);b.setAttribute('aria-expanded',o);}
b.addEventListener('click',function(){set(!m.classList.contains('open'));});

var dds=m.querySelectorAll('.lcs-dd');
function closeAllDd(except){
 dds.forEach(function(dd){
  if(dd===except)return;
  dd.classList.remove('open');
  var btn=dd.querySelector('.lcs-dd-btn');
  if(btn)btn.setAttribute('aria-expanded','false');
 });
}
dds.forEach(function(dd){
 var btn=dd.querySelector('.lcs-dd-btn');
 btn.addEventListener('click',function(e){
  e.stopPropagation();
  var open=!dd.classList.contains('open');
  closeAllDd(open?dd:null);
  dd.classList.toggle('open',open);
  btn.setAttribute('aria-expanded',open);
 });
});
document.addEventListener('click',function(e){if(!e.target.closest('.lcs-dd'))closeAllDd(null);});
document.addEventListener('keydown',function(e){
 if(e.key==='Escape'){
  var openDd=m.querySelector('.lcs-dd.open');
  if(openDd){closeAllDd(null);openDd.querySelector('.lcs-dd-btn').focus();return;}
  if(m.classList.contains('open')){set(false);b.focus();}
 }
});
})();
