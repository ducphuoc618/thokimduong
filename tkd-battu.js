/* =====================================================================
 * THỔ KIM ĐƯỜNG — ENGINE BÁT TỰ TỬ BÌNH (tkd-battu.js v3.0 · Tử Bình Chân Thuyên + Trích Thiên Tủy)
 * Kiến trúc tri thức:
 *   - Nền tảng: Tứ Trụ – Nhật Chủ (chuẩn 24 Tiết khí dương lịch UTC+7)
 *   - Cách cục & Thập thần: Tử Bình Chân Thuyên (Thẩm Hiếu Chiêm)
 *   - Điều hầu & mùa sinh: Bát Tự Dụng Thần Đề Yếu (120 ca 10 Can × 12 tháng)
 *   - Khí thế, cân bằng & Thần sát: Trích Thiên Tủy (Nhậm Thiết Tiều bình chú)
 * Lưu ý: Chỉ số định lượng vượng/nhược là quy ước nội bộ tham khảo,
 *        chưa được kiểm chứng khoa học thực nghiệm.
 * ===================================================================== */
(function (global) {
  'use strict';

  const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
  const CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
  const CAN_EL = ['Mộc', 'Mộc', 'Hỏa', 'Hỏa', 'Thổ', 'Thổ', 'Kim', 'Kim', 'Thủy', 'Thủy'];
  const CHI_EL = ['Thủy', 'Thổ', 'Mộc', 'Mộc', 'Thổ', 'Hỏa', 'Hỏa', 'Thổ', 'Kim', 'Kim', 'Thổ', 'Thủy'];
  const EL_CLASS = { 'Kim': 'kim', 'Mộc': 'moc', 'Thủy': 'thuy', 'Hỏa': 'hoa', 'Thổ': 'tho' };
  const EL_LIST = ['Mộc', 'Hỏa', 'Thổ', 'Kim', 'Thủy'];

  // Ngũ hành sinh / khắc: 0=Mộc, 1=Hỏa, 2=Thổ, 3=Kim, 4=Thủy
  const EL_IDX = { 'Mộc': 0, 'Hỏa': 1, 'Thổ': 2, 'Kim': 3, 'Thủy': 4 };
  const SINH = { 'Mộc': 'Hỏa', 'Hỏa': 'Thổ', 'Thổ': 'Kim', 'Kim': 'Thủy', 'Thủy': 'Mộc' };
  const SINH_BY = { 'Hỏa': 'Mộc', 'Thổ': 'Hỏa', 'Kim': 'Thổ', 'Thủy': 'Kim', 'Mộc': 'Thủy' };
  const KHAC = { 'Mộc': 'Thổ', 'Thổ': 'Thủy', 'Thủy': 'Hỏa', 'Hỏa': 'Kim', 'Kim': 'Mộc' };
  const KHAC_BY = { 'Thổ': 'Mộc', 'Thủy': 'Thổ', 'Hỏa': 'Thủy', 'Kim': 'Hỏa', 'Mộc': 'Kim' };

  // Tàng can chuẩn: [canIdx, trọng số (bản khí / trung khí / dư khí)]
  const TANG_CAN = [
    [[9, 1.0]],                         // Tý: Quý
    [[5, 0.6], [9, 0.25], [7, 0.15]],   // Sửu: Kỷ, Quý, Tân
    [[0, 0.6], [2, 0.25], [4, 0.15]],   // Dần: Giáp, Bính, Mậu
    [[1, 1.0]],                         // Mão: Ất
    [[4, 0.6], [1, 0.25], [9, 0.15]],   // Thìn: Mậu, Ất, Quý
    [[2, 0.6], [4, 0.25], [6, 0.15]],   // Tỵ: Bính, Mậu, Canh
    [[3, 0.7], [5, 0.3]],               // Ngọ: Đinh, Kỷ
    [[5, 0.6], [3, 0.25], [1, 0.15]],   // Mùi: Kỷ, Đinh, Ất
    [[6, 0.6], [8, 0.25], [4, 0.15]],   // Thân: Canh, Nhâm, Mậu
    [[7, 1.0]],                         // Dậu: Tân
    [[4, 0.6], [7, 0.25], [3, 0.15]],   // Tuất: Mậu, Tân, Đinh
    [[8, 0.7], [0, 0.3]]                // Hợi: Nhâm, Giáp
  ];

  // Tên 12 Tiết khởi đầu 12 tháng Bát Tự (bắt đầu từ Lập Xuân = 315°)
  const TIET_NAMES = [
    'Lập Xuân', 'Kinh Trập', 'Thanh Minh', 'Lập Hạ', 'Mang Chủng', 'Tiểu Thử',
    'Lập Thu', 'Bạch Lộ', 'Hàn Lộ', 'Lập Đông', 'Đại Tuyết', 'Tiểu Hàn'
  ];

  const SEASON_OF_BRANCH = [
    'Đông', 'Cuối Đông', 'Xuân', 'Xuân', 'Cuối Xuân', 'Hạ',
    'Hạ', 'Cuối Hạ', 'Thu', 'Thu', 'Cuối Thu', 'Đông'
  ];

  // Chuyển UTC+7 → Julian Day (UT)
  function toJD_UT(y, m, d, hourVN, minVN) {
    const utHour = hourVN + (minVN || 0) / 60 - 7;
    let yy = y, mm = m;
    if (mm <= 2) { yy -= 1; mm += 12; }
    const A = Math.floor(yy / 100);
    const B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (yy + 4716)) + Math.floor(30.6001 * (mm + 1)) + d + utHour / 24 + B - 1524.5;
  }

  // Kinh độ Hoàng Đạo Mặt Trời (độ, 0..360) — Jean Meeus (sai số < 0.01°)
  function sunLongitude(jd) {
    const T = (jd - 2451545.0) / 36525.0;
    const L0 = (280.46646 + 36000.76983 * T + 0.0003032 * T * T) % 360;
    const M = (357.52911 + 35999.05029 * T - 0.0001537 * T * T) % 360;
    const Mrad = M * Math.PI / 180;
    const C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(Mrad)
            + (0.019993 - 0.000101 * T) * Math.sin(2 * Mrad)
            + 0.000289 * Math.sin(3 * Mrad);
    // kinh độ biểu kiến: trừ quang sai, chương động, và bù chênh lệch giờ thiên văn (Delta T khoảng 69 giây)
    const node = (125.04 - 1934.136 * T) * Math.PI / 180;
    // nhiễu của Kim tinh, Mộc tinh, Mặt Trăng (Meeus, T tính từ năm 1900)
    const U = T + 1, d2r = Math.PI / 180;
    const P = 0.00134 * Math.cos((153.23 + 22518.7541 * U) * d2r) + 0.00154 * Math.cos((216.57 + 45037.5082 * U) * d2r)
            + 0.00200 * Math.cos((312.69 + 32964.3577 * U) * d2r) + 0.00179 * Math.sin((350.74 + 445267.1142 * U - 0.00144 * U * U) * d2r)
            + 0.00178 * Math.sin((231.19 + 20.20 * U) * d2r);
    let lon = (L0 + C + P - 0.00569 - 0.00478 * Math.sin(node) + 69 / 86400 * 0.98565) % 360;
    if (lon < 0) lon += 360;
    return lon;
  }

  // Số ngày Julian integer cho Can Chi ngày (theo ngày lịch Dương)
  function jdnDate(y, m, d) {
    const a = Math.floor((14 - m) / 12);
    const yy = y + 4800 - a;
    const mm = m + 12 * a - 3;
    return d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4)
         - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045;
  }

  // Tính khoảng cách (ngày) tới tiết kế tiếp / trước đó để ước tính tuổi khởi vận
  function findTermDistanceDays(jd, targetDeg, dir) {
    let cur = jd;
    const step = dir > 0 ? 0.5 : -0.5;
    for (let i = 0; i < 80; i++) {
      const a = sunLongitude(cur);
      const b = sunLongitude(cur + step);
      let d1 = (a - targetDeg + 540) % 360 - 180;
      let d2 = (b - targetDeg + 540) % 360 - 180;
      if ((dir > 0 && d1 <= 0 && d2 >= 0) || (dir < 0 && d1 >= 0 && d2 <= 0)) {
        // Nội suy tuyến tính
        const frac = Math.abs(d1) / (Math.abs(d1) + Math.abs(d2) || 1);
        return Math.abs((cur + frac * step) - jd);
      }
      cur += step;
    }
    return 15;
  }

  // Tính Thập Thần giữa Nhật Chủ (dayCan) và một Thiên Can bất kỳ (otherCan)
  function getTenGod(dayCan, otherCan) {
    const dEl = EL_IDX[CAN_EL[dayCan]];
    const oEl = EL_IDX[CAN_EL[otherCan]];
    const samePol = (dayCan % 2) === (otherCan % 2);
    const diff = (oEl - dEl + 5) % 5;
    if (diff === 0) return samePol ? 'Tỷ Kiên' : 'Kiếp Tài';
    if (diff === 1) return samePol ? 'Thực Thần' : 'Thương Quan';
    if (diff === 2) return samePol ? 'Thiên Tài' : 'Chính Tài';
    if (diff === 3) return samePol ? 'Thất Sát' : 'Chính Quan';
    return samePol ? 'Thiên Ấn' : 'Chính Ấn';
  }

  const TEN_GOD_SHORT = {
    'Tỷ Kiên': 'Tỷ', 'Kiếp Tài': 'Kiếp',
    'Thực Thần': 'Thực', 'Thương Quan': 'Thương',
    'Thiên Tài': 'T.Tài', 'Chính Tài': 'C.Tài',
    'Thất Sát': 'Sát', 'Chính Quan': 'C.Quan',
    'Thiên Ấn': 'T.Ấn', 'Chính Ấn': 'C.Ấn'
  };

  // Diễn giải Nhật Chủ (10 Thiên Can) ngắn gọn, đời thường
  const DAY_MASTER_INFO = {
    0: { name: 'Giáp Mộc', img: 'Cây cổ thụ', trait: 'Thẳng thắn, trọng nguyên tắc, thích dẫn dắt và che chở người quanh mình. Khi có mục tiêu rõ thì bám rất bền; dễ cứng đầu nếu bị ép kiểu.' },
    1: { name: 'Ất Mộc', img: 'Dây leo / cỏ hoa', trait: 'Mềm dẻo, tinh tế, khéo xoay sở theo hoàn cảnh. Bề ngoài nhẹ nhàng nhưng sức chịu đựng dẻo dai; hay do dự khi phải cắt dứt khoát.' },
    2: { name: 'Bính Hỏa', img: 'Ánh mặt trời', trait: 'Nhiệt huyết, rõ ràng, dễ truyền năng lượng cho tập thể. Sống thoáng và thẳng ruột; dễ tụt pin nhanh nếu làm việc thiếu nguồn hồi phục.' },
    3: { name: 'Đinh Hỏa', img: 'Ngọn đèn đêm', trait: 'Sâu sắc, nhạy cảm, để ý tiểu tiết và sống có chiều sâu nội tâm. Giỏi tập trung vào việc chuyên môn tinh vi; dễ tự nghĩ nhiều.' },
    4: { name: 'Mậu Thổ', img: 'Núi lớn / tường thành', trait: 'Điềm đạm, chắc chắn, tạo cảm giác tin cậy cho người khác. Chịu tải tốt trong việc dài hạn; dễ ì nếu thiếu áp lực tích cực.' },
    5: { name: 'Kỷ Thổ', img: 'Đất vườn màu mỡ', trait: 'Chu đáo, linh hoạt, biết vun vén và nuôi dưỡng nguồn lực. Rất hợp vai trò điều phối, giữ hậu cần; hay ôm đồm việc vặt.' },
    6: { name: 'Canh Kim', img: 'Thép rèn / rìu búa', trait: 'Quyết đoán, dứt khoát, trọng công bằng và hiệu quả thực tế. Dám cắt bỏ thứ thừa thãi; dễ nói thẳng quá mức khiến người đối diện chạnh lòng.' },
    7: { name: 'Tân Kim', img: 'Ngọc quý / trang sức', trait: 'Sắc sảo, thẩm mỹ tốt, yêu cầu cao về chất lượng và sự chỉn chu. Rất nhạy với giá trị thật; dễ tự áp lực trước lời nhận xét bên ngoài.' },
    8: { name: 'Nhâm Thủy', img: 'Sông lớn / biển rộng', trait: 'Thoáng đạt, thông minh, giỏi nắm bức tranh lớn và thích ứng nhanh. Có sức lan tỏa mạnh; dễ phân tán nếu thiếu kỷ luật chốt đích.' },
    9: { name: 'Quý Thủy', img: 'Mưa phùn / sương sớm', trait: 'Thấu hiểu, linh cảm tốt, mềm mại mà thấm sâu. Biết quan sát lòng người và làm việc bền bỉ âm thầm; dễ dao động theo tâm trạng.' }
  };

  // Cách cục theo Tử Bình Chân Thuyên (từ bản khí nguyệt lệnh / thấu can)
  const PATTERN_INFO = {
    'Chính Quan cách': {
      summary: 'Trục quy củ, trách nhiệm và uy tín. Bạn thường tiến xa hơn trong môi trường có luật chơi rõ, nấc thang minh bạch hoặc vai trò quản trị chuẩn mực.',
      strength: 'Giữ chữ tín, dễ được cấp trên tin giao việc lớn, xây được vị thế bền.',
      watch: 'Dễ tự gò mình quá chặt, ngại phá lệ ngay cả khi bối cảnh đã đổi.',
      tip: 'Giữ kỷ luật cốt lõi nhưng chừa 20% khoảng trống để thử hướng mới.'
    },
    'Thất Sát cách': {
      summary: 'Trục áp lực cao và đột phá. Lá số hợp giải bài toán khó, xử lý khủng hoảng hoặc cạnh tranh trực diện — càng có thử thách rõ càng bật sức.',
      strength: 'Dám quyết, chịu va đập tốt, bộc lộ bản lĩnh khi việc gấp.',
      watch: 'Dễ nóng vội hoặc gánh quá nhiều áp lực một mình.',
      tip: 'Luôn có quy trình kiểm soát rủi ro và người đồng hành đáng tin.'
    },
    'Chính Tài cách': {
      summary: 'Trục tích lũy đều đặn và thực tế. Bạn hợp dòng tiền ổn định, quản trị chi phí chặt và xây tài sản theo từng nấc chắc chắn.',
      strength: 'Tính toán rõ ràng, biết giữ thành quả, ít mơ mộng viển vông.',
      watch: 'Dễ quá an toàn, bỏ lỡ cơ hội mở rộng biên độ khi đã đủ lực.',
      tip: 'Chia rõ quỹ giữ gốc và quỹ thử nghiệm có giới hạn.'
    },
    'Thiên Tài cách': {
      summary: 'Trục nhạy bén với cơ hội, thương mại và dòng tiền lớn. Dễ bật lên qua kinh doanh, đàm phán, mở rộng thị trường hoặc nguồn thu ngoài lương.',
      strength: 'Mở rộng quan hệ nhanh, linh hoạt, nắm bắt thời điểm tốt.',
      watch: 'Tiền vào mạnh dễ ra nhanh nếu không có hệ thống khóa lợi nhuận.',
      tip: 'Cứ mỗi đợt thu tốt, tách ngay một phần sang tài sản bền vững.'
    },
    'Chính Ấn cách': {
      summary: 'Trục tri thức, chuyên môn và bảo trợ. Hợp học sâu, nghiên cứu, tư vấn, giảng dạy hoặc vai trò hậu phương trí tuệ.',
      strength: 'Điềm tĩnh, biết tổng hợp, dễ gặp người chỉ đường đúng lúc.',
      watch: 'Đôi khi quá thận trọng, nghiên cứu lâu mà chậm ra tay.',
      tip: 'Đặt hạn chót thực thi sớm để biến kiến thức thành kết quả đo được.'
    },
    'Thiên Ấn cách': {
      summary: 'Trục tư duy khác biệt, trực giác và kỹ năng chuyên biệt. Hợp nghề đòi hỏi sáng tạo, kỹ thuật sâu, chiến lược ngách hoặc độc lập.',
      strength: 'Nhìn ra góc khuất người khác bỏ qua, học nhanh thứ khó.',
      watch: 'Dễ làm việc theo cảm hứng hoặc khép mình, ít chia sẻ.',
      tip: 'Biến ý tưởng riêng thành sản phẩm/quy trình dễ dùng cho người khác.'
    },
    'Thực Thần cách': {
      summary: 'Trục sáng tạo lành mạnh, tay nghề và tận hưởng quá trình. Bạn làm ra giá trị bền vững nhờ chất lượng công việc, sự khéo léo và uy tín tự nhiên.',
      strength: 'Tạo thiện cảm tốt, ổn định cảm xúc, hợp làm sản phẩm & dịch vụ.',
      watch: 'Dễ hài lòng sớm khi mọi thứ đã tạm ổn.',
      tip: 'Nâng chuẩn định kỳ để tài năng không ngủ quên ở vùng an toàn.'
    },
    'Thương Quan cách': {
      summary: 'Trục cá tính mạnh, bứt phá và phản biện. Hợp công việc đòi hỏi tạo sự khác biệt, dẫn đầu xu hướng, truyền thông hoặc giải pháp mới.',
      strength: 'Sắc bén, nói thẳng trọng tâm, tạo ấn tượng mạnh.',
      watch: 'Dễ va chạm với người trọng lễ nghi hoặc quy định cứng.',
      tip: 'Giữ ý sắc nhưng mài cách nói mềm để đi xa hơn trong tập thể.'
    },
    'Kiến Lộc cách': {
      summary: 'Trục tự lực cánh sinh (Nguyệt lệnh đồng khí Nhật chủ). Bạn đi lên chủ yếu bằng thực lực bản thân, càng có mục tiêu rõ càng bền.',
      strength: 'Chủ động cao, ít ỷ lại, có tinh thần đồng đội tốt.',
      watch: 'Dễ cạnh tranh nguồn lực trực tiếp hoặc cố giữ cái tôi.',
      tip: 'Chọn sân chơi nơi bạn có thể làm chủ chuyên môn riêng biệt.'
    },
    'Dương Nhẫn cách': {
      summary: 'Trục năng lượng cực mạnh và gan lì. Nếu có mục tiêu/kỷ luật (Quan/Sát/Thực/Thương) dẫn dòng thì bứt tốc rất nhanh.',
      strength: 'Sức bền thể chất và tinh thần cao, không ngại việc nặng.',
      watch: 'Dễ bốc đồng khi bị khiêu khích hoặc tự ép quá tải.',
      tip: 'Chuyển năng lượng dư sang thể thao đều đặn và mục tiêu dài hơi.'
    },
    'Nguyệt Kiếp cách': {
      summary: 'Trục tự lực, cạnh tranh và xoay sở nhanh (Nguyệt lệnh là Kiếp Tài). Bạn thường mạnh hơn khi có cộng sự bổ trợ hoặc môi trường cọ xát rõ rệt.',
      strength: 'Linh hoạt, hòa nhập nhanh, dám giành cơ hội khi thấy đúng thời điểm.',
      watch: 'Dễ bị chia sẻ nguồn lực/lợi nhuận nếu ranh giới hợp tác không rõ.',
      tip: 'Mọi thỏa thuận tiền bạc và quyền lợi nên viết rõ bằng văn bản ngay từ đầu.'
    }
  };

  // Điều hầu theo Cùng Thông Bảo Giám (10 Thiên Can × 4 mùa chính)
  function getDieuHau(dayCan, monthBranch) {
    const el = CAN_EL[dayCan];
    const season = SEASON_OF_BRANCH[monthBranch];
    const isCold = [11, 0, 1].includes(monthBranch); // Hợi, Tý, Sửu
    const isHot = [5, 6, 7].includes(monthBranch);   // Tỵ, Ngọ, Mùi
    const isDry = [7, 8, 9, 10].includes(monthBranch); // Mùi, Thân, Dậu, Tuất

    let climate = 'Khí hậu giao mùa tương đối ôn hòa';
    let firstGod = '', secondGod = '', reason = '', habit = '';

    if (isCold) {
      climate = 'Tháng lạnh (Hàn) — ưu tiên làm ấm để thông khí';
      firstGod = 'Hỏa';
      secondGod = (el === 'Thủy' || el === 'Kim') ? 'Mộc' : 'Thổ';
      reason = 'Mùa đông khí lạnh dễ ngưng trệ, cần Hỏa sưởi ấm cục diện trước để năng lượng không bị chững lại.';
      habit = 'Ưu tiên nhịp sinh hoạt ấm áp, phơi nắng sáng, môi trường làm việc nhiều ánh sáng tự nhiên và vận động kích nhịp tim.';
    } else if (isHot) {
      climate = 'Tháng nóng khô (Nhiệt – Táo) — ưu tiên làm mát, giữ ẩm';
      firstGod = 'Thủy';
      secondGod = (el === 'Hỏa' || el === 'Mộc') ? 'Kim' : 'Thủy';
      reason = 'Mùa hạ hỏa vượng dễ làm năng lượng bị khô nóng, bốc nhanh rồi hụt hơi; Thủy giúp giải nhiệt và giữ độ bền.';
      habit = 'Giữ nhịp nghỉ giữa buổi, uống đủ nước, tránh quyết định khi đang căng nóng; không gian gọn mát giúp đầu óc sáng rõ.';
    } else if (monthBranch === 2 || monthBranch === 3 || monthBranch === 4) {
      climate = 'Mùa xuân khí sinh phát — ưu tiên giữ cân bằng, dẫn dòng';
      if (el === 'Mộc') {
        firstGod = 'Hỏa'; secondGod = 'Kim';
        reason = 'Mộc sinh mùa xuân đang mạnh, có Hỏa để bộc lộ năng lực hoặc Kim để gọt giũa cho vào khuôn.';
      } else if (el === 'Hỏa') {
        firstGod = 'Thủy'; secondGod = 'Mộc';
        reason = 'Hỏa mùa xuân có gốc Mộc nuôi, thêm Thủy điều tiết giúp nhiệt lượng bền và không quá gắt.';
      } else if (el === 'Thổ') {
        firstGod = 'Hỏa'; secondGod = 'Mộc';
        reason = 'Mùa xuân Mộc vượng khắc Thổ, có Hỏa sưởi và thông quan giúp Thổ vững và có sinh khí.';
      } else if (el === 'Kim') {
        firstGod = 'Thổ'; secondGod = 'Hỏa';
        reason = 'Kim mùa xuân còn mỏng, cần Thổ sinh đỡ và một chút Hỏa để rèn thành khí cụ.';
      } else {
        firstGod = 'Kim'; secondGod = 'Hỏa';
        reason = 'Thủy mùa xuân dễ bị Mộc rút cạn, cần Kim tiếp nguồn và Hỏa sưởi ấm nhẹ.';
      }
      habit = 'Thời điểm thuận để khởi động dự án và mở hướng mới, nhưng nhớ chắt lọc việc trọng tâm để khỏi phân tán.';
    } else {
      climate = isDry ? 'Mùa thu khí táo mát — ưu tiên nhuận ẩm & giữ sức' : 'Khí hậu thu mát, thu liễm';
      if (el === 'Kim') {
        firstGod = 'Thủy'; secondGod = 'Hỏa';
        reason = 'Kim sinh mùa thu sắc lạnh, cần Thủy để nhuận mượt hoặc Hỏa để luyện thành giá trị thực.';
      } else if (el === 'Mộc') {
        firstGod = 'Thủy'; secondGod = 'Hỏa';
        reason = 'Mộc mùa thu bị Kim gọt, cần Thủy dưỡng rễ và Hỏa giữ ấm.';
      } else if (el === 'Hỏa') {
        firstGod = 'Mộc'; secondGod = 'Thủy';
        reason = 'Hỏa mùa thu bắt đầu dịu, cần Mộc tiếp lực để giữ ngọn lửa ổn định.';
      } else if (el === 'Thổ') {
        firstGod = 'Hỏa'; secondGod = 'Thủy';
        reason = 'Thổ mùa thu khô ráo, cần Thủy làm ẩm cho màu mỡ và Hỏa giữ độ ấm.';
      } else {
        firstGod = 'Kim'; secondGod = 'Hỏa';
        reason = 'Thủy mùa thu được Kim sinh rất sáng, phối thêm Hỏa sẽ tạo sự hài hòa giữa lý trí và hành động.';
      }
      habit = 'Hợp giai đoạn rà soát, chuẩn hóa quy trình và tích lũy chiều sâu thay vì dàn trải quá nhiều đầu việc.';
    }

    return { season, climate, firstGod, secondGod, reason, habit };
  }


  // =====================================================================
  // BÁT TỰ DỤNG THẦN ĐỀ YẾU — 120 TRƯỜNG HỢP (10 CAN × 12 THÁNG SINH)
  // Nguồn: Tu binh chan thuyen.pdf (tr. 204–303)
  // =====================================================================
  const DE_YEU_120 = {"0": [["Hỏa", "Thủy", "Dần (Tháng giêng): Kiến Lộc, dư hàn chưa hết, hỷ Bính hỏa làm ấm. Thân cường lấy Bính tiết tú kèm điều hầu (tr. 204)."], ["Hỏa", "Thủy", "Mão (Tháng hai): Dương Nhẫn, hàn đã lui. Thân cường dụng Bính phối Quý — Thủy Hỏa ký tế; hoặc Canh chế Mậu phụ (tr. 205)."], ["Kim", "Thủy", "Thìn (Tháng ba): Tài nắm lệnh, mộc già. Thân cường dùng Canh gọt trước, hỷ Nhâm nhuận sau; Đinh Nhâm ám phụ (tr. 205–206)."], ["Thủy", "Kim", "Tỵ (Tháng tư): Thực thần nắm lệnh, hỏa viêm thổ táo. Điều hầu gấp, chuyên thủ Quý/Nhâm thủy, cần Canh Tân phát nguồn (tr. 206)."], ["Thủy", "Kim", "Ngọ (Tháng năm): Thương quan nắm lệnh, rễ khô lá héo. Điều hầu gấp: trước Nhâm Quý, sau Canh Tân (Thương quan bội Ấn, tr. 207)."], ["Thủy", "Kim", "Mùi (Tháng sáu): Tài nắm lệnh. Trước Đại Thử như tháng 5; sau Đại Thử hỏa lui, thân cường dụng Canh hoặc Đinh, thân nhược dụng Ấn Tỷ (tr. 208)."], ["Hỏa", "Thủy", "Thân (Tháng bảy): Thất Sát nắm lệnh. Thân cường chuyên thủ Canh/Đinh (Thương quan chế Sát); thân nhược cần Ấn Tỷ kèm Bính điều hầu (tr. 209)."], ["Hỏa", "Thủy", "Dậu (Tháng tám): Chính Quan nắm lệnh, mộc tù kim vượng. Thân cường dụng Tân/Đinh; thân nhược cần Ấn Tỷ, hỷ Bính trong cục (tr. 210)."], ["Kim", "Hỏa", "Tuất (Tháng chín): Tài nắm lệnh, thổ táo. Thân cường dụng Canh/Đinh; thân nhược dụng Ấn Tỷ, chi có một điểm Quý càng quý (tr. 211)."], ["Hỏa", "Thổ", "Hợi (Tháng mười): Ấn nắm lệnh, điều hầu gấp. Trước thủ Bính hỏa sưởi ấm, sau thấy Mậu ngăn thủy bồi mộc (tr. 212)."], ["Hỏa", "Thổ", "Tý (Tháng mười một): Ấn nắm lệnh. Trước Bính sau Mậu (giống tháng Hợi); sợ thủy phiếm mộc phù, thân nhược dùng Dần Mão trợ (tr. 212–213)."], ["Hỏa", "Kim", "Sửu (Tháng mười hai): Tài nắm lệnh, thiên hàn địa lạnh. Trước thủ Bính hỏa, thân cường phối Canh bổ Giáp dẫn Đinh (tr. 213)."]], "1": [["Hỏa", "Thủy", "Dần (Tháng giêng): Kiếp tài nắm lệnh, dư hàn chưa hết. Trước dụng Bính hỏa, sau thủ Quý thủy nhuận mộc (tr. 214)."], ["Hỏa", "Thủy", "Mão (Tháng hai): Đắc Lộc. Thân cường có hỏa tiết, thân nhược có thủy sinh; cục nhiều hỏa dụng Quý, nhiều mộc dụng Bính (tr. 215)."], ["Thủy", "Hỏa", "Thìn (Tháng ba): Tài nắm lệnh, dương khí sáng. Trước dụng Quý sau dụng Bính, thủy hỏa tương hỗ; thân cường dụng Bính tiết (tr. 216)."], ["Thủy", "Kim", "Tỵ (Tháng tư): Thương quan nắm lệnh, hỏa viêm thổ táo. Điều hầu gấp, chuyên thủ Quý thủy, hỷ gốc Canh Tân phát thủy (tr. 217)."], ["Thủy", "Kim", "Ngọ (Tháng năm): Chuyên dụng Nhâm Quý, thủy nhược thích Canh Tân. Canh Nhâm Bính cùng thấu càng hiển (tr. 217)."], ["Thủy", "Kim", "Mùi (Tháng sáu): Tài nắm lệnh. Trước Đại Thử như tháng 5; sau Đại Thử hỏa lui, thân nhược vẫn hỷ Quý Nhâm, chi Dần Mão Hợi (tr. 218)."], ["Thổ", "Thủy", "Thân (Tháng bảy): Quan nắm lệnh, Ất dễ bị thương. Canh thấu dùng Kỷ (hoặc Ấn thủy hóa Sát); có Giáp Dần là Đằng la hệ Giáp (tr. 219)."], ["Thủy", "Hỏa", "Dậu (Tháng tám): Thất Sát nắm lệnh, đất tuyệt. Trước Phân dùng Quý sau Bính; sau Phân dùng Bính trước Quý (tr. 220)."], ["Thủy", "Kim", "Tuất (Tháng chín): Tài nắm lệnh, đất táo khô. Chuyên thủ Quý nhuận thổ, hỷ Tân phát thủy (Sát Ấn tương sinh); yếu hỷ Giáp Dần (tr. 221)."], ["Hỏa", "Thổ", "Hợi (Tháng mười): Ấn nắm lệnh, thủy lạnh mộc đóng băng. Điều hầu gấp: trước Bính làm ấm, Nhâm vượng cần Mậu ngăn (tr. 222)."], ["Hỏa", "Thổ", "Tý (Tháng mười một): Ấn nắm lệnh, điều hầu gấp. Chuyên thủ Bính hỏa có căn; kỵ Nhâm Quý phá, có Mậu Kỷ cứu (tr. 222)."], ["Hỏa", "Mộc", "Sửu (Tháng mười hai): Tài nắm lệnh, thấp thổ rất lạnh. Chuyên thủ Bính hỏa; Tài đa thân nhược thủ Giáp Dần phân Tài (tr. 223)."]], "2": [["Thủy", "Kim", "Dần (Tháng giêng): Ấn nắm lệnh, Trường sinh. Thân cường hỷ Nhâm tương tế + Canh loại mộc tồn thủy; thân nhược dụng Giáp Ấn (tr. 224)."], ["Thủy", "Kim", "Mão (Tháng hai): Ấn nắm lệnh (mẫu vượng tử tướng). Thân cường chuyên dụng Nhâm thủy + Canh Tân; thân nhược dụng Ất Ấn (tr. 225)."], ["Thủy", "Kim", "Thìn (Tháng ba): Thực thần nắm lệnh. Thân cường chuyên thủ Nhâm thủy (phụ Canh Tân); thân nhược trước Giáp sau Nhâm (tr. 226)."], ["Thủy", "Kim", "Tỵ (Tháng tư): Đắc Lộc, điều hầu gấp. Chuyên dụng Nhâm thủy, cần gốc Canh Tân phát nguồn; không Nhâm dụng Quý (tr. 227)."], ["Thủy", "Kim", "Ngọ (Tháng năm): Dương Nhẫn. Thân cường chuyên dụng Nhâm thủy, Canh Tân phụ giúp; kỵ Đinh hợp Mậu chế Nhâm (tr. 228)."], ["Thủy", "Kim", "Mùi (Tháng sáu): Thương quan nắm lệnh. Trước Đại Thử như tháng 5; sau Đại Thử dụng Nhâm Canh, yếu dụng Giáp Ấn kèm Nhâm (tr. 228–229)."], ["Thủy", "Mộc", "Thân (Tháng bảy): Tài nắm lệnh, hỏa thoái khí. Thân cường dụng Nhâm; thân nhược dụng Giáp Ấn + Tỷ Kiếp chế Tài (tr. 229)."], ["Thủy", "Mộc", "Dậu (Tháng tám): Tài nắm lệnh. Thân cường được Nhâm thấu phú quý lưỡng toàn; thân nhược dụng Giáp Ấn (tr. 230)."], ["Mộc", "Thủy", "Tuất (Tháng chín): Thực thần nắm lệnh, hỏa nhập mộ. Thân nhược thủ Giáp chế Thực sinh thân, sau dùng Nhâm dưỡng Giáp (tr. 231)."], ["Mộc", "Thổ", "Hợi (Tháng mười): Thất Sát nắm lệnh. Thân nhược chuyên thủ Giáp (Sát Ấn tương sinh); thân cường dụng Nhâm cần Mậu (tr. 232)."], ["Mộc", "Hỏa", "Tý (Tháng mười một): Quan nắm lệnh, thủy vượng hỏa nhược. Thân nhược không thể thiếu Giáp; thân cường dụng Quý/Nhâm (tr. 233)."], ["Mộc", "Hỏa", "Sửu (Tháng mười hai): Thương quan nắm lệnh. Thân nhược chuyên thủ Giáp + Bính/Tỵ làm ấm cục; thân cường hỷ Nhâm Canh (tr. 234)."]], "3": [["Kim", "Mộc", "Dần (Tháng giêng): Ấn nắm lệnh, mộc nhiều dễ bế tắc. Thấy Canh Giáp cùng thấu (bổ Giáp dẫn Đinh) là bệnh được dược (tr. 235)."], ["Kim", "Mộc", "Mão (Tháng hai): Ấn nắm lệnh, sợ mẫu từ diệt tử. Thân cường nhiều Ấn trước thủ Canh kim; thân nhược vẫn cần Giáp Canh (tr. 236)."], ["Kim", "Mộc", "Thìn (Tháng ba): Thương quan nắm lệnh, thổ tiết hỏa. Thân nhược chuyên thủ Canh bổ Giáp dẫn Đinh (tr. 236)."], ["Thủy", "Kim", "Tỵ (Tháng tư): Kiếp tài nắm lệnh. Thân cường dụng Quý trên hết, sau Nhâm; thủy nhược hỷ gốc Canh Tân (tr. 237)."], ["Thủy", "Kim", "Ngọ (Tháng năm): Đắc Lộc. Thân cường chuyên dụng Nhâm Canh (hoặc Độc Sát đương quyền với Quý) (tr. 238)."], ["Mộc", "Thủy", "Mùi (Tháng sáu): Thực thần nắm lệnh. Trước Đại Thử như tháng 5; sau Đại Thử thân nhược dụng Giáp bổ Đinh, phối Quý nhuận cục (tr. 239)."], ["Mộc", "Hỏa", "Thân (Tháng bảy): Tài nắm lệnh. Thân nhược cần Bính Đinh Tỵ Ngọ trợ và Canh bổ Giáp dẫn Đinh; thân cường dụng kim thủy (tr. 240)."], ["Mộc", "Kim", "Dậu (Tháng tám): Tài nắm lệnh. Thân nhược được Giáp Canh Bính cùng thấu càng tốt; thân cường cần Nhâm Quý (tr. 241)."], ["Mộc", "Thủy", "Tuất (Tháng chín): Thương quan nắm lệnh, thổ tiết hỏa. Thân nhược chuyên thủ Giáp (Hỏa Thổ Thương quan bội Ấn), hỷ Quý nhuận (tr. 241–242)."], ["Mộc", "Hỏa", "Hợi (Tháng mười): Quan nắm lệnh. Thân nhược chuyên dụng Giáp mộc kèm Bính sưởi ấm; thân cường dụng Nhâm thủy (tr. 242)."], ["Mộc", "Hỏa", "Tý (Tháng mười một): Thất Sát nắm lệnh. Thân nhược chuyên thủ Giáp kèm Bính làm ấm cục (thấp mộc không cháy, tr. 243)."], ["Mộc", "Hỏa", "Sửu (Tháng mười hai): Thực thần nắm lệnh. Thân nhược dụng Giáp dẫn Đinh kèm Bính làm ấm Giáp (tr. 244)."]], "4": [["Hỏa", "Mộc", "Dần (Tháng giêng): Thất Sát nắm lệnh, dư hàn chưa hết. Trước thủ Bính hỏa hóa Sát sinh thân; thân cường dùng Giáp sau Quý (tr. 245)."], ["Hỏa", "Thủy", "Mão (Tháng hai): Quan tinh đắc lệnh, mộc khắc thổ. Thân nhược dụng Bính Đinh hóa Sát sinh thân; thân cường thủ Nhâm Quý (tr. 246)."], ["Mộc", "Thủy", "Thìn (Tháng ba): Tỷ kiên nắm lệnh, thân tự cường. Thân cường thủ Giáp ưu tiên, Quý Bính phụ sau; thân nhược lấy Bính trước (tr. 246)."], ["Thủy", "Mộc", "Tỵ (Tháng tư): Đắc Lộc, điều hầu gấp. Trước thủ Quý thủy; thân cường phối Giáp khai thông thổ (Tài tư nhược Sát, tr. 247)."], ["Thủy", "Mộc", "Ngọ (Tháng năm): Dương Nhẫn, điều hầu gấp. Trước thủ Nhâm Quý, sau thủ Giáp khai thông; thân nhược dụng Đinh Kỷ trong Ngọ (tr. 248)."], ["Thủy", "Mộc", "Mùi (Tháng sáu): Kiếp tài nắm lệnh. Trước Đại Thử như tháng 5; sau Đại Thử vẫn lấy một hai điểm Quý nhuận táo thổ (tr. 249)."], ["Hỏa", "Thủy", "Thân (Tháng bảy): Thực thần nắm lệnh, thổ bị tiết. Thân nhược chuyên thủ Bính Đinh Ấn; thân cường dùng Canh Nhâm hoặc Giáp Quý (tr. 250)."], ["Kim", "Hỏa", "Dậu (Tháng tám): Thương quan nắm lệnh, thổ bị tiết. Thân cường dùng kim tiết tú (Thổ Kim Thương quan); thân nhược cần Bính Đinh (tr. 251)."], ["Mộc", "Thủy", "Tuất (Tháng chín): Tỷ kiên nắm lệnh, Tuất táo thổ. Thân cường chuyên dụng Giáp khai thông thổ, hỷ Quý; thân nhược cần Bính Đinh (tr. 252)."], ["Hỏa", "Mộc", "Hợi (Tháng mười): Tài nắm lệnh, điều hầu gấp. Chuyên thủ Bính hỏa; thân nhược Bính Giáp cùng thấu (tr. 252–253)."], ["Hỏa", "Mộc", "Tý (Tháng mười một): Tài nắm lệnh, điều hầu gấp. Trước thủ Bính hỏa; Tài đa thân nhược dụng Mậu Tỷ kèm Bính (tr. 253)."], ["Hỏa", "Mộc", "Sửu (Tháng mười hai): Kiếp tài nắm lệnh, điều hầu gấp. Bính hỏa là ưu tiên; thân nhược được Bính Giáp cùng thấu là quý (tr. 254)."]], "5": [["Hỏa", "Mộc", "Dần (Tháng giêng): Chính Quan nắm lệnh, dư hàn chưa hết. Trước cần Bính sưởi ấm hóa Sát sinh thân; thân cường dụng Giáp (tr. 255)."], ["Hỏa", "Mộc", "Mão (Tháng hai): Thất Sát nắm lệnh, Sát cường thân nhược. Chuyên dụng Bính hóa Sát sinh thân; thân cường hỷ Giáp phối Quý (tr. 256)."], ["Hỏa", "Mộc", "Thìn (Tháng ba): Kiếp tài nắm lệnh, thấp thổ. Lấy Bính làm ưu tiên; thân cường hỷ có Giáp phối Quý (tr. 257)."], ["Thủy", "Hỏa", "Tỵ (Tháng tư): Ấn nắm lệnh, điều hầu gấp. Quý thủy là trọng, Kỷ thấp thổ vẫn hỷ Quý Bính cùng thấy và Canh phát nguồn (tr. 257)."], ["Thủy", "Kim", "Ngọ (Tháng năm): Ấn nắm lệnh, điều hầu gấp. Chuyên dụng Nhâm thủy, cần Canh Tân phát nguồn (tr. 258)."], ["Thủy", "Mộc", "Mùi (Tháng sáu): Tỷ kiên nắm lệnh, Mùi táo thổ. Lấy Quý nhuận thổ trên hết; thổ dày thân cường dụng Giáp khai thông (tr. 259)."], ["Hỏa", "Thủy", "Thân (Tháng bảy): Thương quan nắm lệnh. Trước thủ Bính sưởi ấm chế kim, sau thủ Quý nhuận thổ (Thủy Hỏa ký tế, tr. 260)."], ["Hỏa", "Thủy", "Dậu (Tháng tám): Thực thần nắm lệnh. Thủ dụng giống tháng 7: ưu tiên Bính hỏa, Quý thủy làm phụ (tr. 261)."], ["Mộc", "Thủy", "Tuất (Tháng chín): Kiếp tài nắm lệnh. Thân cường dụng Giáp, tối hỷ Canh Tân + Quý nhuận; thân nhược cần Bính Giáp (tr. 261)."], ["Hỏa", "Thổ", "Hợi (Tháng mười): Tài nắm lệnh, điều hầu gấp. Trước thủ Bính hỏa (dụng Bính kỵ Quý); Tài đa thân nhược dụng Mậu kèm Bính (tr. 262)."], ["Hỏa", "Thổ", "Tý (Tháng mười một): Tài nắm lệnh, điều hầu gấp. Trước thủ Bính sưởi ấm; Tài đa thân nhược trước Mậu sau Bính (tr. 263)."], ["Hỏa", "Mộc", "Sửu (Tháng mười hai): Tỷ kiên nắm lệnh, thấp thổ lạnh. Được Bính sưởi ấm và Giáp sinh hỏa là Quan Ấn tương sinh (tr. 264)."]], "6": [["Hỏa", "Kim", "Dần (Tháng giêng): Tài nắm lệnh, dư hàn chưa hết. Trước thủ Bính sưởi ấm; Tài vượng thân nhược hỷ Canh Tân Tỷ Kiếp (tr. 265)."], ["Kim", "Hỏa", "Mão (Tháng hai): Tài nắm lệnh. Thân nhược chuyên dụng Tỷ Kiếp (chi Thân Dậu); thân cường được Giáp Đinh cùng thấu càng quý (tr. 265)."], ["Mộc", "Hỏa", "Thìn (Tháng ba): Ấn nắm lệnh, sợ thổ vùi kim. Thân cường thủ Giáp phá Ấn, hỷ Đinh nung luyện; thân nhược thủ Kỷ Canh Tân (tr. 266)."], ["Thủy", "Kim", "Tỵ (Tháng tư): Thất Sát nắm lệnh, điều hầu gấp. Tất lấy Nhâm Quý làm dụng (Hạ kim sinh thủy, Nhật phản sinh, tr. 267)."], ["Thủy", "Kim", "Ngọ (Tháng năm): Quan nắm lệnh, điều hầu gấp. Chuyên dụng Nhâm thủy sau Quý, hỷ Canh Tân vừa sinh thủy vừa trợ thân (tr. 268)."], ["Hỏa", "Mộc", "Mùi (Tháng sáu): Ấn nắm lệnh. Trước Đại Thử như tháng 5; sau Đại Thử thân cường thích Đinh phối Giáp, thân nhược thủ Kỷ Canh Tân (tr. 269)."], ["Hỏa", "Mộc", "Thân (Tháng bảy): Đắc Lộc. Thân cường chuyên dụng Đinh hỏa sau Giáp mộc (rèn kim thành khí); không hỏa dùng Nhâm tiết tú (tr. 269)."], ["Hỏa", "Mộc", "Dậu (Tháng tám): Dương Nhẫn. Thân cường chuyên dụng Đinh Giáp, hàn khí tăng dần cần thêm Bính (Dương Nhẫn giá Sát, tr. 270)."], ["Mộc", "Thủy", "Tuất (Tháng chín): Ấn nắm lệnh, kỵ thổ vùi kim. Thân cường trước thủ Giáp khai thông thổ, sau thủ Nhâm rửa kim; yếu dụng Kỷ Canh (tr. 271)."], ["Hỏa", "Thổ", "Hợi (Tháng mười): Thực thần nắm lệnh, điều hầu gấp. Chuyên thủ Bính hỏa; thủy vượng tiết kim cần Mậu/Kỷ và Thân Dậu trợ (tr. 272)."], ["Hỏa", "Mộc", "Tý (Tháng mười một): Thương quan nắm lệnh, điều hầu gấp. Trước thủ Bính hỏa, hỷ Đinh Giáp cùng thấu (tr. 272–273)."], ["Hỏa", "Mộc", "Sửu (Tháng mười hai): Ấn nắm lệnh, điều hầu gấp. Dụng Bính làm ưu tiên; thân cường hỷ Bính Đinh Giáp (tr. 273)."]], "7": [["Hỏa", "Thủy", "Dần (Tháng giêng): Tài nắm lệnh, dư hàn chưa hết. Hỷ Bính sưởi nhưng sợ Quan thành Sát; thân nhược dụng Kỷ Ấn kèm Tỷ Kiếp (tr. 274)."], ["Kim", "Thủy", "Mão (Tháng hai): Tài nắm lệnh, Tài đa thân nhược. Chuyên dụng Tỷ Kiếp; thân cường dụng Nhâm rửa hoặc Đinh luyện (tr. 275)."], ["Thủy", "Mộc", "Thìn (Tháng ba): Ấn nắm lệnh, sợ thổ vùi kim. Tân ưa ôn nhuận, tốt nhất có Nhâm Quý tiết tú (kèm Giáp phá Mậu, tr. 276)."], ["Thủy", "Kim", "Tỵ (Tháng tư): Chính Quan nắm lệnh. Trước dụng Nhâm điều hầu, sau thủ Canh trợ thân tiết thổ sinh thủy (tr. 276)."], ["Thủy", "Kim", "Ngọ (Tháng năm): Thất Sát nắm lệnh, điều hầu gấp. Trước dụng Nhâm thủy, sau hỷ Canh Tân Thân Dậu trợ giúp (tr. 277)."], ["Thủy", "Kim", "Mùi (Tháng sáu): Ấn nắm lệnh, Mùi táo thổ. Vẫn lấy Nhâm làm ưu tiên, phụ Canh tiết thổ sinh thủy (tr. 278)."], ["Thủy", "Kim", "Thân (Tháng bảy): Kiếp tài nắm lệnh. Thân vượng chuyên dụng Nhâm tiết tú (kỵ Mậu cần Giáp); thân nhược dùng Canh Kiếp/Kỷ Ấn (tr. 279)."], ["Thủy", "Kim", "Dậu (Tháng tám): Đắc Lộc. Thân cường chuyên dụng Nhâm tiết tú (Kim bạch thủy thanh); thân nhược dùng Tân Tỷ/Kỷ thổ (tr. 280)."], ["Thủy", "Mộc", "Tuất (Tháng chín): Ấn nắm lệnh, sợ thổ vùi kim. Thân cường chuyên dụng Nhâm tiết tú phối Giáp chế Mậu (tr. 280)."], ["Hỏa", "Thủy", "Hợi (Tháng mười): Thương quan nắm lệnh, điều hầu gấp. Trước thủ Bính hỏa (Thủy Kim Thương quan hỷ kiến Quan, tr. 281)."], ["Hỏa", "Thủy", "Tý (Tháng mười một): Thực thần nắm lệnh, điều hầu gấp. Trước thủ Bính hỏa; Bính Nhâm cùng thấu càng tốt (tr. 282)."], ["Hỏa", "Thủy", "Sửu (Tháng mười hai): Ấn nắm lệnh, điều hầu gấp. Trước thủ Bính hỏa; thân cường hỷ Nhâm tiết, Bính Nhâm cùng thấu (tr. 283)."]], "8": [["Kim", "Hỏa", "Dần (Tháng giêng): Thực thần nắm lệnh, dư hàn chưa hết. Thân nhược dùng Canh phát nguồn kèm Bính làm ấm; thân cường dùng Giáp Bính Mậu (tr. 284)."], ["Kim", "Thổ", "Mão (Tháng hai): Thương quan nắm lệnh, mộc vượng tiết thủy. Thân nhược chuyên dụng Canh Tân; thân cường thủ Mậu ngăn thủy (tr. 285)."], ["Kim", "Mộc", "Thìn (Tháng ba): Thất Sát nắm lệnh, thổ dày dễ bế tắc. Thân nhược trước Canh tiết thổ sinh thủy, sau Giáp chế thổ (tr. 285)."], ["Thủy", "Kim", "Tỵ (Tháng tư): Tài nắm lệnh, Tài cường thân nhược. Trước thủ Nhâm Tỷ phân Tài, sau thủ Tân Ấn sinh thân (tr. 286)."], ["Kim", "Thủy", "Ngọ (Tháng năm): Tài nắm lệnh, Tài cường thân nhược. Chuyên dụng Canh phát nguồn kèm Quý/Nhâm (sợ Đinh hợp Nhâm, tr. 287)."], ["Kim", "Thủy", "Mùi (Tháng sáu): Quan nắm lệnh. Trước Đại Thử như tháng 5; sau Đại Thử thân nhược vẫn dùng Canh Tân + Nhâm (tr. 288)."], ["Thổ", "Hỏa", "Thân (Tháng bảy): Ấn nắm lệnh, kim thủy tương sinh. Thân cường trước thủ Mậu chế, sau thủ Đinh chế Canh; thân nhược thủ Canh (tr. 289)."], ["Mộc", "Kim", "Dậu (Tháng tám): Ấn nắm lệnh (Kim bạch thủy thanh). Thân cường lấy Giáp tiết tú; thân nhược chuyên thủ Tân trong Dậu (tr. 289)."], ["Kim", "Mộc", "Tuất (Tháng chín): Thất Sát nắm lệnh. Thân nhược dụng Canh Tân + Tỷ Kiếp; Mậu Kỷ thấu cần Giáp chế (tr. 290)."], ["Hỏa", "Thổ", "Hợi (Tháng mười): Đắc Lộc, điều hầu gấp. Trước thủ Bính sưởi ấm; thủy tràn hỷ Mậu ngăn (Tài tư nhược Sát, tr. 291)."], ["Hỏa", "Thổ", "Tý (Tháng mười một): Dương Nhẫn, điều hầu gấp. Thân cường trước Bính điều hầu sau Mậu ngăn; thủy quá vượng dùng Giáp tiết (tr. 292)."], ["Hỏa", "Kim", "Sửu (Tháng mười hai): Quan nắm lệnh, điều hầu gấp. Chuyên thủ Bính hỏa; thân nhược vẫn cần Canh Tân nhưng không thể thiếu Bính (tr. 292–293)."]], "9": [["Kim", "Hỏa", "Dần (Tháng giêng): Thương quan nắm lệnh, dư hàn chưa hết. Thân nhược thủ Tân phát thủy + Bính sưởi ấm (Âm dương hòa hợp, tr. 293)."], ["Kim", "Thổ", "Mão (Tháng hai): Thực thần nắm lệnh. Thân nhược chuyên thủ Canh Tân; thủy quá cường dụng Đinh Kỷ (tr. 294)."], ["Kim", "Hỏa", "Thìn (Tháng ba): Quan nắm lệnh. Sau Thanh Minh hỷ Bính; sau Cốc Vũ thổ vượng phải thấy Canh Tân phát nguồn (tr. 295)."], ["Kim", "Thủy", "Tỵ (Tháng tư): Tài nắm lệnh, Quý lâm tuyệt địa. Thân nhược chuyên dụng Nhâm chế hỏa đổi Tân sinh thủy (tr. 296)."], ["Thủy", "Kim", "Ngọ (Tháng năm): Tài nắm lệnh, Quý cực nhược. Thân nhược trước thủ Nhâm thủy, sau thủ Canh kim (tr. 297)."], ["Thủy", "Kim", "Mùi (Tháng sáu): Thất Sát nắm lệnh. Trước Đại Thử như tháng 5; sau Đại Thử dùng Nhâm Canh (hoặc Canh Ấn, tr. 297)."], ["Hỏa", "Thổ", "Thân (Tháng bảy): Ấn nắm lệnh, kim thủy nhiều. Thân cường cần Mậu/Đinh (dụng Tài sinh Quan); yếu chuyên thủ Canh Tân (tr. 298)."], ["Hỏa", "Kim", "Dậu (Tháng tám): Ấn nắm lệnh (Kim bạch thủy thanh). Thân nhược được Tân + Bính sưởi toàn cục; tối kỵ Đinh thương Tân (tr. 299)."], ["Kim", "Hỏa", "Tuất (Tháng chín): Quan nắm lệnh. Thân nhược chuyên thủ Tân Ấn hóa Sát (phối Bính sưởi); thân cường dụng Giáp chế Mậu (tr. 300)."], ["Hỏa", "Thổ", "Hợi (Tháng mười): Kiếp tài nắm lệnh, điều hầu gấp. Trước thủ Bính hỏa; thủy vượng cần Mậu + Bính (tr. 301)."], ["Hỏa", "Kim", "Tý (Tháng mười một): Đắc Lộc, điều hầu gấp. Chuyên thủ Bính hỏa; thân nhược trước Canh Tân nhưng không thể thiếu Bính (tr. 302)."], ["Hỏa", "Kim", "Sửu (Tháng mười hai): Thất Sát nắm lệnh, điều hầu gấp. Chuyên thủ Bính hỏa; thân cường hỷ Mậu Kỷ phụ, yếu cần Canh Tân (tr. 302)."]]};

  function getDeYeu(dayCan, monthChi) {
    const mIdx = (monthChi + 10) % 12; // Dần(2)->0 .. Sửu(1)->11
    const row = (DE_YEU_120[dayCan] && DE_YEU_120[dayCan][mIdx]) || ['Hỏa', 'Thủy', 'Điều phối theo mùa sinh.'];
    const isCold = [11, 0, 1].includes(monthChi);
    const isHot = [5, 6, 7].includes(monthChi);
    const climate = isCold
      ? 'Mùa lạnh (Hàn) — ưu tiên sưởi ấm thông khí'
      : isHot
        ? 'Mùa nóng khô (Nhiệt – Táo) — ưu tiên làm mát, nhuận ẩm'
        : [2, 3, 4].includes(monthChi)
          ? 'Mùa xuân sinh phát — giữ cân bằng và dẫn dòng'
          : 'Mùa thu mát táo — nhuận ẩm và thu liễm';
    const habit = isCold
      ? 'Ưu tiên nhịp sinh hoạt ấm áp, ánh sáng tự nhiên buổi sáng và vận động tăng tuần hoàn.'
      : isHot
        ? 'Giữ nhịp nghỉ giữa buổi, uống đủ nước, tránh quyết định lớn khi đang căng nóng.'
        : 'Giữ kỷ luật công việc đều tay, chắt lọc đầu việc trọng tâm để tránh phân tán.';
    return {
      season: SEASON_OF_BRANCH[monthChi],
      climate,
      firstGod: row[0],
      secondGod: row[1],
      reason: row[2],
      habit,
      fromPdf: true
    };
  }

  // Phát hiện Hình – Xung – Hội – Hợp theo Tử Bình Chân Thuyên (Ch. 4, 5, 7)
  // Bổ sung tên đức tính Ngũ Hợp, Thiên Can Tương Xung & Tiền/Hậu Bán Tam Hợp theo Trích Thiên Tủy (tr. 49–50)
  const CAN_HOP = [
    ['Giáp','Kỷ','Thổ','Trung Chính · chủ Tín'],
    ['Ất','Canh','Kim','Nhân Nghĩa · chủ Nghĩa'],
    ['Bính','Tân','Thủy','Uy Thế · chủ Trí'],
    ['Đinh','Nhâm','Mộc','Nhân Thọ · chủ Nhân'],
    ['Mậu','Quý','Hỏa','Đa Lễ · chủ Lễ']
  ];
  const CAN_XUNG = [['Giáp','Canh'], ['Ất','Tân'], ['Bính','Nhâm'], ['Đinh','Quý']];
  const CHI_LUC_HOP = [['Tý','Sửu','Thổ'], ['Dần','Hợi','Mộc'], ['Mão','Tuất','Hỏa'], ['Thìn','Dậu','Kim'], ['Tỵ','Thân','Thủy'], ['Ngọ','Mùi','Thổ/Hỏa']];
  const CHI_LUC_XUNG = [['Tý','Ngọ'], ['Sửu','Mùi'], ['Dần','Thân'], ['Mão','Dậu'], ['Thìn','Tuất'], ['Tỵ','Hợi']];
  const CHI_TUONG_HAI = [['Tý','Mùi'], ['Sửu','Ngọ'], ['Dần','Tỵ'], ['Mão','Thìn'], ['Thân','Hợi'], ['Dậu','Tuất']];
  const CHI_TUONG_HINH = [['Dần','Tỵ'], ['Tỵ','Thân'], ['Dần','Thân'], ['Sửu','Tuất'], ['Tuất','Mùi'], ['Sửu','Mùi'], ['Tý','Mão']];
  const CHI_TAM_HOP = [['Thân','Tý','Thìn','Thủy'], ['Hợi','Mão','Mùi','Mộc'], ['Dần','Ngọ','Tuất','Hỏa'], ['Tỵ','Dậu','Sửu','Kim']];
  const CHI_TU_HINH = ['Thìn','Ngọ','Dậu','Hợi'];

  // điều kiện hóa: lệnh tháng cùng hành hoặc sinh ra hành hóa; với địa chi thì thêm trường hợp hành đó lộ can
  const SINH_RA = { Mộc: 'Hỏa', Hỏa: 'Thổ', Thổ: 'Kim', Kim: 'Thủy', Thủy: 'Mộc' };
  const lenhDo = (monthChi, el) => { const m = CHI_EL[CHI.indexOf(monthChi)]; return m === el || SINH_RA[m] === el; };

  function detectRelations(pillars) {
    const cans = pillars.map(p => p.canName);
    // tranh hợp: một can bị hai can giống nhau cùng hợp thì không tính là hóa
    const tranh = (a, b) => cans.filter(c => c === a).length > 1 || cans.filter(c => c === b).length > 1;
    const chis = pillars.map(p => p.chiName);
    const names = ['Năm','Tháng','Ngày','Giờ'];
    const out = [];

    for (let i = 0; i < 4; i++) {
      for (let j = i + 1; j < 4; j++) {
        for (const [a, b, el, virtue] of CAN_HOP) {
          if ((cans[i] === a && cans[j] === b) || (cans[i] === b && cans[j] === a)) {
            out.push({ type: 'Thiên Can Ngũ Hợp', tone: 'good', text: `${cans[i]} (${names[i]}) hợp ${cans[j]} (${names[j]}) — hợp ${virtue}, hướng ${el}${i === 2 || j === 2 ? ' (hợp với Nhật Chủ: thường không hóa, hiểu là gắn bó và ràng buộc)' : tranh(cans[i], cans[j]) ? ' (tranh hợp: hai can cùng giành một can, thường không hóa)' : j - i === 1 && lenhDo(chis[1], el) ? ' (đủ điều kiện hóa: đứng liền nhau, được lệnh tháng)' : ' (hợp mà chưa hóa)'}` });
          }
        }
        for (const [a, b] of CAN_XUNG) {
          if ((cans[i] === a && cans[j] === b) || (cans[i] === b && cans[j] === a)) {
            out.push({ type: 'Thiên Can Tương Xung', tone: 'warn', text: `${cans[i]} (${names[i]}) xung ${cans[j]} (${names[j]}) → dễ giằng co quan điểm, cần giữ bình tĩnh` });
          }
        }
        for (const [a, b, el] of CHI_LUC_HOP) {
          if ((chis[i] === a && chis[j] === b) || (chis[i] === b && chis[j] === a)) {
            out.push({ type: 'Địa Chi Lục Hợp', tone: 'good', text: `${chis[i]} (${names[i]}) hợp ${chis[j]} (${names[j]}) → hướng ${el}${el.split('/').some(e => lenhDo(chis[1], e) || cans.some(c => CAN_EL[CAN.indexOf(c)] === e)) ? '' : ', chưa đủ điều kiện hóa'} (có thể giảm xung)` });
          }
        }
        for (const [a, b] of CHI_LUC_XUNG) {
          if ((chis[i] === a && chis[j] === b) || (chis[i] === b && chis[j] === a)) {
            out.push({ type: 'Địa Chi Lục Xung', tone: 'warn', text: `${chis[i]} (${names[i]}) xung ${chis[j]} (${names[j]}) → biến động, đổi hướng linh hoạt` });
          }
        }
        for (const [a, b] of CHI_TUONG_HINH) {
          if ((chis[i] === a && chis[j] === b) || (chis[i] === b && chis[j] === a)) {
            out.push({ type: 'Địa Chi Tương Hình', tone: 'warn', text: `${chis[i]} (${names[i]}) hình ${chis[j]} (${names[j]}) → dễ căng thẳng nội tâm, va chạm quy tắc hoặc tự tạo áp lực` });
          }
        }
        for (const [a, b] of CHI_TUONG_HAI) {
          if ((chis[i] === a && chis[j] === b) || (chis[i] === b && chis[j] === a)) {
            out.push({ type: 'Địa Chi Tương Hại', tone: 'warn', text: `${chis[i]} (${names[i]}) hại ${chis[j]} (${names[j]}) → dễ hiểu lầm hoặc cản trở ngầm, nên trao đổi rõ ràng` });
          }
        }
        if (chis[i] === chis[j] && CHI_TU_HINH.includes(chis[i])) {
          out.push({ type: 'Tự Hình', tone: 'mid', text: `Hai chi ${chis[i]} (${names[i]}–${names[j]}) tự hình → dễ tự tạo áp lực nội tâm` });
        }
      }
    }

    const chiSet = new Set(chis);
    for (const [a, b, c, el] of CHI_TAM_HOP) {
      const matched = [a, b, c].filter(x => chiSet.has(x));
      if (matched.length === 3) {
        out.push({ type: 'Tam Hợp Cục', tone: 'good', el, text: `${a}–${b}–${c} hợp trọn cục ${el}` });
      } else if (matched.length === 2 && matched.includes(b)) {
        const isFront = matched.includes(a);
        const label = isFront ? 'Tiền Bán Tam Hợp' : 'Hậu Bán Tam Hợp';
        const strengthNote = isFront ? 'lực khá mạnh' : 'lực vừa phải';
        out.push({ type: label, tone: 'good', text: `${matched.join('–')} ${label.toLowerCase()} hướng ${el} (${strengthNote})` });
      }
    }
    for (const [a, b, c, el] of TAM_HOI) {
      if ([a, b, c].every(x => chiSet.has(x))) out.push({ type: 'Tam Hội Cục', tone: 'mid', el, text: `${a}–${b}–${c} hội đủ một phương, khí ${el} rất mạnh` });
    }
    return out;
  }

  // Phân tích Khí thế, Vượng–Tướng–Hưu–Tù–Tử & Cân bằng Trung hòa theo Trích Thiên Tủy (tr. 77–79, 93–99, 116–119)
  const SEASON_EL_MAP = { 2:'Mộc', 3:'Mộc', 4:'Thổ', 5:'Hỏa', 6:'Hỏa', 7:'Thổ', 8:'Kim', 9:'Kim', 10:'Thổ', 11:'Thủy', 0:'Thủy', 1:'Thổ' };
  const GEN_NEXT = { 'Mộc':'Hỏa', 'Hỏa':'Thổ', 'Thổ':'Kim', 'Kim':'Thủy', 'Thủy':'Mộc' };
  const GEN_BY   = { 'Mộc':'Thủy', 'Hỏa':'Mộc', 'Thổ':'Hỏa', 'Kim':'Thổ', 'Thủy':'Kim' };
  const CTRL_BY  = { 'Mộc':'Kim', 'Hỏa':'Thủy', 'Thổ':'Mộc', 'Kim':'Hỏa', 'Thủy':'Thổ' };

  function analyzeTrichThienTuy(pillars, dayCan, monthChi, elScore) {
    const dmEl = CAN_EL[dayCan];
    const mEl = SEASON_EL_MAP[monthChi];
    let phase = 'Tù', phaseMeaning = '';
    if (dmEl === mEl) {
      phase = 'Vượng';
      phaseMeaning = 'Khí đang ở đỉnh theo mùa sinh. Thuận để phát huy nhưng nhắc giữ cân bằng, tránh chủ quan (vật cực tất phản).';
    } else if (GEN_NEXT[mEl] === dmEl) {
      phase = 'Tướng';
      phaseMeaning = 'Trạng thái đẹp nhất theo Trích Thiên Tủy: khí đang đà đi lên, còn nhiều dư địa trưởng thành.';
    } else if (GEN_BY[mEl] === dmEl) {
      phase = 'Hưu';
      phaseMeaning = 'Khí đang lui dần sau khi làm xong vai trò. Hợp làm chắc nền tảng, tránh dàn trải quá sức.';
    } else if (CTRL_BY[mEl] === dmEl) {
      phase = 'Tù';
      phaseMeaning = 'Nền lực đang thấp, nhưng theo sách lại ẩn sinh cơ phục hồi — kiên nhẫn dưỡng lực sẽ bật lại.';
    } else {
      phase = 'Tử';
      phaseMeaning = 'Mùa sinh ít trợ lực cho bạn: nên dựa vào người đỡ đầu, học hành và môi trường thuận, đừng gồng một mình.';
    }

    const isYang = dayCan % 2 === 0;
    const qiTrait = isYang
      ? {
          label: 'Tính chủ động, giữ lập trường',
          text: 'Thiên về chủ động, cương trực và giữ lập trường. Miễn còn gốc rễ hoặc người nâng đỡ thì khó chịu khuất phục trước áp lực.'
        }
      : {
          label: 'Âm Can · Tòng thế linh hoạt',
          text: 'Thiên về mềm dẻo, quan sát nhanh và thích nghi tốt theo hoàn cảnh lớn. Dùng đúng sẽ khéo xoay chuyển mà vẫn giữ được cốt lõi.'
        };

    // Trung hòa & lưu thông 5 hành
    const els = ['Mộc','Hỏa','Thổ','Kim','Thủy'];
    const vals = els.map(e => elScore[e] || 0);
    const missing = els.filter(e => (elScore[e] || 0) < 0.15);
    const maxV = Math.max(...vals), minV = Math.min(...vals);
    let balanceLabel = 'Khá Trung Hòa';
    let balanceAdvice = 'Ngũ hành phân bố tương đối đều — giữ nhịp sống ổn định, không cực đoan sẽ đi rất bền.';
    if (missing.length >= 2) {
      balanceLabel = 'Hơi Thiên Lệch';
      balanceAdvice = `Thiếu hẳn hành ${missing.join(', ')}. Tu tâm bằng thói quen đối trọng (hành Dụng/Hỷ) để khí thế lưu thông hơn.`;
    } else if (maxV - minV >= 2.8) {
      balanceLabel = 'Có Hành Quá Vượng';
      balanceAdvice = 'Một vài hành trội mạnh hơn phần còn lại — nên tiết bớt chỗ dư thay vì đối đầu trực diện.';
    }

    return { phase, phaseMeaning, qiTrait, balanceLabel, balanceAdvice, missing };
  }

  // Thần Sát chuẩn theo Trích Thiên Tủy (tr. 107–108 Thiên Đức, tr. 120 Lộc Thần)
  const THIEN_DUC_BY_MONTH = {
    2:'Đinh', 3:'Thân', 4:'Nhâm', 5:'Tân', 6:'Hợi', 7:'Giáp',
    8:'Quý',  9:'Dần',  10:'Bính', 11:'Ất', 0:'Tỵ',  1:'Canh'
  };
  const LOC_THAN_BY_DAY = {
    'Giáp':'Dần', 'Ất':'Mão', 'Bính':'Tỵ', 'Đinh':'Ngọ', 'Mậu':'Tỵ',
    'Kỷ':'Ngọ', 'Canh':'Thân', 'Tân':'Dậu', 'Nhâm':'Hợi', 'Quý':'Tý'
  };
  const LOC_POS_NAME = ['Tuế lộc (Năm)', 'Kiến lộc (Tháng)', 'Chuyên lộc (Ngày)', 'Quy lộc (Giờ)'];

  function detectThanSat(pillars, dayCan, monthChi) {
    const out = [];
    const tdTarget = THIEN_DUC_BY_MONTH[monthChi];
    const tdHits = [];
    pillars.forEach((p, idx) => {
      if (p.canName === tdTarget || p.chiName === tdTarget) {
        tdHits.push(['Năm','Tháng','Ngày','Giờ'][idx] + ' (' + tdTarget + ')');
      }
    });
    if (tdHits.length) {
      out.push({
        name: 'Thiên Đức Quý Nhân',
        tone: 'good',
        pos: tdHits.join(', '),
        desc: 'Tính hiền lành, cẩn trọng, thành thật — khi gặp trắc trở thường có hướng gỡ nhẹ hơn.'
      });
    }

    const dmName = CAN[dayCan];
    const locChi = LOC_THAN_BY_DAY[dmName];
    const locHits = [];
    pillars.forEach((p, idx) => {
      if (p.chiName === locChi) locHits.push(LOC_POS_NAME[idx] + ' · ' + locChi);
    });
    if (locHits.length) {
      out.push({
        name: 'Lộc Thần',
        tone: 'good',
        pos: locHits.join(', '),
        desc: 'Chủ tinh thần tự lập, có năng lực tự tạo nguồn sống và công danh; giữ chữ tín thì lộc bền.'
      });
    }
    return out;
  }

  // Kiểm tra Tướng Thần & Thành / Bại / Cứu Ứng (Chương 9 & 15, Tử Bình Chân Thuyên)
  function checkTuongThan(patternName, exposedGods) {
    const gSet = new Set(exposedGods);
    const rules = {
      'Chính Quan cách': { want: ['Chính Tài','Thiên Tài','Chính Ấn','Thiên Ấn'], bad: ['Thương Quan'], rescue: ['Chính Ấn','Thiên Ấn','Chính Tài','Thiên Tài'] },
      'Thất Sát cách':   { want: ['Thực Thần','Chính Ấn','Thiên Ấn'], bad: ['Chính Tài','Thiên Tài'], rescue: ['Thực Thần','Chính Ấn'] },
      'Chính Tài cách':  { want: ['Thực Thần','Thương Quan','Chính Quan'], bad: ['Tỷ Kiên','Kiếp Tài','Thất Sát'], rescue: ['Thực Thần','Chính Quan'] },
      'Thiên Tài cách':  { want: ['Thực Thần','Thương Quan','Chính Quan'], bad: ['Tỷ Kiên','Kiếp Tài'], rescue: ['Thực Thần','Chính Quan'] },
      'Chính Ấn cách':   { want: ['Chính Quan','Thất Sát'], bad: ['Chính Tài','Thiên Tài'], rescue: ['Kiếp Tài','Tỷ Kiên'] },
      'Thiên Ấn cách':   { want: ['Chính Quan','Thất Sát'], bad: ['Chính Tài','Thiên Tài'], rescue: ['Kiếp Tài','Tỷ Kiên'] },
      'Thực Thần cách':  { want: ['Chính Tài','Thiên Tài'], bad: ['Thiên Ấn'], rescue: ['Chính Tài','Thiên Tài'] },
      'Thương Quan cách':{ want: ['Chính Tài','Thiên Tài','Chính Ấn','Thiên Ấn'], bad: ['Chính Quan'], rescue: ['Chính Ấn','Thiên Ấn'] },
      'Kiến Lộc cách':   { want: ['Chính Quan','Thất Sát','Chính Tài','Thiên Tài'], bad: ['Tỷ Kiên','Kiếp Tài'], rescue: ['Thực Thần','Chính Quan'] },
      'Nguyệt Kiếp cách':{ want: ['Chính Quan','Thất Sát','Thực Thần','Thương Quan'], bad: ['Tỷ Kiên','Kiếp Tài'], rescue: ['Thực Thần','Chính Quan'] },
      'Dương Nhẫn cách': { want: ['Thất Sát','Chính Quan'], bad: ['Thực Thần'], rescue: ['Chính Ấn','Thất Sát'] }
    };
    const r = rules[patternName] || rules['Chính Quan cách'];
    const foundWant = r.want.filter(x => gSet.has(x));
    const foundBad = r.bad.filter(x => gSet.has(x));
    const foundRescue = r.rescue.filter(x => gSet.has(x));

    const quanThuong = gSet.has('Thương Quan') && gSet.has('Chính Quan') && !gSet.has('Chính Ấn') && !gSet.has('Thiên Ấn');
    let status = 'Cần thời vận đỡ thêm';
    let tone = 'mid';
    let detail = `Lá số chưa lộ đủ yếu tố đỡ (${r.want.slice(0,2).join(' / ')}) cho ${patternName}.`;
    if (quanThuong) {
      const coAn = /Ấn cách/.test(patternName);
      status = coAn ? 'Có điểm cản nhưng gỡ được' : 'Có điểm cản: dễ va với cấp trên';
      tone = coAn ? 'mid' : 'warn';
      detail = `<b>Thương Quan</b> và <b>Chính Quan</b> cùng lộ can, hai thứ vốn khắc nhau: dễ va chạm với cấp trên, luật lệ.${coAn ? ' Nhờ Ấn ở lệnh tháng kìm Thương Quan nên đỡ được phần nào.' : ' Cần vận có Ấn đỡ.'}`;
    } else if (/Tài cách/.test(patternName) && gSet.has('Thất Sát') && !gSet.has('Thực Thần')) {
      status = 'Phá cách — Tài sinh Sát';
      tone = 'warn';
      detail = `${patternName} gặp <b>Thất Sát</b> lộ can: của cải lại nuôi áp lực, thiếu <b>Thực Thần</b> chế. Theo Tử Bình Chân Thuyên đây là chỗ phá cách, cần vận hoặc nền nếp đỡ lại.`;
    } else if (patternName === 'Thực Thần cách' && gSet.has('Thất Sát') && (gSet.has('Chính Tài') || gSet.has('Thiên Tài'))) {
      status = 'Phá cách — Tài nuôi Sát';
      tone = 'warn';
      detail = `${patternName} sinh ra Tài nhưng lại lộ <b>Thất Sát</b>: của làm ra quay sang nuôi áp lực. Cần vận đỡ lại.`;
    } else if (patternName === 'Thương Quan cách' && gSet.has('Thất Sát') && (gSet.has('Chính Tài') || gSet.has('Thiên Tài'))) {
      status = 'Phá cách — Sinh Tài đới Sát';
      tone = 'warn';
      detail = `${patternName} sinh Tài mà kèm <b>Thất Sát</b> lộ can: càng làm ra càng thêm gánh. Cần vận đỡ lại.`;
    } else if (patternName === 'Chính Quan cách' && gSet.has('Thất Sát')) {
      status = 'Có điểm cản: nhiều áp lực chen nhau';
      tone = 'warn';
      detail = `${patternName} lộ thêm <b>Thất Sát</b>: hai thứ quyền lực chen nhau, dễ phân tâm, nhiều chủ. Nên chọn một hướng và giữ.`;
    } else if (foundWant.length && !foundBad.length) {
      status = 'Nền lá số thông suốt';
      tone = 'good';
      detail = `Đã có <b>${foundWant.join(', ')}</b> đỡ và chưa bị yếu tố nào cản.`;
    } else if (foundBad.length && foundRescue.length) {
      status = 'Có điểm cản nhưng gỡ được';
      tone = 'mid';
      detail = `Có <b>${foundBad.join(', ')}</b> cản, nhưng được <b>${foundRescue.join(', ')}</b> gỡ.`;
    } else if (foundBad.length) {
      status = 'Có điểm cản, cần giữ nhịp';
      tone = 'warn';
      detail = `Gặp yếu tố cản cách <b>${foundBad.join(', ')}</b> trên Thiên Can, cần lưu ý kiểm soát điểm dễ vấp của ${patternName}.`;
    }
    return { status, tone, detail };
  }

  // Hàm chính: lập & luận giải đầy đủ lá số Bát Tự Tứ Trụ
  function computeBatTu(input) {
    const year = +input.year;
    const month = +input.month;
    const day = +input.day;
    const hour = +input.hour;
    const min = +(input.min || 0);
    const sex = input.sex === 'Nữ' ? 'Nữ' : 'Nam';

    const jd = toJD_UT(year, month, day, hour, min);
    const sLong = sunLongitude(jd);

    // Tháng tiết khí (0=Dần/Lập Xuân .. 11=Sửu/Tiểu Hàn)
    const rel = ((sLong - 315) % 360 + 360) % 360;
    const mIdx = Math.floor(rel / 30);
    const tietName = TIET_NAMES[mIdx];

    // Năm tiết khí: trước Lập Xuân (khi ở tháng Tý/Sửu: sLong >= 270 && < 315, hoặc tháng 1 dương lịch)
    let solarYear = year;
    if (month <= 2 && sLong < 315 && sLong >= 270) {
      solarYear = year - 1;
    }

    // Trụ Năm (1984 = Giáp Tý)
    const yearCan = ((solarYear - 4) % 10 + 10) % 10;
    const yearChi = ((solarYear - 4) % 12 + 12) % 12;

    // Trụ Tháng (Ngũ Hổ Độn)
    const monthCanStart = [2, 4, 6, 8, 0][yearCan % 5];
    const monthCan = (monthCanStart + mIdx) % 10;
    const monthChi = (2 + mIdx) % 12;

    // Trụ Ngày (chuẩn JDN; lưu ý giờ 23:00–23:59 tính sang giờ Tý hôm sau theo phép Dạ Tý/Chính Tý)
    const jdn = jdnDate(year, month, day);
    const dayCan = ((jdn + 9) % 10 + 10) % 10;
    const dayChi = ((jdn + 1) % 12 + 12) % 12;

    // Trụ Giờ (Ngũ Thử Độn) — Dạ Tý 23:00–23:59 dùng Can của ngày hôm sau theo phép Tử Bình chuẩn
    const hourChi = Math.floor(((hour + 1) % 24) / 2);
    const hourDayCan = (hour === 23) ? (dayCan + 1) % 10 : dayCan;
    const hourCanStart = [0, 2, 4, 6, 8][hourDayCan % 5];
    const hourCan = (hourCanStart + hourChi) % 10;

    const rawPillars = [
      { label: 'Trụ Năm', sub: 'Gốc gia đình · tuổi nhỏ', can: yearCan, chi: yearChi },
      { label: 'Trụ Tháng', sub: 'Mùa sinh · sự nghiệp', can: monthCan, chi: monthChi },
      { label: 'Trụ Ngày', sub: 'Nhật chủ · bản thân', can: dayCan, chi: dayChi, isDay: true },
      { label: 'Trụ Giờ', sub: 'Hậu vận · con cái', can: hourCan, chi: hourChi }
    ];

    const pillars = rawPillars.map(p => ({
      ...p,
      canName: CAN[p.can],
      chiName: CHI[p.chi],
      canEl: CAN_EL[p.can],
      chiEl: CHI_EL[p.chi],
      tenGod: p.isDay ? 'Nhật Chủ' : getTenGod(dayCan, p.can),
      tenGodShort: p.isDay ? 'Chủ' : TEN_GOD_SHORT[getTenGod(dayCan, p.can)],
      hidden: TANG_CAN[p.chi].map(([hc, w]) => ({
        can: hc,
        name: CAN[hc],
        el: CAN_EL[hc],
        w,
        tenGod: getTenGod(dayCan, hc),
        short: TEN_GOD_SHORT[getTenGod(dayCan, hc)]
      }))
    }));

    // Phân bổ Ngũ Hành có trọng số (Can = 1.0, Tàng Can = 1.5; Nguyệt lệnh tăng thêm 0.8)
    const elScore = { 'Mộc': 0, 'Hỏa': 0, 'Thổ': 0, 'Kim': 0, 'Thủy': 0 };
    pillars.forEach((p, idx) => {
      elScore[p.canEl] += 1.0;
      const chiMul = idx === 1 ? 2.2 : 1.3;
      p.hidden.forEach(h => { elScore[h.el] += h.w * chiMul; });
    });
    const totalEl = EL_LIST.reduce((s, e) => s + elScore[e], 0) || 1;
    const elPct = {};
    // làm tròn theo phần dư lớn nhất để năm hành cộng đúng 100%
    const exact = EL_LIST.map(e => [e, elScore[e] / totalEl * 100]);
    exact.forEach(([e, v]) => { elPct[e] = Math.floor(v); });
    const left = 100 - EL_LIST.reduce((s, e) => s + elPct[e], 0);
    exact.slice().sort((a, b) => (b[1] % 1) - (a[1] % 1)).slice(0, left).forEach(([e]) => { elPct[e]++; });

    // Tính lực trợ thân (Tỷ/Kiếp + Ấn) vs lực tiết/hao/khắc (Thực/Thương + Tài + Quan/Sát)
    const dmEl = CAN_EL[dayCan];
    const resEl = SINH_BY[dmEl]; // Ấn
    const outEl = SINH[dmEl];    // Thực Thương
    const wealthEl = KHAC[dmEl]; // Tài
    const powerEl = KHAC_BY[dmEl]; // Quan Sát

    const supportRaw = elScore[dmEl] + elScore[resEl];
    const drainRaw = elScore[outEl] + elScore[wealthEl] + elScore[powerEl];
    // Kiểm tra đắc lệnh (bản khí nguyệt lệnh là dmEl hoặc resEl)
    const monthMainEl = CAN_EL[TANG_CAN[monthChi][0][0]];
    const dacLenh = (monthMainEl === dmEl || monthMainEl === resEl);
    const strengthPct = Math.max(18, Math.min(86, Math.round((supportRaw / (supportRaw + drainRaw || 1)) * 100)));

    let strengthLabel, strengthDesc;
    if (strengthPct >= 58) {
      strengthLabel = 'Thân Vượng';
      strengthDesc = 'Nền năng lượng gốc dồi dào, sức tự chủ tốt. Cần kênh tiết giảm hợp lý (Thực/Thương, Tài hoặc Quan/Sát) để năng lượng không bị ứ đọng thành cứng nhắc.';
    } else if (strengthPct >= 44) {
      strengthLabel = 'Thân Trung Hòa';
      strengthDesc = 'Cán cân năng lượng khá đều giữa trợ lực và áp lực. Dễ thích nghi theo hoàn cảnh; đại vận/lưu niên nghiêng về hành nào sẽ làm bạn bộc lộ rõ mặt đó.';
    } else {
      strengthLabel = 'Thân Nhược';
      strengthDesc = 'Áp lực/tiêu hao bên ngoài lớn hơn nội lực sẵn có. Hợp đi đường chắc, dựa vào chuyên môn, cộng sự và thời điểm bồi dưỡng (Ấn & Tỷ/Kiếp) thay vì ôm đồm một mình.';
    }

    // Dụng thần kết hợp Thân vượng/nhược + Điều hầu
    const dieuHau = getDeYeu(dayCan, monthChi);
    let dungThanEl, hyThanEl, kyThanEl;
    if (strengthPct >= 58) {
      // Thân vượng: ưu tiên Thực/Thương, Tài, Quan/Sát; phối Điều hầu nếu trùng
      const candidates = [outEl, wealthEl, powerEl];
      dungThanEl = candidates.includes(dieuHau.firstGod) ? dieuHau.firstGod : outEl;
      hyThanEl = candidates.find(e => e !== dungThanEl) || dieuHau.secondGod;
      kyThanEl = resEl;
    } else if (strengthPct < 44) {
      // Thân nhược: ưu tiên Ấn & Tỷ/Kiếp; phối Điều hầu
      const candidates = [resEl, dmEl];
      dungThanEl = candidates.includes(dieuHau.firstGod) ? dieuHau.firstGod : resEl;
      hyThanEl = candidates.find(e => e !== dungThanEl) || dmEl;
      kyThanEl = powerEl;
    } else {
      // Trung hòa: theo Điều hầu
      dungThanEl = dieuHau.firstGod;
      hyThanEl = dieuHau.secondGod;
      kyThanEl = KHAC_BY[dungThanEl];
    }

    // Thân quá vượng thì không phù thêm: cả Ấn (sinh mình) lẫn Tỷ Kiếp (cùng hành) đều là kỵ
    const kyEls = strengthPct >= 58 ? [kyThanEl, dmEl] : [kyThanEl];

    // Chốt Cách cục từ Nguyệt lệnh theo Tử Bình Chân Thuyên
    const monthHidden = TANG_CAN[monthChi];
    let patCan = monthHidden[0][0]; // mặc định lấy bản khí Nguyệt lệnh
    const exposedCans = [yearCan, monthCan, hourCan];
    const isTuMo = [1, 4, 7, 10].includes(monthChi); // Sửu, Thìn, Mùi, Tuất (Tử Bình ch.16)
    const mainGod = getTenGod(dayCan, monthHidden[0][0]);
    const isCoreMain = ['Chính Quan','Thất Sát','Chính Ấn','Thiên Ấn','Chính Tài','Thiên Tài','Thực Thần','Thương Quan'].includes(mainGod);
    if (isTuMo) {
      // Tháng Tứ Mộ (Thìn Tuất Sửu Mùi): can nào trong tàng can thấu ra thì lấy can đó (ch.16)
      for (const [hc] of monthHidden) {
        if (exposedCans.includes(hc)) { patCan = hc; break; }
      }
    } else if (!isCoreMain) {
      for (const [hc] of monthHidden) {
        if (exposedCans.includes(hc)) { patCan = hc; break; }
      }
    } else if (exposedCans.includes(monthHidden[0][0])) {
      patCan = monthHidden[0][0];
    } else {
      // Giữ bản khí nếu không có can thấu khác
      patCan = monthHidden[0][0];
    }
    const patGod = getTenGod(dayCan, patCan);
    let patternName = patGod + ' cách';
    // A5: Chỉ gọi Kiến Lộc cách khi chi tháng đúng là đất Lộc của Nhật chủ (Tử Bình ch.45)
    const LOC_BY_CAN = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0]; // Giáp Dần, Ất Mão, Bính/Mậu Tỵ, Đinh/Kỷ Ngọ, Canh Thân, Tân Dậu, Nhâm Hợi, Quý Tý
    if (patGod === 'Tỷ Kiên') {
      patternName = (monthChi === LOC_BY_CAN[dayCan]) ? 'Kiến Lộc cách' : 'Nguyệt Kiếp cách';
    }
    const isYangRen = (dayCan === 0 && monthChi === 3) || (dayCan === 2 && monthChi === 6) ||
                      (dayCan === 4 && monthChi === 6) || (dayCan === 6 && monthChi === 9) ||
                      (dayCan === 8 && monthChi === 0);
    if (patGod === 'Kiếp Tài') patternName = isYangRen ? 'Dương Nhẫn cách' : 'Nguyệt Kiếp cách';
    const pattern = PATTERN_INFO[patternName] || PATTERN_INFO['Chính Quan cách'];

    // Đại vận (Dương Nam / Âm Nữ đi thuận; Âm Nam / Dương Nữ đi nghịch)
    const isYangYear = yearCan % 2 === 0;
    const isForward = (sex === 'Nam' && isYangYear) || (sex === 'Nữ' && !isYangYear);
    const nextTermDeg = (315 + ((mIdx + 1) % 12) * 30) % 360;
    const prevTermDeg = (315 + mIdx * 30) % 360;
    const distDays = isForward
      ? findTermDistanceDays(jd, nextTermDeg, +1)
      : findTermDistanceDays(jd, prevTermDeg, -1);
    const startAge = Math.max(1, Math.min(10, Math.round(distDays / 3)));

    const daYun = [];
    for (let i = 1; i <= 8; i++) {
      const c = ((monthCan + (isForward ? i : -i)) % 10 + 10) % 10;
      const b = ((monthChi + (isForward ? i : -i)) % 12 + 12) % 12;
      const ageFrom = startAge + (i - 1) * 10;
      const ageTo = ageFrom + 9;
      const yearFrom = solarYear + ageFrom;
      const isGood = (CAN_EL[c] === dungThanEl || CAN_EL[c] === hyThanEl || CHI_EL[b] === dungThanEl);
      const isWarn = (kyEls.includes(CAN_EL[c]) && kyEls.includes(CHI_EL[b]));
      daYun.push({
        idx: i, can: c, chi: b,
        name: `${CAN[c]} ${CHI[b]}`,
        canEl: CAN_EL[c], chiEl: CHI_EL[b],
        tenGod: getTenGod(dayCan, c),
        ageFrom, ageTo, yearFrom, yearTo: yearFrom + 9,
        tone: isGood ? 'good' : (isWarn ? 'warn' : 'mid')
      });
    }

    // Lưu niên của năm đang xem
    const lnYear = +(input.viewYear || new Date().getFullYear());
    const lnCan = ((lnYear - 4) % 10 + 10) % 10;
    const lnChi = ((lnYear - 4) % 12 + 12) % 12;
    const lnGod = getTenGod(dayCan, lnCan);
    const lnGood = (CAN_EL[lnCan] === dungThanEl || CAN_EL[lnCan] === hyThanEl || CHI_EL[lnChi] === dungThanEl);
    const lnNote = lnGood
      ? `Năm ${CAN[lnCan]} ${CHI[lnChi]} mang hành tương trợ Dụng/Hỷ thần (${dungThanEl} / ${hyThanEl}) — nhịp vận khá thuận để đẩy việc chính, nhưng vẫn nên giữ cân bằng sức bền.`
      : (kyEls.includes(CAN_EL[lnCan]) && kyEls.includes(CHI_EL[lnChi]))
        ? `Cần đặc biệt lưu ý: năm ${CAN[lnCan]} ${CHI[lnChi]} mang cả Thiên Can lẫn Địa Chi thuộc hành ${kyEls.join(', ')} — trùng Kỵ thần của lá số. Nên giữ nhịp chậm, tránh quyết định nóng vội, quản chặt chi tiêu và ưu tiên nghỉ ngơi cân bằng.`
        : (kyEls.includes(CAN_EL[lnCan]) || kyEls.includes(CHI_EL[lnChi]))
          ? `Năm ${CAN[lnCan]} ${CHI[lnChi]} có hành ${kyEls.filter(e => e === CAN_EL[lnCan] || e === CHI_EL[lnChi]).join(', ')} trùng Kỵ thần (trụ ${lnGod}) — hợp đi chắc, kiểm soát cảm xúc và chi phí hơn là bung sức quá đà.`
          : `Năm ${CAN[lnCan]} ${CHI[lnChi]} tác động mạnh lên trụ ${lnGod} (không trùng Dụng thần ${dungThanEl}) — hợp đi chắc, kiểm soát chi phí và giữ thể lực hơn là bung sức quá đà.`;

    // Đếm các hành thiếu (0%) hoặc mạnh nhất
    const sortedEls = EL_LIST.slice().sort((a, b) => elPct[b] - elPct[a]);
    if (hyThanEl === kyThanEl || hyThanEl === dungThanEl) {
      hyThanEl = EL_LIST.find(e => e !== dungThanEl && e !== kyThanEl) || hyThanEl;
    }
    const strongestEl = sortedEls[0];
    const weakestEl = sortedEls[sortedEls.length - 1];

    const relations = [];
    for (const x of detectRelations(pillars)) {
      const key = x.type + '|' + x.text.replace(/\s*\([^)]*\)/g, '');
      const same = relations.find(y => y.key === key);
      if (!same) { relations.push(Object.assign({ key }, x)); continue; }
      const more = (x.text.match(/\(([^)]*)\)/g) || []);
      let i = 0;
      same.text = same.text.replace('Hai chi ', 'Các chi ');
      same.text = same.text.replace(/\(([^)]*)\)/g, (m, have) => {
        const add = (more[i++] || '()').slice(1, -1).split(/[–,] ?/);
        return `(${[...new Set(have.split(/[–,] ?/).concat(add))].filter(Boolean).join(', ')})`;
      });
    }
    const exposedGods = [pillars[0].tenGod, pillars[1].tenGod, pillars[3].tenGod];
    const tuongThan = checkTuongThan(patternName, exposedGods);
    // cục đủ ba chi ngay trong tứ trụ: nói rõ lợi hay hại, không để lá ghi "thanh thuần" khi kỵ thần thành cục
    for (const x of relations.filter(x => /Cục/.test(x.type) && x.el)) {
      const vai = x.el === dungThanEl ? 'Dụng thần, có lợi' : x.el === hyThanEl ? 'Hỷ thần, có lợi' : kyEls.includes(x.el) ? 'Kỵ thần, bất lợi' : '';
      if (!vai) continue;
      x.text += ` (${x.el} là ${vai})`;
      if (kyEls.includes(x.el)) {
        x.tone = 'warn';
        if (tuongThan.tone === 'good') { tuongThan.status = 'Thành cách nhưng vướng kỵ thần'; tuongThan.tone = 'mid'; }
        tuongThan.detail += ` Trong tứ trụ lại có cục <b>${x.el}</b> là Kỵ thần, nên không được coi là trọn vẹn.`;
      }
    }
    const ttt = analyzeTrichThienTuy(pillars, dayCan, monthChi, elScore);
    const thanSat = detectThanSat(pillars, dayCan, monthChi);

    const result = {
      input: { year, month, day, hour, min, sex, viewYear: lnYear },
      relations, tuongThan, ttt, thanSat,
      birth: { year, month, day },
      solarYear, tietName, sunLong: +sLong.toFixed(2),
      pillars,
      dayMaster: DAY_MASTER_INFO[dayCan],
      dayCan, dayChi,
      elScore, elPct, strongestEl, weakestEl,
      strengthPct, strengthLabel, strengthDesc, dacLenh,
      dungThanEl, hyThanEl, kyThanEl, kyEls,
      patternName, pattern,
      dieuHau,
      isForward, startAge, daYun,
      liuNien: { year: lnYear, name: `${CAN[lnCan]} ${CHI[lnChi]}`, canEl: CAN_EL[lnCan], chiEl: CHI_EL[lnChi], tenGod: lnGod, isGood: lnGood, note: lnNote }
    };
    const sc = scoreYear(result, lnYear);
    result.focus = input.focus || '';
    Object.assign(result.liuNien, { isGood: sc.stars >= 4, stars: sc.stars,
      note: `Năm ${sc.name} (${'★'.repeat(sc.stars) + '☆'.repeat(5 - sc.stars)}): ${sc.verdict} Lý do xem ở mục Chấm sao từng năm.` });
    return result;
  }

  /* ===== Chấm một năm: Can Chi năm + đại vận + hợp, xung, hại với bốn trụ ===== */
  const TAM_HOI = [['Dần','Mão','Thìn','Mộc'], ['Tỵ','Ngọ','Mùi','Hỏa'], ['Thân','Dậu','Tuất','Kim'], ['Hợi','Tý','Sửu','Thủy']];
  const PILLAR = ['Năm', 'Tháng', 'Ngày', 'Giờ'];
  const inPairs = (list, a, b) => list.some(p => (p[0] === a && p[1] === b) || (p[0] === b && p[1] === a));
  const YEAR_DO = {
    'Tỷ Kiên':'Tự đứng ra làm phần việc của mình, hùn hạp thì ghi rõ phần.', 'Kiếp Tài':'Làm chung được, nhưng tiền ai nấy giữ sổ.',
    'Thực Thần':'Đem tay nghề ra làm sản phẩm, làm đều sẽ có người biết.', 'Thương Quan':'Đưa ý mới ra thử, nói khéo với người trên.',
    'Thiên Tài':'Để ý mối làm thêm, chốt bằng giấy tờ rồi hãy bỏ tiền.', 'Chính Tài':'Lập ngân sách, đòi nợ cũ, tích thành khoản cố định.',
    'Thất Sát':'Nhận việc khó có thời hạn rõ, làm xong là lên tay.', 'Chính Quan':'Nộp hồ sơ, thi chứng chỉ, xin nhận thêm trách nhiệm.',
    'Thiên Ấn':'Học sâu một nghề, bớt ôm nhiều hướng.', 'Chính Ấn':'Đi học, lấy bằng, hỏi người đi trước.' };
  const YEAR_HOLD = {
    'Tỷ Kiên':'Lo phần việc của mình trước, khoan hùn hạp.', 'Kiếp Tài':'Đừng cho mượn khoản lớn, đừng đứng tên giùm ai.',
    'Thực Thần':'Giữ nếp ăn ngủ, làm đều việc đang có.', 'Thương Quan':'Nhịn một câu với người trên, đừng nghỉ việc lúc đang giận.',
    'Thiên Tài':'Tiền đến nhanh cũng đi nhanh, không đánh liều.', 'Chính Tài':'Ghi chi tiêu, để dành trước rồi mới xài.',
    'Thất Sát':'Áp lực dồn thì chia nhỏ việc, đi khám nếu mất ngủ kéo dài.', 'Chính Quan':'Làm đúng giấy tờ, đúng quy định, đừng đi tắt.',
    'Thiên Ấn':'Nghĩ ít lại, làm một việc nhỏ cho xong.', 'Chính Ấn':'Dựa vào người lớn tin được, ôn lại nghề.' };
  function scoreYear(bt, year) {
    const ci = ((year - 4) % 10 + 10) % 10, zi = ((year - 4) % 12 + 12) % 12;
    const can = CAN[ci], chi = CHI[zi], god = getTenGod(bt.dayCan, ci);
    const { dungThanEl: dung, hyThanEl: hy, kyEls } = bt;
    const isKy = el => kyEls.includes(el);
    const role = el => el === dung ? 'Dụng thần' : el === hy ? 'Hỷ thần' : isKy(el) ? 'Kỵ thần' : '';
    const w = el => el === dung ? 1.5 : el === hy ? 1 : isKy(el) ? -1.5 : 0;
    const why = [];
    const note = (el, label) => { why.push(role(el) ? `${label} thuộc ${el}, là ${role(el)}.` : `${label} thuộc ${el}, không phải dụng thần hay kỵ thần.`); };
    const natal = bt.pillars.map(p => p.chiName);
    const dv = (bt.daYun || []).find(d => year >= d.yearFrom && year <= d.yearTo);
    const [dvCan, dvChi] = dv ? dv.name.split(' ') : [];
    let total = w(CAN_EL[ci]);
    note(CAN_EL[ci], `Can ${can}`);
    // chi của năm làm trọn cục (đủ ba chi) thì tính theo hành của cục
    const have = new Set(natal.concat(dvChi || []));
    const cuc = CHI_TAM_HOP.map(g => ['Tam hợp', g]).concat(TAM_HOI.map(g => ['Tam hội', g]))
      .filter(([, g]) => g.slice(0, 3).includes(chi) && g.slice(0, 3).every(x => x === chi || have.has(x)) && !g.slice(0, 3).every(x => natal.includes(x)));
    if (cuc.length) {
      for (const [kind, g] of cuc) {
        const el = g[3];
        // cục được lệnh tháng hoặc hành lộ can thì tính đủ lực, không thì một nửa
        const full = lenhDo(natal[1], el) || bt.pillars.map(p => p.canName).concat(can, dvCan || []).some(c => CAN_EL[CAN.indexOf(c)] === el);
        total += (isKy(el) ? -3 : el === dung ? 2 : el === hy ? 1 : 0) * (full ? 1 : 0.5);
        why.push(`${chi} của năm ghép với ${g.slice(0, 3).filter(x => x !== chi).join(', ')} thành ${kind.toLowerCase()} cục ${el}${role(el) ? `, là ${role(el)}` : ''}${full ? '' : ', nhưng chưa đủ điều kiện hóa nên chỉ tính một nửa'}.`);
      }
    } else { total += w(CHI_EL[zi]) * 0.75; note(CHI_EL[zi], `Chi ${chi}`); }
    if (dv) {
      const a = CAN_EL[CAN.indexOf(dvCan)], b = CHI_EL[CHI.indexOf(dvChi)];
      total += (w(a) + w(b)) * 0.25;
      why.push(`Đang trong đại vận ${dv.name}${role(a) || role(b) ? ` (${[role(a) && `${dvCan}: ${role(a)}`, role(b) && `${dvChi}: ${role(b)}`].filter(Boolean).join('; ')})` : ''}.`);
    }
    const at = list => natal.map((x, i) => inPairs(list, x, chi) ? i : -1).filter(i => i >= 0);
    const xung = at(CHI_LUC_XUNG), hai = at(CHI_TUONG_HAI), hop = at(CHI_LUC_HOP);
    const names = a => a.map(i => PILLAR[i]).join(', ');
    if (xung.length) { total -= Math.min(1.5, 0.5 * xung.length); why.push(`${chi} xung chi trụ ${names(xung)}.`); }
    if (hai.some(i => i === 1 || i === 2)) { total -= 0.5; why.push(`${chi} hại chi trụ ${names(hai)}.`); }
    // hình (tam hình, tương hình, tự hình) với chi tháng, chi ngày
    const hinh = [1, 2].filter(i => !xung.includes(i) && (inPairs(CHI_TUONG_HINH, natal[i], chi) || (natal[i] === chi && CHI_TU_HINH.includes(chi))));
    if (hinh.length) { total -= 0.5; why.push(`${chi} hình chi trụ ${names(hinh)}: dễ rắc rối, tự làm khó mình.`); }
    if (hop.length) why.push(`${chi} hợp chi trụ ${names(hop)}.`);
    const hasDung = i => bt.pillars[i].hidden.some(h => h.el === dung);
    const dungHit = xung.some(hasDung);
    if (dungHit) { total -= 1; why.push(`Chi bị xung đang chứa ${dung} (Dụng thần).`); }

    const weak = bt.strengthLabel === 'Thân Nhược', strong = bt.strengthLabel === 'Thân Vượng';
    const area = (name, adj, extra) => {
      const stars = Math.max(1, Math.min(5, Math.round(3 + total * 0.6 + adj)));
      const base = Math.round(3 + total * 0.6);
      return { name, stars, why: extra };
    };
    let work = 0, money = 0, love = 0, health = 0; const ww = [], mw = [], lw = [], hw = [];
    if (['Chính Quan', 'Chính Ấn', 'Thiên Ấn'].includes(god)) { work += 0.5; ww.push(`Năm ${god}, hợp học, thi, nhận vai trò.`); }
    if (god === 'Thất Sát' && weak) { work -= 0.5; ww.push('Năm Thất Sát, sức mỏng: áp lực công việc tăng.'); }
    if (xung.includes(1)) { work -= 1; ww.push('Trụ tháng (đường nghề) bị xung: dễ đổi việc, đổi chỗ.'); }
    if (god === 'Chính Tài' || god === 'Thiên Tài') { money += weak ? -0.5 : 1; mw.push(weak ? `Năm ${god}, thấy tiền mà sức mỏng, dễ ôm quá tay.` : `Năm ${god}, có cửa kiếm tiền.`); }
    if (god === 'Tỷ Kiên' || god === 'Kiếp Tài') { money -= 1; mw.push(`Năm ${god}, tiền chung dễ hao, chớ cho mượn hay hùn miệng.`); }
    if (/Thực Thần|Thương Quan/.test(god) && strong) { money += 0.5; mw.push(`Năm ${god}, tay nghề ra tiền.`); }
    if (xung.includes(2)) { love -= 1.5; lw.push('Cung vợ chồng (chi ngày) bị xung.'); }
    if (hai.includes(2)) { love -= 0.5; lw.push('Cung vợ chồng bị hại, dễ hiểu lầm.'); }
    if (hop.includes(2)) { love += 1; lw.push('Cung vợ chồng được hợp.'); }
    const body = xung.filter(i => i === 0 || i === 2);
    if (body.length) { health -= 0.5 * body.length; hw.push(`Trụ ${names(body)} bị xung: giữ giấc ngủ, đi lại cẩn thận.`); }
    const areas = [area('Công việc', work, ww), area('Tiền bạc', money, mw), area('Tình cảm', love, lw), area('Sức khỏe', health, hw)];
    areas.forEach(a => { if (a.stars <= 2) a.why = a.why.map(t => t.replace(/có cửa kiếm tiền\.|tay nghề ra tiền\./, 'có cơ hội kiếm thêm nhưng đừng dốc vốn lớn.')); });
    const stars = Math.max(1, Math.min(5, Math.round(3 + total * 0.6)));
    if (stars !== 3) why.push(`Mặt bằng chung cả năm đang ${stars > 3 ? 'thuận nên điểm từng mục được nâng' : 'khó nên điểm từng mục bị kéo'} theo.`);
    const lead = stars >= 4 ? 'Năm thuận.' : stars === 3 ? 'Năm vừa sức.' : stars === 2 ? 'Năm hơi nặng, nên giữ nền.' : 'Năm cần giữ mình nhất, chưa mở việc lớn.';
    const verdict = `${lead} ${(stars >= 3 ? YEAR_DO : YEAR_HOLD)[god] || ''}`.trim();
    return { year, name: `${can} ${chi}`, god, stars, verdict, why: why.length ? why : ['Can Chi năm này không đụng nhiều tới lá số.'],
      areas };
  }
  const STARS = n => '★'.repeat(n) + '☆'.repeat(5 - n);
  function yearTable(bt, from) {
    const rows = [0, 1, 2, 3, 4].map(k => scoreYear(bt, from + k));
    const row = y => `<div class="yr-card"><div class="yr-head"><b>${y.year} · ${y.name}</b><span class="yr-stars">${STARS(y.stars)}</span></div><p>${y.verdict}</p>`
      + `<div class="yr-areas">${y.areas.map(a => `<span>${a.name} <span class="yr-stars">${STARS(a.stars)}</span></span>`).join('')}</div>`
      + `<details><summary>Vì sao chấm vậy</summary><ul>${y.why.concat(...y.areas.map(a => a.why.map(t => `${a.name} – ${t}`))).map(t => `<li>${t}</li>`).join('')}</ul></details></div>`;
    return `<div class="mblock lk-box yr-box"><b>Chấm sao từng năm</b><p class="yr-note">5 sao là thuận, 1 sao là khó. Đây là quy ước của web để bạn cân nhắc, không phải điều chắc chắn xảy ra. Tử Vi chấm theo sao lưu từng cung, Bát Tự chấm theo ngũ hành, nên hai bản có thể lệch nhau. Chỗ nào lệch thì theo bên thận trọng hơn.</p>${rows.map(row).join('')}</div>`;
  }

  // Trẻ dưới 18 tuổi: bỏ lời gợi ý kiểu người lớn (việc làm, tiền bạc, hôn nhân)
  function isMinor(bt) { return (function(y,m,d){const n=new Date(Date.now()+7*3600e3);let t=n.getUTCFullYear()-y;if(n.getUTCMonth()+1<m||(n.getUTCMonth()+1===m&&n.getUTCDate()<d))t--;return t;})(bt.birth.year, bt.birth.month, bt.birth.day) < 18; }
  const MINOR_NOTE = 'Cha mẹ nên cho con ngủ đủ, học đều, vận động mỗi ngày, khen nỗ lực và không so sánh với bạn khác.';

  // Lời khuyên đời thường cho Bát Tự (đặt trên phần chuyên môn)
  /* ===== Lời khuyên Bát Tự theo từng lá ===== */
  const BT_SELF = {
    'Giáp':['Bạn như cây lớn: thẳng, có chí, muốn đứng đầu.','khó uốn mình, gãy chứ không chịu cong'],
    'Ất':['Bạn như cây leo: mềm, khéo thích nghi, biết nương đúng chỗ.','hay dựa và đổi theo người'],
    'Bính':['Bạn như mặt trời: nhiệt, sáng, kéo được người theo.','hăng lên rồi mau nguội, hay ôm đồm'],
    'Đinh':['Bạn như ngọn đèn: ấm, tinh ý, bền trong việc tỉ mỉ.','nghĩ nhiều, dễ chạnh lòng'],
    'Mậu':['Bạn như núi: vững, giữ lời, người ta tìm tới để dựa.','chậm đổi, cố chấp'],
    'Kỷ':['Bạn như đất vườn: biết chăm, biết gom, chu đáo.','hay lo, ôm chuyện người khác'],
    'Canh':['Bạn như thép: dứt khoát, trọng công bằng, làm là ra việc.','nói thẳng làm người ta đau'],
    'Tân':['Bạn như vàng ngọc: tinh, kỹ, cầu toàn.','dễ tự ái, khắt khe'],
    'Nhâm':['Bạn như sông lớn: rộng, nhanh, ưa tự do.','phóng khoáng quá thành thiếu điểm dừng'],
    'Quý':['Bạn như mưa phùn: nhẹ, thấm, hiểu người và kiên nhẫn.','giữ trong lòng, khó nói thẳng']
  };
  const BT_WORK = {
    'Chính Quan cách':['Hợp nơi có quy củ, đường thăng tiến rõ, cần người giữ chữ tín.','Nhắm một vị trí cụ thể và học đúng thứ vị trí đó đòi.'],
    'Thất Sát cách':['Hợp việc nhiều thử thách, phải quyết nhanh: điều hành, thị trường, kỹ thuật khó.','Đặt giới hạn giờ làm và mức rủi ro.'],
    'Chính Tài cách':['Hợp việc làm đều, thu nhập chắc, quản tiền, sổ sách.','Tích lũy đều hằng tháng hơn là săn món lớn.'],
    'Thiên Tài cách':['Hợp buôn bán, mở quan hệ, bắt cơ hội.','Chốt trước mức lỗ tối đa cho mỗi vụ.'],
    'Chính Ấn cách':['Hợp học sâu, chuyên môn, giảng dạy, tư vấn.','Lấy một chứng chỉ hay chuyên môn làm vốn.'],
    'Thiên Ấn cách':['Hợp nghiên cứu, tay nghề riêng, việc nghĩ độc lập.','Làm sâu một ngách ít người làm được.'],
    'Thực Thần cách':['Hợp làm sản phẩm, dịch vụ, sáng tạo đều tay.','Ra sản phẩm theo lịch, đừng đợi hứng.'],
    'Thương Quan cách':['Hợp việc cần sáng kiến và ăn nói; ghét khuôn cứng.','Góp ý thì chọn lời, chọn lúc.'],
    'Kiến Lộc cách':['Hợp tự lực, làm nghề bằng tay mình: tay nghề, dịch vụ, việc được tự quyết.','Kiếm được thì giữ lại, đừng chi hết cho anh em bạn bè.'],
    'Dương Nhẫn cách':['Hợp việc cần gan và dứt khoát: kỹ thuật, điều hành hiện trường, thị trường cạnh tranh.','Không quyết lúc đang nóng.'],
    'Nguyệt Kiếp cách':['Hợp việc làm ra bằng sức mình, có cạnh tranh: bán hàng, dịch vụ, tay nghề. Làm chung được nếu sổ sách rõ.','Hùn với ai thì phần góp, phần chia và người quyết phải viết ra trước.']
  };
  const BT_GOD = { 'Tỷ Kiên':['bạn bè, người ngang hàng','tự lập, cạnh tranh ngang sức'], 'Kiếp Tài':['người ngoài chen vào, chuyện tiền với bạn bè','dễ tốn tiền vì người khác'], 'Thực Thần':['sản phẩm, sự thong dong','làm ra thành quả, được thảnh thơi'], 'Thương Quan':['sáng kiến và lời nói','bứt ra khỏi khuôn, dễ va chạm'], 'Chính Tài':['tiền làm đều, việc gia đình','thu nhập chắc, lo vun vén'], 'Thiên Tài':['cơ hội làm ăn, quan hệ rộng','tiền ngoài, cơ hội bất ngờ'], 'Chính Quan':['chức trách, danh phận','thăng tiến, nhận trách nhiệm, chuyện chính thức'], 'Thất Sát':['áp lực và thử thách','nhiều sức ép nhưng bật lên được'], 'Chính Ấn':['người đỡ đầu, học hành','được giúp, hợp học và thi'], 'Thiên Ấn':['học nghề riêng, suy tư','đổi cách nghĩ, hợp nghiên cứu'] };
  const BT_HABIT = {
    'Mộc':'đi bộ nơi nhiều cây, đọc và học đều', 'Hỏa':'ra nắng sớm, vận động cho ấm người, gặp người tích cực',
    'Thổ':'ăn ngủ đúng giờ, làm xong việc này mới sang việc khác', 'Kim':'dọn gọn chỗ ở, chỗ làm, đặt quy tắc rõ', 'Thủy':'ngủ đủ, uống đủ nước, mỗi ngày có lúc yên tĩnh' };

  // Tình cảm viết sâu: mình khi yêu theo nhật chủ, người hợp theo sao ẩn ở chi ngày
  const BT_LOVE = {
    'Giáp':['thương thì che chở, muốn làm trụ cột','thẳng, có trách nhiệm','mềm lại một chút, đừng bắt người kia theo mình'],
    'Ất':['mềm mỏng, khéo chiều','biết thích nghi, giữ được hoà khí','nói điều mình muốn, đừng chỉ xuôi theo'],
    'Bính':['nồng nhiệt, thương ra mặt','ấm áp, hào phóng','giữ lửa đều, đừng hăng rồi nguội'],
    'Đinh':['ấm và kín, để ý từng chút','tinh ý, biết chăm','buồn thì nói, đừng tự ôm'],
    'Mậu':['chậm mà chắc, giữ lời','vững, làm người ta yên tâm','chịu đổi ý khi người kia nói có lý'],
    'Kỷ':['chu đáo, lo từng việc','biết vun vén','bớt lo thay, để người kia tự làm'],
    'Canh':['dứt khoát, đã thương là bảo vệ','công bằng, rõ ràng','góp ý nhẹ lời hơn'],
    'Tân':['tinh tế, cần được trân trọng','chỉn chu, biết làm đẹp cho đời sống chung','bớt tự ái, nói rõ điều làm mình buồn'],
    'Nhâm':['phóng khoáng, cần khoảng thở','vui, rộng lượng','giữ hẹn, cho người kia thấy mình ở đâu'],
    'Quý':['nhẹ mà sâu, hiểu người','kiên nhẫn, biết lắng nghe','nói thẳng thay vì để người kia đoán']
  };
  const BT_MATE = { 'Tỷ Kiên':'người ngang sức, tôn trọng phần riêng của nhau', 'Kiếp Tài':'người sòng phẳng, rõ ràng tiền bạc', 'Thực Thần':'người hiền, biết hưởng cuộc sống', 'Thương Quan':'người chịu nghe lời thẳng và không để bụng', 'Chính Tài':'người thực tế, biết lo toan', 'Thiên Tài':'người quảng giao mà rõ ranh giới', 'Chính Quan':'người đàng hoàng, có trách nhiệm', 'Thất Sát':'người mạnh mẽ nhưng biết dừng lời lúc nóng', 'Chính Ấn':'người biết che chở, điềm đạm', 'Thiên Ấn':'người sâu sắc, chịu mở lòng dần' };
  const loveDeep = (bt, dc) => {
    const a = BT_LOVE[bt.pillars[2].canName] || BT_LOVE['Mậu'];
    return `<div class="mblock lk-box"><b>Tình cảm, nói kỹ hơn</b>`
      + `<p><b>Bạn khi yêu</b><br>Bạn ${a[0]}. Điểm mạnh: ${a[1]}. Nên sửa: ${a[2]}.</p>`
      + (BT_MATE[dc] ? `<p><b>Người hợp đi cùng</b><br>Hợp ${BT_MATE[dc]}. Đây là xu hướng để đối chiếu, không phải tiêu chuẩn để loại ai.</p>` : '')
      + `<p><b>Đang có đôi</b><br>Chuyện vướng thì nói đúng chuyện đó lúc cả hai đã nguội.</p>`
      + `<p><b>Đang một mình</b><br>Đừng vội lấp chỗ trống. Chọn người làm bạn bình tĩnh.</p></div>`;
  };

  // Trang trả lời nhanh: đọc khoảng ba phút
  function topBatTu(bt) {
    if (isMinor(bt)) return '';
    const sc = scoreYear(bt, bt.liuNien.year), self = BT_SELF[bt.pillars[2].canName] || BT_SELF['Mậu'];
    const work = BT_WORK[bt.patternName] || ['Chọn việc đúng sở trường và làm cho sâu.', 'Giữ một hướng ít nhất ba năm.'];
    const dc = (bt.pillars[2].hidden[0] || {}).tenGod, weak = bt.strengthLabel === 'Thân Nhược';
    const d = new Date(Date.now() + 7 * 3600e3);
    const born = bt.birth;
    let tay = d.getUTCFullYear() - born.year;
    if (d.getUTCMonth() + 1 < born.month || (d.getUTCMonth() + 1 === born.month && d.getUTCDate() < born.day)) tay--;
    const line = (h, a, text) => `<p><b>${h}</b> <span class="yr-stars">${STARS(a.stars)}</span><br>${text}</p>`;
    return `<div class="sec"><div class="mblock lk-box top-box"><b>Trả lời cho bạn · năm ${sc.year}</b>`
      + `<p class="lk-lead">${sc.verdict}</p>`
      + `<p><b>Bạn là ai</b><br>${self[0]} Chỗ dở: ${self[1]}.</p>`
      + line('Công việc', sc.areas[0], `${work[0]} ${work[1]}`)
      + line('Tiền bạc', sc.areas[1], weak ? 'Làm ít món mà chắc, đừng ôm vốn lớn.' : 'Tiền chung phải ghi giấy; tính trước lúc nào dừng.')
      + line('Tình cảm', sc.areas[2], `Hợp ${BT_MATE[dc] || 'người làm bạn bình tĩnh'}.`)
      + line('Sức khỏe', sc.areas[3], `${(BT_HABIT[bt.dungThanEl] || 'giữ giờ giấc đều').replace(/^./, c => c.toUpperCase())}.`)
      + `<p><b>Tuần này làm đúng một việc</b><br>Ghi ra một việc đang dang dở, đặt ngày làm cho xong.</p>`
      + `<p class="lk-why">Hiện bạn ${tay} tuổi tây. Năm ${sc.year} là ${sc.year - bt.solarYear + 1} tuổi âm. Ít sao là năm nên đi chậm, không phải điềm xấu. Nếu xem cả Tử Vi lẫn Bát Tự mà hai bên nói khác nhau: đó là hai cách nhìn khác nhau, chuyện tiền và chuyện lớn thì bạn đi theo bên cẩn thận hơn.</p></div></div>`;
  }

  function loiKhuyenBatTu(bt) {
    const box = (title, lead, todo, why) => `<div class="mblock lk-box"><b>${title}</b><p class="lk-lead">${lead}</p><div class="lk-h">Nên làm</div><ul class="lk-do">${todo.map(x => `<li>${x}</li>`).join('')}</ul>${why ? `<p class="lk-why">Vì sao nói vậy: ${why}</p>` : ''}</div>`;
    const wrap = html => `<div class="sec">${html}</div>`;
    if (isMinor(bt)) return wrap(box('Lời khuyên cho cha mẹ', 'Lá số không quyết định tương lai của con.', ['Cho con ngủ đủ, học đều, vận động mỗi ngày.', 'Khen nỗ lực, để con thử nhiều thứ.']));
    const self = BT_SELF[bt.pillars[2].canName] || BT_SELF['Mậu'];
    const s = bt.strengthLabel, strong = s === 'Thân Vượng', weak = s === 'Thân Nhược';
    const work = BT_WORK[bt.patternName] || ['Chọn việc đúng sở trường và làm cho sâu.', 'Giữ một hướng ít nhất ba năm.'];
    const gods = [];
    bt.pillars.forEach((p, i) => { if (i !== 2) gods.push(p.tenGod); p.hidden.forEach(h => gods.push(h.tenGod)); });
    const cnt = g => gods.filter(x => x === g).length;
    const tai = cnt('Chính Tài') + cnt('Thiên Tài'), kiep = cnt('Tỷ Kiên') + cnt('Kiếp Tài');
    const money = tai === 0 ? 'Tiền không tự tìm đến: bạn kiếm bằng tay nghề và phải tập giữ.'
      : tai >= 3 ? (weak ? 'Thấy nhiều đường tiền nhưng sức ôm không hết; ôm nhiều là mệt và hụt.' : 'Bạn có nhiều đường tiền và đủ sức nắm.')
      : weak ? 'Có cửa kiếm tiền nhưng sức còn mỏng: làm nhỏ, ăn chắc, đừng ôm vốn lớn.'
      : (cnt('Thiên Tài') > cnt('Chính Tài') ? 'Bạn có duyên với tiền làm ăn, buôn bán hơn là lương đứng yên.' : 'Tiền của bạn đến từ việc làm đều, tích dần thì khá.');
    const moneyDo = [kiep >= 2 ? 'Tiền chung với bạn bè, anh em phải ghi giấy; bạn dễ mất ở đây.' : 'Trích để dành ngay khi có thu nhập.', weak ? 'Làm ít món mà chắc.' : 'Tính trước lúc nào chốt lời, lúc nào dừng.'];
    const dc = (bt.pillars[2].hidden[0] || {}).tenGod;
    const clash = (bt.relations || []).some(x => x.type === 'Địa Chi Lục Xung' && /Ngày/.test(x.text));
    const LOVE = { 'Tỷ Kiên':'Người đi cạnh bạn thường ngang cơ, cá tính; hai cái tôi dễ đụng.', 'Kiếp Tài':'Chuyện tiền dễ thành chuyện cãi trong nhà.', 'Thực Thần':'Bạn hợp người hiền, biết hưởng cuộc sống; nhà dễ ấm.', 'Thương Quan':'Bạn hay soi và nói thẳng với người thân nhất.', 'Chính Tài':'Bạn hợp người thực tế, biết lo toan.', 'Thiên Tài':'Bạn hợp người quảng giao; phải rõ ranh giới.', 'Chính Quan':'Bạn hợp người đàng hoàng, có trách nhiệm.', 'Thất Sát':'Bạn dễ bị hút bởi người mạnh, gắt; vui thì vui mà căng thì căng.', 'Chính Ấn':'Người đi cạnh hay che chở bạn.', 'Thiên Ấn':'Người đi cạnh sâu sắc nhưng kín, phải hỏi mới nói.' };
    const taiSat = /Phá cách/.test((bt.tuongThan || {}).status || '');
    const workLead = work[0] + (taiSat ? ' Nhưng tiền làm ra dễ kéo theo trách nhiệm và áp lực nặng hơn sức, đừng coi đường này là chắc ăn.' : '');
    const dungRoots = bt.pillars.map((p, i) => p.hidden.some(h => h.el === bt.dungThanEl) ? i : -1).filter(i => i >= 0);
    const dungClashed = dungRoots.length && !bt.pillars.some((p, i) => i !== 2 && p.canEl === bt.dungThanEl)
      && dungRoots.every(i => bt.pillars.some(q => inPairs(CHI_LUC_XUNG, q.chiName, bt.pillars[i].chiName)));
    const elPct = bt.elPct || {}, weakest = bt.weakestEl, strongest = bt.strongestEl;
    const ln = bt.liuNien, sc = scoreYear(bt, ln.year), nowY = new Date().getFullYear();
    const g = BT_GOD[ln.tenGod] || ['việc trong năm', 'nhịp bình thường'];
    const age = ln.year - bt.solarYear;
    const dv = (bt.daYun || []).find(d => ln.year >= d.yearFrom && ln.year <= d.yearTo);
    const warns = sc.areas.flatMap(a => a.why.filter(t => /bị xung|bị hại|dễ hao|ôm quá tay|áp lực/.test(t)));
    const items = [
      box('Con người bạn', `${self[0]} Chỗ dở: ${self[1]}. ${strong ? 'Bạn dư sức, không có việc đáng làm thì sinh nóng nảy.' : weak ? 'Sức bạn mỏng so với việc phải gánh: đừng nhận quá tay.' : 'Sức khá cân, giữ nhịp đều là đi xa.'}${dungClashed ? ` Chỗ dựa chính của lá là ${bt.dungThanEl} lại đang bị xung, nên lúc mệt khó tự hồi sức.` : ''}`, [strong ? 'Đặt một mục tiêu đủ khó để trút sức vào.' : weak ? 'Tìm người đỡ, học thêm trước khi mở rộng.' : 'Giữ nhịp đều, tránh đổi hướng đột ngột.'], `ngày ${bt.pillars[2].canName} ${bt.pillars[2].chiName}, ${s}.`),
      box('Công việc', workLead, [work[1]], `${bt.patternName}.`),
      box('Tiền bạc', money, moneyDo, `Tài tinh ${tai}, Tỷ Kiếp ${kiep} trong tứ trụ.`),
      box('Tình cảm', `${LOVE[dc] || ''}${clash ? ' Cung vợ chồng bị xung: dễ có giai đoạn lục đục, xa cách, phải chủ động giữ.' : ''}`, [clash ? 'Chuyện lớn trong nhà bàn lúc bình tĩnh, hẹn giờ mà nói.' : 'Nói ra điều mình ghi nhận ở người kia.'], `cung phối ngẫu (chi ngày) tàng ${dc}${clash ? ', gặp Lục Xung' : ''}.`),
      box('Giữ sức', `Lá số của bạn dư ${strongest}, thiếu ${weakest}.`, [`Hành nên bồi cho lá này là ${bt.dungThanEl}: ${BT_HABIT[bt.dungThanEl] || 'giữ giờ giấc đều'}.`, 'Khám tổng quát mỗi năm; khó chịu trong người thì đi bác sĩ.'], `${strongest} ${elPct[strongest]}%, ${weakest} ${elPct[weakest]}%; dụng thần ${bt.dungThanEl}.`),
      box(`Năm ${ln.year} (${ln.name}) · ${STARS(sc.stars)}`, `${ln.year > nowY ? `Năm ${nowY} sắp hết nên xem ${ln.year}. ` : ''}Năm ${ln.year} xoay quanh ${g[0]}${sc.stars >= 4 && !warns.length ? `: ${g[1]}` : ''}. ${sc.verdict}${warns.length ? ` Phải để ý: ${warns.join(' ')}` : ''}`, [sc.stars >= 4 ? 'Chọn một việc lớn và khởi động trong nửa đầu năm.' : 'Giữ khoản dự phòng, làm chắc việc đang có.'], `năm ${ln.name} là ${ln.tenGod}${dv ? `, đang trong đại vận ${dv.name}` : ''}; ${age} tuổi tây (tuổi âm ${age + 1}).`)
    ];
    items.splice(4, 0, loveDeep(bt, dc));
    const F = { work: ['Công việc', 0], money: ['Tiền bạc', 1], love: ['Tình cảm', 2], health: ['Sức khỏe', 3] }[bt.focus];
    if (F) {
      const a = sc.areas[F[1]];
      items.unshift(box(`Chuyện bạn đang hỏi: ${F[0].toLowerCase()} · ${STARS(a.stars)}`,
        `Năm ${ln.year}: ${a.stars >= 4 ? 'thuận để làm việc đã chuẩn bị.' : a.stars === 3 ? 'làm chắc từng bước, chưa dốc hết.' : 'nên giữ, chưa nên đánh lớn.'} ${a.why.join(' ')}`,
        [['Đặt hạn cho một việc đang dang dở và làm cho xong.'], ['Ghi hết thu, chi, nợ ra giấy trước khi quyết chuyện tiền.'], ['Nói đúng một chuyện đang vướng, lúc cả hai đã nguội.'], ['Giữ giờ ngủ cố định; khó chịu kéo dài thì đi khám.']][F[1]]));
    }
    return wrap(items.join('') + yearTable(bt, ln.year));
  }

  function renderBatTuHTML(bt, userName) {
    if (isMinor(bt)) {
      bt = Object.assign({}, bt, {
        dayMaster: Object.assign({}, bt.dayMaster, { trait: 'Tính con còn đổi nhiều khi lớn. Hãy quan sát và khuyến khích hơn là kết luận sớm.' }),
        pattern: Object.assign({}, bt.pattern, { summary: 'Phần này chỉ để tham khảo, không quyết định tương lai của con.', strength: 'Để ý việc con làm vui và làm tốt, rồi nuôi thêm.', watch: 'Đừng dán nhãn hay ép con theo mong muốn của người lớn.', tip: MINOR_NOTE }),
        dieuHau: Object.assign({}, bt.dieuHau, { habit: 'Ngủ đúng giờ, ăn đều, chơi ngoài trời thường xuyên.' }),
        ttt: bt.ttt && Object.assign({}, bt.ttt, { qiTrait: { label: 'Gợi ý', text: 'Cho con thử nhiều hoạt động trước khi chọn.' }, balanceAdvice: MINOR_NOTE, phaseMeaning: '' }),
        liuNien: Object.assign({}, bt.liuNien, { note: 'Năm xem chỉ để tham khảo nhịp sinh hoạt của con.' })
      });
    }
    
  // Bảng 30 Nạp Âm Lục Thập Hoa Giáp (chuẩn cổ điển)
  const NAP_AM_30 = [
    'Hải Trung Kim','Lư Trung Hỏa','Đại Lâm Mộc','Lộ Bàng Thổ','Kiếm Phong Kim',
    'Sơn Đầu Hỏa','Giản Hạ Thủy','Thành Đầu Thổ','Bạch Lạp Kim','Dương Liễu Mộc',
    'Tuyền Trung Thủy','Ốc Thượng Thổ','Tích Lịch Hỏa','Tùng Bách Mộc','Trường Lưu Thủy',
    'Sa Trung Kim','Sơn Hạ Hỏa','Bình Địa Mộc','Bích Thượng Thổ','Kim Bạch Kim',
    'Phú Đăng Hỏa','Thiên Hà Thủy','Đại Trạch Thổ','Thoa Xuyến Kim','Tang Đố Mộc',
    'Đại Khê Thủy','Sa Trung Thổ','Thiên Thượng Hỏa','Thạch Lựu Mộc','Đại Hải Thủy'
  ];
  function getNapAm(canName, chiName) {
    const ci = CAN.indexOf(canName);
    const zi = CHI.indexOf(chiName);
    if (ci < 0 || zi < 0) return '';
    // solve idx % 10 == ci && idx % 12 == zi
    const idx = ((6 * ci - 5 * zi) % 60 + 60) % 60;
    return NAP_AM_30[Math.floor(idx / 2)] || '';
  }

  // Vòng 12 Trường Sinh (chuẩn Dương thuận, Âm nghịch theo Can ngày)
  const TS_12 = ['Trường Sinh','Mộc Dục','Quan Đới','Lâm Quan','Đế Vượng','Suy','Bệnh','Tử','Mộ','Tuyệt','Thai','Dưỡng'];
  const TS_START = { 'Giáp':[11,1], 'Ất':[6,-1], 'Bính':[2,1], 'Đinh':[9,-1], 'Mậu':[2,1], 'Kỷ':[9,-1], 'Canh':[5,1], 'Tân':[0,-1], 'Nhâm':[8,1], 'Quý':[3,-1] };
  function getTruongSinh(dayCanName, chiName) {
    const cfg = TS_START[dayCanName];
    const zi = CHI.indexOf(chiName);
    if (!cfg || zi < 0) return '';
    const [start, dir] = cfg;
    const step = ((zi - start) * dir % 12 + 12) % 12;
    return TS_12[step];
  }

    const dayCanName = bt.pillars[2].canName;
    const pillarCards = bt.pillars.map(p => {
      const napAm = getNapAm(p.canName, p.chiName);
      const ts = getTruongSinh(dayCanName, p.chiName);
      return `
      <div class="bt-pillar ${p.isDay ? 'is-day' : ''}">
        <div class="bt-pl-top">${p.label}</div>
        <div class="bt-pl-god">${p.tenGod}</div>
        <div class="bt-pl-can el-${EL_CLASS[p.canEl]}">${p.canName}<small>${p.canEl}</small></div>
        <div class="bt-pl-chi el-${EL_CLASS[p.chiEl]}">${p.chiName}<small>${p.chiEl}</small></div>
        <div class="bt-pl-hid">
          ${p.hidden.map(h => `<span>${h.name} <em>(${h.short})</em></span>`).join('')}
        </div>
        <div style="font-size:.69rem;color:#7a6a55;margin-top:6px;padding-top:5px;border-top:1px dashed #e3d7bd;line-height:1.35">${napAm}<br><b style="color:#55483a">${ts}</b></div>
        <div class="bt-pl-sub">${p.sub}</div>
      </div>`;
    }).join('');

    const elBars = EL_LIST.map(e => `
      <div class="bt-el-row">
        <span class="bt-el-name el-${EL_CLASS[e]}">${e}</span>
        <div class="bt-el-track"><div class="bt-el-fill bg-${EL_CLASS[e]}" style="width:${Math.max(4, bt.elPct[e])}%"></div></div>
        <span class="bt-el-pct">${bt.elPct[e]}%</span>
      </div>`).join('');

    const currentAge = bt.liuNien.year - bt.solarYear + 1;
    const thisYear = new Date().getFullYear();
    const dyCards = bt.daYun.map(d => {
      const isNow = bt.liuNien.year >= d.yearFrom && bt.liuNien.year <= d.yearTo;
      return `
        <div class="bt-dy-card ${isNow ? 'is-now' : ''} tone-${d.tone}">
          <div class="bt-dy-age">${d.ageFrom}–${d.ageTo} tuổi${thisYear >= d.yearFrom && thisYear <= d.yearTo ? ' · <b>HIỆN TẠI</b>' : isNow ? ' · <b>NĂM ĐANG XEM</b>' : ''}</div>
          <div class="bt-dy-name">${d.name}</div>
          <div class="bt-dy-meta">${d.tenGod} · ${d.canEl}/${d.chiEl}</div>
          <div class="bt-dy-yr">${d.yearFrom}–${d.yearTo}</div>
        </div>`;
    }).join('');

    return `
      ${topBatTu(bt)}
      <div class="sec">
        <div class="sec-head">
          <div class="eyebrow">Bản đồ gốc · Chuẩn Tiết khí ${bt.tietName}</div>
          <h2>Tứ Trụ Bát Tự (8 chữ Can Chi)</h2>
          <p>Lập từ dương lịch theo kinh độ mặt trời (UTC+7). Tâm lá số là <b>Nhật Chủ ${bt.dayMaster.name}</b> (${bt.dayMaster.img}).</p>
        </div>
        <div class="chart-shell">
          <div class="chips">
            <span class="chip"><b>NHẬT CHỦ:</b> ${bt.dayMaster.name}</span>
            <span class="chip"><b>CÁCH CỤC:</b> ${bt.patternName}</span>
            <span class="chip"><b>CÂN BẰNG:</b> ${bt.strengthLabel} (${bt.strengthPct}%)</span>
            <span class="chip"><b>DỤNG / HỶ THẦN:</b> ${bt.dungThanEl} · ${bt.hyThanEl}</span>
            <span class="chip"><b>KỴ THẦN:</b> ${bt.kyEls.join(' · ')}</span>
          </div>
          <div class="bt-pillars">${pillarCards}</div>
          <div class="bt-dm-note">
            <b>Chân dung Nhật Chủ (${bt.dayMaster.name} — ${bt.dayMaster.img}):</b> ${bt.dayMaster.trait}
          </div>
        </div>
      </div>

      <div class="sec">
        <div class="bt-grid2">
          <div class="bt-card">
            <div class="bt-card-k">Phân bổ Ngũ hành (có trọng số Tàng Can)</div>
            <h3>Mạnh nhất: ${bt.strongestEl} · Mỏng nhất: ${bt.weakestEl}</h3>
            <div class="bt-el-list">${elBars}</div>${bt.elPct[bt.dungThanEl] === 0 ? `<p style="margin:10px 0 0;padding:8px 10px;background:#fdf2ef;border-left:3px solid #913524;font-size:12.5px;line-height:1.45;color:#5d1f14"><b>Điểm đáng chú ý nhất:</b> Dụng thần <b>${bt.dungThanEl}</b> đang <b>0%</b> trong 4 trụ gốc — nên chủ động bồi đắp qua môi trường, thói quen sinh hoạt và chọn năm vận có ${bt.dungThanEl} trợ lực.</p>` : ''}
          </div>
          <div class="bt-card">
            <div class="bt-card-k">Cán cân năng lượng · ${bt.strengthLabel}</div>
            <h3>${bt.strengthPct}% Trợ lực · ${bt.dacLenh ? 'Đắc lệnh mùa sinh' : 'Không đắc lệnh mùa sinh'}</h3>
            <div class="bt-st-bar"><div class="bt-st-fill" style="width:${bt.strengthPct}%"></div></div>
            <p class="bt-p">${bt.strengthDesc}</p>
            <div class="tkd-an-note">* Tỷ lệ Ngũ hành và mức <b>${bt.strengthPct}%</b> là <b>chỉ số quy ước nội bộ</b> để minh họa tương đối mức trợ lực/tiêu hao trên lá số, <b>chưa được kiểm chứng khoa học</b>.</div>
          </div>
        </div>
      </div>

      ${loiKhuyenBatTu(bt)}

      <div class="sec">
        <div class="bt-grid2">
          <div class="bt-card">
            <div class="bt-card-k">Tử Bình Chân Thuyên · Cách cục &amp; Thập thần</div>
            <h3>${bt.patternName}</h3>
            <p class="bt-p">${bt.pattern.summary}</p>
            <div class="bt-mini"><b>Điểm mạnh:</b> ${bt.pattern.strength}</div>
            <div class="bt-mini"><b>Dễ vấp:</b> ${bt.pattern.watch}</div>
            <div class="bt-mini bt-tip"><b>Gợi ý thực tế:</b> ${bt.pattern.tip}</div>
          </div>
          <div class="bt-card">
            <div class="bt-card-k">Cùng Thông Bảo Giám · Điều hầu (${bt.dieuHau.season})</div>
            <h3>Ưu tiên ${bt.dungThanEl} · Phối ${bt.hyThanEl}</h3>
            <p class="bt-p"><b>Khí hậu tháng sinh:</b> ${bt.dieuHau.climate}. ${bt.dieuHau.reason.replace(/\s*\(tr\.[^)]*\)/g, '')}</p>
            <div class="bt-mini"><b>Hành cần tiết giảm:</b> ${bt.kyEls.join(', ')}</div>
            <div class="bt-mini bt-tip"><b>Nhịp sống cân bằng:</b> ${bt.dieuHau.habit}</div>
          </div>
        </div>
      </div>

      <div class="sec">
        <div class="sec-head">
          <div class="eyebrow">Chu kỳ 80 năm · ${bt.isForward ? 'Đi thuận' : 'Đi nghịch'} · Khởi vận ${bt.startAge} tuổi</div>
          <h2>Đại Vận &amp; Lưu Niên ${bt.liuNien.year} (${bt.liuNien.name})</h2>
          <p>${bt.liuNien.note}</p>
        </div>
        <div class="bt-dy-grid">${dyCards}</div>
        ${(() => { const c = (bt.daYun || []).find(d => bt.liuNien.year >= d.yearFrom && bt.liuNien.year <= d.yearTo); const g = c && BT_GOD[c.tenGod]; return g ? `<p class="bt-p">Chặng của năm xem (${c.yearFrom}–${c.yearTo}) xoay quanh ${g[0]}. Đây là nền chung của cả mười năm; từng năm trong đó vẫn có lúc thuận lúc khó, xem ở phần chấm sao.</p>` : ''; })()}
        <div style="margin-top:18px;background:#fbf8f2;border:1px solid #dfd2b6;border-radius:4px;padding:12px 14px">
          <div style="font-size:.68rem;letter-spacing:.14em;text-transform:uppercase;color:#7a6a55;font-weight:700;margin-bottom:8px">Lưu niên 10 năm lân cận</div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(84px,1fr));gap:6px">
            ${Array.from({length:10}, (_,k) => {
              const yr = bt.liuNien.year - 1 + k;
              const ci = ((yr - 4) % 10 + 10) % 10;
              const zi = ((yr - 4) % 12 + 12) % 12;
              const isCur = yr === bt.liuNien.year;
              return `<div style="text-align:center;padding:7px 4px;border-radius:3px;border:1px solid ${isCur ? '#913524' : '#e3d7bd'};background:${isCur ? '#f7ece6' : '#f5efe2'};font-size:.78rem;line-height:1.3">
                <div style="font-size:.66rem;color:${isCur ? '#913524' : '#7a6a55'};font-weight:${isCur ? '700' : '500'}">${yr}</div>
                <div style="font-weight:700;color:#2d2219">${CAN[ci]} ${CHI[zi]}</div>
                <div style="font-size:.64rem;color:#7a6a55">${yr - bt.solarYear} tuổi tây</div>
              </div>`;
            }).join('')}
          </div>
        </div>
      </div>

            <div class="sec">
        <div class="bt-grid2">
          <div class="bt-card">
            <div class="bt-card-k">Tử Bình Chân Thuyên (Ch. 9 &amp; 15) · Chỗ đỡ và chỗ cản</div>
            <h3>${bt.tuongThan ? bt.tuongThan.status : 'Tham khảo'}</h3>
            <p class="bt-p">${bt.tuongThan ? bt.tuongThan.detail : ''}</p>
            <div class="bt-mini"><b>Cách đọc:</b> tháng sinh là gốc của lá số; các yếu tố khác đỡ hoặc cản cái gốc đó.</div>
          </div>
          <div class="bt-card">
            <div class="bt-card-k">Tử Bình Chân Thuyên (Ch. 4, 5 &amp; 7) · Hình – Xung – Hội – Hợp</div>
            <h3>${bt.relations && bt.relations.length ? 'Các mối hợp và va trong lá số' : 'Không có xung/hợp lớn'}</h3>
            <div class="bt-el-list">
              ${bt.relations && bt.relations.length
                ? `<p class="bt-p">${(() => { const g = bt.relations.filter(r => r.tone === 'good').length, x = bt.relations.length - g; return g && x ? `Có ${g} mối hợp (đỡ nhau) và ${x} mối va (dễ căng).` : g ? `Có ${g} mối hợp (đỡ nhau), không có mối va nào.` : `Có ${x} mối va (dễ căng), không có mối hợp nào.`; })()} Nói dễ hiểu: chỗ hợp là nơi dễ có người đỡ, việc dễ xuôi; chỗ va là nơi dễ đổi, dễ cãi, nên chậm lại một nhịp. Ý chính đã nói trong phần lời khuyên ở trên.</p><details class="bt-rel-more"><summary>Xem chi tiết (cho người rành Bát Tự)</summary>${bt.relations.map(r => `<div class="bt-mini ${r.tone==='good'?'bt-tip':''}" style="margin-bottom:4px"><b>${r.type}:</b> ${r.text}</div>`).join('')}</details>`
                : '<p class="bt-p">Bốn trụ tương đối tĩnh, ít bị xung khắc mạnh — khí thế ổn định theo mùa sinh.</p>'}
            </div>
          </div>
        </div>
      </div>

      <div class="sec">
        <div class="bt-grid2">
          <div class="bt-card">
            <div class="bt-card-k">Trích Thiên Tủy · Khí thế &amp; Trung hòa</div>
            <h3>Mùa khí: ${bt.ttt ? (bt.ttt.phase === 'Tử' ? 'Ít trợ lực' : bt.ttt.phase) : '—'} · ${bt.ttt ? bt.ttt.balanceLabel : '—'}</h3>
            <p class="bt-p">${bt.ttt ? bt.ttt.phaseMeaning : ''}</p>
            <div class="bt-mini"><b>${bt.ttt ? bt.ttt.qiTrait.label : ''}:</b> ${bt.ttt ? bt.ttt.qiTrait.text : ''}</div>
            <div class="bt-mini bt-tip"><b>Gợi ý tu tâm:</b> ${bt.ttt ? bt.ttt.balanceAdvice : ''}</div>
          </div>
          <div class="bt-card">
            <div class="bt-card-k">Trích Thiên Tủy · Thần Sát tham khảo</div>
            <h3>${bt.thanSat && bt.thanSat.length ? bt.thanSat.length + ' cát thần đáng chú ý' : 'Không nổi bật Thiên Đức / Lộc Thần'}</h3>
            <div class="bt-el-list">
              ${bt.thanSat && bt.thanSat.length
                ? bt.thanSat.map(s => `<div class="bt-mini"><b>${s.name}</b> <span style="color:var(--muted)">(${s.pos})</span><br>${s.desc}</div>`).join('')
                : '<p class="bt-p">Lá số không nhấn mạnh hai cát thần này — và đúng như Nhậm Thiết Tiều nhắc, cốt lõi vẫn là sự cân bằng ngũ hành và cách sống của chính bạn.</p>'}
            </div>
            <div class="bt-mini"><b>Nhắc để khỏi mê tín:</b> Thần sát chỉ là điểm phụ tham khảo. Vận mệnh không cố định — hiểu mình để giữ tâm sáng và hành xử đúng mới là gốc.</div>
          </div>
        </div>
      </div>

      <details class="tkd-truoc"><summary>Trước khi tin, xin đọc</summary><div class="bt-source-note">
      <b class="tt">TRƯỚC KHI TIN, XIN ĐỌC</b><br><b>Web tính bằng gì:</b> lịch Việt Nam (giờ UTC+7). Tử Vi theo Tử Vi Đẩu Số Tân Biên (tháng nhuận theo Trung Châu). Bát Tự lập cách cục theo Tử Bình Chân Thuyên; dụng thần xét thân mạnh yếu và khí hậu tháng sinh. Lời khuyên do Thổ Kim Đường tự viết, không phải trích nguyên văn từ sách. Số sao là quy ước của web.<br><b>Ghi chú:</b> Tử Vi và Bát Tự là hai cách xem khác nhau, điểm cùng một năm có thể lệch. Giờ sinh tính theo đồng hồ; sinh sát ranh giờ thì lá số có thể khác.<br><b>Xin nhớ:</b> đây là để tham khảo và an ủi, không phải số đã định. Đừng vay nợ, bán nhà, nghỉ việc hay chia tay chỉ vì lá số. Chuyện bệnh, pháp lý, tiền lớn thì hỏi người có chuyên môn. Nếu đang mệt mỏi quá thì hãy nhớ lại những kỷ niệm đẹp trong cuộc đời bạn, hãy yêu thương cha mẹ hơn, hãy tập nói cảm ơn và biết ơn với những người đã từng giúp đỡ mình, và hãy tha thứ và quay lưng đi dứt khoát.<br><b>Thấy chỗ sai hoặc muốn hỏi thêm:</b> nhắn Zalo <a href="https://zalo.me/0335182186" target="_blank" rel="noopener" style="color:inherit;font-weight:700;text-decoration:underline">0335182186</a>.
      </div></details>`;
  }

  // Soi chéo thực tế cho chế độ "Hai Hệ" (Tử Vi × Bát Tự)
  function renderCrossCheckHTML(bt, tuviMainStar, tuviThanPalace, tuviScores) {
    if (isMinor(bt)) return `<div class="sec"><div class="bt-cross"><div class="bt-cross-k">Lời khuyên cho cha mẹ</div><p class="bt-p">${MINOR_NOTE}</p></div></div>`;
    const mScore = (tuviScores && tuviScores.menh) || 60;
    const qScore = (tuviScores && tuviScores.quan) || 60;
    const isStrongBT = bt.strengthPct >= 58;
    const isWeakBT = bt.strengthPct < 44;

    let headline = '';
    let verdict = '';
    let advice = '';

    if (qScore >= 62 && isWeakBT) {
      headline = 'Cơ hội mở rộng nhanh hơn sức bền gốc';
      verdict = `Tử Vi cho thấy trục sự nghiệp (<b>Quan Lộc ${qScore}/100</b>) có cửa bật, nhưng Bát Tự báo <b>${bt.strengthLabel} (${bt.strengthPct}%)</b> — áp lực bên ngoài đang lớn hơn nội lực tự thân.`;
      advice = `Nhận việc theo từng chặng có người phụ tá/quy trình đỡ (bổ hành <b>${bt.dungThanEl}</b>), tuyệt đối tránh ôm một lúc quá nhiều đầu việc kẻo hụt hơi đúng lúc cơ hội tới.`;
    } else if (qScore >= 62 && isStrongBT) {
      headline = 'Lực và cửa đều mở — thuận để tăng tốc có kiểm soát';
      verdict = `Cả Tử Vi (<b>Mệnh ${tuviMainStar} · Quan Lộc ${qScore}/100</b>) lẫn Bát Tự (<b>${bt.strengthLabel} ${bt.strengthPct}%</b>) đều đang ở thế gánh được việc lớn.`;
      advice = `Ưu tiên biến năng lượng dư thành sản phẩm/doanh thu đo được (hướng <b>${bt.dungThanEl}</b>), đồng thời giữ kỷ luật nghỉ ngơi để không rơi vào nóng vội.`;
    } else if (qScore < 62 && isStrongBT) {
      headline = 'Nội lực dày nhưng hoàn cảnh bên ngoài cần kiên nhẫn';
      verdict = `Bát Tự báo nền tảng cá nhân vững (<b>${bt.strengthLabel} ${bt.strengthPct}%</b>), trong khi Tử Vi cảnh báo trục Quan/Mệnh (<b>${mScore}/${qScore}</b>) có lực cản hoặc dễ chậm nhịp.`;
      advice = `Dùng giai đoạn này để mài tay nghề, chuẩn hóa hệ thống và giữ nguồn lực — tránh đốt tiền hoặc bỏ ngang chỉ vì chưa thấy kết quả ngay.`;
    } else {
      headline = 'Ưu tiên đi chắc, bồi nền và chọn bạn đồng hành';
      verdict = `Cả Tử Vi (<b>Mệnh ${tuviMainStar} · ${mScore}/100</b>) lẫn Bát Tự (<b>${bt.strengthLabel} ${bt.strengthPct}%</b>) đều nhắc bài toán cân bằng sức bền và nguồn hỗ trợ.`;
      advice = `Làm việc sâu ở mảng thế mạnh, tránh phân tán. Ưu tiên nhịp sống & môi trường mang tính <b>${bt.dungThanEl} / ${bt.hyThanEl}</b> để giữ độ ổn định dài hơi.`;
    }

    return `
      <div class="sec">
        <div class="bt-cross">
          <div class="bt-cross-k">Đối chiếu chéo · Tử Vi × Bát Tự</div>
          <h3>${headline}</h3>
          <p class="bt-p">${verdict}</p>
          <div class="bt-cross-grid">
            <div class="bt-cross-box">
              <b>Góc nhìn Tử Vi (12 Cung)</b>
              <span>Chính tinh Mệnh: <b>${tuviMainStar}</b> · Thân cư: <b>${tuviThanPalace}</b> · Điểm Mệnh/Quan: <b>${mScore} / ${qScore}</b> (quy ước nội bộ).</span>
            </div>
            <div class="bt-cross-box">
              <b>Góc nhìn Bát Tự (Tứ Trụ)</b>
              <span>Nhật Chủ: <b>${bt.dayMaster.name}</b> · <b>${bt.patternName}</b> · <b>${bt.strengthLabel}</b> (${bt.strengthPct}%) · Dụng thần: <b>${bt.dungThanEl}</b>.</span>
            </div>
          </div>
          <div class="bt-cross-adv"><b>Khuyến nghị tổng hợp:</b> ${advice}</div>
        </div>
      </div>`;
  }

  global.TKDBatTu = { computeBatTu, scoreYear, renderBatTuHTML, renderCrossCheckHTML, CAN, CHI };
})(window);
