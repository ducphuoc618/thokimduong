/* Thổ Kim Đường — Heritage Footer + Donate QR (v5 · Self-contained CSS + HTML) */
(function () {
  var QR_SRC = 'qr-donate-bidv.jpg';
  var QR_DL_NAME = 'QR-Donate-ThoKimDuong-BIDV.jpg';
  var BANK_OWNER = 'NGUYEN VO DUC PHUOC';
  var BANK_ACC = '8828472496';
  var BANK_NAME = 'BIDV · PGD Đa Kao';
  var BANK_NOTE = 'Ung ho Tho Kim Duong';

  var css = [
    /* Điện thoại: nút đủ to để chạm, ô nhập không làm iPhone tự phóng to */
    '@media (max-width:760px){header button,header nav a,.nbtn,.ybtn,.tab,.pdf-btn,select{min-height:42px}input:not([type=checkbox]):not([type=radio]),select{font-size:16px!important;min-height:42px}.ybtn{min-width:56px}}',
    'body:has(#topicModal.open) .tkd-donate-fab{display:none}',
    '.tkd-foot{background:#1f1812;color:#e6dfd1;border-top:2px solid #c9a966;padding:42px 24px 24px;font-family:"Inter",system-ui,-apple-system,sans-serif;font-size:14px;line-height:1.6;margin-top:0;position:relative;z-index:2;width:100%;box-sizing:border-box}',
    '.tkd-foot *{box-sizing:border-box}',
    '.tkd-foot-inner{max-width:1160px;margin:0 auto;display:grid;grid-template-columns:1.5fr 1fr 1fr;gap:32px;align-items:start}',
    '.tkd-foot-brand{display:flex;align-items:center;gap:10px;font-family:"Cormorant Garamond",Georgia,serif;font-size:24px;font-weight:700;color:#f5ebd6;letter-spacing:.02em;margin-bottom:10px}',
    '.tkd-seal{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:50%;border:1.5px solid #c9a966;background:#913524;color:#faf3e3;font-family:"Cormorant Garamond",Georgia,serif;font-size:16px;font-weight:700;line-height:1;flex-shrink:0}',
    '.tkd-foot-desc{margin:0 0 14px;color:#c8beae;font-size:13.5px;line-height:1.65;max-width:340px}',
    '.tkd-foot-donate-btn{display:inline-flex;align-items:center;gap:8px;cursor:pointer;background:#913524;color:#faf3e3;border:1px solid #c9a966;padding:8px 15px;border-radius:999px;font-family:"Inter",system-ui,sans-serif;font-size:13px;font-weight:600;transition:all .18s ease}',
    '.tkd-foot-donate-btn:hover{background:#a83f2c;transform:translateY(-1px)}',
    '.tkd-foot-col h4{margin:0 0 12px;font-family:"Cormorant Garamond",Georgia,serif;font-size:18px;font-weight:700;color:#d7b97a;letter-spacing:.03em}',
    '.tkd-foot-col ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}',
    '.tkd-foot-col li{margin:0;padding:0;list-style:none}',
    '.tkd-foot-col a{color:#e6dfd1;text-decoration:none;font-size:14px;transition:color .18s ease}',
    '.tkd-foot-col a:hover{color:#f0c979;text-decoration:underline}',
    '.tkd-foot-bottom{max-width:1160px;margin:28px auto 0;padding-top:16px;border-top:1px solid rgba(201,169,102,.28);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;font-size:12.5px;color:#b8ad9b}',
    '@media (max-width:720px){.tkd-foot{padding:32px 18px 20px}.tkd-foot-inner{grid-template-columns:1fr;gap:22px}.tkd-foot-bottom{flex-direction:column;align-items:flex-start}}',

    /* Nút Zalo nổi góc trái */
    '.tkd-zalo-fab{position:fixed;left:12px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:880;width:52px;height:52px;border-radius:50%;background:#0068ff;color:#fff!important;border:2px solid #fff;box-shadow:0 8px 22px rgba(31,24,18,.3);display:flex;align-items:center;justify-content:center;font:700 14px Inter,system-ui,sans-serif;text-decoration:none}',
    'body:has(.ml-btn[style*="block"]) .tkd-zalo-fab{bottom:calc(70px + env(safe-area-inset-bottom,0px))}',
    'body:has(#topicModal.open) .tkd-zalo-fab,.pdf-capture-mode .tkd-zalo-fab{display:none}',
    '@media print{.tkd-zalo-fab{display:none!important}}',

    /* Floating Donate Pill */
    '.tkd-donate-fab{position:fixed;right:18px;bottom:18px;z-index:880;display:inline-flex;align-items:center;gap:7px;cursor:pointer;background:#2d2219;color:#f5ebd6;border:1.5px solid #c9a966;padding:10px 16px;border-radius:999px;font-family:"Inter",system-ui,sans-serif;font-size:13px;font-weight:600;box-shadow:0 8px 24px rgba(31,24,18,.28);transition:all .18s ease}',
    '.tkd-donate-fab:hover{background:#913524;color:#fff;transform:translateY(-2px)}',
    '.tkd-donate-fab svg{flex-shrink:0;color:#e6cb8e}',
    '@media (max-width:520px){.tkd-donate-fab{right:12px;bottom:calc(14px + env(safe-area-inset-bottom,0px));padding:9px 13px;font-size:12.5px}}',

    /* Donate Modal */
    '.tkd-donate-modal{position:fixed;inset:0;z-index:990;background:rgba(31,24,18,.68);backdrop-filter:blur(3px);display:none;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;font-family:"Inter",system-ui,-apple-system,sans-serif}',
    '.tkd-donate-modal.open{display:flex}',
    '.tkd-donate-box{width:100%;max-width:410px;max-height:92dvh;overflow-y:auto;-webkit-overflow-scrolling:touch;background:#fbf8f2;color:#2b231c;border:1px solid #c9a966;border-top:3px solid #913524;border-radius:6px;padding:22px 20px 20px;box-shadow:0 22px 54px rgba(31,24,18,.38);position:relative;box-sizing:border-box}',
    '.tkd-donate-box *{box-sizing:border-box}',
    '.tkd-donate-close{position:sticky;top:0;float:right;cursor:pointer;background:#fbf8f2;border:1px solid #dcd2bc;color:#2b231c;width:30px;height:30px;border-radius:50%;font-size:15px;line-height:1;display:grid;place-items:center}',
    '.tkd-donate-close:hover{border-color:#913524;color:#913524}',
    '.tkd-donate-eyebrow{font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#8a7246;font-weight:700;text-align:center;margin:2px 0 4px}',
    '.tkd-donate-title{font-family:"Cormorant Garamond",Georgia,serif;font-size:27px;line-height:1.12;font-weight:700;color:#2d2219;text-align:center;margin:0 0 6px}',
    '.tkd-donate-sub{font-size:13px;color:#675a4c;text-align:center;margin:0 auto 14px;line-height:1.5;max-width:34ch}',
    '.tkd-donate-qrwrap{background:#fff;border:1px solid #dcd2bc;border-radius:8px;padding:12px;display:flex;justify-content:center;align-items:center;margin:0 auto 14px;box-shadow:inset 0 0 0 1px rgba(201,169,102,.2)}',
    '.tkd-donate-qrwrap img{width:100%;max-width:255px;height:auto;display:block;border-radius:4px}',
    '.tkd-donate-info{background:#f3efe2;border:1px solid #dfd6c2;border-radius:5px;padding:11px 13px;font-size:13px;display:flex;flex-direction:column;gap:7px;margin-bottom:14px}',
    '.tkd-donate-row{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}',
    '.tkd-donate-row span{color:#675a4c;font-size:12px}',
    '.tkd-donate-row b{color:#2d2219;font-size:13.5px;letter-spacing:.02em}',
    '.tkd-donate-copy{cursor:pointer;background:#fff;border:1px solid #c9bea7;color:#2d2219;border-radius:3px;padding:3px 9px;font-size:11.5px;font-weight:600;transition:all .15s}',
    '.tkd-donate-copy:hover{border-color:#913524;color:#913524}',
    '.tkd-donate-copy.done{background:#2e6b46;border-color:#2e6b46;color:#fff}',
    '.tkd-donate-actions{display:grid;grid-template-columns:1fr;gap:8px}',
    '.tkd-donate-dl{display:inline-flex;align-items:center;justify-content:center;gap:7px;width:100%;cursor:pointer;background:#913524;color:#fff;border:0;padding:11px 14px;border-radius:4px;font-size:13.5px;font-weight:600;text-decoration:none;transition:background .15s}',
    '.tkd-donate-dl:hover{background:#74281a}',
    '.tkd-donate-hint{margin:9px 0 0;font-size:11.5px;color:#675a4c;text-align:center;line-height:1.45}',
    '.pdf-capture-mode .tkd-donate-fab,.pdf-capture-mode .tkd-donate-modal{display:none!important}',
    '@media print{.tkd-donate-fab,.tkd-donate-modal{display:none!important}}'
  ].join('\n');

  if (!document.getElementById('tkd-footer-inline-css')) {
    var st = document.createElement('style');
    st.id = 'tkd-footer-inline-css';
    st.textContent = css;
    (document.head || document.documentElement).appendChild(st);
  }

  // Footer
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
        '<p class="tkd-foot-desc">Góp ý, báo lỗi: nhắn Zalo <a href="https://zalo.me/0335182186" target="_blank" rel="noopener" style="color:#f0c979;font-weight:700">0335182186</a></p>' +
        '<button type="button" class="tkd-foot-donate-btn" data-tkd-open-donate>' +
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>' +
          '<span>Gửi duyên trà ủng hộ</span>' +
        '</button>' +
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
          '<li><a href="chan-dung.html">50 Hình Mẫu Cổ Phục</a></li>' +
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

  // Floating button & Modal (deduplicated)
  ['tkd-donate-fab', 'tkd-donate-modal'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el && el.parentNode) el.parentNode.removeChild(el);
  });

  var fab = document.createElement('button');
  fab.id = 'tkd-donate-fab';
  fab.type = 'button';
  fab.className = 'tkd-donate-fab';
  fab.setAttribute('aria-label', 'Ủng hộ Thổ Kim Đường');
  fab.innerHTML =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>' +
    '<span>Ủng hộ</span>';
  document.body.appendChild(fab);

  if (!document.querySelector('.tkd-zalo-fab')) {
    var za = document.createElement('a');
    za.className = 'tkd-zalo-fab';
    za.href = 'https://zalo.me/0335182186';
    za.target = '_blank';
    za.rel = 'noopener';
    za.setAttribute('aria-label', 'Nhắn Zalo cho Thổ Kim Đường');
    za.textContent = 'Zalo';
    document.body.appendChild(za);
  }

  var modal = document.createElement('div');
  modal.id = 'tkd-donate-modal';
  modal.className = 'tkd-donate-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-labelledby', 'tkd-donate-heading');
  modal.innerHTML =
    '<div class="tkd-donate-box">' +
      '<button type="button" class="tkd-donate-close" id="tkdDonateClose" aria-label="Đóng">✕</button>' +
      '<div class="tkd-donate-eyebrow">Gửi chút duyên trà</div>' +
      '<h3 class="tkd-donate-title" id="tkd-donate-heading">Ủng hộ Thổ Kim Đường</h3>' +
      '<p class="tkd-donate-sub">Quét trực tiếp bằng app ngân hàng hoặc tải mã QR về máy để quét sau.</p>' +
      '<div class="tkd-donate-qrwrap">' +
        '<img id="tkdDonateImg" src="' + QR_SRC + '" alt="Mã VietQR BIDV ủng hộ Thổ Kim Đường">' +
      '</div>' +
      '<div class="tkd-donate-info">' +
        '<div class="tkd-donate-row"><span>Chủ tài khoản</span><b>' + BANK_OWNER + '</b></div>' +
        '<div class="tkd-donate-row"><span>Ngân hàng</span><b>' + BANK_NAME + '</b></div>' +
        '<div class="tkd-donate-row"><span>Số tài khoản</span><span style="display:inline-flex;align-items:center;gap:6px"><b>' + BANK_ACC + '</b><button type="button" class="tkd-donate-copy" data-copy="' + BANK_ACC + '">Sao chép</button></span></div>' +
        '<div class="tkd-donate-row"><span>Nội dung CK</span><span style="display:inline-flex;align-items:center;gap:6px"><b>' + BANK_NOTE + '</b><button type="button" class="tkd-donate-copy" data-copy="' + BANK_NOTE + '">Sao chép</button></span></div>' +
      '</div>' +
      '<div class="tkd-donate-actions">' +
        '<a id="tkdDonateDl" class="tkd-donate-dl" href="' + QR_SRC + '" download="' + QR_DL_NAME + '">' +
          '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>' +
          '<span>Tải mã QR về máy</span>' +
        '</a>' +
      '</div>' +
      '<p class="tkd-donate-hint">Trên Zalo/Facebook, bạn có thể nhấn giữ ảnh QR để lưu vào thư viện ảnh.</p>' +
    '</div>';
  document.body.appendChild(modal);

  function openDonate() {
    modal.classList.add('open');
  }
  function closeDonate() {
    modal.classList.remove('open');
  }

  window.openTKDDonate = openDonate;
  fab.addEventListener('click', openDonate);
  document.getElementById('tkdDonateClose').addEventListener('click', closeDonate);
  modal.addEventListener('click', function (e) {
    if (e.target === modal) closeDonate();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeDonate();
  });

  f.querySelectorAll('[data-tkd-open-donate]').forEach(function (btn) {
    btn.addEventListener('click', openDonate);
  });

  // One-tap copy buttons
  modal.querySelectorAll('.tkd-donate-copy').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy') || '';
      function markDone() {
        var orig = btn.textContent;
        btn.textContent = 'Đã chép!';
        btn.classList.add('done');
        setTimeout(function () {
          btn.textContent = orig;
          btn.classList.remove('done');
        }, 1800);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(markDone).catch(function () {
          fallbackCopy(text);
          markDone();
        });
      } else {
        fallbackCopy(text);
        markDone();
      }
    });
  });

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
  }

  // Reliable QR download via Blob (works on PC & Mobile, falls back to direct href)
  var dlBtn = document.getElementById('tkdDonateDl');
  dlBtn.addEventListener('click', function (e) {
    if (window.fetch && window.URL && URL.createObjectURL) {
      e.preventDefault();
      fetch(QR_SRC)
        .then(function (r) { return r.blob(); })
        .then(function (blob) {
          var url = URL.createObjectURL(blob);
          var a = document.createElement('a');
          a.href = url;
          a.download = QR_DL_NAME;
          a.style.display = 'none';
          document.body.appendChild(a);
          a.click();
          setTimeout(function () {
            try { document.body.removeChild(a); } catch (err) {}
            URL.revokeObjectURL(url);
          }, 2000);
        })
        .catch(function () {
          window.open(QR_SRC, '_blank', 'noopener');
        });
    }
  });
})();

/* Nút Zalo và ly trà mờ đi khi đang cuộn để không che chữ */
(function () {
  var st = document.createElement('style');
  st.textContent = '@media (max-width:760px){.tkd-zalo-fab,.tkd-donate-fab{transition:opacity .25s}html.tkd-scrolling .tkd-zalo-fab,html.tkd-scrolling .tkd-donate-fab{opacity:.18}}';
  document.head.appendChild(st);
  var t;
  window.addEventListener('scroll', function () {
    document.documentElement.classList.add('tkd-scrolling');
    clearTimeout(t);
    t = setTimeout(function () { document.documentElement.classList.remove('tkd-scrolling'); }, 500);
  }, { passive: true });
})();
