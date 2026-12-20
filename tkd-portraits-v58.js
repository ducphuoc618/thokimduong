'use strict';
(async function(){
 const grid=document.getElementById('grid'),status=document.getElementById('gallery-status'),inventory=document.getElementById('inventory'),dialog=document.getElementById('detail'),auto=document.getElementById('autoscroll'),allLink=document.getElementById('full-gallery-link');
 if(!grid||!status||!inventory||!dialog)return;
 const layout=grid.dataset.galleryLayout==='rail'?'rail':'grid';
 const params=new URLSearchParams(location.search);
 let gender=params.get('gender')==='female'?'female':'male',category=['tuvi','battu'].includes(params.get('cat'))?params.get('cat'):'all',items=[],activeButton=null,timer=null;
 let failed=new Set();
 const categoryName=x=>x.cat==='tuvi'?'Tử Vi':'Bát Tự',genderName=()=>gender==='male'?'Nam':'Nữ';
 const node=(tag,cls,value)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(value!=null)x.textContent=value;return x;};
 const pathsafe=p=>typeof p==='string'&&/^portraits\/(?:female\/)?[a-z0-9-]+\.(?:jpg|jpeg|webp|png)$/i.test(p);
 const imageAvailable=p=>pathsafe(p)&&!failed.has(p);
 function syncControls(){
   for(const b of document.querySelectorAll('[data-gender]'))b.setAttribute('aria-pressed',String(b.dataset.gender===gender));
   for(const b of document.querySelectorAll('[data-cat]'))b.setAttribute('aria-pressed',String(b.dataset.cat===category));
   if(allLink){const q=new URLSearchParams();if(gender!=='male')q.set('gender',gender);if(category!=='all')q.set('cat',category);allLink.href='bo-25-chan-dung.html'+(q.toString()?'?'+q.toString():'');}
 }
 function visibleItems(){return items.filter(x=>category==='all'||x.cat===category);}
 function updateStatus(){
  const visible=visibleItems(),ready=visible.filter(x=>imageAvailable(x[gender])).length;
  status.textContent=genderName()+' · '+ready+'/'+visible.length+' ảnh đã sẵn sàng'+(ready<visible.length?' · '+(visible.length-ready)+' đang chuẩn bị':'');
  inventory.textContent=items.reduce((n,x)=>n+Number(imageAvailable(x.male))+Number(imageAvailable(x.female)),0)+'/'+(items.length*2)+' chân dung đã sẵn sàng';
 }
 function visualImage(path,name){const img=node('img');img.src=path;img.alt=name;img.width=300;img.height=400;img.loading='lazy';img.decoding='async';return img;}
 function pendingArt(message='Chân dung đang chuẩn bị'){return node('div','pending-art',message);}
 function open(item,button){
  const path=item[gender];if(!imageAvailable(path))return;
  activeButton=button;
  const img=document.getElementById('detail-img');
  img.src=path;img.alt=item.name+' — '+genderName();
  document.getElementById('detail-name').textContent=item.name;
  document.getElementById('detail-role').textContent=item.role+' · '+item.elem;
  document.getElementById('detail-group').textContent=categoryName(item)+' · '+genderName();
  if(!dialog.open)dialog.showModal();
 }
 function makeCard(item){
  const path=item[gender],available=imageAvailable(path),cls=layout==='rail'?'portrait-card':'card';
  const card=node(available?'button':'article',cls+(available?'':' pending'));
  card.dataset.star=item.slug;
  if(available){
    card.type='button';card.setAttribute('aria-label','Xem '+item.name+' — '+item.role);
    const img=visualImage(path,item.name);
    img.addEventListener('error',()=>{
      failed.add(path);img.replaceWith(pendingArt('Ảnh chưa khả dụng'));card.disabled=true;card.classList.add('pending');updateStatus();
    },{once:true});
    card.append(img);card.addEventListener('click',()=>open(item,card));
  }else card.append(pendingArt(failed.has(path)?'Ảnh chưa khả dụng':'Chân dung đang chuẩn bị'));
  const meta=node('span','meta');
  meta.append(node('span','group',categoryName(item)+' · '+item.elem),node('span','name',item.name),node('span','role',item.role));
  card.append(meta);return card;
 }
 function makeRail(list,num){
  const wrap=node('div','rail-wrap'),prev=node('button','rail-arrow','‹'),next=node('button','rail-arrow','›'),row=node('div','mrow'),track=node('div','mtrack');
  prev.type=next.type='button';prev.setAttribute('aria-label','Cuộn dải '+num+' sang trái');next.setAttribute('aria-label','Cuộn dải '+num+' sang phải');
  row.tabIndex=0;row.setAttribute('aria-label','Dải chân dung '+num);row.append(track);
  for(const item of list)track.append(makeCard(item));
  const sync=()=>{prev.disabled=row.scrollLeft<=1;next.disabled=row.scrollLeft+row.clientWidth>=row.scrollWidth-2;};
  const motion=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';
  const slide=sign=>row.scrollBy({left:sign*Math.max(160,row.clientWidth*.7),behavior:motion()});
  prev.addEventListener('click',()=>slide(-1));next.addEventListener('click',()=>slide(1));
  row.addEventListener('scroll',sync,{passive:true});wrap.append(prev,row,next);
  requestAnimationFrame(sync);
  return wrap;
 }
 function render(){
  const visible=visibleItems();
  grid.replaceChildren();syncControls();updateStatus();
  if(layout==='rail'){
    const rows=Math.min(3,Math.max(1,Math.ceil(visible.length/9)));
    const size=Math.ceil(visible.length/rows);
    for(let i=0;i<rows;i++){const list=visible.slice(i*size,(i+1)*size);if(list.length)grid.append(makeRail(list,i+1));}
  }else for(const item of visible)grid.append(makeCard(item));
 }
 function toggleAuto(){
  if(!auto)return;
  if(timer!==null){clearInterval(timer);timer=null;grid.classList.remove('auto-running');auto.setAttribute('aria-pressed','false');auto.textContent='Tự chạy';return;}
  grid.classList.add('auto-running');auto.setAttribute('aria-pressed','true');auto.textContent='Dừng';
  timer=setInterval(()=>{
   if(document.hidden||dialog.open)return;
   const rows=grid.querySelectorAll('.mrow');
   rows.forEach((row,i)=>{
    if(row.matches(':hover')||row.contains(document.activeElement))return;
    const max=row.scrollWidth-row.clientWidth;if(max<=0)return;
    const forward=i%2===0;
    if(forward&&row.scrollLeft>=max-1)row.scrollLeft=0;
    else if(!forward&&row.scrollLeft<=0)row.scrollLeft=max;
    else row.scrollLeft+=forward?1:-1;
   });
  },30);
 }
 try{
   const res=await fetch('./tkd-portraits-v58.json');if(!res.ok)throw Error('Không tải được bộ sưu tập');
   const data=await res.json();
   if(!Array.isArray(data.items)||data.items.length!==25||new Set(data.items.map(x=>x.slug)).size!==25||data.items.some(x=>!x||!['tuvi','battu'].includes(x.cat)||typeof x.slug!=='string'||typeof x.name!=='string'||(x.male!==null&&!pathsafe(x.male))||(x.female!==null&&!pathsafe(x.female))))throw Error('Danh mục ảnh chưa hợp lệ');
   items=data.items;
   for(const b of document.querySelectorAll('[data-gender]'))b.addEventListener('click',()=>{gender=b.dataset.gender;render();});
   for(const b of document.querySelectorAll('[data-cat]'))b.addEventListener('click',()=>{category=b.dataset.cat;render();});
   if(auto)auto.addEventListener('click',toggleAuto);
   dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
   dialog.addEventListener('close',()=>{document.getElementById('detail-img').removeAttribute('src');activeButton?.focus();});
   document.getElementById('detail-img').addEventListener('error',()=>{if(dialog.open)dialog.close();});
   window.addEventListener('resize',()=>{for(const row of grid.querySelectorAll('.mrow'))row.dispatchEvent(new Event('scroll'));});
   render();
   const wanted=params.get('star'),picked=items.find(x=>x.slug===wanted);
   if(picked&&imageAvailable(picked[gender])){
     if(category!=='all'&&picked.cat!==category){category='all';render();}
     const card=[...grid.querySelectorAll('[data-star]')].find(x=>x.dataset.star===wanted);if(card)open(picked,card);
   }
 }catch(err){inventory.textContent='Chưa tải được bộ sưu tập';status.textContent='Vui lòng tải lại trang khi có kết nối mạng.';console.warn(err);}
})();
