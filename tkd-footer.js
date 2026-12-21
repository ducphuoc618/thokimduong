/* Thổ Kim Đường — Heritage Footer (v3) */
(function () {
  if (document.getElementById('tkd-heritage-footer')) return;
  var f = document.createElement('footer');
  f.id = 'tkd-heritage-footer';
  f.className = 'tkd-foot';
  f.innerHTML =
    '<div class="tkd-foot-inner">' +
      '<div class="tkd-foot-col tkd-foot-brandcol">' +
        '<div class="tkd-foot-brand"><span class="tkd-seal">圖</span>Thổ Kim Đường</div>' +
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
