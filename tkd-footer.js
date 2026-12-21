(function () {
  'use strict';
  if (document.querySelector('.tkd-footer')) return;

  const year = new Date().getFullYear();
  const footer = document.createElement('footer');
  footer.className = 'tkd-footer';
  footer.setAttribute('role', 'contentinfo');
  footer.innerHTML = [
    '<div class="tkd-footer-inner">',
    '  <div class="tkd-footer-grid">',
    '    <div>',
    '      <a class="tkd-footer-brand" href="index.html"><span class="tkd-footer-mark" aria-hidden="true">圖</span><span>Thổ Kim Đường</span></a>',
    '      <p class="tkd-footer-desc">Lá số là bản đồ, người lái vẫn là chính bạn. Không gian tra cứu Tử Vi, Bát Tự, cổ phục triều Nguyễn và xin xăm Đức Thánh Trần theo hướng rõ ràng, dễ hiểu.</p>',
    '    </div>',
    '    <div class="tkd-footer-col">',
    '      <h4>Chuyên mục</h4>',
    '      <ul class="tkd-footer-list">',
    '        <li><a href="index.html">Trang chủ</a></li>',
    '        <li><a href="luan-giai.html">Luận giải lá số</a></li>',
    '        <li><a href="xin-xam.html">Xin xăm Đức Thánh Trần</a></li>',
    '        <li><a href="tra-cuu.html">Tra cứu lá số</a></li>',
    '      </ul>',
    '    </div>',
    '    <div class="tkd-footer-col">',
    '      <h4>Chân dung &amp; So sánh</h4>',
    '      <ul class="tkd-footer-list">',
    '        <li><a href="chan-dung.html">Chân Dung Các (15 sao)</a></li>',
    '        <li><a href="bo-25-chan-dung.html">Bộ 25 nhân vật cổ phục</a></li>',
    '        <li><a href="so-sanh.html">So sánh 2 chính tinh</a></li>',
    '      </ul>',
    '    </div>',
    '    <div class="tkd-footer-col">',
    '      <h4>Lưu ý tham khảo</h4>',
    '      <p class="tkd-footer-note">Nội dung trên website mang tính chiêm nghiệm văn hóa và tham khảo cá nhân, không thay thế tư vấn y tế, pháp lý hay tài chính.</p>',
    '    </div>',
    '  </div>',
    '  <div class="tkd-footer-bottom">',
    '    <span>© ' + year + ' Thổ Kim Đường · Đã bảo lưu mọi quyền</span>',
    '    <span>Tử Vi · Bát Tự · Đức Thánh Trần</span>',
    '  </div>',
    '</div>'
  ].join('\n');

  document.body.appendChild(footer);
})();
