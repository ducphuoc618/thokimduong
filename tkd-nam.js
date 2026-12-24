/* Thổ Kim Đường — năm xem tự cập nhật theo ngày hôm nay, và đổi lịch âm ↔ dương (thuật toán lịch Việt Nam UTC+7). */
(function (global) {
  'use strict';
  function jdFromDate(dd, mm, yy) {
    const a = Math.floor((14 - mm) / 12);
    const y = yy + 4800 - a;
    const m = mm + 12 * a - 3;
    let jd = dd + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
    if (jd < 2299161) {
      jd = dd + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - 32083;
    }
    return jd;
  }

  function newMoon(k) {
    const T = k / 1236.85;
    const T2 = T * T, T3 = T2 * T;
    const dr = Math.PI / 180;
    let Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
    Jd1 += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
    const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
    const Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
    const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
    let C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
    C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
    C1 = C1 - 0.0004 * Math.sin(dr * 3 * Mpr);
    C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
    C1 = C1 - 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
    C1 = C1 - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
    C1 = C1 + 0.0010 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));
    const deltat = (T < -11)
      ? 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3
      : -0.000278 + 0.000265 * T + 0.000262 * T2;
    return Jd1 + C1 - deltat;
  }

  function getNewMoonDay(k, tz) {
    return Math.floor(newMoon(k) + 0.5 + tz / 24);
  }

  function getSunLongitude(jdn, tz) {
    const T = (jdn - 2451545.5 - tz / 24) / 36525;
    const T2 = T * T;
    const dr = Math.PI / 180;
    const M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
    const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
    let DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
    DL += (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.000290 * Math.sin(dr * 3 * M);
    let L = (L0 + DL) * dr;
    L = L - Math.PI * 2 * Math.floor(L / (Math.PI * 2));
    return Math.floor((L / Math.PI) * 6);
  }

  function getLunarMonth11(yy, tz) {
    const off = jdFromDate(31, 12, yy) - 2415021;
    const k = Math.floor(off / 29.530588853);
    let nm = getNewMoonDay(k, tz);
    if (getSunLongitude(nm, tz) >= 9) nm = getNewMoonDay(k - 1, tz);
    return nm;
  }

  function getLeapMonthOffset(a11, tz) {
    const k = Math.floor((a11 - 2415021.076998695) / 29.530588853 + 0.5);
    let last = 0, i = 1;
    let arc = getSunLongitude(getNewMoonDay(k + i, tz), tz);
    do {
      last = arc;
      i++;
      arc = getSunLongitude(getNewMoonDay(k + i, tz), tz);
    } while (arc !== last && i < 14);
    return i - 1;
  }

  function solarToLunar(dd, mm, yy, tz = 7) {
    const dayNumber = jdFromDate(dd, mm, yy);
    const k = Math.floor((dayNumber - 2415021.076998695) / 29.530588853);
    let monthStart = getNewMoonDay(k + 1, tz);
    if (monthStart > dayNumber) monthStart = getNewMoonDay(k, tz);
    let a11 = getLunarMonth11(yy, tz);
    let b11 = a11;
    let lunarYear;
    if (a11 >= monthStart) {
      lunarYear = yy;
      a11 = getLunarMonth11(yy - 1, tz);
    } else {
      lunarYear = yy + 1;
      b11 = getLunarMonth11(yy + 1, tz);
    }
    const lunarDay = dayNumber - monthStart + 1;
    const diff = Math.floor((monthStart - a11) / 29);
    let lunarLeap = 0;
    let lunarMonth = diff + 11;
    if (b11 - a11 > 365) {
      const leapMonthDiff = getLeapMonthOffset(a11, tz);
      if (diff >= leapMonthDiff) {
        lunarMonth = diff + 10;
        if (diff === leapMonthDiff) lunarLeap = 1;
      }
    }
    if (lunarMonth > 12) lunarMonth -= 12;
    if (lunarMonth >= 11 && diff < 4) lunarYear -= 1;
    return { day: lunarDay, month: lunarMonth, year: lunarYear, leap: lunarLeap };
  }

  // hôm nay theo giờ Việt Nam
  const today = now => { const d = new Date((now || Date.now()) + 7 * 3600e3); return { d: d.getUTCDate(), m: d.getUTCMonth() + 1, y: d.getUTCFullYear() }; };
  // Lập Xuân: ngày đầu tiên kinh độ mặt trời đạt 315°
  const jd = (d, m, y) => Math.floor(Date.UTC(y, m - 1, d) / 86400000) + 2440588;
  function lapXuan(y) {
    for (let d = 3; d <= 6; d++) {
      const T = (jd(d, 2, y) + 1 - 0.5 - 7 / 24 - 2451545) / 36525, r = Math.PI / 180;
      const M = 357.52911 + 35999.05029 * T - 0.0001537 * T * T;
      const L = 280.46646 + 36000.76983 * T + 0.0003032 * T * T
        + (1.914602 - 0.004817 * T) * Math.sin(M * r) + (0.019993 - 0.000101 * T) * Math.sin(2 * M * r) + 0.000289 * Math.sin(3 * M * r)
        - 0.00569 - 0.00478 * Math.sin((125.04 - 1934.136 * T) * r);
      const x = ((L % 360) + 360) % 360;
      if (x >= 315) return jd(d, 2, y);
    }
    return jd(4, 2, y);
  }
  // Năm mặc định để xem. Gần hết năm (âm lịch tháng 11, 12; Bát Tự còn dưới 75 ngày tới Lập Xuân) thì xem năm mới.
  function years(now) {
    const t = today(now), l = solarToLunar(t.d, t.m, t.y, 7), day = jd(t.d, t.m, t.y);
    let bt = day >= lapXuan(t.y) ? t.y : t.y - 1;
    const tvNow = l.year, btNow = bt;
    if (lapXuan(bt + 1) - day <= 75) bt += 1;
    return { today: t, lunar: l, tuVi: l.month >= 11 ? l.year + 1 : l.year, batTu: bt, tuViNow: tvNow, batTuNow: btNow };
  }
  function lunarToSolar(d, m, y, leap) {
    for (let t = Date.UTC(y, 0, 1), end = Date.UTC(y + 1, 2, 15); t <= end; t += 86400000) {
      const x = new Date(t), l = solarToLunar(x.getUTCDate(), x.getUTCMonth() + 1, x.getUTCFullYear(), 7);
      if (l.year === y && l.month === m && l.day === d && !!l.leap === !!leap) return { d: x.getUTCDate(), m: x.getUTCMonth() + 1, y: x.getUTCFullYear() };
    }
    return null;
  }
  global.TKDNam = { today, years, lapXuan, solarToLunar, lunarToSolar };
})(typeof window !== 'undefined' ? window : globalThis);
