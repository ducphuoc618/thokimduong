/* Mục lục nổi cho bản luận giải dài (chỉ hiện ở bước 3, không vào PDF) */
(function(){
  var css=document.createElement('style');
  css.textContent='.ml-btn{position:fixed;left:12px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:881;min-height:46px;padding:0 18px;border-radius:999px;border:1.5px solid #c9a966;background:#913524;color:#fff;font:600 14px Inter,system-ui,sans-serif;box-shadow:0 8px 22px rgba(31,24,18,.3);cursor:pointer;display:none}'+
  '.ml-wrap{position:fixed;inset:0;z-index:990;background:rgba(31,24,18,.55);display:none;align-items:flex-end;justify-content:center}.ml-wrap.on{display:flex}'+
  '.ml-box{background:#fbf7ee;width:100%;max-width:520px;max-height:75vh;overflow:auto;border-radius:16px 16px 0 0;padding:10px 14px calc(16px + env(safe-area-inset-bottom,0px))}'+
  '.ml-box button{display:block;width:100%;text-align:left;min-height:46px;padding:8px 6px;border:0;border-bottom:1px solid #e4dcc8;background:none;color:#2b231c;font:15px Inter,system-ui,sans-serif;cursor:pointer}'+
  '@media print{.ml-btn,.ml-wrap{display:none!important}}.pdf-capture-mode .ml-btn{display:none!important}';
  document.head.appendChild(css);
  var btn=document.createElement('button'),wrap=document.createElement('div'),box=document.createElement('div'),step=document.getElementById('step3');
  if(!step) return;
  btn.type='button';btn.className='ml-btn';btn.textContent='☰ Mục lục';wrap.className='ml-wrap';box.className='ml-box';wrap.appendChild(box);document.body.append(btn,wrap);
  function item(text,go){var b=document.createElement('button');b.type='button';b.textContent=text;b.onclick=function(){wrap.classList.remove('on');go();};box.appendChild(b);}
  btn.onclick=function(){
    box.textContent='';
    item('↑ Lên đầu trang',function(){window.scrollTo({top:0,behavior:'smooth'});});
    step.querySelectorAll('.lg-card h3,.sec-head h2,#battuSection h2,#battuSection h3').forEach(function(h){
      if(!h.offsetParent) return;
      item(h.textContent.trim(),function(){var y=h.getBoundingClientRect().top+window.scrollY-12;window.scrollTo({top:y,behavior:'smooth'});});
    });
    wrap.classList.add('on');
  };
  wrap.onclick=function(e){if(e.target===wrap) wrap.classList.remove('on');};
  var modal=document.getElementById('topicModal');
  function sync(){btn.style.display=step.classList.contains('active')&&!(modal&&modal.classList.contains('open'))?'block':'none';}
  if(modal) new MutationObserver(sync).observe(modal,{attributes:true,attributeFilter:['class']});
  new MutationObserver(sync).observe(step,{attributes:true,attributeFilter:['class']});sync();
})();
