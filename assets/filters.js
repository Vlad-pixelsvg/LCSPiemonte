(function(){
var list=document.querySelector('[role="tablist"]'),tabs=[].slice.call(list.querySelectorAll('[role="tab"]')),
items=document.querySelectorAll('.role-item'),input=document.getElementById('search-input'),
empty=document.getElementById('no-results'),status=document.getElementById('results-status'),group='all';
var base='px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg border ',on=base+'bg-[#1B242B] text-white border-[#1B242B]',off=base+'bg-white text-[#55636B] border-slate-300 hover:bg-[#F4F6F5]';
function render(){
 var q=input.value.trim().toLowerCase(),n=0;
 items.forEach(function(i){var ok=(group==='all'||i.dataset.group===group)&&i.textContent.toLowerCase().indexOf(q)>-1;i.hidden=!ok;if(ok)n++;});
 empty.hidden=n>0;status.textContent=n?n+(n===1?' profilo trovato':' profili trovati'):'';
}
function select(t){
 group=t.id.slice(4);
 tabs.forEach(function(b){var s=b===t;b.setAttribute('aria-selected',s);b.tabIndex=s?0:-1;b.className=s?on:off;});
 document.getElementById('roles-container').setAttribute('aria-labelledby',t.id);render();
}
tabs.forEach(function(t){t.addEventListener('click',function(){select(t);});});
list.addEventListener('keydown',function(e){
 var i=tabs.indexOf(document.activeElement),n=tabs.length,k={ArrowRight:i+1,ArrowLeft:i-1+n,Home:0,End:n-1}[e.key];
 if(i<0||k===undefined)return;e.preventDefault();var t=tabs[k%n];t.focus();select(t);
});
input.addEventListener('input',render);select(tabs[0]);
})();
