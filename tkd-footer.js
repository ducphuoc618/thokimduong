(function () {
  if (document.getElementById('tkd-site-footer')) return;

  var html = [
    '<footer class="tkd-footer" id="tkd-site-footer" role="contentinfo">',
    '  <div class="tkd-footer-inner">',
    '    <div class="tkd-footer-grid">',
    '      <div>',
    '        <a class="tkd-footer-brand" href="index.html">',
    '          <span class="tkd-footer-mark" aria-hidden="true">圖</span>',
    '          <span>Thổ Kim Đường</span>',
    '        </a>',
    '        <p class="tkd-footer-desc">',
    '          Lá số là bản đồ, người lái vẫn là chính bạn. Không gian tra cứu Tử Vi, Bát Tự, cổ phục triều Nguyễn và xin xăm Đức Thánh Trần theo hướng rõ ràng, dễ hiểu.',
    '        </p>',
    '      </div>',
    '      <div class="tkd-footer-col">',
    '        <h4>Chuyên mục</h4>',
    '        <ul class="tkd-footer-list">',
    '          <li><a href="index.html">Trang chủ</a></li>',
    '          <li><a href="luan-giai.html">Luận giải lá số</a></li>',
    '          <li><a href="luan-giai-23.html">Luận giải 23 mục</a></li>',
    '          <li><a href="xin-xam.html">Xin xăm Đức Thánh Trần</a></li>',
    '        </ul>',
    '      </div>',
    '      <div class="tkd-footer-col">',
    '        <h4>Chân dung &amp; Tư liệu</h4>',
    '        <ul class="tkd-footer-list">',
    '          <li><a href="chan-dung.html">Chân Dung Các (15 sao)</a></li>',
    '          <li><a href="bo-25-chan-dung.html">Bộ 25 nhân vật cổ phục</a></li>',
    '          <li><a href="OFL-Literata.txt">Giấy phép font Literata</a></li>',
    '          <li><a href="OFL-BeVietnamPro.txt">Giấy phép font Be Vietnam Pro</a></li>',
    '        </ul>',
    '      </div>',
    '      <div class="tkd-footer-col">',
    '        <h4>Lưu ý tham khảo</h4>',
    '        <p class="tkd-footer-note">',
    '          Nội dung trên website mang tính chiêm nghiệm văn hóa và tham khảo cá nhân, không thay thế tư vấn y tế, pháp lý hay tài chính. Thông tin liên hệ chính thức sẽ được cập nhật tại đây.',
    '        </p>',
    '      </div>',
    '    </div>',
    '    <div class="tkd-footer-bottom">',
    '      <span>© 2026 Thổ Kim Đường · Đã bảo lưu mọi quyền</span>',
    '      <span>Vận hành trên <a href="https://github.com/ducphuoc618/thokimduong" target="_blank" rel="noopener">GitHub Pages</a></span>',
    '    </div>',
    '  </div>',
    '</footer>'
  ].join('\n');

  function mount() {
    var wrap = document.createElement('div');
    wrap.innerHTML = html;
    document.body.appendChild(wrap.firstElementChild);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
