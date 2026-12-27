(function(){
if(document.querySelector('.lcs-h'))return;
var me=document.currentScript,base=new URL('../',me.src);
if(!document.querySelector('link[href$="assets/design-system.css"]')){
 var l=document.createElement('link');l.rel='stylesheet';l.href=new URL('assets/design-system.css',base).href;document.head.appendChild(l);
}
var items=[['index.html','Home'],['biblioteca.html','Biblioteca'],['archivio.html','Archivio'],['museo.html','Museo'],['digital.html','Digital'],['database/index.html','Database'],['enti-istruzione/index.html','Formazione'],['sitografia.html','Sitografia'],['blog/index.html','Blog'],['team/team.html','Team']];
// /x, /x/, /x.html e /x/index.html sono equivalenti
function norm(p){return p.replace(/\/index(\.html)?$/,'/').replace(/\.html$/,'').replace(/\/+$/,'');}
var here=norm(location.pathname),root=norm(base.pathname);
var links=items.map(function(i){
 var u=new URL(i[0],base),p=norm(u.pathname),cur='';
 var dir=i[0]==='team.html'?root+'/persone':(/\/index\.html$/.test(i[0])?p:'');
 if(p===here)cur=' aria-current="page"';else if(dir&&here.indexOf(dir+'/')===0)cur=' aria-current="true"';
 return '<li><a href="'+u.href+'"'+cur+'>'+i[1]+'</a></li>';
}).join('');
me.insertAdjacentHTML('beforebegin','<header class="lcs-h"><nav aria-label="Navigazione principale"><a class="logo" href="'+new URL('index.html',base).href+'"><svg width="38" height="34" viewBox="0 0 120 108" aria-hidden="true"><rect x="10" y="8" width="76" height="18" rx="9" fill="#17525A"/><rect x="24" y="32" width="86" height="18" rx="9" fill="#D4552A"/><rect x="10" y="56" width="70" height="18" rx="9" fill="#DC9632"/><rect x="34" y="80" width="76" height="18" rx="9" fill="#1B242B"/></svg><span><b style="font-weight:700">Lcs</b>piemonte</span></a><button type="button" id="lcs-btn" aria-expanded="false" aria-controls="lcs-menu">Menu</button><ul id="lcs-menu">'+links+'</ul></nav></header>');
var b=document.getElementById('lcs-btn'),m=document.getElementById('lcs-menu');
function set(o){m.classList.toggle('open',o);b.setAttribute('aria-expanded',o);}
b.addEventListener('click',function(){set(!m.classList.contains('open'));});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.classList.contains('open')){set(false);b.focus();}});
})();
