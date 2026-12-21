/* Thổ Kim Đường — Heritage Footer (v4 · Self-contained CSS + HTML) */
(function () {
  var css = [
    '.tkd-foot{background:#1f1812;color:#e6dfd1;border-top:2px solid #c9a966;padding:42px 24px 24px;font-family:"Inter",system-ui,-apple-system,sans-serif;font-size:14px;line-height:1.6;margin-top:0;position:relative;z-index:2;width:100%;box-sizing:border-box}',
    '.tkd-foot *{box-sizing:border-box}',
    '.tkd-foot-inner{max-width:1160px;margin:0 auto;display:grid;grid-template-columns:1.5fr 1fr 1fr;gap:32px;align-items:start}',
    '.tkd-foot-brand{display:flex;align-items:center;gap:10px;font-family:"Cormorant Garamond",Georgia,serif;font-size:24px;font-weight:700;color:#f5ebd6;letter-spacing:.02em;margin-bottom:10px}',
    '.tkd-seal{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:50%;border:1.5px solid #c9a966;background:#913524;color:#faf3e3;font-family:"Cormorant Garamond",Georgia,serif;font-size:16px;font-weight:700;line-height:1;flex-shrink:0}',
    '.tkd-foot-desc{margin:0;color:#c8beae;font-size:13.5px;line-height:1.65;max-width:340px}',
    '.tkd-foot-col h4{margin:0 0 12px;font-family:"Cormorant Garamond",Georgia,serif;font-size:18px;font-weight:700;color:#d7b97a;letter-spacing:.03em}',
    '.tkd-foot-col ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}',
    '.tkd-foot-col li{margin:0;padding:0;list-style:none}',
    '.tkd-foot-col a{color:#e6dfd1;text-decoration:none;font-size:14px;transition:color .18s ease}',
    '.tkd-foot-col a:hover{color:#f0c979;text-decoration:underline}',
    '.tkd-foot-bottom{max-width:1160px;margin:28px auto 0;padding-top:16px;border-top:1px solid rgba(201,169,102,.28);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;font-size:12.5px;color:#b8ad9b}',
    '@media (max-width:720px){.tkd-foot{padding:32px 18px 20px}.tkd-foot-inner{grid-template-columns:1fr;gap:22px}.tkd-foot-bottom{flex-direction:column;align-items:flex-start}}'
  ].join('\n');

  if (!document.getElementById('tkd-footer-inline-css')) {
    var st = document.createElement('style');
    st.id = 'tkd-footer-inline-css';
    st.textContent = css;
    (document.head || document.documentElement).appendChild(st);
  }

  var existing = document.getElementById('tkd-heritage-footer');
  if (existing && existing.parentNode) existing.parentNode.removeChild(existing);

  var f = document.createElement('footer');
  f.id = 'tkd-heritage-footer';
  f.className = 'tkd-foot';
  f.innerHTML =
    '<div class="tkd-foot-inner">' +
      '<div class="tkd-foot-col tkd-foot-brandcol">' +
        '<div class="tkd-foot-brand"><span class="tkd-seal">圖</span><span>Thổ Kim Đường</span></div>' +
        '<p class="tkd-foot-desc">Lưu trữ chân dung cổ phục, luận giải Tử Vi – Bát Tự thực dụng và 50 quẻ xăm gốc Đức Thánh Trần.</p>' +
      '</div>' +
      '<div class="tkd-foot-col">' +
        '<h4>Khám phá</h4>' +
        '<ul>' +
          '<li><a href="index.html">Trang chủ</a></li>' +
          '<li><a href="luan-giai.html">Luận giải lá số</a></li>' +
          '<li><a href="xin-xam.html">Xin xăm Đức Thánh Trần</a></li>' +
          '<li><a href="tra-cuu.html">Tra cứu nhanh</a></li>' +
        '</ul>' +
      '</div>' +
      '<div class="tkd-foot-col">' +
        '<h4>Chân dung &amp; So sánh</h4>' +
        '<ul>' +
          '<li><a href="chan-dung.html">Chân Dung Các (50 chân dung)</a></li>' +
          '<li><a href="bo-25-chan-dung.html">Thư viện cặp Nam – Nữ</a></li>' +
          '<li><a href="so-sanh.html">So sánh 2 nhân vật</a></li>' +
        '</ul>' +
      '</div>' +
    '</div>' +
    '<div class="tkd-foot-bottom">' +
      '<span>© Thổ Kim Đường</span>' +
      '<span>Tử Vi · Bát Tự · Đức Thánh Trần</span>' +
    '</div>';

  var old = document.querySelector('footer');
  if (old && old.parentNode) old.parentNode.replaceChild(f, old);
  else document.body.appendChild(f);
})();
