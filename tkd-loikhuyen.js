/* Thổ Kim Đường — LỜI KHUYÊN bằng tiếng đời thường cho 23 mục.
   Không nhắc tên sao/cung. Phần chuyên môn vẫn nằm ở "Xem cơ sở trên lá số".
   Tuổi âm: dưới 13 = trẻ em (nói với cha mẹ), 13–17 = tuổi học, từ 60 = đổi phần công việc. */
(function (global) {
  'use strict';
  const ADULT_ONLY = [7, 8, 9, 10, 11, 12, 14, 15, 16, 22];
  const cap = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
  const lv = c => !c ? 1 : c.score >= 62 ? 2 : c.score >= 48 ? 1 : 0;
  const pick = (c, hi, mid, lo) => [lo, mid, hi][lv(c)];
  const ms = a => a.map(m => 'tháng ' + m.m).join(', ');

  const realAge = birthYear => new Date().getFullYear() - birthYear;

  // Bản nói dễ hiểu cho lá không có chính tinh ở cung đang xét
  const PLAIN_VCD = { edge: 'linh hoạt, học nhanh cái hay của người khác', trap: 'dễ bị người xung quanh kéo đổi ý', money: 'làm cùng đúng người, ở nơi đã có nền sẵn', work: 'việc phối hợp nhiều bên, trong môi trường tốt', love: 'người đi cạnh ảnh hưởng nhiều tới bạn, nên chọn kỹ' };
  function traits(r, starKey) {
    const T = global.TKD23.STAR_BLADE;
    return (starKey !== 'Vô Chính Diệu' && T[starKey]) || PLAIN_VCD;
  }

  function adult(r) {
    const C = r.cungInfo, me = traits(r, r.mainStarName);
    const q = traits(r, C['Quan Lộc'].desc.main), t = traits(r, C['Tài Bạch'].desc.main), p = traits(r, C['Phu Thê'].desc.main);
    const old = r.ageAm >= 60;
    const nowRow = (r.matrixRows || []).find(x => x.year === r.targetYear) || {};
    const goodHome = (r.matrixRows || []).filter(x => x.year >= r.targetYear && x.home.cls === 'sig-hi' || x.year >= r.targetYear && x.home.cls === 'sig-good').slice(0, 3).map(x => x.year);
    const mon = [...(r.months || [])];
    const byM = a => [...a].sort((x, y) => x.m - y.m);
    const best = byM(r.bestMonths || mon.slice(0, 3)), hard = byM(r.hardMonths || mon.slice(-2));
    return {
      1: { lead: pick(C['Mệnh'], 'Nền của bạn khá vững. Việc cần làm là chọn đúng một hướng rồi đi cho tới.', 'Bạn đi được xa nếu giữ nhịp đều, đừng trông vào may rủi.', 'Đường đầu có thể chậm. Đừng so mình với người khác, cứ bồi nền từng bước.'),
           do: [`Dựa vào điểm mạnh: ${me.edge}.`, 'Mỗi 3 tháng chỉ đặt một mục tiêu chính.'], avoid: 'Đừng đổi hướng chỉ vì một lúc nản.' },
      2: { lead: `Điểm mạnh nhất của bạn: ${me.edge}.`, do: ['Nhận những việc cần đúng điểm mạnh này.', 'Ghi lại 3 việc bạn làm tốt hơn người khác, rồi làm nhiều hơn.'], avoid: 'Đừng bắt người khác phải giống mình.' },
      3: { lead: `Chỗ bạn dễ vấp: ${me.trap}.`, do: ['Đang nóng hoặc mệt thì để qua đêm rồi mới quyết.', 'Nhờ một người thân nhắc khi thấy bạn lặp lại chuyện này.'], avoid: 'Đừng ký kết hay cắt quan hệ lúc đang giận.' },
      4: { lead: 'Càng lớn tuổi, điều bạn coi trọng càng đổi khác. Đó là chuyện bình thường.', do: ['Mỗi năm xem lại một lần: mình đang dồn sức vào đâu, còn đáng không.', 'Giữ một thói quen tốt liên tục 6 tháng.'], avoid: 'Đừng ép mình sống y như hồi đôi mươi.' },
      5: { lead: 'Ai cũng có một chuyện hay nghĩ đi nghĩ lại. Đặt giới hạn cho nó thì nhẹ đầu.', do: ['Viết ra chuyện đang canh cánh và ghi rõ: làm tới đâu là đủ.', 'Kể với một người bạn tin được.'], avoid: 'Đừng một mình gồng quá lâu.' },
      6: { lead: 'Dồn sức vào một việc chính sẽ được nhiều hơn làm ba việc cùng lúc.', do: [`Chọn một việc dùng được điểm mạnh: ${me.edge}.`, 'Cắt ít nhất 2 việc phụ đang ngốn thời gian.'], avoid: 'Đừng nhận thêm việc chỉ vì “cũng hay”.' },
      7: old ? { lead: 'Giai đoạn này hợp với việc truyền nghề, cố vấn hơn là chạy đua.', do: [`Chia sẻ kinh nghiệm trong mảng: ${q.work}.`, 'Làm vừa sức, giờ giấc đều.'], avoid: 'Đừng bỏ tiền dưỡng già vào việc mới nhiều rủi ro.' }
             : { lead: `Công việc hợp với bạn: ${q.work}.`, do: ['Chấm công việc hiện tại: có dùng được điểm mạnh và có lên tay không.', 'Chọn nơi trả công theo kết quả rõ ràng.'], avoid: 'Đừng ở lâu chỗ làm mãi không học thêm được gì.' },
      8: old ? { lead: 'Nên giữ việc nhẹ, chắc. Muốn làm riêng thì làm nhỏ.', do: ['Giữ riêng khoản dưỡng già, không đụng tới.', 'Để người trẻ làm, mình góp kinh nghiệm.'], avoid: 'Đừng vay mượn để mở rộng.' }
             : { lead: pick(C['Quan Lộc'], 'Bạn có thể tiến tới làm riêng, nhưng nên làm thử song song trước.', 'Đi làm cho chắc tay nghề, song song thử một việc nhỏ của riêng mình.', 'Hiện nên làm ở nơi ổn định để bồi nghề, chưa vội ra riêng.'),
                 do: ['Để dành đủ 6 tháng tiền sống trước khi nghỉ việc.', 'Có vài khách thật rồi mới tách ra.'], avoid: 'Đừng nghỉ việc lúc đang bực.' },
      9: { lead: `Tiền của bạn đến tốt nhất từ: ${t.money}.`, do: ['Xem 6 tháng qua tiền đến từ đâu, làm sâu đúng nguồn đó.', 'Ghi sổ thu chi, hợp tác thì có giấy tờ.'], avoid: 'Đừng mở nguồn thứ hai khi nguồn chính chưa chắc.' },
      10: { lead: pick(C['Tài Bạch'], 'Kiếm được nhưng vẫn cần giữ. Lỗ nhỏ lặp lại mới đáng ngại.', 'Giữ tiền quan trọng không kém kiếm tiền.', 'Tiền dễ đi nhanh hơn đến, nên đặt rào chắn trước.'),
            do: ['Có lương là trích tiết kiệm ngay.', 'Món lớn thì chờ 3 ngày rồi mới mua.'], avoid: 'Đừng cho vay miệng, đừng ham lãi cao bất thường.' },
      11: { lead: pick(C['Điền Trạch'], 'Chuyện nhà đất khá thuận, hợp mua để giữ lâu.', 'Mua được, nhưng phải chắc giấy tờ và sức trả.', 'Nên đi từng bước, chưa vội vay lớn mua nhà.') + (goodHome.length ? ` Năm dễ tính chuyện nhà hơn: ${goodHome.join(', ')}.` : ''),
            do: ['Kiểm tra pháp lý kỹ trước khi đặt cọc.', 'Trả nợ mỗi tháng không quá khoảng một phần ba thu nhập.'], avoid: 'Đừng đứng tên chung bằng lời hứa miệng.' },
      12: { lead: 'Người tốt với bạn thường nói thẳng và giữ lời, chưa chắc là người khéo nói.', do: ['Việc chung thì ghi rõ ai làm gì, bao giờ xong.', 'Nghe người góp ý khó nghe trước khi gạt đi.'], avoid: 'Đừng góp vốn chỉ vì chơi thân.' },
      13: { lead: pick(C['Phụ Mẫu'], 'Gia đình là chỗ dựa tốt, nhớ quay về.', 'Thương nhau bằng việc làm, nói ít tranh cãi.', 'Dễ khác ý với cha mẹ. Giữ khoảng cách vừa phải thì êm hơn.'),
            do: ['Mỗi tuần gọi hoặc ghé thăm một lần.', 'Nghe hết rồi mới giải thích.'], avoid: 'Đừng nhắc lại chuyện cũ khi đang cãi.' },
      14: { lead: `Người hợp với bạn là người làm bạn bình tĩnh và muốn tiến lên. Nhớ rằng: ${p.love}.`, do: ['Nói rõ 3 điều mình cần trong đời sống chung.', 'Tìm hiểu đủ lâu, xem cách người ta xử sự lúc khó.'], avoid: 'Đừng quyết chuyện lâu dài lúc đang nồng nhiệt hoặc cô đơn.' },
      15: { lead: `Cãi nhau dễ lặp lại khi bạn ${me.trap}.`, do: ['Hẹn trước: ai thấy nóng thì xin nghỉ 20 phút rồi nói tiếp.', 'Nói “tôi đang mệt” thay vì im lặng.'], avoid: 'Đừng dùng chữ “lúc nào cũng”, “chẳng bao giờ”.' },
      16: { lead: 'Nên giữ khi còn tôn trọng nhau và cùng chịu sửa. Nên dừng khi tổn thương lặp mãi mà không ai đổi.', do: ['Đặt mốc 60–90 ngày với 2 thay đổi cụ thể của cả hai.', 'Hỏi ý người ngoài công tâm hoặc chuyên gia tư vấn.'], avoid: 'Đừng ở lại nơi có đánh đập, đe dọa; hãy tìm người giúp ngay.' },
      17: { lead: 'Nhà là chỗ để hồi sức, đừng mang chuyện hơn thua về nhà.', do: ['Mỗi tuần một bữa cơm không điện thoại.', 'Giữ nhà gọn và yên để ngủ ngon.'], avoid: 'Đừng so nhà mình với nhà người ta.' },
      18: { lead: 'Giữ ngủ, ăn và vận động đều là giữ được sức.', do: ['Ngủ trước nửa đêm, đi bộ 30 phút mỗi ngày.', 'Khám tổng quát mỗi năm một lần.'], avoid: 'Đây không phải chẩn đoán bệnh. Thấy khó chịu trong người thì đi khám bác sĩ.' },
      19: { lead: 'Ít bạn mà chất vẫn hơn nhiều bạn xã giao.', do: ['Gặp lại 2–3 người từng giúp bạn thật lòng.', 'Bớt thời gian với nhóm chỉ than vãn, so bì.'], avoid: 'Đừng để bạn bè rủ rê chi tiêu quá sức.' },
      20: { lead: pick(C['Thiên Di'], 'Bạn khá hợp đi xa, đổi môi trường hoặc tìm khách mới.', 'Đi xa được nếu chuẩn bị kỹ.', 'Chưa nên đi xa vội; thử nhỏ trước.'),
            do: ['Tính trước chi phí và người quen ở nơi mới.', 'Thử một chuyến ngắn hoặc một kênh mới.'], avoid: 'Đừng bỏ nền cũ khi nền mới chưa rõ.' },
      21: { lead: `Chặng 10 năm này (${r.dvStart}–${r.dvEnd} tuổi): ` + pick(C[r.dvCungName], 'khá thuận, có việc lớn thì làm.', 'bình thường, đi đều là có kết quả.', 'nên giữ sức, bồi nền hơn là đánh lớn.'),
            do: ['Đặt một mục tiêu 3 năm.', 'Mỗi đầu quý xem lại một lần.'], avoid: 'Đừng nản chỉ vì một năm không thuận.' },
      22: { lead: `Năm ${r.targetYear}: tháng nên đẩy việc là ${ms(best)} (âm lịch). Tháng nên chậm lại là ${ms(hard)}.`,
            do: [`Xếp việc quan trọng vào ${ms(best)}.`, `${cap(ms(hard))}: rà soát giấy tờ, nghỉ ngơi.`], avoid: 'Đừng dồn hết vốn vào một lần.' },
      23: { lead: 'Ba việc cho 90 ngày tới, làm xong việc này mới sang việc kia.', do: [`30 ngày đầu: chọn một việc chính dùng điểm mạnh (${q.edge}).`, '30 ngày kế: bịt một chỗ rò tiền hoặc rò thời gian.', '30 ngày cuối: giữ một thói quen ngủ, vận động đều.'], avoid: 'Đừng lập danh sách 15 việc.' }
    };
  }

  function child(r, age) {
    const KID = { 'Tử Vi':'tự tin, thích làm chủ và dẫn bạn bè', 'Thiên Cơ':'nhanh trí, hay hỏi và thích tìm cách giải', 'Thái Dương':'cởi mở, nhiệt tình, thích giúp mọi người', 'Vũ Khúc':'quyết đoán, nói là làm', 'Thiên Đồng':'hiền hòa, giàu cảm xúc, dễ thích nghi', 'Liêm Trinh':'tự trọng, có nguyên tắc', 'Thiên Phủ':'chín chắn, cẩn thận, biết giữ gìn', 'Thái Âm':'tinh tế, nhớ kỹ, biết quan tâm', 'Tham Lang':'ham khám phá, nhiều sở thích, khéo giao tiếp', 'Cự Môn':'quan sát kỹ, lý lẽ tốt, ăn nói được', 'Thiên Tướng':'biết điều, công bằng, hay bênh bạn', 'Thiên Lương':'chững chạc, biết thương và che chở', 'Thất Sát':'gan dạ, tự lập, không ngại khó', 'Phá Quân':'thích cái mới, dám thử', 'Vô Chính Diệu':'linh hoạt, học theo nhanh' };
    const me = { edge: KID[r.mainStarName] || KID['Vô Chính Diệu'] }, teen = age >= 13;
    const who = teen ? 'con' : 'bé';
    return {
      1: { lead: `Đây là lời gợi ý cho cha mẹ. Mỗi ${who} lớn theo nhịp riêng, lá số không quyết định tương lai.`, do: [`Để ý và khen đúng điểm mạnh: ${me.edge}.`, `Cho ${who} thử nhiều thứ trước khi chọn.`], avoid: `Đừng dán nhãn hay so ${who} với bạn khác.` },
      2: { lead: `Điểm mạnh nên nuôi: ${me.edge}.`, do: ['Giao việc nhỏ vừa sức để làm được và tự tin.', 'Khen nỗ lực, không chỉ khen kết quả.'], avoid: 'Đừng ép theo sở thích của người lớn.' },
      3: { lead: `Khi mệt hoặc buồn, ${who} cần được nghe trước khi bị sửa.`, do: ['Giữ bình tĩnh, hỏi chuyện gì đã xảy ra.', 'Làm gương cách xin lỗi và chờ cho nguội.'], avoid: 'Đừng mắng trước mặt người khác.' },
      4: { lead: `Tính ${who} còn đổi nhiều khi lớn lên.`, do: ['Giữ nếp sinh hoạt đều.', 'Mỗi năm xem lại cách dạy có còn hợp không.'], avoid: 'Đừng kết luận sớm con là người thế này thế kia.' },
      5: { lead: `Nếu ${who} hay lo một chuyện, hãy giúp chia nhỏ nó ra.`, do: ['Dành vài phút mỗi tối trò chuyện.', 'Lo lắng kéo dài thì hỏi thầy cô hoặc chuyên gia tâm lý.'], avoid: 'Đừng gạt đi bằng câu “có gì đâu mà lo”.' },
      6: { lead: 'Lứa tuổi này nên dồn cho học, ngủ đủ và vui chơi lành mạnh.', do: [`Chọn một môn ${who} thích và theo đều.`, 'Giới hạn màn hình, có giờ vận động.'], avoid: 'Đừng nhồi quá nhiều lớp học thêm.' },
      13: { lead: 'Cha mẹ là chỗ dựa lớn nhất lúc này.', do: ['Ăn cơm và trò chuyện cùng nhau mỗi ngày.', 'Giữ lời đã hứa với con.'], avoid: 'Đừng cãi nhau gay gắt trước mặt con.' },
      17: { lead: 'Nhà yên thì con yên.', do: ['Có góc học và giờ ngủ cố định.', 'Cho con phụ việc nhà vừa sức.'], avoid: 'Đừng để điện thoại thay cha mẹ.' },
      18: { lead: 'Ngủ đủ, ăn đều, vận động mỗi ngày.', do: ['Khám sức khỏe định kỳ, kiểm tra mắt và răng.', 'Vui chơi ngoài trời thường xuyên.'], avoid: 'Đây không phải chẩn đoán bệnh. Con khó chịu trong người thì đưa đi khám.' },
      19: { lead: 'Bạn tốt giúp con tự tin hơn.', do: ['Biết tên vài người bạn thân của con.', 'Dạy con nói “không” khi bị ép.'], avoid: 'Đừng cấm đoán mà không giải thích.' },
      20: { lead: 'Cho con ra ngoài trải nghiệm trong sự an toàn.', do: ['Tham gia trại hè, câu lạc bộ, chuyến đi cùng gia đình.'], avoid: 'Đừng bao bọc đến mức con không dám thử.' },
      21: { lead: 'Mười năm này là tuổi lớn lên và học nền tảng.', do: ['Chăm sức khỏe, thói quen học và cách cư xử.'], avoid: 'Đừng đặt áp lực thành tích quá sớm.' },
      23: { lead: 'Ba việc cho 90 ngày tới.', do: [`Một hoạt động ${who} thích, làm đều mỗi tuần.`, 'Một thói quen: ngủ đúng giờ.', 'Một giờ cả nhà bên nhau mỗi tuần.'], avoid: 'Đừng đổi quá nhiều thứ cùng lúc.' }
    };
  }

  const LOCKED = { locked: true, lead: 'Mục này dành cho người từ 18 tuổi nên không luận cho trẻ em.', do: [], avoid: '' };

  function build(r) {
    if (!r || !r.cungInfo) return null;
    const age = realAge(r.lunar.year);
    const isChild = age < 18;
    const data = isChild ? child(r, age) : adult(r);
    if (isChild) ADULT_ONLY.forEach(n => { data[n] = LOCKED; });
    return { isChild, sections: data };
  }

  function html(a) {
    if (!a) return '';
    if (a.locked) return `<p class="lk-lead">${a.lead}</p>`;
    return `<p class="lk-lead">${a.lead}</p>`
      + (a.do.length ? `<div class="lk-h">Nên làm</div><ul class="lk-do">${a.do.map(x => `<li>${x}</li>`).join('')}</ul>` : '')
      + (a.avoid ? `<div class="lk-h lk-h2">Nên tránh</div><p class="lk-avoid">${a.avoid}</p>` : '');
  }

  global.TKDLoiKhuyen = { build, html, realAge, ADULT_ONLY };
})(typeof window !== 'undefined' ? window : globalThis);
