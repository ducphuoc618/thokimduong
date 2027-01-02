/* Thổ Kim Đường — ảnh lời khuyên 12 tháng. Vẽ ngay trên máy khách, không gửi dữ liệu đi đâu, không ghi ngày giờ sinh. */
(function (global) {
  'use strict';
  const W = 1080, H = 1350, DO = '#913524', VANG = '#C9A966', MUC = '#2C241D', KEM = '#F1EDDF';
  const SERIF = "'Cormorant Garamond', Georgia, serif", SANS = "Inter, system-ui, sans-serif";
  const load = src => new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
  const site = () => /^(localhost|127\.)/.test(location.hostname) || !location.hostname ? 'ducphuoc618.github.io/thokimduong'
    : (location.host + location.pathname.replace(/[^/]*$/, '')).replace(/\/$/, '');

  function box(c, x, y, w, h, r) {
    c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  function wrap(c, text, max) {
    const lines = [''];
    text.split(' ').forEach(w => {
      const i = lines.length - 1, t = lines[i] ? lines[i] + ' ' + w : w;
      if (c.measureText(t).width <= max || !lines[i]) lines[i] = t; else lines.push(w);
    });
    return lines;
  }
  function fit(c, text, weight, size, family, max) {
    do { c.font = `${weight} ${size}px ${family}`; size -= 2; } while (c.measureText(text).width > max && size > 24);
  }

  async function draw({ name, female, plan }) {
    if (document.fonts && document.fonts.load) {
      await Promise.race([Promise.all([document.fonts.load(`700 60px ${SERIF}`, 'Ổ'), document.fonts.load(`400 24px ${SANS}`, 'Ổ'), document.fonts.load(`700 24px ${SANS}`, 'Ổ')]).catch(() => {}),
        new Promise(r => setTimeout(r, 2500))]);
    }
    const [drum, pic] = await Promise.all([load('assets/trong-dong.svg'), load(female ? 'img/tu-phu/08.jpg' : 'img/tu-phu/23.jpg')]);
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const c = cv.getContext('2d');
    c.fillStyle = KEM; c.fillRect(0, 0, W, H);
    if (drum) { c.globalAlpha = .11; c.drawImage(drum, -110, 40, 1300, 1300); c.globalAlpha = 1; }
    c.strokeStyle = VANG; c.lineWidth = 3; c.strokeRect(38, 38, W - 76, H - 76);
    c.lineWidth = 1; c.strokeRect(28, 28, W - 56, H - 56);

    c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillStyle = DO; c.font = `700 36px ${SERIF}`;
    c.fillText('T H Ổ   K I M   Đ Ư Ờ N G', W / 2, 112);

    if (pic) {   // tranh trong khung vòm
      const x = 104, y = 144, w = 170, h = 226, path = () => { c.beginPath(); c.moveTo(x, y + h - 12); c.lineTo(x, y + w / 2); c.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0); c.lineTo(x + w, y + h - 12); c.arcTo(x + w, y + h, x, y + h, 12); c.arcTo(x, y + h, x, y, 12); c.closePath(); };
      c.save(); path(); c.clip();
      const k = Math.max(w / pic.width, h / pic.height);
      c.drawImage(pic, x + (w - pic.width * k) / 2, y + (h - pic.height * k) / 2, pic.width * k, pic.height * k);
      c.restore(); path(); c.strokeStyle = VANG; c.lineWidth = 4; c.stroke();
    }
    const who = !name || name === 'Bạn đọc' || name === 'Bạn' ? 'bạn' : name;
    c.textAlign = 'left'; c.fillStyle = DO; fit(c, `12 tháng của ${who}`, 700, 62, SERIF, 670);
    c.fillText(`12 tháng của ${who}`, 304, 242);
    c.fillStyle = '#6b5d4c'; c.font = `400 25px ${SANS}`;
    c.fillText(`Năm ${plan.year}, tính theo tháng âm lịch`, 304, 296);
    c.fillText('Ô đỏ: tháng thuận · Viền đứt: đi chậm', 304, 334);

    const colW = 430, gap = 14, rowH = 126, top = 396;
    plan.list.forEach((m, i) => {
      const x = 104 + Math.floor(i / 6) * (colW + gap), y = top + (i % 6) * (rowH + gap);
      box(c, x, y, colW, rowH, 16); c.fillStyle = m.good ? DO : '#FBF7EE'; c.fill();
      c.setLineDash(m.slow ? [9, 7] : []); c.lineWidth = m.slow ? 2.5 : 1; c.strokeStyle = m.slow || m.good ? DO : '#d9cba6'; c.stroke(); c.setLineDash([]);
      c.font = `700 22px ${SANS}`; c.textAlign = 'left'; c.fillStyle = m.good ? '#F3DFAE' : DO; c.fillText(`Tháng ${m.m}`, x + 20, y + 38);
      c.textAlign = 'right'; c.font = `500 21px ${SANS}`; c.fillStyle = m.good ? '#F3DFAE' : '#7a5c24'; c.fillText(m.area, x + colW - 20, y + 38);
      c.textAlign = 'left'; c.fillStyle = m.good ? KEM : MUC; c.font = `400 24px ${SANS}`;
      wrap(c, m.text, colW - 40).slice(0, 2).forEach((l, k) => c.fillText(l, x + 20, y + 75 + k * 33));
    });

    c.textAlign = 'center'; c.fillStyle = '#6b5d4c'; c.font = `400 21px ${SANS}`;
    c.fillText('Lời khuyên để tham khảo, quyết định vẫn là của bạn', W / 2, 1258);
    c.fillStyle = DO; fit(c, site(), 700, 30, SANS, 900); c.fillText(site(), W / 2, 1294);
    return cv;
  }

  async function open(data) {
    let ov = document.getElementById('tkdAnh');
    if (ov) ov.remove();
    ov = document.createElement('div'); ov.id = 'tkdAnh'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Ảnh lời khuyên 12 tháng');
    ov.style.cssText = 'position:fixed;inset:0;z-index:2147483600;background:rgba(44,36,29,.88);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:16px;color:#F1EDDF;text-align:center';
    ov.innerHTML = '<p style="margin:0">Đang vẽ ảnh…</p>';
    document.body.appendChild(ov);
    const cv = await draw(data);
    const blob = await new Promise(r => cv.toBlob(r, 'image/jpeg', .92));
    const fileName = `12 thang ${data.plan.year}.jpg`;
    const file = typeof File === 'function' ? new File([blob], fileName, { type: 'image/jpeg' }) : null;
    const canShare = !!(file && navigator.canShare && navigator.canShare({ files: [file] }));
    const url = URL.createObjectURL(blob);
    const btn = 'min-height:46px;padding:0 22px;border-radius:999px;font:700 15px Inter,sans-serif;cursor:pointer;';
    ov.innerHTML = `<img alt="Ảnh lời khuyên 12 tháng" style="max-width:100%;max-height:calc(100% - 130px);border-radius:8px">`
      + `<p style="margin:0;font-size:13px">Không lưu được bằng nút thì nhấn giữ vào ảnh.</p>`
      + `<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><button type="button" data-a="save" style="${btn}background:#913524;color:#fff;border:0">${canShare ? 'Gửi hoặc lưu ảnh' : 'Tải ảnh về'}</button>`
      + `<button type="button" data-a="close" style="${btn}background:transparent;color:#F1EDDF;border:1px solid #C9A966">Đóng</button></div>`;
    ov.querySelector('img').src = cv.toDataURL('image/jpeg', .92);
    const close = () => { ov.remove(); URL.revokeObjectURL(url); };
    ov.querySelector('[data-a=close]').onclick = close;
    ov.querySelector('[data-a=save]').onclick = () => {
      if (canShare) return navigator.share({ files: [file] }).catch(() => {});
      const a = document.createElement('a'); a.href = url; a.download = fileName; document.body.appendChild(a); a.click(); a.remove();
    };
  }

  global.TKDAnh = { open, draw };
})(window);
