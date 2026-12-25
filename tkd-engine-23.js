/* Thổ Kim Đường — Engine Luận Giải Tử Vi 23 Mục v4.0 (Hợp nhất Tân Biên & Trung Châu Phái + Lưu Niên Động) */
(function (global) {
  'use strict';

  const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
  const CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
  const CUNG_NAMES = [
    'Mệnh', 'Phụ Mẫu', 'Phúc Đức', 'Điền Trạch',
    'Quan Lộc', 'Nô Bộc', 'Thiên Di', 'Tật Ách',
    'Tài Bạch', 'Tử Tức', 'Phu Thê', 'Huynh Đệ'
  ];
  const CAN_HANH = ['Mộc', 'Mộc', 'Hỏa', 'Hỏa', 'Thổ', 'Thổ', 'Kim', 'Kim', 'Thủy', 'Thủy'];
  const CHI_HANH = ['Thủy', 'Thổ', 'Mộc', 'Mộc', 'Thổ', 'Hỏa', 'Hỏa', 'Thổ', 'Kim', 'Kim', 'Thổ', 'Thủy'];

  // Nạp âm 60 Hoa Giáp (30 cặp)
  const NAP_AM = [
    ['Hải Trung Kim', 'Kim'], ['Lư Trung Hỏa', 'Hỏa'], ['Đại Lâm Mộc', 'Mộc'],
    ['Lộ Bàng Thổ', 'Thổ'], ['Kiếm Phong Kim', 'Kim'], ['Sơn Đầu Hỏa', 'Hỏa'],
    ['Giản Hạ Thủy', 'Thủy'], ['Thành Đầu Thổ', 'Thổ'], ['Bạch Lạp Kim', 'Kim'],
    ['Dương Liễu Mộc', 'Mộc'], ['Tuyền Trung Thủy', 'Thủy'], ['Ốc Thượng Thổ', 'Thổ'],
    ['Tích Lịch Hỏa', 'Hỏa'], ['Tùng Bách Mộc', 'Mộc'], ['Trường Lưu Thủy', 'Thủy'],
    ['Sa Trung Kim', 'Kim'], ['Sơn Hạ Hỏa', 'Hỏa'], ['Bình Địa Mộc', 'Mộc'],
    ['Bích Thượng Thổ', 'Thổ'], ['Kim Bạch Kim', 'Kim'], ['Phúc Đăng Hỏa', 'Hỏa'],
    ['Thiên Hà Thủy', 'Thủy'], ['Đại Trạch Thổ', 'Thổ'], ['Thoa Xuyến Kim', 'Kim'],
    ['Tang Đố Mộc', 'Mộc'], ['Đại Khê Thủy', 'Thủy'], ['Sa Trung Thổ', 'Thổ'],
    ['Thiên Thượng Hỏa', 'Hỏa'], ['Thạch Lựu Mộc', 'Mộc'], ['Đại Hải Thủy', 'Thủy']
  ];

  // Tứ Hóa theo Thiên Can năm sinh
  const TU_HOA = {
    0: { loc: 'Liêm Trinh', quyen: 'Phá Quân', khoa: 'Vũ Khúc', ky: 'Thái Dương' },
    1: { loc: 'Thiên Cơ', quyen: 'Thiên Lương', khoa: 'Tử Vi', ky: 'Thái Âm' },
    2: { loc: 'Thiên Đồng', quyen: 'Thiên Cơ', khoa: 'Văn Xương', ky: 'Liêm Trinh' },
    3: { loc: 'Thái Âm', quyen: 'Thiên Đồng', khoa: 'Thiên Cơ', ky: 'Cự Môn' },
    4: { loc: 'Tham Lang', quyen: 'Thái Âm', khoa: 'Hữu Bật', ky: 'Thiên Cơ' },
    5: { loc: 'Vũ Khúc', quyen: 'Tham Lang', khoa: 'Thiên Lương', ky: 'Văn Khúc' },
    6: { loc: 'Thái Dương', quyen: 'Vũ Khúc', khoa: 'Thái Âm', ky: 'Thiên Đồng' },
    7: { loc: 'Cự Môn', quyen: 'Thái Dương', khoa: 'Văn Khúc', ky: 'Văn Xương' },
    8: { loc: 'Thiên Lương', quyen: 'Tử Vi', khoa: 'Tả Phù', ky: 'Vũ Khúc' },
    9: { loc: 'Phá Quân', quyen: 'Cự Môn', khoa: 'Thái Âm', ky: 'Tham Lang' }
  };

  // Cục theo Ngũ Hành nạp âm của cung Mệnh (Dần=2)
  const CUC_INFO = {
    'Thủy': { val: 2, name: 'Thủy Nhị Cục' },
    'Mộc': { val: 3, name: 'Mộc Tam Cục' },
    'Kim': { val: 4, name: 'Kim Tứ Cục' },
    'Thổ': { val: 5, name: 'Thổ Ngũ Cục' },
    'Hỏa': { val: 6, name: 'Hỏa Lục Cục' }
  };

  // Bảng Ngũ Hành Tương Sinh / Khắc
  function relHanh(a, b) {
    if (a === b) return 'Bình hòa (tương trợ)';
    const sinh = { 'Mộc': 'Hỏa', 'Hỏa': 'Thổ', 'Thổ': 'Kim', 'Kim': 'Thủy', 'Thủy': 'Mộc' };
    const khac = { 'Mộc': 'Thổ', 'Thổ': 'Thủy', 'Thủy': 'Hỏa', 'Hỏa': 'Kim', 'Kim': 'Mộc' };
    if (sinh[a] === b) return `${a} sinh ${b} (bạn phải tiết lực để nuôi môi trường)`;
    if (sinh[b] === a) return `${b} sinh ${a} (được hoàn cảnh nâng đỡ, dễ gặp thời)`;
    if (khac[a] === b) return `${a} khắc ${b} (có năng lực chế ngự, tự lập cao)`;
    if (khac[b] === a) return `${b} khắc ${a} (dễ chịu áp lực từ quy củ/hoàn cảnh)`;
    return 'Cân bằng';
  }

  // Kho 14 Chính Tinh + Vô Chính Diệu (giàu sắc thái, không lặp)
  const STARS = {
    'Tử Vi': {
      slug: 'tu-vi', role: 'Đế Vương', hanh: 'Thổ', group: 'Nam Bắc Đẩu',
      core: 'Cốt cách dẫn dắt, trọng thể diện và có thiên hướng muốn nắm quyền quyết định tổng thể thay vì làm việc vụn vặt.',
      bright: 'Khi sáng sủa (Miếu/Vượng), bạn có uy tín tự nhiên, dễ quy tụ người giỏi và biết điều phối nguồn lực đúng lúc.',
      dim: 'Khi đứng thế yếu, sự tự tôn dễ hóa thành bảo thủ hoặc ôm đồm một mình, khó giao việc vì sợ người khác làm chưa tới.',
      career: 'Hợp vai trò quản lý, điều phối dự án, chủ doanh nghiệp, tư vấn chiến lược hoặc xây dựng thương hiệu cá nhân.',
      money: 'Tiền đến từ vị thế, uy tín và khả năng đứng mũi chịu sào hơn là từ đầu cơ chớp nhoáng.',
      love: 'Trong tình cảm, bạn cần người đủ chín chắn để tôn trọng không gian làm chủ của mình và dám nói thẳng khi cần.',
      health: 'Chú ý căng thẳng do gánh trách nhiệm, hệ tiêu hóa và giấc ngủ khi ôm nhiều việc cùng lúc.',
      brightness: ['Bình', 'Đắc', 'Miếu', 'Bình', 'Vượng', 'Miếu', 'Miếu', 'Đắc', 'Miếu', 'Bình', 'Vượng', 'Bình']
    },
    'Thiên Cơ': {
      slug: 'thien-co', role: 'Quân Sư', hanh: 'Mộc', group: 'Nam Đẩu',
      core: 'Đầu óc linh hoạt, nhạy với cơ hội và có năng lực giải quyết bài toán phức tạp bằng mưu lược hơn là sức cơ bắp.',
      bright: 'Ở thế sáng, bạn hoạch định sắc bén, thích ứng nhanh với thay đổi và thường nhìn ra lối tắt thông minh trước người khác.',
      dim: 'Ở thế tối, tâm trí dễ suy nghĩ quá nhiều, nhảy kế hoạch liên tục khiến công sức bị phân tán trước khi kịp ra quả.',
      career: 'Rất hợp công nghệ, phân tích dữ liệu, marketing chiến lược, lập kế hoạch, cố vấn, kỹ thuật hoặc điều phối vận hành.',
      money: 'Tài lộc đến từ chất xám, giải pháp và các mô hình dịch vụ xoay vòng nhanh.',
      love: 'Cần một người bạn đời đồng điệu về tư duy, trò chuyện sâu sắc thay vì chỉ chăm lo hình thức.',
      health: 'Chú ý hệ thần kinh, cổ vai gáy, thiếu ngủ do đầu óc hay chạy không ngừng.',
      brightness: ['Đắc', 'Đắc', 'Hãm', 'Miếu', 'Miếu', 'Vượng', 'Đắc', 'Đắc', 'Vượng', 'Miếu', 'Miếu', 'Hãm']
    },
    'Thái Dương': {
      slug: 'thai-duong', role: 'Minh Chủ', hanh: 'Hỏa', group: 'Nam Đẩu',
      core: 'Tinh thần quang minh, hào sảng, thích cống hiến và thường gánh việc vì tập thể trước khi nghĩ cho riêng mình.',
      bright: 'Ban ngày hoặc cung sáng giúp danh tiếng lan xa, quý nhân hay tìm tới và sức ảnh hưởng tăng rõ qua thời gian.',
      dim: 'Thế tối dễ vất vả ngầm: cho đi nhiều nhưng người khác ít thấy, làm nhiều việc nặng mà lợi ích ghi nhận không tương xứng.',
      career: 'Hợp truyền thông, giáo dục, lãnh đạo cộng đồng, đối ngoại, kinh doanh dịch vụ công và các ngành cần uy tín công khai.',
      money: 'Tiền bạc đi theo danh tiếng — càng minh bạch, giữ chữ tín thì dòng tiền càng rộng mở.',
      love: 'Dễ đóng vai người che chở; cần học cách nói ra nhu cầu yếu mềm của chính mình để không bị kiệt sức.',
      health: 'Chú ý mắt, huyết áp, tim mạch và thói quen làm việc quá sức.',
      brightness: ['Hãm', 'Đắc', 'Vượng', 'Vượng', 'Vượng', 'Miếu', 'Miếu', 'Đắc', 'Hãm', 'Hãm', 'Hãm', 'Hãm']
    },
    'Vũ Khúc': {
      slug: 'vu-khuc', role: 'Quan Chấp Cán', hanh: 'Kim', group: 'Bắc Đẩu',
      core: 'Thực tế, dứt khoát, kỷ luật thép và đánh giá mọi việc bằng kết quả đo đếm được chứ không bằng lời hứa.',
      bright: 'Thế sáng giúp khả năng quản trị tài chính, chốt giao dịch và xây dựng cơ ngơi rất vững chắc.',
      dim: 'Thế yếu dễ khiến bạn cứng nhắc trong giao tiếp, đặt nặng hiệu suất đến mức tự tạo khoảng cách với người thân.',
      career: 'Rất hợp tài chính, kế toán, kiểm toán, thương mại, bán hàng B2B, bất động sản, sản xuất và điều hành doanh nghiệp.',
      money: 'Càng lớn tuổi càng giữ được tiền tốt nhờ kỷ luật chi tiêu và tư duy tích lũy dài hạn.',
      love: 'Ít nói lời hoa mỹ nhưng sống có trách nhiệm; đôi khi cần mềm lại một nhịp để người thương cảm nhận được sự ấm áp.',
      health: 'Chú ý hô hấp, xương khớp và tình trạng gồng cứng do áp lực tài chính/công việc.',
      brightness: ['Vượng', 'Miếu', 'Vượng', 'Đắc', 'Miếu', 'Hãm', 'Vượng', 'Miếu', 'Vượng', 'Đắc', 'Miếu', 'Hãm']
    },
    'Thiên Đồng': {
      slug: 'thien-dong', role: 'Phúc Vương', hanh: 'Thủy', group: 'Nam Đẩu',
      core: 'Tâm tính nhân hậu, ưa hòa khí, nhạy cảm với bầu không khí xung quanh và giàu sức hồi phục sau khó khăn.',
      bright: 'Thế sáng mang lại duyên lành, dễ gặp người hỗ trợ lúc chuyển giao và khả năng làm dịu những tình huống căng thẳng.',
      dim: 'Thế yếu dễ trì hoãn, ngại va chạm, để cảm xúc chi phối tiến độ khiến cơ hội đẹp trôi qua trong im lặng.',
      career: 'Hợp dịch vụ khách hàng, nhân sự, nghệ thuật, ẩm thực, du lịch, thiết kế, trị liệu hoặc các ngành gắn với trải nghiệm.',
      money: 'Tài lộc đến đều và bền hơn khi môi trường làm việc thoải mái, có niềm vui và cộng sự hợp tính.',
      love: 'Tình cảm cần sự nâng niu, nhẹ nhàng; rất dễ mềm lòng nên cần ranh giới rõ ràng.',
      health: 'Chú ý tiêu hóa, nội tiết, cân bằng đường huyết và thói quen ăn ngủ theo cảm xúc.',
      brightness: ['Vượng', 'Hãm', 'Miếu', 'Đắc', 'Hãm', 'Đắc', 'Hãm', 'Hãm', 'Miếu', 'Hãm', 'Hãm', 'Đắc']
    },
    'Liêm Trinh': {
      slug: 'liem-trinh', role: 'Quan Giữ Pháp', hanh: 'Hỏa', group: 'Bắc Đẩu',
      core: 'Trọng nguyên tắc, tự trọng cao, thẳng tính và có sức hút riêng khiến người khác vừa nể vừa dè.',
      bright: 'Thế sáng tạo nên bản lĩnh làm việc chuẩn chỉnh, dám giữ ranh giới đạo đức và xử lý khủng hoảng quyết đoán.',
      dim: 'Thế yếu dễ biến thành nóng nảy, cực đoan hoặc tự trói mình trong những chuẩn mực quá khắt khe.',
      career: 'Hợp pháp chế, kiểm soát rủi ro, quản trị nhân sự, truyền thông thương hiệu, thiết kế thẩm mỹ hoặc lãnh đạo đội nhóm.',
      money: 'Tiền bạc ổn định khi đi đúng luật chơi, hợp tác có hợp đồng rõ ràng và minh bạch quyền lợi.',
      love: 'Yêu sâu và chung thủy nhưng khá nhạy với sự phản bội hoặc thiếu tôn trọng.',
      health: 'Chú ý nóng trong, tim mạch, huyết áp và căng thẳng nội tâm khi nén giận lâu ngày.',
      brightness: ['Vượng', 'Đắc', 'Vượng', 'Hãm', 'Miếu', 'Hãm', 'Vượng', 'Đắc', 'Vượng', 'Hãm', 'Miếu', 'Hãm']
    },
    'Thiên Phủ': {
      slug: 'thien-phu', role: 'Thủ Khố Đại Thần', hanh: 'Thổ', group: 'Nam Đẩu',
      core: 'Điềm đạm, chắc chắn, giỏi giữ thành quả và biết phân bổ nguồn lực để hệ thống đi đường dài không gãy.',
      bright: 'Thế sáng cho năng lực tích lũy xuất sắc, uy tín dày và khả năng biến nền tảng sẵn có thành tài sản bền.',
      dim: 'Thế yếu dễ an toàn quá mức, chậm chạp trước cơ hội mới hoặc khó dứt bỏ những thứ không còn hiệu quả.',
      career: 'Hợp ngân hàng, tài sản, quản trị vận hành, hành chính cấp cao, chuỗi cung ứng, thương hiệu truyền thống và đầu tư an toàn.',
      money: 'Giỏi giữ tiền hơn mạo hiểm; tài sản lớn lên đều đặn qua từng chu kỳ 3–5 năm.',
      love: 'Đề cao sự ổn định, tin cậy và nếp sống gia đình hài hòa.',
      health: 'Chú ý dạ dày, tiêu hóa và thói quen ít vận động khi làm việc văn phòng kéo dài.',
      brightness: ['Miếu', 'Bình', 'Miếu', 'Bình', 'Vượng', 'Đắc', 'Miếu', 'Đắc', 'Miếu', 'Bình', 'Vượng', 'Đắc']
    },
    'Thái Âm': {
      slug: 'thai-am', role: 'Nguyệt Chủ', hanh: 'Thủy', group: 'Bắc Đẩu',
      core: 'Tinh tế, sâu sắc, giàu trực giác và có gu thẩm mỹ tốt; thường tạo ra giá trị âm thầm nhưng lâu bền.',
      bright: 'Thế sáng (đặc biệt ban đêm) mang lại duyên tài sản, điền trạch thuận lợi và trí tuệ cảm xúc chín muồi.',
      dim: 'Thế yếu dễ suy nghĩ nhiều về đêm, hay giữ nỗi buồn trong lòng và thiếu quyết đoán khi phải đối đầu trực diện.',
      career: 'Hợp tài chính cá nhân, bất động sản, nghệ thuật, nội dung sáng tạo, chăm sóc sức khỏe/làm đẹp và nghiên cứu.',
      money: 'Tiền bạc rất hợp kiểu tích góp từng lớp, đầu tư đất đai/nhà cửa hoặc tài sản tạo dòng tiền ổn định.',
      love: 'Cần sự lắng nghe chân thành và cảm giác an toàn cảm xúc hơn là những cử chỉ phô trương.',
      health: 'Chú ý giấc ngủ, thị lực, nội tiết và tâm trạng dễ chùng xuống khi thiếu nghỉ ngơi.',
      brightness: ['Vượng', 'Đắc', 'Hãm', 'Hãm', 'Hãm', 'Hãm', 'Hãm', 'Đắc', 'Vượng', 'Miếu', 'Miếu', 'Miếu']
    },
    'Tham Lang': {
      slug: 'tham-lang', role: 'Lãng Tử Kỳ Tài', hanh: 'Thủy', group: 'Bắc Đẩu',
      core: 'Đa tài, tò mò vô tận, giao tiếp khéo léo và có sức bật mạnh trong những môi trường năng động, giàu trải nghiệm.',
      bright: 'Thế sáng giúp bạn linh hoạt xoay chuyển giữa nhiều lĩnh vực, đọc tâm lý khách hàng nhanh và dễ bứt phá sau 30 tuổi.',
      dim: 'Thế yếu dễ ham trải nghiệm mới, khó giữ kỷ luật tập trung đủ lâu để biến tài hoa thành kết quả thực tế.',
      career: 'Rất hợp marketing, bán hàng, giải trí, thương hiệu, truyền thông xã hội, F&B, ngoại giao và khởi nghiệp linh hoạt.',
      money: 'Tiền đến từ mạng lưới quan hệ, sự nhạy bén xu hướng và khả năng thương lượng.',
      love: 'Sức hút lớn nên dễ có nhiều duyên; hạnh phúc bền khi bạn biết chọn lọc và đầu tư chiều sâu.',
      health: 'Chú ý gan mật, nhịp sinh hoạt thất thường và cân bằng giữa công việc – vui chơi.',
      brightness: ['Hãm', 'Miếu', 'Đắc', 'Hãm', 'Vượng', 'Hãm', 'Hãm', 'Miếu', 'Đắc', 'Hãm', 'Vượng', 'Hãm']
    },
    'Cự Môn': {
      slug: 'cu-mon', role: 'Ngự Sử Đại Phu', hanh: 'Thủy', group: 'Bắc Đẩu',
      core: 'Phản biện sắc sảo, hay đặt câu hỏi đến tận gốc vấn đề và có khả năng bóc tách sự thật ẩn sau bề mặt.',
      bright: 'Thế sáng biến lời nói, lập luận và nghiên cứu thành vũ khí đắc lực tạo dựng danh tiếng và thu nhập.',
      dim: 'Thế yếu dễ vướng hiểu lầm thị phi, nói thẳng quá làm mất lòng người khác hoặc tự nghi ngờ quá mức.',
      career: 'Hợp luật, tư vấn, báo chí, nghiên cứu thị trường, bán hàng kỹ thuật, đào tạo, nội dung phân tích và ngoại giao.',
      money: 'Tiền bạc đi cùng chuyên môn sâu, khả năng thuyết phục và uy tín lời nói.',
      love: 'Cần học cách góp ý nhẹ nhàng hơn; tránh tranh luận thắng thua với người mình thương.',
      health: 'Chú ý cổ họng, tiêu hóa và căng thẳng do suy nghĩ phân tích liên tục.',
      brightness: ['Vượng', 'Hãm', 'Vượng', 'Miếu', 'Hãm', 'Hãm', 'Vượng', 'Hãm', 'Đắc', 'Miếu', 'Hãm', 'Đắc']
    },
    'Thiên Tướng': {
      slug: 'thien-tuong', role: 'Tể Tướng', hanh: 'Thủy', group: 'Nam Đẩu',
      core: 'Trọng nghĩa khí, chu đáo, công bằng và có khả năng đứng giữa kết nối các bên khác nhau một cách khéo léo.',
      bright: 'Thế sáng giúp bạn luôn được tin tưởng giao giữ vai trò nòng cốt, trợ tá đắc lực và xây dựng uy tín lâu dài.',
      dim: 'Thế yếu dễ cả nể, chịu thiệt vì gánh thay việc người khác hoặc chần chừ khi cần đứng hẳn về một phía.',
      career: 'Hợp quản lý dự án, nhân sự, vận hành, chăm sóc khách hàng VIP, thư ký/trợ lý điều hành, ngoại giao và dịch vụ.',
      money: 'Tài lộc bền khi làm cùng đối tác uy tín, có hệ thống rõ ràng và tránh đứng tên vay mượn hộ.',
      love: 'Tận tâm, chu đáo; cần học cách nói "không" đúng lúc để mối quan hệ luôn cân bằng.',
      health: 'Chú ý vùng đầu mặt, tiêu hóa và thói quen nhịn căng thẳng để giữ hòa khí.',
      brightness: ['Vượng', 'Đắc', 'Miếu', 'Hãm', 'Vượng', 'Đắc', 'Vượng', 'Đắc', 'Miếu', 'Hãm', 'Vượng', 'Đắc']
    },
    'Thiên Lương': {
      slug: 'thien-luong', role: 'Thái Phó', hanh: 'Mộc', group: 'Nam Đẩu',
      core: 'Chính trực, điềm tĩnh, thích bảo vệ và chỉ dẫn người khác; thường giữ vai trò điểm tựa đạo lý trong tập thể.',
      bright: 'Thế sáng mang lại khả năng hóa giải sóng gió, quý nhân che chở và sự tôn trọng bền vững càng về hậu vận.',
      dim: 'Thế yếu dễ giáo điều, hay lo xa cho người khác hoặc tự ép mình sống theo chuẩn mực quá nặng.',
      career: 'Hợp giáo dục, y tế, tư vấn, kiểm toán, phúc lợi xã hội, nghiên cứu, quản lý chất lượng và truyền nghề.',
      money: 'Không hợp đánh quả lớn; tài lộc tích lũy bền nhờ uy tín chuyên môn và tính minh bạch.',
      love: 'Chung thủy, biết chăm lo; cần tránh đóng vai "người thầy" quá nhiều trong chuyện tình cảm.',
      health: 'Chú ý dạ dày, xương khớp và cần vận động nhẹ ngoài trời đều đặn.',
      brightness: ['Vượng', 'Đắc', 'Vượng', 'Vượng', 'Miếu', 'Hãm', 'Miếu', 'Đắc', 'Vượng', 'Hãm', 'Miếu', 'Hãm']
    },
    'Thất Sát': {
      slug: 'that-sat', role: 'Đại Tướng Quân', hanh: 'Kim', group: 'Nam Đẩu',
      core: 'Quyết liệt, độc lập, chịu áp lực cực tốt và dám chọn đường khó để tự khẳng định bản lĩnh riêng.',
      bright: 'Thế sáng giúp bạn bứt phá mạnh trong môi trường cạnh tranh cao, tạo bước ngoặt rõ rệt bằng hành động thực tế.',
      dim: 'Thế yếu dễ nóng vội, cứng rắn quá mức hoặc tự cô lập vì tin rằng chỉ có mình mới làm được.',
      career: 'Hợp kinh doanh, khởi nghiệp, bán hàng mục tiêu cao, kỹ thuật, quân/công an, thể thao, logistics và tái cấu trúc.',
      money: 'Tiền bạc thường có nhịp lên xuống rõ; giàu bền khi biết chốt lời và lập quỹ dự phòng kỷ luật.',
      love: 'Yêu mãnh liệt nhưng ghét sự trói buộc vô lý; cần người bạn đời thẳng thắn và bản lĩnh.',
      health: 'Chú ý va chạm, hô hấp, căng thẳng thần kinh và học cách thả lỏng thật sự.',
      brightness: ['Miếu', 'Đắc', 'Miếu', 'Hãm', 'Hãm', 'Vượng', 'Miếu', 'Đắc', 'Miếu', 'Hãm', 'Hãm', 'Vượng']
    },
    'Phá Quân': {
      slug: 'pha-quan', role: 'Tiên Phong Phá Trận', hanh: 'Thủy', group: 'Bắc Đẩu',
      core: 'Tinh thần tiên phong, dám đập cũ xây mới và không chịu giậm chân tại chỗ trong những khuôn mẫu lỗi thời.',
      bright: 'Thế sáng tạo nên sức đột phá lớn: dám làm điều người khác còn do dự và gặt hái thành quả khi đi trước làn sóng.',
      dim: 'Thế yếu dễ thay đổi đột ngột, tiêu hao lực và tiền bạc khi phá bỏ cái cũ mà chưa kịp chuẩn bị nền mới.',
      career: 'Hợp sáng tạo sản phẩm mới, chuyển đổi số, tái thiết doanh nghiệp, marketing tăng trưởng, xây dựng và khởi nghiệp.',
      money: 'Tài vận biến động theo chu kỳ — càng biết quản trị rủi ro và chia nhỏ vốn thì hậu vận càng rực rỡ.',
      love: 'Thích cảm xúc chân thật, nồng nhiệt; cần cùng nhau làm mới cuộc sống để tránh nhàm chán.',
      health: 'Chú ý thận, khớp gối, giấc ngủ và hồi phục thể lực sau những đợt chạy nước rút.',
      brightness: ['Miếu', 'Vượng', 'Hãm', 'Hãm', 'Đắc', 'Hãm', 'Miếu', 'Vượng', 'Hãm', 'Hãm', 'Đắc', 'Hãm']
    },
    'Vô Chính Diệu': {
      slug: 'vo-chinh-dieu', role: 'Ẩn Sĩ', hanh: 'Không', group: 'Đắc Cách Riêng',
      core: 'Mệnh không có chính tinh cố định nên rất nhạy bén, mềm dẻo, dễ soi chiếu và hấp thu ưu điểm từ môi trường xung quanh.',
      bright: 'Khi được đối cung và tam phương sáng trợ, bạn thích ứng cực giỏi ở mọi hoàn cảnh và tỏa sáng mạnh qua việc chọn đúng người đồng hành.',
      dim: 'Khi thiếu điểm tựa rõ, bạn dễ bị cuốn theo kỳ vọng của người khác hoặc thay đổi mục tiêu theo từng giai đoạn.',
      career: 'Rất hợp nghề đòi hỏi kết nối, điều phối, cố vấn, đa nhiệm, sáng tạo nội dung, quản lý cộng đồng hoặc thương mại linh hoạt.',
      money: 'Tiền bạc tốt nhất khi đi cùng hệ sinh thái hoặc người dẫn dắt giỏi, biết mượn đòn bẩy đúng chỗ.',
      love: 'Cần một người rõ ràng, vững vàng để cùng nhau giữ nhịp dài lâu.',
      health: 'Chú ý sức bền và tránh ôm đồm năng lượng tiêu cực từ môi trường xung quanh.',
      brightness: ['Bình', 'Bình', 'Bình', 'Bình', 'Bình', 'Bình', 'Bình', 'Bình', 'Bình', 'Bình', 'Bình', 'Bình']
    }
  };

  // Chuyển đổi Dương lịch -> Âm lịch Việt Nam (giản lược chính xác dựa trên công thức Hồ Ngọc Đức)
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

  // An vị trí 14 chính tinh theo Tử Vi chuẩn
  function placeStars(menhIdx, cucVal, lDay) {
    // Vị trí sao Tử Vi
    let tuVi;
    const r = lDay % cucVal;
    const q = Math.ceil(lDay / cucVal);
    if (r === 0) {
      tuVi = (2 + q - 1) % 12;
    } else {
      const x = cucVal - r;
      const base = (2 + q - 1) % 12;
      tuVi = (x % 2 === 1) ? (base - x + 12) % 12 : (base + x) % 12;
    }
    const thienPhu = (4 - tuVi + 12) % 12; // đối xứng qua trục Dần - Thân

    const houses = Array.from({ length: 12 }, () => []);
    const add = (name, idx) => houses[(idx + 12) % 12].push(name);

    // Chòm Tử Vi (đi nghịch)
    add('Tử Vi', tuVi);
    add('Thiên Cơ', tuVi - 1);
    add('Thái Dương', tuVi - 3);
    add('Vũ Khúc', tuVi - 4);
    add('Thiên Đồng', tuVi - 5);
    add('Liêm Trinh', tuVi - 8);

    // Chòm Thiên Phủ (đi thuận)
    add('Thiên Phủ', thienPhu);
    add('Thái Âm', thienPhu + 1);
    add('Tham Lang', thienPhu + 2);
    add('Cự Môn', thienPhu + 3);
    add('Thiên Tướng', thienPhu + 4);
    add('Thiên Lương', thienPhu + 5);
    add('Thất Sát', thienPhu + 6);
    add('Phá Quân', thienPhu + 10);

    return houses;
  }

  function napAmOf(year) {
    const idx60 = ((year - 4) % 60 + 60) % 60;
    return NAP_AM[Math.floor(idx60 / 2)];
  }

  function brightLabel(starName, chiIdx) {
    const st = STARS[starName] || STARS['Vô Chính Diệu'];
    return st.brightness[chiIdx] || 'Bình';
  }

  function describeStars(starList, chiIdx, roleContext) {
    if (!starList.length) {
      const opp = STARS['Vô Chính Diệu'];
      return {
        names: 'Vô Chính Diệu',
        main: 'Vô Chính Diệu',
        bright: 'Linh hoạt',
        text: `${opp.core} Ở ${roleContext}, bạn nên mượn lực từ đối cung và môi trường xung quanh thay vì tự gồng một mình.`
      };
    }
    const primary = starList[0];
    const st = STARS[primary];
    const br = brightLabel(primary, chiIdx);
    const isBright = ['Miếu', 'Vượng', 'Đắc'].includes(br);
    const tone = isBright ? st.bright : st.dim;
    const extra = starList.length > 1
      ? ` Đi kèm ${starList.slice(1).map(s => `${s} (${brightLabel(s, chiIdx)})`).join(', ')} tạo thêm lớp sắc thái bổ trợ.`
      : '';
    return {
      names: starList.map(s => `${s} (${brightLabel(s, chiIdx)})`).join(' · '),
      main: primary,
      bright: br,
      text: `${st.core} ${tone}${extra}`
    };
  }

  /* ==================== V3 ENGINE: PHỤ TINH, TUẦN/TRIỆT, TRƯỜNG SINH, ĐIỂM CUNG, MA TRẬN 8 NĂM, 12 THÁNG ==================== */
  const CAT_TINH = ['Tả Phù','Hữu Bật','Văn Xương','Văn Khúc','Thiên Khôi','Thiên Việt','Lộc Tồn','Thiên Mã','Hồng Loan','Thiên Hỷ','Đào Hoa'];
  const SAT_TINH = ['Kình Dương','Đà La','Hỏa Tinh','Linh Tinh','Địa Không','Địa Kiếp','Thiên Hình','Thiên Riêu','Cô Thần','Quả Tú'];

  const STAR_BLADE = {
    'Tử Vi': {
      edge: 'làm chủ cuộc chơi và giữ trục định hướng cho cả tập thể',
      trap: 'tự gánh hết việc rồi bực vì người khác không đạt chuẩn của mình',
      money: 'uy tín điều phối, quản trị nguồn lực và vị thế trung tâm',
      work: 'quản lý tổng hợp, điều hành, xây dựng thương hiệu, cố vấn chiến lược',
      love: 'bạn cần người tôn trọng tự trọng và hiểu gánh nặng bạn mang, không cần người chỉ biết khen'
    },
    'Thiên Cơ': {
      edge: 'nhìn trước 2–3 bước, xoay bài nhanh và giải mã vấn đề bằng đầu óc',
      trap: 'nghĩ quá nhiều đến mức tự làm lỡ thời cơ ngay trước mắt',
      money: 'chất xám, tư duy hệ thống, tối ưu quy trình và phân tích',
      work: 'chiến lược, marketing, sản phẩm, công nghệ, tư vấn, vận hành',
      love: 'bạn dễ yêu bằng sự đồng điệu trí tuệ và dễ chán khi nói chuyện không tới tầng sâu'
    },
    'Thái Dương': {
      edge: 'lan tỏa, mở cửa quan hệ và tạo động lực cho người xung quanh',
      trap: 'lo cho thiên hạ quá sớm trong khi nguồn lực riêng của mình chưa kịp tích',
      money: 'tầm ảnh hưởng, truyền thông, bán hàng bằng uy tín và đối ngoại',
      work: 'truyền thông, lãnh đạo nhóm, giáo dục, thương mại, đối ngoại',
      love: 'bạn rộng rãi khi thương nhưng rất dễ tự ái khi công sức không được ghi nhận'
    },
    'Vũ Khúc': {
      edge: 'quyết đoán, nói ít làm thật, trọng số liệu và kết quả cầm tay',
      trap: 'cứng quá ở chuyện tình cảm, dễ biến sự chăm lo thành áp lực chuẩn mực',
      money: 'năng lực tạo dòng tiền trực tiếp, quản trị tài chính và kỷ luật vốn',
      work: 'tài chính, kinh doanh, thương mại, kỹ thuật chuẩn xác, điều hành doanh thu',
      love: 'bạn thương bằng hành động và trách nhiệm cụ thể chứ không giỏi nói lời hoa mỹ'
    },
    'Thiên Đồng': {
      edge: 'dễ thích nghi, giàu cảm nhận và khéo làm dịu bầu không khí căng thẳng',
      trap: 'trì hoãn quyết định khó, dễ chiều theo cảm xúc nhất thời',
      money: 'dịch vụ trải nghiệm, cộng đồng, sáng tạo và khả năng xoay chuyển linh hoạt',
      work: 'dịch vụ, nội dung, trải nghiệm khách hàng, nghệ thuật, nhân sự',
      love: 'bạn cần cảm giác an toàn và dịu dàng; càng bị thúc ép bạn càng thu mình'
    },
    'Liêm Trinh': {
      edge: 'tự trọng cao, nguyên tắc sắc và chịu áp lực tốt khi đã chọn đúng mục tiêu',
      trap: 'dồn nén cảm xúc đến mức bùng nổ một lần làm gãy luôn quan hệ',
      money: 'kỷ luật nghề nghiệp, kiểm soát rủi ro, quản lý đội ngũ và chuẩn mực chất lượng',
      work: 'pháp chế, quản trị, kiểm soát chất lượng, kinh doanh có kỷ luật, nghệ thuật cá tính',
      love: 'bạn yêu sâu và nhớ lâu; ranh giới bị bước qua là bạn rút lại lòng tin rất dứt khoát'
    },
    'Thiên Phủ': {
      edge: 'giữ nền chắc, biết tích lũy, nhìn rủi ro tốt và ít khi đánh bạc liều',
      trap: 'giữ an toàn quá kỹ khiến mình bỏ qua những khúc bứt tốc đáng giá',
      money: 'quản lý tài sản, giữ tiền, tích sản và nguồn thu ổn định dài hạn',
      work: 'quản trị tài sản, vận hành, tài chính, bất động sản, hậu cần, thương hiệu bền',
      love: 'bạn là chỗ dựa vững chãi nhưng thường ít nói ra phần bất an của chính mình'
    },
    'Thái Âm': {
      edge: 'tinh tế, nhớ chi tiết, giỏi nuôi dưỡng và nhạy bén với giá trị ngầm',
      trap: 'giữ chuyện trong lòng quá lâu rồi tự suy diễn thành vết thương lớn',
      money: 'tích lũy âm thầm, tài sản nền, dịch vụ tinh tế và trực giác thị trường',
      work: 'thiết kế, tài chính cá nhân, bất động sản, nội dung tinh tế, chăm sóc khách hàng',
      love: 'bạn cần người tinh ý đọc được khoảng lặng; càng thô ráp bạn càng khép cửa'
    },
    'Tham Lang': {
      edge: 'đa tài, nhạy xu hướng, khéo giao tiếp và giỏi biến đam mê thành sức hút',
      trap: 'ôm quá nhiều hướng cùng lúc nên dễ tản lực, có khởi đầu rực mà khó chốt sâu',
      money: 'quan hệ, xu hướng mới, kinh doanh linh hoạt và năng lực bán hàng tự nhiên',
      work: 'sáng tạo, marketing, bán hàng, giải trí, thương mại, mở thị trường mới',
      love: 'bạn dễ thu hút nhưng chỉ thực sự ở lại với người vừa có chiều sâu vừa cho bạn khoảng thở'
    },
    'Cự Môn': {
      edge: 'soi bản chất sắc bén, phản biện trúng điểm mù và thuyết phục bằng lập luận',
      trap: 'nói đúng nhưng nói sắc quá khiến người nghe phòng thủ thay vì tiếp thu',
      money: 'ngôn từ, đàm phán, phân tích, nghiên cứu và xử lý ca khó',
      work: 'truyền thông, tư vấn, luật, bán hàng tư vấn, đào tạo, phân tích dữ liệu',
      love: 'bạn sợ bị hiểu lầm nhưng đôi khi chính lời nói lạnh khi giận lại đẩy người thương ra xa'
    },
    'Thiên Tướng': {
      edge: 'đáng tin, công tâm, giữ chữ tín và giỏi kết nối giữa các bên đối lập',
      trap: 'dễ mềm lòng gánh hộ việc không thuộc trách nhiệm của mình',
      money: 'quan hệ đối tác, uy tín lâu năm và vai trò điều phối tin cậy',
      work: 'đối tác, nhân sự, quản lý dự án, dịch vụ cao cấp, trợ lý chiến lược',
      love: 'bạn chu toàn và thích chăm sóc, nhưng cần ranh giới rõ để không thấy mình cho đi một chiều'
    },
    'Thiên Lương': {
      edge: 'giữ nguyên tắc, sống có nghĩa, giỏi dạy dỗ và bình tĩnh giữa khủng hoảng',
      trap: 'hay đứng vai người bảo bọc nên dễ thấy cô đơn khi không ai hiểu phần mệt của mình',
      money: 'uy tín chuyên môn, kinh nghiệm tích lũy và nguồn thu bền theo tuổi nghề',
      work: 'đào tạo, cố vấn, y tế, quản lý chất lượng, dịch vụ tin cậy, cộng đồng',
      love: 'bạn thương theo kiểu lo xa và che chở; cần học cách chia sẻ phần yếu mềm của chính mình'
    },
    'Thất Sát': {
      edge: 'bản lĩnh, dám dấn thân, cắt bỏ dứt khoát và cực mạnh trong tình huống khó',
      trap: 'độc lập quá mức thành tự cô lập, dễ đốt sức nhanh khi thiếu nhịp nghỉ',
      money: 'bứt phá ở thị trường khó, tự gây dựng và thắng bằng tốc độ hành động',
      work: 'mở mới, kinh doanh thực chiến, lãnh đạo tuyến đầu, vận hành áp lực cao',
      love: 'bạn không hợp kiểu yêu dây dưa; rõ ràng, thẳng thắn và tôn trọng không gian mới đi xa được'
    },
    'Phá Quân': {
      edge: 'tư duy phá cũ dựng mới, gan lì và không ngại xông vào vùng chưa ai làm',
      trap: 'dễ phá nhịp khi mọi thứ đang ổn định chỉ vì thấy chán hoặc muốn làm lại từ đầu',
      money: 'cải tổ, dự án đột phá, đi trước xu hướng và chu kỳ biến động',
      work: 'khởi nghiệp, đổi mới sản phẩm, sáng tạo, tái cấu trúc, kinh doanh mới',
      love: 'bạn yêu mãnh liệt nhưng ghét gò bó; cần người hiểu nhịp tiến – lùi khác thường của bạn'
    },
    'Vô Chính Diệu': {
      edge: 'linh hoạt, hấp thu tinh hoa từ đối cung và biến hình rất giỏi theo môi trường',
      trap: 'chưa đứng vững bản sắc riêng thì dễ bị môi trường và người xung quanh kéo lệch hướng',
      money: 'mượn lực đúng người, đúng nền tảng và làm tốt trong hệ sinh thái có sẵn',
      work: 'phối hợp chiến lược, đa ngành, điều phối, làm trong môi trường chất lượng cao',
      love: 'bạn phản chiếu rất rõ người đi cạnh; chọn đúng bạn đời là đổi cả nhịp sống'
    }
  };

  const TU_HOA_MEANING = {
    'Hóa Lộc': { label: 'Lộc', role: 'Cửa mở cơ hội & duyên thuận', color: '#2f6a4f' },
    'Hóa Quyền': { label: 'Quyền', role: 'Nơi muốn nắm lái & khẳng định vị thế', color: '#8a5a18' },
    'Hóa Khoa': { label: 'Khoa', role: 'Uy tín, quý nhân & nút giải cứu', color: '#3b5c82' },
    'Hóa Kỵ': { label: 'Kỵ', role: 'Nút thắt day dứt & điểm dễ vấp', color: '#913524' }
  };

  const TRUONG_SINH_NAMES = ['Trường Sinh','Mộc Dục','Quan Đới','Lâm Quan','Đế Vượng','Suy','Bệnh','Tử','Mộ','Tuyệt','Thai','Dưỡng'];

  function addAux(aux, idx, star) {
    const i = ((idx % 12) + 12) % 12;
    if (!aux[i].includes(star)) aux[i].push(star);
  }

  function placeSecondaryStars(canYear, chiYear, lunarMonth, hourChi, isThuan, cucVal) {
    const aux = Array.from({ length: 12 }, () => []);

    // Tả Phù (từ Thìn = 4 thuận theo tháng), Hữu Bật (từ Tuất = 10 nghịch theo tháng)
    addAux(aux, 4 + (lunarMonth - 1), 'Tả Phù');
    addAux(aux, 10 - (lunarMonth - 1), 'Hữu Bật');

    // Văn Xương (từ Tuất = 10 nghịch theo giờ), Văn Khúc (từ Thìn = 4 thuận theo giờ)
    addAux(aux, 10 - hourChi, 'Văn Xương');
    addAux(aux, 4 + hourChi, 'Văn Khúc');

    // Thiên Khôi & Thiên Việt theo Can năm (0:Giáp..9:Quý)
    // Lưu ý: CAN trong file gốc bắt đầu từ Canh=0 -> chuyển về Giáp=0
    const canGiap = canYear;
    const KHOI_MAP = [1, 0, 11, 11, 1, 0, 6, 6, 3, 3]; // Sửu, Tý, Hợi, Hợi, Sửu, Tý, Sửu, Ngọ, Mão, Mão
    const VIET_MAP = [7, 8, 9, 9, 7, 8, 2, 2, 5, 5];   // Mùi, Thân, Dậu, Dậu, Mùi, Thân, Mùi, Dần, Tỵ, Tỵ
    addAux(aux, KHOI_MAP[canGiap], 'Thiên Khôi');
    addAux(aux, VIET_MAP[canGiap], 'Thiên Việt');

    // Lộc Tồn, Kình Dương, Đà La theo Can năm (Giáp=0..Quý=9)
    const LOC_MAP = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0]; // Dần, Mão, Tỵ, Ngọ, Tỵ, Ngọ, Thân, Dậu, Hợi, Tý
    const locIdx = LOC_MAP[canGiap];
    addAux(aux, locIdx, 'Lộc Tồn');
    addAux(aux, locIdx + 1, 'Kình Dương');
    addAux(aux, locIdx - 1, 'Đà La');

    // Địa Không (từ Hợi = 11 nghịch theo giờ), Địa Kiếp (từ Hợi = 11 thuận theo giờ)
    addAux(aux, 11 - hourChi, 'Địa Không');
    addAux(aux, 11 + hourChi, 'Địa Kiếp');

    // Hỏa Tinh & Linh Tinh theo Chi năm tam hợp + giờ sinh (Nam Phái)
    // CHI gốc: Tý=0, Sửu=1, Dần=2, Mão=3, Thìn=4, Tỵ=5, Ngọ=6, Mùi=7, Thân=8, Dậu=9, Tuất=10, Hợi=11
    let hoaBase = 2, linhBase = 3;
    if ([2, 6, 10].includes(chiYear)) { hoaBase = 1; linhBase = 3; }       // Dần Ngọ Tuất: Sửu, Mão
    else if ([8, 0, 4].includes(chiYear)) { hoaBase = 2; linhBase = 10; }  // Thân Tý Thìn: Dần, Tuất
    else if ([5, 9, 1].includes(chiYear)) { hoaBase = 3; linhBase = 10; }  // Tỵ Dậu Sửu: Mão, Tuất
    else { hoaBase = 2; linhBase = 10; }                                   // Hợi Mão Mùi: Dần, Tuất (Tân Biên tr.11)
    addAux(aux, hoaBase + (isThuan ? hourChi : -hourChi), 'Hỏa Tinh');
    addAux(aux, linhBase + (isThuan ? -hourChi : hourChi), 'Linh Tinh');

    // Thiên Mã, Đào Hoa theo Chi năm tam hợp
    let maIdx = 2, daoHoaIdx = 9;
    if ([2, 6, 10].includes(chiYear)) { maIdx = 8; daoHoaIdx = 3; }        // Dần Ngọ Tuất -> Mã Thân, Đào Mão
    else if ([8, 0, 4].includes(chiYear)) { maIdx = 2; daoHoaIdx = 9; }    // Thân Tý Thìn -> Mã Dần, Đào Dậu
    else if ([5, 9, 1].includes(chiYear)) { maIdx = 11; daoHoaIdx = 6; }   // Tỵ Dậu Sửu -> Mã Hợi, Đào Ngọ
    else { maIdx = 5; daoHoaIdx = 0; }                                     // Hợi Mão Mùi -> Mã Tỵ, Đào Tý
    addAux(aux, maIdx, 'Thiên Mã');
    addAux(aux, daoHoaIdx, 'Đào Hoa');

    // Hồng Loan (từ Mão = 3 nghịch theo Chi năm), Thiên Hỷ đối cung Hồng Loan
    const hongIdx = (3 - chiYear + 12) % 12;
    addAux(aux, hongIdx, 'Hồng Loan');
    addAux(aux, hongIdx + 6, 'Thiên Hỷ');

    // Cô Thần, Quả Tú theo mùa Chi năm
    if ([11, 0, 1].includes(chiYear)) { addAux(aux, 2, 'Cô Thần'); addAux(aux, 10, 'Quả Tú'); }
    else if ([2, 3, 4].includes(chiYear)) { addAux(aux, 5, 'Cô Thần'); addAux(aux, 1, 'Quả Tú'); }
    else if ([5, 6, 7].includes(chiYear)) { addAux(aux, 8, 'Cô Thần'); addAux(aux, 4, 'Quả Tú'); }
    else { addAux(aux, 11, 'Cô Thần'); addAux(aux, 7, 'Quả Tú'); }

    // Thiên Hình (từ Dậu = 9 thuận theo tháng), Thiên Riêu (từ Sửu = 1 thuận theo tháng)
    addAux(aux, 9 + (lunarMonth - 1), 'Thiên Hình');
    addAux(aux, 1 + (lunarMonth - 1), 'Thiên Riêu');

    // Tuần Trung Không Vong: dựa vào đầu tuần Giáp của Can/Chi năm
    const startChiOfTuan = (chiYear - canGiap + 12) % 12;
    const tuanPair = [(startChiOfTuan + 10) % 12, (startChiOfTuan + 11) % 12];

    // Triệt Lộ Không Vong theo Can năm (Giáp=0..Quý=9)
    const TRIET_MAP = [[8,9],[6,7],[4,5],[2,3],[0,1],[8,9],[6,7],[4,5],[2,3],[0,1]];
    const trietPair = TRIET_MAP[canGiap];

    // Vòng Trường Sinh theo Cục (Thủy 2/Thổ 5 -> Thân=8; Mộc 3 -> Hợi=11; Kim 4 -> Tỵ=5; Hỏa 6 -> Dần=2)
    let tsStart = 8;
    if (cucVal === 3) tsStart = 11;
    else if (cucVal === 4) tsStart = 5;
    else if (cucVal === 6) tsStart = 2;
    const truongSinh = {};
    for (let i = 0; i < 12; i++) {
      const idx = (tsStart + (isThuan ? i : -i) + 24) % 12;
      truongSinh[idx] = TRUONG_SINH_NAMES[i];
    }

    return { aux, tuanPair, trietPair, truongSinh, locIdx, maIdx };
  }

  function scoreLabel(s) {
    if (s >= 78) return { text: 'Đắc lực', cls: 'tkd-sc-hi' };
    if (s >= 64) return { text: 'Thuận thế', cls: 'tkd-sc-good' };
    if (s >= 48) return { text: 'Cân bằng', cls: 'tkd-sc-mid' };
    if (s >= 35) return { text: 'Cần giữ', cls: 'tkd-sc-warn' };
    return { text: 'Sóng gió', cls: 'tkd-sc-low' };
  }

  function esc(str) {
    return String(str || '').replace(/[&<>"]/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c]));
  }

  
  /* ==================== V4 ENGINE: VÒNG THÁI TUẾ, ĐỐI TINH, CÁCH CỤC & LƯU NIÊN ĐỘNG ==================== */
  const THAI_TUE_12 = [
    'Thái Tuế', 'Thiếu Dương', 'Tang Môn', 'Thiếu Âm',
    'Quan Phù', 'Tử Phù', 'Tuế Phá', 'Long Đức',
    'Bạch Hổ', 'Phúc Đức', 'Điếu Khách', 'Trực Phù'
  ];

  const THAI_TUE_GROUP = {
    'Thái Tuế': { grp: 'Tuế – Phù – Hổ', note: 'nguyên tắc, chính danh, trọng đúng sai và hay tự gánh trách nhiệm' },
    'Quan Phù': { grp: 'Tuế – Phù – Hổ', note: 'nguyên tắc, chính danh, trọng đúng sai và hay tự gánh trách nhiệm' },
    'Bạch Hổ': { grp: 'Tuế – Phù – Hổ', note: 'nguyên tắc, chính danh, trọng đúng sai và hay tự gánh trách nhiệm' },
    'Tuế Phá': { grp: 'Phá – Tang – Điếu', note: 'hay trăn trở, không chấp nhận lối cũ, trưởng thành qua va chạm và đổi thay' },
    'Tang Môn': { grp: 'Phá – Tang – Điếu', note: 'hay trăn trở, không chấp nhận lối cũ, trưởng thành qua va chạm và đổi thay' },
    'Điếu Khách': { grp: 'Phá – Tang – Điếu', note: 'hay trăn trở, không chấp nhận lối cũ, trưởng thành qua va chạm và đổi thay' },
    'Thiếu Dương': { grp: 'Dương – Tử – Phúc', note: 'nhanh nhạy, khôn ngoan, hay tính đường dài nhưng dễ hao tâm lực' },
    'Tử Phù': { grp: 'Dương – Tử – Phúc', note: 'nhanh nhạy, khôn ngoan, hay tính đường dài nhưng dễ hao tâm lực' },
    'Phúc Đức': { grp: 'Dương – Tử – Phúc', note: 'nhanh nhạy, khôn ngoan, hay tính đường dài nhưng dễ hao tâm lực' },
    'Thiếu Âm': { grp: 'Âm – Long – Trực', note: 'mềm mỏng, nhường nhịn, tích đức bền nhưng đôi khi chịu thiệt trước mắt' },
    'Long Đức': { grp: 'Âm – Long – Trực', note: 'mềm mỏng, nhường nhịn, tích đức bền nhưng đôi khi chịu thiệt trước mắt' },
    'Trực Phù': { grp: 'Âm – Long – Trực', note: 'mềm mỏng, nhường nhịn, tích đức bền nhưng đôi khi chịu thiệt trước mắt' }
  };

  // Trạng thái Sinh / Vượng / Bại / Tuyệt địa theo hành Bản Mệnh & chi cung Mệnh (Tân Biên)
  function menhDiaState(banMenhHanh, chiIdx) {
    const T = {
      'Kim':  { sinh: [5], vượng: [8, 9], bại: [0], tuyệt: [2] },
      'Mộc':  { sinh: [11], vượng: [2, 3], bại: [6], tuyệt: [8] },
      'Thủy': { sinh: [8], vượng: [11, 0], bại: [3], tuyệt: [5] },
      'Hỏa':  { sinh: [2], vượng: [5, 6], bại: [9], tuyệt: [11] },
      'Thổ':  { sinh: [8], vượng: [1, 4, 7, 10], bại: [3], tuyệt: [5] }
    };
    const m = T[banMenhHanh] || T['Thổ'];
    if (m.sinh.includes(chiIdx)) return 'Sinh địa (nền nảy nở, có sức hồi phục)';
    if (m.vượng.includes(chiIdx)) return 'Vượng địa (đắc thế, dễ phát huy năng lực)';
    if (m.bại.includes(chiIdx)) return 'Bại địa (nhiều biến động cảm xúc, cần kỷ luật giữ nhịp)';
    if (m.tuyệt.includes(chiIdx)) return 'Tuyệt địa (dễ rơi vào cảnh đổi hướng mạnh, hợp tự lập)';
    return 'Bình địa (ổn định vừa phải)';
  }

  // Tam phương tứ chính indices của cung idx
  function tamPhuongTuChinh(idx) {
    return [idx, (idx + 4) % 12, (idx + 8) % 12, (idx + 6) % 12];
  }

  // Lưu Niên động theo năm xem (Can/Chi năm xem)
  function computeLuuNienStars(canTarget, chiTarget) {
    const LOC_MAP = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0];
    const KHOI_MAP = [1, 0, 11, 11, 1, 0, 6, 6, 3, 3];
    const VIET_MAP = [7, 8, 9, 9, 7, 8, 2, 2, 5, 5];
    const locIdx = LOC_MAP[((canTarget % 10) + 10) % 10];
    let maIdx = 2;
    if ([2, 6, 10].includes(chiTarget)) maIdx = 8;
    else if ([8, 0, 4].includes(chiTarget)) maIdx = 2;
    else if ([5, 9, 1].includes(chiTarget)) maIdx = 11;
    else maIdx = 5;

    const map = {};
    const add = (idx, name) => {
      const i = ((idx % 12) + 12) % 12;
      if (!map[i]) map[i] = [];
      map[i].push(name);
    };
    add(chiTarget, 'Lưu Thái Tuế');
    add(chiTarget + 2, 'Lưu Tang Môn');
    add(chiTarget + 8, 'Lưu Bạch Hổ');
    add(6 - chiTarget, 'Lưu Thiên Khốc');
    add(6 + chiTarget, 'Lưu Thiên Hư');
    add(locIdx, 'Lưu Lộc Tồn');
    add(locIdx + 1, 'Lưu Kình Dương');
    add(locIdx - 1, 'Lưu Đà La');
    add(maIdx, 'Lưu Thiên Mã');
    add(KHOI_MAP[canTarget], 'Lưu Thiên Khôi');
    add(VIET_MAP[canTarget], 'Lưu Thiên Việt');
    return { map, locIdx, maIdx };
  }

  // Nhận diện Cách cục & Tinh hệ hợp nhất (Tân Biên + Trung Châu)
  /* detectPatterns patched */ function detectPatterns(cungInfo, houses, aux, tuanPair, trietPair, thYear, thTarget) {
    const menh = cungInfo['Mệnh'];
    const phumau = cungInfo['Phụ Mẫu'];
    const dien = cungInfo['Điền Trạch'];
    const mIdx = menh.idx;
    const tptc = tamPhuongTuChinh(mIdx);

    // Tá tinh an cung: khi Mệnh VCD, mượn toàn bộ chính tinh & phụ tinh đối cung
    const effMainSet = new Set();
    const effAuxSet = new Set();
    tptc.forEach(idx => {
      const st = houses[idx];
      if (st.length) st.forEach(s => effMainSet.add(s));
      else houses[(idx + 6) % 12].forEach(s => effMainSet.add(s));
      aux[idx].forEach(s => effAuxSet.add(s));
    });
    const mDirect = new Set(menh.stars);
    const mBorrow = menh.stars.length ? new Set(menh.stars) : new Set(houses[(mIdx + 6) % 12]);
    const mAux = new Set(menh.aux);
    const hasAll = (set, arr) => arr.every(x => set.has(x));
    const hasAny = (set, arr) => arr.some(x => set.has(x));

    const patterns = [];
    const push = (name, kind, note) => patterns.push({ name, kind, note });

    // 1. Nhóm đế tinh & quyền lực
    if (hasAll(mBorrow, ['Tử Vi', 'Thiên Phủ'])) {
      push('Tử Phủ Đồng Cung', 'Quý', 'Đế tinh gặp Kho tinh cùng trụ: thế đứng đầm, có năng lực vừa hoạch định vừa giữ nền bền bỉ.');
    } else if (mBorrow.has('Tử Vi') && effMainSet.has('Thiên Phủ')) {
      push('Tử Phủ Triều Viên', 'Quý', 'Trục Tử Vi – Thiên Phủ hội chiếu tam phương: hợp vai trò điều phối nguồn lực, giữ uy tín lâu dài.');
    }
    if (mBorrow.has('Tử Vi')) {
      const support = ['Tả Phù', 'Hữu Bật', 'Thiên Khôi', 'Thiên Việt', 'Văn Xương', 'Văn Khúc'].filter(s => effAuxSet.has(s)).length;
      if (support >= 3) {
        const hasBlock = (effAuxSet.has('Tuần') || effAuxSet.has('Triệt') || effAuxSet.has('Địa Không') || effAuxSet.has('Địa Kiếp'));
        push('Quân Thần Khánh Hội', hasBlock ? 'Cát (giảm lực)' : 'Quý', hasBlock
          ? 'Tử Vi hội đủ phụ tá nhưng gặp Tuần/Triệt hoặc Không/Kiếp nên sức bật bị giảm, cần đi chắc và tránh ôm đồm.'
          : 'Tử Vi hội đủ phụ tá (Tả Hữu / Khôi Việt / Xương Khúc): dễ quy tụ người giỏi, càng đứng đầu càng sáng.');
      } else if (!effAuxSet.has('Tả Phù') && !effAuxSet.has('Hữu Bật')) {
        push('Tại Dã Cô Quân', 'Lưu ý', 'Tử Vi thiếu Tả Phù – Hữu Bật nâng đỡ: dễ tự gánh một mình, phải chủ động xây cộng sự tin cậy.');
      }
    }

    // 2. Bốn nhóm cách cục trục lớn
    if (hasAny(mBorrow, ['Thất Sát', 'Phá Quân', 'Tham Lang']) &&
        (effMainSet.has('Thất Sát') && effMainSet.has('Phá Quân') && effMainSet.has('Tham Lang'))) {
      push('Sát Phá Liêm Tham', 'Biệt cách', 'Trục hành động – khai phá mạnh: càng va chạm, đổi môi trường và tự làm chủ càng bật lực lớn.');
    } else if (hasAll(effMainSet, ['Thiên Cơ', 'Thái Âm', 'Thiên Đồng', 'Thiên Lương'])) {
      push('Cơ Nguyệt Đồng Lương', 'Cát', 'Trục tham mưu – hoạch định – chuyên môn: thắng bằng chất xám, quy trình và độ bền đường dài.');
    }
    const realMainTPTC = new Set(tptc.flatMap(idx => houses[idx]));
    const menhReal = new Set(houses[mIdx]);
    if (hasAll(menhReal, ['Thái Dương', 'Cự Môn']) || (hasAny(menhReal, ['Thái Dương', 'Cự Môn']) && realMainTPTC.has('Thái Dương') && realMainTPTC.has('Cự Môn'))) {
      push('Cự Nhật Giao Hội', 'Cát', 'Năng lực diễn đạt, phản biện và sức ảnh hưởng công khai cao; hợp truyền thông, tư vấn, đối ngoại.');
    }
    if ((mIdx === 3 || mIdx === 9) && hasAll(menhReal, ['Cự Môn', 'Thiên Cơ'])) {
      push('Cự Cơ Mão Dậu', 'Cát', 'Tân Biên tr.230: đầu óc sắc bén, giàu mưu lược và khả năng tổ chức; hợp hoạch định, phân tích, tư vấn.');
    }

    // 3. Nhật Nguyệt & cách đặc biệt
    const tdIdx = houses.findIndex(arr => arr.includes('Thái Dương'));
    const taIdx = houses.findIndex(arr => arr.includes('Thái Âm'));
    if (tdIdx >= 0 && taIdx >= 0) {
      const tdB = brightLabel('Thái Dương', tdIdx);
      const taB = brightLabel('Thái Âm', taIdx);
      if (['Miếu', 'Vượng', 'Đắc'].includes(tdB) && ['Miếu', 'Vượng', 'Đắc'].includes(taB) && tptc.includes(tdIdx) && tptc.includes(taIdx)) {
        push('Nhật Nguyệt Tịnh Minh', 'Quý', 'Cả Nhật và Nguyệt đều sáng và chiếu về Mệnh: danh lợi song hành, dễ được người tin cậy nâng đỡ.');
      } else if (tdB === 'Hãm' && taB === 'Hãm' && tptc.includes(tdIdx) && tptc.includes(taIdx)) {
        push('Nhật Nguyệt Phản Bối', 'Lưu ý', 'Nhật Nguyệt đều ở thế hãm chiếu Mệnh: tuổi trẻ dễ vất vả ngầm, phải lấy chuyên môn chắc làm điểm tựa.');
      }
    }
    if (mBorrow.has('Cự Môn') && (mIdx === 0 || mIdx === 6) && hasAny(effAuxSet, ['Lộc Tồn']) ||
        (mBorrow.has('Cự Môn') && (mIdx === 0 || mIdx === 6) && (thYear[0] === 'Cự Môn' || thYear[1] === 'Cự Môn' || thYear[2] === 'Cự Môn'))) {
      push('Thạch Trung Ẩn Ngọc', 'Quý', 'Cự Môn ở Tý/Ngọ gặp Lộc/Quyền/Khoa: ngọc ẩn trong đá, cần rèn dũa sớm để hậu vận bật tiếng vang.');
    }
    if (mBorrow.has('Tham Lang') && (effAuxSet.has('Hỏa Tinh') || effAuxSet.has('Linh Tinh'))) {
      push('Hỏa / Linh Tham', 'Biệt cách', 'Tham Lang gặp Hỏa/Linh: có cửa bứt phá nhanh nhưng cũng dễ dao động mạnh — phải khóa lãi và giữ kỷ luật.');
    }
    if (hasAll(effMainSet, ['Thái Dương', 'Thiên Lương']) && effAuxSet.has('Văn Xương') && (effAuxSet.has('Lộc Tồn') || thYear[0] === 'Thái Dương' || thYear[0] === 'Thiên Lương')) {
      push('Dương Lương Xương Lộc', 'Quý', 'Văn tinh và quyền uy đi kèm Lộc: cực hợp nghiên cứu, giáo dục, tư vấn chuyên sâu và thi cử.');
    }

    // 4. Tài Ấn & Tứ Hóa hội chiếu
    const hasLocTon = effAuxSet.has('Lộc Tồn');
    const hasHoaLoc = tptc.some(i => houses[i].includes(thYear[0]) || aux[i].includes(thYear[0]));
    if ((hasLocTon || hasHoaLoc) && effAuxSet.has('Thiên Mã')) {
      push('Lộc Mã Giao Trì', 'Phú', 'Tiền bạc sinh ra từ sự di chuyển, mở rộng thị trường, giao thương và linh hoạt thay đổi kênh.');
    }
    const tkCount = [0, 1, 2].filter(k => tptc.some(i => houses[i].includes(thYear[k]) || aux[i].includes(thYear[k]))).length;
    if (tkCount >= 3) {
      push('Tam Kỳ Gia Hội', 'Quý', 'Khoa – Quyền – Lộc cùng hội tam phương tứ chính cung Mệnh: nội lực toàn diện, khó khăn lớn thường có lối mở.');
    }

    // 5. Vô Chính Diệu đắc Tam Không
    if (mDirect.size === 0) {
      const kCount = (tuanPair.includes(mIdx) ? 1 : 0) + (trietPair.includes(mIdx) ? 1 : 0) +
        (mAux.has('Địa Không') ? 1 : 0) + (mAux.has('Địa Kiếp') ? 1 : 0);
      if (kCount >= 2) {
        push('Vô Chính Diệu Đắc Không', 'Biệt cách', 'Cung Mệnh mượn sáng từ đối cung lại gặp Tuần/Triệt/Không/Kiếp: biến hóa cực linh hoạt, tránh đi lối mòn.');
      } else {
        push('Mệnh Vô Chính Diệu', 'Trung tính', 'Mượn toàn bộ lực chính/phụ tinh từ đối cung (Tá tinh an cung): chọn đúng môi trường và thầy/đối tác là đổi vận.');
      }
    }

    // 6. Kiểm tra Thiên Tướng bị Giáp (Tài Ấm vs Hình Kị)
    const tuongIdx = houses.findIndex(arr => arr.includes('Thiên Tướng'));
    if (tuongIdx >= 0 && tptc.includes(tuongIdx)) {
      const prevS = houses[(tuongIdx + 11) % 12].concat(aux[(tuongIdx + 11) % 12]);
      const nextS = houses[(tuongIdx + 1) % 12].concat(aux[(tuongIdx + 1) % 12]);
      const around = prevS.concat(nextS);
      if (around.includes('Thiên Lương') && (around.includes(thYear[0]) || around.includes('Lộc Tồn'))) {
        push('Tài Ấm Giáp Ấn', 'Cát', 'Cung có Thiên Tướng được Tài & Ấm kẹp hai bên: dễ có chỗ dựa uy tín, giữ chữ tín là có lợi thế.');
      } else if (around.includes('Thiên Hình') && around.includes(thYear[3])) {
        push('Hình Kị Giáp Ấn', 'Lưu ý', 'Cung Thiên Tướng bị Hình và Kỵ kẹp: cẩn trọng giấy tờ pháp lý, hợp đồng và tranh chấp trách nhiệm.');
      }
    }

    // 7. Tinh diệu hỗ thiệp & Đối tinh tiêu biểu tại Mệnh
    if (mAux.has('Địa Không') && mAux.has('Địa Kiếp')) {
      push('Không Kiếp Đồng Cung', 'Lưu ý', 'Tư duy đột phá ngược số đông nhưng dễ thăng trầm mạnh — tránh dồn hết vốn vào một kèo duy nhất.');
    }
    if (mAux.has('Đào Hoa') && (mAux.has('Địa Không') || mAux.has('Địa Kiếp') || mAux.has('Hóa Kỵ'))) {
      push('Đào Hoa Hỗ Thiệp Sát', 'Lưu ý', 'Duyên giao tiếp cao nhưng dễ hao tâm lực hoặc vướng thị phi tình cảm/tiền bạc nếu thiếu ranh giới.');
    }

    // 8. Nền tảng gốc (Trung Châu: Phụ Mẫu + Điền Trạch)
    const heritageScore = Math.round((phumau.score + dien.score) / 2);
    const originType = heritageScore >= 62
      ? { label: 'Khắc thiệu cơ cừu', note: 'có nền tảng/điểm tựa gia đình hoặc cơ nghiệp khá vững, dễ kế thừa và phát huy' }
      : { label: 'Bạch thủ hưng gia', note: 'tự tay gây dựng từ gốc, càng đi lên bằng thực lực càng bền' };

    return { patterns, originType, heritageScore };
  }

  // Kiểm tra Bất trùng bất động cho Lưu Niên động
  function detectLuuNienHits(cungInfo, luuMap, thYear, thTarget) {
    const hits = [];
    CUNG_NAMES.forEach(cn => {
      const p = cungInfo[cn];
      const lStars = luuMap[p.idx] || [];
      const allNatal = p.stars.concat(p.aux);
      if (allNatal.includes('Lộc Tồn') && lStars.includes('Lưu Lộc Tồn')) {
        hits.push({ cung: cn, kind: 'cat', text: `Song Lộc trùng phùng tại ${cn} (Lộc Tồn gốc gặp Lưu Lộc Tồn)` });
      }
      if (allNatal.includes(thYear[0]) && allNatal.includes(thTarget[0])) {
        hits.push({ cung: cn, kind: 'cat', text: `Hóa Lộc gốc gặp Lưu Hóa Lộc tại ${cn}` });
      }
      if (allNatal.includes(thYear[3]) && allNatal.includes(thTarget[3])) {
        hits.push({ cung: cn, kind: 'warn', text: `Song Kỵ kích hoạt tại ${cn} (Hóa Kỵ gốc trùng Lưu Hóa Kỵ — cần rà kỹ quy trình & cảm xúc)` });
      }
      if ((allNatal.includes('Kình Dương') && lStars.includes('Lưu Kình Dương')) ||
          (allNatal.includes('Đà La') && lStars.includes('Lưu Đà La'))) {
        hits.push({ cung: cn, kind: 'warn', text: `Kình/Đà trùng phùng tại ${cn} — tránh tranh chấp, va chạm nóng vội` });
      }
      if ((allNatal.includes('Tang Môn') && lStars.includes('Lưu Tang Môn')) ||
          (allNatal.includes('Bạch Hổ') && lStars.includes('Lưu Bạch Hổ'))) {
        hits.push({ cung: cn, kind: 'warn', text: `Tang/Hổ giao hội tại ${cn} — giữ sức khỏe tinh thần và giảm ôm đồm` });
      }
    });
    return hits.slice(0, 4);
  }

  function buildPatternChips(patterns) {
    if (!patterns || !patterns.length) return '';
    return `<div class="tkd-cc-wrap">
      <div class="tkd-sub-head">Cách cục &amp; tổ hợp tinh hệ nổi bật trên lá số</div>
      <div class="tkd-cc-list">${patterns.map(pt => {
        const cls = pt.kind === 'Quý' || pt.kind === 'Phú' || pt.kind === 'Cát'
          ? 'tkd-cc-good' : (pt.kind === 'Lưu ý' ? 'tkd-cc-warn' : 'tkd-cc-mid');
        return `<div class="tkd-cc-item ${cls}"><b>${esc(pt.name)}</b> <span class="tkd-cc-tag">${esc(pt.kind)}</span><div>${esc(pt.note)}</div></div>`;
      }).join('')}</div>
    </div>`;
  }

  function buildAnatomyCard(p, tagLabel) {
    const sl = scoreLabel(p.score);
    const auxHtml = p.aux.length
      ? p.aux.slice(0, 6).map(s => {
          const isSat = SAT_TINH.includes(s);
          const isCat = CAT_TINH.includes(s);
          const cls = isSat ? 'tkd-chip-sat' : (isCat ? 'tkd-chip-cat' : 'tkd-chip-mid');
          return `<span class="tkd-chip ${cls}">${esc(s)}</span>`;
        }).join('')
      : '<span class="tkd-chip tkd-chip-mid">Ít phụ tinh trọng yếu</span>';
    const ttHtml = p.ttBadges.map(b => `<span class="tkd-chip tkd-chip-tt">${esc(b)}</span>`).join('');
    const thHtml = p.thBadges.map(b => `<span class="tkd-chip tkd-chip-th">${esc(b)}</span>`).join('');

    return `<div class="tkd-anatomy">
      <div class="tkd-an-top">
        <div>
          <div class="tkd-an-k">${esc(tagLabel || ('Cung ' + p.name))} · ${esc(p.chi)} (${esc(p.hanh)}) · Vòng Trường Sinh: <b>${esc(p.truongSinh)}</b></div>
          <div class="tkd-an-main">${esc(p.desc.names)} <span class="tkd-an-dv">· Đại vận ${p.dvStart}–${p.dvEnd} tuổi</span></div>
        </div>
        <div class="tkd-an-score ${sl.cls}">
          <div class="tkd-an-num">${p.score}<span>/100</span></div>
          <div class="tkd-an-lbl">${sl.text}</div>
        </div>
      </div>
      <div class="tkd-an-bar"><div class="tkd-an-fill ${sl.cls}" style="width:${p.score}%"></div></div>
      <div class="tkd-an-chips">${ttHtml}${thHtml}${auxHtml}</div>
      <div class="tkd-an-meta">Vòng Thái Tuế: <b>${esc(p.thaiTue || '—')}</b> · Cát tinh: <b>${p.catCount}</b> · Sát/Ám tinh: <b>${p.satCount}</b>${p.borrowedFrom ? ' · Tá tinh mượn từ đối cung <b>' + esc(p.borrowedFrom) + '</b>' : ''}${p.ttBadges.length ? ' · Có <b>' + esc(p.ttBadges.join('/')) + '</b> chặn/đảo lực cung' : ''}</div>
      <div class="tkd-an-note">* Điểm ${p.score}/100 là <b>chỉ số quy ước nội bộ</b> (tổng hợp độ sáng sao &amp; cát/sát tinh để so sánh tương đối giữa các cung), <b>chưa được kiểm chứng khoa học</b>.</div>
    </div>`;
  }

  function buildFiveBeats({ hook, deep, twist, verdict, warn, one }) {
    return `<div class="tkd-hook">“${hook}”</div>
<div class="tkd-verdict"><span class="tkd-lbl">THEO LÁ SỐ</span>${verdict}</div>
<div class="tkd-deep"><span class="tkd-lbl">VỚI BẠN NGHĨA LÀ GÌ</span>${deep}</div>
<div class="tkd-twist"><span class="tkd-lbl">GÓC NHÌN BỔ SUNG</span>${twist}</div>
<div class="tkd-warn"><span class="tkd-lbl">ĐIỂM CẦN LƯU Ý</span>${warn}</div>
<div class="tkd-one"><span class="tkd-lbl">TÓM GỌN</span>${one}</div>`;
  }

  function buildTuHoaStrip(thItems) {
    return `<div class="tkd-tuhoa-grid">${thItems.map(it => `
      <div class="tkd-th-card" style="border-top-color:${it.color}">
        <div class="tkd-th-tag" style="color:${it.color}">${esc(it.hua)} · ${esc(it.star)}</div>
        <div class="tkd-th-loc">Tại <b>${esc(it.cung)}</b> (${esc(it.chi)})${it.bright ? ' · ' + esc(it.bright) : ''}</div>
        <div class="tkd-th-role">${esc(it.role)}</div>
      </div>`).join('')}</div>`;
  }

  function buildYearMatrix(rows, activeYear) {
    return `<div class="tkd-matrix-wrap">
      <div class="tkd-sub-head">Ma trận tín hiệu 8 năm (Hôn sự · Nhà đất · Sự nghiệp)</div>
      <table class="tkd-matrix">
        <thead><tr><th>Năm</th><th>Hôn sự</th><th>Nhà đất</th><th>Sự nghiệp</th></tr></thead>
        <tbody>${rows.map(r => `<tr class="${r.year === activeYear ? 'is-now' : ''}">
          <td><b>${r.year}</b><br><span>${esc(r.canChi)}</span></td>
          <td><span class="tkd-sig ${r.love.cls}">${r.love.label}</span></td>
          <td><span class="tkd-sig ${r.home.cls}">${r.home.label}</span></td>
          <td><span class="tkd-sig ${r.work.cls}">${r.work.label}</span></td>
        </tr>`).join('')}</tbody>
      </table>
    </div>`;
  }

  function buildMonthChart(months, targetYear, best, hard) {
    const pos = best.map(m => 'T' + m.m);
    const neg = hard.map(m => 'T' + m.m);
    return `<div class="tkd-months-wrap">
      <div class="tkd-sub-head">Nhịp ròng 12 tháng Âm lịch năm ${targetYear} (theo Nguyệt Hạn &amp; Lưu Tứ Hóa)</div>
      <div class="tkd-months">
        ${months.map(m => {
          const h = Math.max(8, Math.round((Math.abs(m.net) / 6) * 44));
          const isPos = m.net >= 0;
          return `<div class="tkd-m-col" title="Tháng ${m.m} Âm · Cung ${m.cungName} (${m.chi}) · Điểm ròng ${m.net > 0 ? '+' + m.net : m.net}">
            <div class="tkd-m-val ${isPos ? 'pos' : 'neg'}">${m.net > 0 ? '+' + m.net : m.net}</div>
            <div class="tkd-m-track">
              <div class="tkd-m-bar ${isPos ? 'pos' : 'neg'}" style="height:${h}px"></div>
            </div>
            <div class="tkd-m-lbl">T${m.m}</div>
            <div class="tkd-m-chi">${m.chi}</div>
          </div>`;
        }).join('')}
      </div>
      <div class="tkd-m-legend">Cửa sáng nhất: <b>${pos.length ? pos.join(', ') : 'Ổn định đều'}</b> · Cần chậm lại: <b>${neg.length ? neg.join(', ') : 'Không có tháng gãy sâu'}</b></div>
    </div>`;
  }

  function buildReading(input) {
    const name = (input.name || 'Bạn').trim();
    const isLunar = input.calendar === 'lunar';
    const dd = Math.max(1, Math.min(31, parseInt(input.day, 10) || 1));
    const mm = Math.max(1, Math.min(12, parseInt(input.month, 10) || 1));
    const yy = Math.max(1920, Math.min(2040, parseInt(input.year, 10) || 1995));
    const hourChi = Math.max(0, Math.min(11, parseInt(input.hour, 10) || 0));
    const gender = input.gender === 'nu' ? 'nu' : 'nam';
    const targetYear = Math.max(1950, Math.min(2060, parseInt(input.targetYear, 10) || new Date().getFullYear()));

    const lunar = isLunar ? { day: dd, month: mm, year: yy, leap: 0 } : solarToLunar(dd, mm, yy, 7);
    const canYear = ((lunar.year - 4) % 10 + 10) % 10;
    const chiYear = ((lunar.year - 4) % 12 + 12) % 12;
    const canTarget = ((targetYear - 4) % 10 + 10) % 10;
    const chiTarget = ((targetYear - 4) % 12 + 12) % 12;

    const [napAmName, banMenhHanh] = napAmOf(lunar.year);
    const isDuong = (canYear % 2 === 0);
    const isThuan = (isDuong && gender === 'nam') || (!isDuong && gender === 'nu');

    // Quy tắc tháng nhuận (Tử Vi Đẩu Số Tân Biên): ngày 1–15 tính tháng chính, ngày 16–30 tính sang tháng kế
    // Quy tắc tháng nhuận sau ngày 15 (Trung Châu Phái): dùng thống nhất cho Mệnh, Thân và phụ tinh
    const effMonth = (lunar.leap && lunar.day > 15) ? (lunar.month === 12 ? 1 : lunar.month + 1) : lunar.month;
    const menhIdx = (2 + (effMonth - 1) - hourChi + 24) % 12;
    const thanIdx = (2 + (effMonth - 1) + hourChi) % 12;

    const canDan = ((canYear % 5) * 2 + 2) % 10;
    const offsetFromDan = (menhIdx - 2 + 12) % 12;
    const canMenh = (canDan + offsetFromDan) % 10;
    // Chuẩn Tử Vi (Tân Biên & Trung Châu): Cục lấy từ NẠP ÂM 60 Hoa Giáp của cặp (Can, Chi) cung Mệnh
    let gzMenh = 0;
    for (let g = 0; g < 60; g++) {
      if (g % 10 === canMenh && g % 12 === menhIdx) { gzMenh = g; break; }
    }
    const [cucNapAm, cucHanh] = NAP_AM[Math.floor(gzMenh / 2)] || [napAmName, banMenhHanh];
    const cuc = CUC_INFO[cucHanh] || CUC_INFO['Thổ'];

    const houses = placeStars(menhIdx, cuc.val, lunar.day);
    const { aux, tuanPair, trietPair, truongSinh } = placeSecondaryStars(canYear, chiYear, effMonth, hourChi, isThuan, cuc.val);
    const { map: luuMap } = computeLuuNienStars(canTarget, chiTarget);
    const isMenhDuong = (menhIdx % 2 === 0);
    const amDuongThuan = (isDuong === isMenhDuong);
    const amDuongText = amDuongThuan
      ? 'Âm Dương thuận lý (tính khí và hoàn cảnh dễ đồng pha, ít bị kéo ngược)'
      : 'Âm Dương nghịch lý (hay có lực ngược dòng, rèn sớm nên bản lĩnh lì hơn)';
    const diaState = menhDiaState(banMenhHanh, menhIdx);

    // Tứ Hóa năm sinh & năm xem (TU_HOA keyed by 0..9 -> {loc, quyen, khoa, ky})
    const thOf = (canIdx) => {
      const o = TU_HOA[((canIdx % 10) + 10) % 10] || TU_HOA[0];
      return [o.loc, o.quyen, o.khoa, o.ky];
    };
    const thYear = thOf(canYear);
    const thTarget = thOf(canTarget);
    const thKeys = ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ'];
    const huaByStar = {};
    thKeys.forEach((hk, i) => {
      if (!huaByStar[thYear[i]]) huaByStar[thYear[i]] = [];
      huaByStar[thYear[i]].push(hk);
    });
    const luuHuaByStar = {};
    thKeys.forEach((hk, i) => {
      if (!luuHuaByStar[thTarget[i]]) luuHuaByStar[thTarget[i]] = [];
      luuHuaByStar[thTarget[i]].push('Lưu ' + hk.replace('Hóa ', ''));
    });

    const getCung = (step) => (menhIdx + step) % 12;
    const cungInfo = {};
    const BRIGHT_BONUS = { 'Miếu': 18, 'Vượng': 14, 'Đắc': 8, 'Bình': 0, 'Hãm': -10, '—': 0 };

    CUNG_NAMES.forEach((cn, i) => {
      const idx = getCung(i);
      const stars = houses[idx];
      const oppIdx = (idx + 6) % 12;
      const oppStars = houses[oppIdx];
      const desc = describeStars(stars, idx, `cung ${cn}`);
      const auxList = aux[idx];
      const catCount = auxList.filter(s => CAT_TINH.includes(s)).length;
      const satCount = auxList.filter(s => SAT_TINH.includes(s)).length;
      const ttBadges = [];
      if (tuanPair.includes(idx)) ttBadges.push('Tuần');
      if (trietPair.includes(idx)) ttBadges.push('Triệt');

      const thBadges = [];
      stars.concat(auxList).forEach(s => {
        if (huaByStar[s]) thBadges.push(...huaByStar[s]);
        if (luuHuaByStar[s]) thBadges.push(...luuHuaByStar[s]);
      });

      // Tính điểm /100 (neo 50)
      let score = 50;
      if (stars.length > 0) {
        score += (BRIGHT_BONUS[desc.bright] || 0);
      } else if (oppStars.length > 0) {
        const oppBr = brightLabel(oppStars[0], oppIdx);
        score += Math.round((BRIGHT_BONUS[oppBr] || 0) * 0.65);
      }
      score += catCount * 5;
      score -= satCount * 5;
      thBadges.forEach(b => {
        if (b === 'Hóa Lộc') score += 8;
        else if (b === 'Hóa Quyền') score += 6;
        else if (b === 'Hóa Khoa') score += 7;
        else if (b === 'Hóa Kỵ') score -= 9;
        // Lưu Lộc / Lưu Kỵ theo năm xem chỉ tính trong Lưu Niên & biểu đồ 12 tháng, không làm đổi điểm nền gốc
      });
      if (ttBadges.length > 0) {
        if (['Hãm'].includes(desc.bright)) score += 4;
        else if (['Miếu', 'Vượng'].includes(desc.bright)) score -= 5;
      }
      score = Math.max(18, Math.min(96, score));

      // Đại vận ứng với cung
      const dvStep = isThuan ? i : ((12 - i) % 12);
      const dvStart = cuc.val + dvStep * 10;
      const dvEnd = dvStart + 9;

      const thaiTue = THAI_TUE_12[(idx - chiYear + 12) % 12];
      const borrowedFrom = (stars.length === 0 && oppStars.length > 0)
        ? oppStars.map(s => `${s} (${brightLabel(s, oppIdx)})`).join(' · ')
        : '';
      const luuDynamic = luuMap[idx] || [];
      cungInfo[cn] = {
        name: cn, idx, chi: CHI[idx], hanh: CHI_HANH[idx],
        stars, oppStars, desc, aux: auxList, catCount, satCount,
        ttBadges, thBadges, truongSinh: truongSinh[idx],
        thaiTue, borrowedFrom, luuDynamic,
        score, dvStart, dvEnd
      };
    });

    const findStarCung = (starName) => {
      for (const cn of CUNG_NAMES) {
        if (cungInfo[cn].stars.includes(starName)) {
          return { name: cn, chi: cungInfo[cn].chi, bright: brightLabel(starName, cungInfo[cn].idx) };
        }
      }
      for (const cn of CUNG_NAMES) {
        if (cungInfo[cn].aux.includes(starName)) {
          return { name: cn, chi: cungInfo[cn].chi, bright: 'Phụ tinh' };
        }
      }
      return { name: 'trung cung', chi: '—', bright: '' };
    };

    const menh = cungInfo['Mệnh'];
    const phuc = cungInfo['Phúc Đức'];
    const quan = cungInfo['Quan Lộc'];
    const tai = cungInfo['Tài Bạch'];
    const dien = cungInfo['Điền Trạch'];
    const phu = cungInfo['Phu Thê'];
    const phumau = cungInfo['Phụ Mẫu'];
    const tat = cungInfo['Tật Ách'];
    const no = cungInfo['Nô Bộc'];
    const di = cungInfo['Thiên Di'];
    const tu = cungInfo['Tử Tức'];

    let thanCungName = 'Mệnh';
    CUNG_NAMES.forEach(cn => { if (cungInfo[cn].idx === thanIdx) thanCungName = cn; });
    const thanCung = cungInfo[thanCungName];

    const mainStarName = menh.desc.main;
    const mainStarBright = mainStarName === 'Vô Chính Diệu' ? '' : menh.desc.bright;
    const isMenhBright = ['Miếu', 'Vượng', 'Đắc'].includes(mainStarBright);
    const blade = (s) => STAR_BLADE[s] || STAR_BLADE['Vô Chính Diệu'];
    const mB = blade(mainStarName);
    const qB = blade(quan.desc.main);
    const tB = blade(tai.desc.main);
    const pB = blade(phu.desc.main);

    const _sinhMap = { 'Mộc': 'Hỏa', 'Hỏa': 'Thổ', 'Thổ': 'Kim', 'Kim': 'Thủy', 'Thủy': 'Mộc' };
    const _khacMap = { 'Mộc': 'Thổ', 'Thổ': 'Thủy', 'Thủy': 'Hỏa', 'Hỏa': 'Kim', 'Kim': 'Mộc' };
    const cucRel = (cucHanh === banMenhHanh) ? 'same'
      : (_sinhMap[cucHanh] === banMenhHanh) ? 'sinh_to_dest'
      : (_sinhMap[banMenhHanh] === cucHanh) ? 'dest_to_src'
      : (_khacMap[cucHanh] === banMenhHanh) ? 'khac_to_dest'
      : 'dest_khac_src';
    const cucRelText = (cucHanh === banMenhHanh) ? 'Mệnh Cục đồng hành (tự chủ nhịp sống, ít lệch pha)'
      : (_sinhMap[cucHanh] === banMenhHanh) ? 'Cục sinh Mệnh (thuận đà phát triển, gặp môi trường nâng đỡ)'
      : (_sinhMap[banMenhHanh] === cucHanh) ? 'Mệnh sinh Cục (bỏ sức trước, thu quả sau)'
      : (_khacMap[cucHanh] === banMenhHanh) ? 'Cục khắc Mệnh (nhiều lực ép buộc phải rèn bản lĩnh)'
      : 'Mệnh khắc Cục (tự tạo luật chơi, hay ngược dòng)';

    // Tuổi âm & Đại vận hiện tại
    const ageAm = Math.max(1, targetYear - lunar.year + 1);
    const dvIndex = Math.max(0, Math.min(11, Math.floor((ageAm - cuc.val) / 10)));
    const dvStepFromMenh = isThuan ? dvIndex : ((12 - (dvIndex % 12)) % 12);
    const dvCungName = CUNG_NAMES[dvStepFromMenh];
    const dvCung = cungInfo[dvCungName];

    // Lưu niên thái tuế
    let luuNienName = 'Mệnh';
    CUNG_NAMES.forEach(cn => { if (cungInfo[cn].idx === chiTarget) luuNienName = cn; });
    const luuCung = cungInfo[luuNienName];

    // 4 thẻ Tứ Hóa năm sinh
    const tuHoaCards = thKeys.map((hk, i) => {
      const s = thYear[i];
      const loc = findStarCung(s);
      const meta = TU_HOA_MEANING[hk];
      return { hua: hk, star: s, cung: loc.name, chi: loc.chi, bright: loc.bright, role: meta.role, color: meta.color };
    });
    const hoaLocLoc = tuHoaCards[0];
    const hoaQuyenLoc = tuHoaCards[1];
    const hoaKhoaLoc = tuHoaCards[2];
    const hoaKyLoc = tuHoaCards[3];

    // Lưu Tứ Hóa năm xem
    const luuLoc = findStarCung(thTarget[0]);
    const luuKy = findStarCung(thTarget[3]);

    // Hợp nhất cách cục, nền tảng gốc (Phụ Mẫu + Điền Trạch), cân bằng Mệnh–Phúc & Lưu Niên động
    const { patterns, originType, heritageScore } = detectPatterns(cungInfo, houses, aux, tuanPair, trietPair, thYear, thTarget);
    const luuHits = detectLuuNienHits(cungInfo, luuMap, thYear, thTarget);
    const menhPhucDiff = menh.score - phuc.score;
    const menhPhucText = Math.abs(menhPhucDiff) <= 10
      ? 'Mệnh và Phúc Đức cân sức: bên ngoài làm được bao nhiêu thì bên trong giữ được độ yên tương ứng.'
      : menhPhucDiff > 10
        ? `Nền cung Mệnh vững hơn Phúc Đức: dễ gặt thành quả vật chất nhưng tâm trí hay tự căng, cần giữ nhịp nghỉ và chiều sâu nội tâm.`
        : `Nền Phúc Đức dày hơn Mệnh: nội tâm vững, hay gặp sự cứu giải âm thầm lúc khó khăn dù đường ngoài nhiều va chạm.`;
    const menhThaiTueMeta = THAI_TUE_GROUP[menh.thaiTue] || { grp: menh.thaiTue, note: '' };

    // Ma trận 8 năm (targetYear - 2 .. targetYear + 5)
    const sigOf = (score) => {
      if (score >= 4) return { label: 'Bứt phá', cls: 'sig-hi' };
      if (score >= 1) return { label: 'Thuận', cls: 'sig-good' };
      if (score === 0) return { label: 'Ổn định', cls: 'sig-mid' };
      if (score >= -2) return { label: 'Thận trọng', cls: 'sig-warn' };
      return { label: 'Tránh vội', cls: 'sig-low' };
    };
    const matrixRows = [];
    for (let y = targetYear - 2; y <= targetYear + 5; y++) {
      const cY = ((y - 4) % 10 + 10) % 10;
      const chY = ((y - 4) % 12 + 12) % 12;
      const thY = thOf(cY);
      const hit = (cungObj, baseBias) => {
        let sc = baseBias; const why = [];
        if (baseBias) why.push('Nền cung này sẵn tốt.');
        if (cungObj.idx === chY) { sc += 2; why.push('Lưu Thái Tuế đóng tại cung: năm này mảng đó nổi lên.'); }
        if ((cungObj.idx + 6) % 12 === chY) { sc -= 1; why.push('Lưu Thái Tuế xung chiếu từ cung đối.'); }
        const allS = cungObj.stars.concat(cungObj.aux);
        [['Lộc', 3], ['Quyền', 2], ['Khoa', 2], ['Kỵ', -3]].forEach(([h, v], k) => {
          if (allS.includes(thY[k])) { sc += v; why.push(`Lưu Hóa ${h} vào ${thY[k]} đang ở cung này.`); }
        });
        // Lộc, Kỵ lưu ở cung đối và tam hợp chiếu về: tính nhẹ một điểm
        const chieu = Object.values(cungInfo).filter(c => [4, 6, 8].includes((c.idx - cungObj.idx + 12) % 12))
          .flatMap(c => c.stars.concat(c.aux));
        if (chieu.includes(thY[0])) { sc += 1; why.push(`Lưu Hóa Lộc (${thY[0]}) chiếu về cung này.`); }
        if (chieu.includes(thY[3])) { sc -= 1; why.push(`Lưu Hóa Kỵ (${thY[3]}) chiếu về cung này.`); }
        if (cungObj.ttBadges.length) { sc = Math.round(sc * 0.6); why.push('Cung có Tuần/Triệt: tốt xấu đều giảm bớt.'); }
        const stars = sc >= 4 ? 5 : sc >= 1 ? 4 : sc === 0 ? 3 : sc >= -2 ? 2 : 1;
        return Object.assign({ stars, why }, sigOf(sc));
      };
      matrixRows.push({
        year: y,
        canChi: `${CAN[cY]} ${CHI[chY]}`,
        love: hit(phu, phu.score >= 60 ? 1 : 0),
        home: hit(dien, dien.score >= 60 ? 1 : 0),
        work: hit(quan, quan.score >= 60 ? 1 : 0),
        money: hit(tai, tai.score >= 60 ? 1 : 0)
      });
    }

    // 12 tháng Âm lịch năm xem (Nguyệt Hạn khởi từ cung Lưu Niên Thái Tuế: nghịch tháng, thuận giờ, đơn giản hóa theo quy tắc chuẩn Lưu Nguyệt = (chiTarget - (lunar.month-1) + hourChi + (m-1)))
    const months = [];
    for (let m = 1; m <= 12; m++) {
      const mIdx = (chiTarget - (lunar.month - 1) + hourChi + (m - 1) + 24) % 12;
      let mCung = menh;
      CUNG_NAMES.forEach(cn => { if (cungInfo[cn].idx === mIdx) mCung = cungInfo[cn]; });
      const canMonth = ((canTarget % 5) * 2 + 2 + (m - 1)) % 10;
      const thM = thOf(canMonth);
      const allMS = mCung.stars.concat(mCung.aux);
      let net = Math.round((mCung.score - 50) / 14);
      if (allMS.includes(thM[0])) net += 3;
      if (allMS.includes(thM[2])) net += 2;
      if (allMS.includes(thM[3])) net -= 3;
      if (allMS.includes(thTarget[0])) net += 2;
      if (allMS.includes(thTarget[3])) net -= 2;
      net = Math.max(-6, Math.min(6, net));
      months.push({ m, chi: CHI[mIdx], cungName: mCung.name, net, score: mCung.score });
    }

    // Tính thêm ảnh hưởng của luuHits tại cung tháng đi qua để không khuyên ngược cảnh báo
    months.forEach(mm => {
      const hitList = luuHits.filter(h => h.cung === mm.cungName);
      let adj = 0;
      hitList.forEach(h => { if (h.kind === 'cat') adj += 1.5; else if (h.kind === 'ky') adj -= 1.5; });
      mm.rankScore = mm.net + adj;
    });
    const bestMonths = [...months].sort((a,b) => (b.rankScore - a.rankScore) || (b.score - a.score)).slice(0, 3);
    const hardMonths = [...months].sort((a,b) => (a.rankScore - b.rankScore) || (a.score - b.score)).slice(0, 2);

    const canChiYear = `${CAN[canYear]} ${CHI[chiYear]}`;
    const canChiTarget = `${CAN[canTarget]} ${CHI[chiTarget]}`;

    // Helper nối danh sách phụ tinh ngắn gọn
    const auxText = (p) => p.aux.length ? p.aux.slice(0, 4).join(', ') : 'ít phụ tinh trọng yếu';
    const ttText = (p) => p.ttBadges.length ? ` gặp ${p.ttBadges.join('/')}` : '';

    // 23 MỤC KHỚP 1-1 VỚI TOPICS CỦA luan-giai.html
    const sections = [
      {
        num: 1, tag: 'TỔNG CỤC',
        visual: buildAnatomyCard(menh, 'Giải phẫu cung Mệnh') + buildPatternChips(patterns),
        body: buildFiveBeats({
          hook: `Mệnh ${mainStarName}${mainStarBright ? ' ' + mainStarBright : ''} đặt vào ${cuc.name} — đây là lá số ${cucRel === 'sinh_to_dest' || cucRel === 'same' ? 'dễ tạo đà nhưng hay chủ quan ở chặng đầu' : 'ép rèn sớm nhưng càng có tuổi càng đầm lực'}.`,
          verdict: `Lá số của ${name} (${canChiYear}, ${napAmName}, ${cuc.name}) thuộc trục <b>${isMenhBright ? 'tự cầm lái' : 'xoay chuyển qua va chạm'}</b> · <b>${originType.label}</b> (${originType.note}). Điểm nền cung Mệnh (${scoreLabel(menh.score).text}). ${cucRelText}.`,
          deep: `Cung Mệnh đóng tại <b>${menh.chi} (${menh.hanh})</b>, <b>${amDuongText}</b>, đứng ở <b>${diaState}</b>. Chính tinh <b>${menh.desc.names}</b>${menh.borrowedFrom ? ' (mượn lực ' + menh.borrowedFrom + ')' : ''}${ttText(menh)}, Trường Sinh <b>${menh.truongSinh}</b>, vòng Thái Tuế <b>${menh.thaiTue}</b> (${menhThaiTueMeta.grp}: ${menhThaiTueMeta.note}). Đối chiếu <b>Phụ Mẫu + Điền Trạch</b> và <b>Mệnh – Phúc</b>: ${menhPhucText}`,
          twist: `Cái ít ai thấy là lá số này không thắng bằng may rủi ngắn hạn — nó thắng bằng <b>nhịp bền</b> của tam hợp Mệnh – Tài – Quan. Chừng nào 3 cung này đồng bộ mục tiêu, sức bật vượt xa người chỉ có một cung sáng lẻ loi.`,
          warn: `Khi cung ${hoaKyLoc.cung} (<b>${hoaKyLoc.star} Hóa Kỵ</b>) căng lên, toàn bộ cục diện dễ bị kéo tụt bởi chính một thói quen kiểm soát lặp đi lặp lại.`,
          one: `Đánh đúng trục ${mainStarName} và giữ chặt nền ${thanCungName}, đường dài sẽ tự mở.`
        }),
        action: `Khoanh 1 mục tiêu duy nhất cho 90 ngày tới gắn trực tiếp với điểm mạnh của ${mainStarName}: ${mB.edge}.`
      },
      {
        num: 2, tag: 'ƯU ĐIỂM',
        visual: buildAnatomyCard(menh, 'Cung Mệnh · Nền tính cách'),
        body: buildFiveBeats({
          hook: `Có những lúc cả phòng còn đang do dự, chính phần khí của ${mainStarName} lại giúp bạn chốt được trục.`,
          verdict: `Thế mạnh ăn tiền nhất của bạn là <b>${mB.edge}</b>. Đây không phải năng khiếu xã giao — đó là lợi thế cạnh tranh thật để người khác phải nể.`,
          deep: `Nằm ở vị trí <b>${menh.chi}</b> ${mainStarBright ? 'với độ sáng <b>' + mainStarBright + '</b>' : 'không có chính tinh'} cùng ${menh.catCount} cát tinh (${menh.aux.filter(s => CAT_TINH.includes(s)).join(', ') || 'lực tự thân là chính'}), năng lượng ${mainStarName} cho phép bạn xử lý áp lực ở tầng ${isMenhBright ? 'chủ động tạo kết quả' : 'thích nghi sâu rồi bật lại'}.`,
          twist: `Cái ít ai thấy là khi bạn ngừng cố gắng giống kiểu người khác, sức hút của <b>${menh.desc.main}</b> mới bật hết công suất — vì lá số này hợp bản sắc sắc nét, không hợp tròn trịa vô hại.`,
          warn: `Đừng lấy ưu điểm làm thước đo áp lên mọi người xung quanh; không ai có cùng cấu trúc ${mainStarName} – ${thanCung.desc.main} như bạn.`,
          one: `Dùng đúng sở trường "${mB.edge}" cho việc sinh giá trị lớn nhất của bạn.`
        }),
        action: `Liệt kê 3 việc gần đây bạn làm nhanh và tốt hơn người khác — giao bớt việc ngoài 3 nhóm đó.`
      },
      {
        num: 3, tag: 'GÓC KHUẤT',
        visual: buildAnatomyCard(menh, 'Điểm mù tại cung Mệnh'),
        body: buildFiveBeats({
          hook: `Người khác không làm bạn thua — chính lúc mệt, góc khuất của ${mainStarName} mới kéo bạn xuống.`,
          verdict: `Bẫy lớn nhất của bạn nằm ngay ở câu: <b>${mB.trap}</b>. Càng vào thế gấp, phản xạ này càng dễ lặp lại.`,
          deep: `Cung Mệnh ${menh.satCount > 0 ? `có <b>${menh.satCount} sát/ám tinh</b> (${menh.aux.filter(s => SAT_TINH.includes(s)).join(', ')})` : '<b>không có sát tinh nặng</b>'}${ttText(menh)}. Cộng thêm tác động của <b>${hoaKyLoc.star} Hóa Kỵ</b> tại cung <b>${hoaKyLoc.cung}</b>, áp lực thường tích tụ âm thầm rồi bung ra đúng lúc bạn thiếu kiên nhẫn nhất.`,
          twist: `Cái ít ai thấy là góc khuất này thực ra chỉ là <b>ưu điểm bị đẩy quá đà</b>. Khi bạn hạ cường độ xuống 20%, đúng cái nét khiến người ta dè chừng lại trở thành độ chín cực hiếm.`,
          warn: `Hạn chế quyết định lớn, ký kết hoặc cắt quan hệ trong lúc tức giận hay thiếu ngủ — đó là giờ xấu nhất của ${mainStarName}.`,
          one: `Thắng được phản xạ "${mB.trap}" là thắng nửa lá số.`
        }),
        action: `Đặt quy tắc 24 giờ cho mọi phản ứng mạnh: soạn xong để đó, hôm sau tỉnh táo mới gửi.`
      },
      {
        num: 4, tag: 'THÂN – MỆNH',
        visual: buildAnatomyCard(thanCung, `Cung Thân cư ${thanCungName}`),
        body: buildFiveBeats({
          hook: `Trước 30 tuổi bạn sống bằng bản năng của Mệnh; sau 30, cung Thân mới là nơi kéo tay lái thật.`,
          verdict: `Mệnh đóng ${menh.chi}, Thân cư <b>${thanCungName}</b> — hai trục này ${thanCungName === 'Mệnh' ? '<b>đồng cung, nhất quán cực cao</b> (trước sau như một)' : '<b>khác cung nhưng bổ trợ rõ</b> (tuổi trẻ đổi hướng để trưởng thành)'}.`,
          deep: `Cung Thân có <b>${thanCung.desc.names}</b>${ttText(thanCung)}, Trường Sinh <b>${thanCung.truongSinh}</b>, hội <b>${auxText(thanCung)}</b>. ${thanCung.score >= menh.score ? 'Điểm Thân cao hơn Mệnh chứng tỏ hậu vận sáng dần, càng va càng vững.' : 'Điểm Mệnh cao hơn Thân nhắc bạn không được ngủ quên trên đà tuổi trẻ; hậu vận cần kỷ luật giữ nền.'}`,
          twist: `Cái ít ai thấy là sự đổi tính sau 30 không phải bạn "mất chất" — đó là lúc ${thanCung.desc.main} chính thức tiếp quản để cứu bạn khỏi những vết xe của tuổi trẻ.`,
          warn: `Nếu cứ ép mình sống y hệt thời đôi mươi, bạn sẽ thấy càng cố càng lệch nhịp với chính cung ${thanCungName}.`,
          one: `Đầu tư nghiêm túc cho cung ${thanCungName}, vì đó là nơi giữ cả nửa đời sau.`
        }),
        action: `Xác định 1 thói quen nền thuộc lĩnh vực "${thanCungName}" và duy trì liên tục 6 tháng.`
      },
      {
        num: 5, tag: 'TỨ HÓA · HÓA KỴ',
        visual: buildTuHoaStrip(tuHoaCards),
        body: buildFiveBeats({
          hook: `Có bao giờ bạn biết thừa mình nên buông nhưng đầu óc vẫn tua lại đúng một nút thắt cũ?`,
          verdict: `Trên năm sinh <b>${CAN[canYear]}</b>, tâm điểm day dứt nằm chính xác tại <b>${hoaKyLoc.star} Hóa Kỵ đóng cung ${hoaKyLoc.cung} (${hoaKyLoc.chi})</b>. Đó là nơi bạn tự ép mình giỏi nhất nhưng cũng hay tự trách nhất.`,
          deep: `Bốn dòng Tứ Hóa năm sinh chạy như sau: <b>Hóa Lộc</b> mở cửa tại <b>${hoaLocLoc.cung}</b> (${hoaLocLoc.star}), <b>Hóa Quyền</b> dồn ý chí vào <b>${hoaQuyenLoc.cung}</b> (${hoaQuyenLoc.star}), <b>Hóa Khoa</b> giữ đường giải cứu ở <b>${hoaKhoaLoc.cung}</b> (${hoaKhoaLoc.star}), còn <b>Hóa Kỵ</b> tạo áp lực ở <b>${hoaKyLoc.cung}</b>.`,
          twist: `Cái ít ai thấy là Hóa Kỵ không phải dấu chấm hết — nó là <b>máy mài tay nghề</b>. Người chịu đi qua nút thắt ở ${hoaKyLoc.cung} thường trở nên sâu và chắc vượt trội chính ở lĩnh vực đó.`,
          warn: `Đừng cố dùng sức gồng để thắng ${hoaKyLoc.star} Hóa Kỵ một mình; phải mượn đúng cửa sáng của <b>Hóa Khoa (${hoaKhoaLoc.cung})</b> để gỡ.`,
          one: `Chỗ bạn thấy day dứt nhất ở ${hoaKyLoc.cung} chính là nơi cần giảm kỳ vọng ảo và tăng quy trình thật.`
        }),
        action: `Chọn 1 việc đang khiến bạn canh cánh ở mảng "${hoaKyLoc.cung}": chốt rõ "làm tới đâu là đủ" rồi đóng sổ.`
      },
      {
        num: 6, tag: 'ĐÒN BẨY',
        visual: buildAnatomyCard(phuc, 'Cung Phúc Đức · Động cơ ngầm'),
        body: buildFiveBeats({
          hook: `Không phải việc gì cũng đáng đổ mồ hôi — lá số chỉ trả thưởng đậm cho đúng 1 mũi nhọn.`,
          verdict: `Nơi đáng dồn toàn lực nhất của ${name} là trục kết hợp giữa <b>${hoaLocLoc.cung} (Hóa Lộc)</b> và <b>Quan Lộc (${quan.desc.main})</b> — đánh thẳng vào lợi thế "${qB.edge}".`,
          deep: `Cung Phúc Đức tại <b>${phuc.chi}</b> có <b>${phuc.desc.names}</b>${ttText(phuc)} cho thấy sức bền tinh thần của bạn chỉ đầy khi việc đang làm có <b>ý nghĩa thật</b> và tạo giá trị dài hạn, không phải chạy theo trào lưu ngắn ngày.`,
          twist: `Cái ít ai thấy là càng cắt bớt việc phụ, năng lực sinh lợi của cung Tài Bạch (<b>${tai.desc.main}</b>) càng tăng vọt. Lá số này thua vì loãng, hiếm khi thua vì thiếu sức.`,
          warn: `Tránh ôm cùng lúc 3 dự án "cũng hay" — chia lực đều là tự giết cửa thắng lớn ở ${hoaLocLoc.cung}.`,
          one: `Dồn 80% năng lượng cho 1 mũi nhọn có Hóa Lộc soi đường.`
        }),
        action: `Viết ra 1 mục tiêu duy nhất đáng đánh đổi trong 12 tháng tới và cắt ít nhất 2 việc không phục vụ nó.`
      },
      {
        num: 7, tag: 'NGHỀ NGHIỆP',
        visual: buildAnatomyCard(quan, 'Giải phẫu cung Quan Lộc'),
        body: buildFiveBeats({
          hook: `Chọn sai sân, người giỏi đến mấy cũng thấy mình chạy ngược gió.`,
          verdict: `Nhóm ngành đắc cách nhất cho cung Quan Lộc <b>${quan.desc.names}</b> là: <b>${qB.work}</b>.`,
          deep: `Quan Lộc đóng tại <b>${quan.chi} (${quan.hanh})</b>, Trường Sinh <b>${quan.truongSinh}</b>${ttText(quan)}, hội phụ tinh <b>${auxText(quan)}</b>. Khi kết hợp với bản tính ${mainStarName} ở Mệnh, bạn bật lực rõ nhất trong vai trò đòi hỏi <b>${qB.edge}</b> và được quyền tự chủ một phần quy trình.`,
          twist: `Cái ít ai thấy là công việc giúp bạn kiếm tiền bền không nhất thiết là việc nghe oai nhất — mà là việc khớp đúng độ sáng của cả cung Quan Lộc lẫn cung Tài Bạch.`,
          warn: `Tránh môi trường thủ tục cứng nhắc, không rõ KPI hoặc nơi công sức không được đo bằng kết quả thật — rất nhanh làm mòn khí ${quan.desc.main}.`,
          one: `Làm nghề phát huy được "${qB.edge}" thì tuổi càng lớn càng có giá.`
        }),
        action: `Đánh giá công việc hiện tại trên thang 10 theo 2 tiêu chí: đúng sở trường ${quan.desc.main} & có lộ trình tích lũy uy tín.`
      },
      {
        num: 8, tag: 'VAI TRÒ',
        visual: buildAnatomyCard(quan, 'Quan Lộc · Độc lập hay hệ thống'),
        body: buildFiveBeats({
          hook: `Làm chủ sớm quá thì đứt dòng tiền; làm thuê lâu quá thì bí tay nghề — lá số có câu trả lời riêng.`,
          verdict: `Với Mệnh <b>${mainStarName}</b> và Quan Lộc <b>${quan.desc.main}</b>, hướng tối ưu là: <b>${(quan.score >= 62 && menh.score >= 58) || ['Thất Sát','Phá Quân','Tử Vi','Vũ Khúc'].includes(mainStarName) ? 'làm chuyên môn thật sâu rồi tách làm chủ/điều phối nhóm riêng' : 'đứng vai trụ cột trong tổ chức vững hoặc làm chuyên gia/hợp tác có nền tảng sẵn'}</b>.`,
          deep: `Cung Quan có <b>${quan.catCount} cát tinh / ${quan.satCount} sát tinh</b>${ttText(quan)}, trong khi cung Nô Bộc (${no.desc.names}). Nô Bộc quyết định bạn có dễ tuyển và giữ được người đồng hành đáng tin hay không khi đứng ra cầm cờ.`,
          twist: `Cái ít ai thấy là lộ trình khôn ngoan nhất với lá số này thường là <b>mô hình lai</b>: giữ một nguồn thu ổn định làm đệm vốn, song song xây sản phẩm hoặc thương hiệu cá nhân riêng trước khi nhảy hẳn.`,
          warn: `Hạn chế nghỉ việc nóng vội khi chưa có quỹ dự phòng tối thiểu 6 tháng chi phí sống và 1 tệp khách hàng/nguồn lực thật.`,
          one: `Đứng trên nền chắc trước, cầm lái riêng sau — không đánh cược cả gia tài vào một cú nhảy.`
        }),
        action: `Kiểm tra quỹ dự phòng hiện tại: nếu chưa đủ 6 tháng, ưu tiên tích đệm trước khi mở rộng làm riêng.`
      },
      {
        num: 9, tag: 'DÒNG TIỀN VÀO',
        visual: buildAnatomyCard(tai, 'Giải phẫu cung Tài Bạch'),
        body: buildFiveBeats({
          hook: `Tiền không đến từ chỗ bạn chăm nhất — tiền đến từ đúng đường mở của cung Tài Bạch.`,
          verdict: `Mạch tiền chính của bạn chảy qua: <b>${tB.money}</b>. Điểm nền cung Tài Bạch (${scoreLabel(tai.score).text}).`,
          deep: `Tài Bạch đóng tại <b>${tai.chi} (${tai.hanh})</b>, chính tinh <b>${tai.desc.names}</b>${ttText(tai)}, Trường Sinh <b>${tai.truongSinh}</b>, hội <b>${auxText(tai)}</b>. Cộng hưởng cùng <b>Hóa Lộc tại ${hoaLocLoc.cung}</b>, tiền đến dày nhất khi bạn giải quyết được bài toán rõ ràng cho người khác thay vì bán sức thuần túy.`,
          twist: `Cái ít ai thấy là lá số này không giàu lên bằng mánh lẻ — nó giàu lên nhờ <b>hệ thống lặp lại</b> (tệp khách quen, quy trình chuẩn, tài sản tích lũy dần).`,
          warn: `Thấy tiền về thuận dễ nảy tâm lý chủ quan bỏ qua khâu sổ sách và hợp đồng; lúc đó lỗ nằm ở chi tiết chứ không nằm ở doanh thu.`,
          one: `Khóa chặt 1 dòng thu chính từ "${tB.money}" rồi mới nhân bản sang kênh thứ hai.`
        }),
        action: `Thống kê 80% thu nhập 6 tháng qua đến từ đâu và dành thêm 30% thời gian để làm sâu đúng kênh đó.`
      },
      {
        num: 10, tag: 'LỖ RÒ TÀI CHÍNH',
        visual: buildAnatomyCard(tai, 'Tài Bạch · Rủi ro thất thoát'),
        body: buildFiveBeats({
          hook: `Kiếm được tiền là năng lực; giữ được tiền qua lúc cảm xúc lên mới là bản lĩnh.`,
          verdict: `Lỗ rò tiền lớn nhất của lá số nằm ở: <b>${tai.satCount >= 2 ? 'chi tiêu bốc đồng, cả nể hoặc xuống tiền quá nhanh khi sát tinh kích hoạt' : 'ôm kỳ vọng quá cao ở mảng ' + hoaKyLoc.cung + ' hoặc gồng giúp người không đúng chỗ'}</b>.`,
          deep: `Tại cung Tài Bạch ${tai.satCount > 0 ? `có <b>${tai.satCount} sát/ám tinh</b> (${tai.aux.filter(s => SAT_TINH.includes(s)).join(', ')})` : '<b>không có sát tinh nặng</b>'}${ttText(tai)}. Đối chiếu sang <b>${hoaKyLoc.star} Hóa Kỵ (${hoaKyLoc.cung})</b>, bạn rất dễ mất tiền trong hai trạng thái: quá hào phóng vì sĩ diện/tình cảm, hoặc quyết định vội để gỡ lại một khoản vừa hụt.`,
          twist: `Cái ít ai thấy là tiền thất thoát không chỉ là khoản lỗ lớn — mà là hàng chục khoản nhỏ "tiện tay chi" lặp đi lặp lại mỗi tháng.`,
          warn: `Hạn chế cho vay theo cảm tình không giấy tờ và không dồn toàn bộ vốn vào một kèo hứa lãi cao bất thường.`,
          one: `Chặn được chi cảm xúc và kèo mập mờ là tài sản tự tăng mà không cần kiếm thêm.`
        }),
        action: `Tách riêng 2 tài khoản: chi tiêu vận hành và tích lũy cứng — trích tự động ngay ngày nhận thu nhập.`
      },
      {
        num: 11, tag: 'ĐIỀN TRẠCH · TÀI SẢN',
        visual: buildAnatomyCard(dien, 'Giải phẫu cung Điền Trạch') + buildYearMatrix(matrixRows, targetYear),
        body: buildFiveBeats({
          hook: `Mua đúng nhịp thì tài sản nuôi lại mình; mua sai nhịp thì mình phải gồng nuôi tài sản.`,
          verdict: `Cung Điền Trạch (${dien.desc.names} tại ${dien.chi}). ${dien.score >= 62 ? 'Nền tích sản đẹp — giữ dài hạn cực có lợi.' : 'Nên ưu tiên pháp lý sạch và an cư từng bước, tránh lướt sóng vay đòn bẩy quá căng.'}`,
          deep: `Điền Trạch mang khí Trường Sinh <b>${dien.truongSinh}</b>${ttText(dien)}, hội <b>${auxText(dien)}</b>. Đối chiếu theo chu kỳ các năm gần đây, những năm cột <i>Nhà đất</i> sáng (<i>Bứt phá / Thuận</i>) là cửa xuống tiền giữ nền đẹp nhất; những năm <i>Thận trọng / Tránh vội</i> chỉ nên gom tiền mặt và rà pháp lý.`,
          twist: `Cái ít ai thấy là lá số này giữ tài sản càng lâu càng nở giá — bán non vì nóng ruột thường là tiếc nuối lớn nhất.`,
          warn: `Hạn chế ký giấy tờ nhà đất khi còn mập mờ ranh giới, đồng sở hữu miệng hoặc gánh lãi vay vượt 35% thu nhập ổn định hàng tháng.`,
          one: `An cư và tích sản theo nhịp ma trận 8 năm, lấy pháp lý sạch làm điều kiện tiên quyết.`
        }),
        action: `Đối chiếu các năm cột "Nhà đất" xanh trong ma trận để lên lịch tích vốn trả trước thay vì mua gấp.`
      },
      {
        num: 12, tag: 'QUÝ NHÂN · TIỂU NHÂN',
        visual: buildAnatomyCard(no, 'Giải phẫu cung Nô Bộc'),
        body: buildFiveBeats({
          hook: `Đi xa nhờ người nâng đỡ, vấp ngã thường cũng từ người mình tin quá sớm.`,
          verdict: `Cung Nô Bộc (${no.desc.names} tại ${no.chi}) — ${no.score >= 60 ? 'bạn có duyên gặp cộng sự giỏi nếu biết lọc người cùng chuẩn.' : 'quan hệ làm việc cần ranh giới, giấy tờ rõ ràng trước khi giao việc lớn.'}`,
          deep: `Quý nhân thật của bạn thường mang nét <b>Hóa Khoa (${hoaKhoaLoc.cung})</b>: nói thẳng, làm chắc, giúp bạn sửa lỗi thay vì tâng bốc. Ngược lại, nhóm dễ gây mệt thường đi kèm ${no.satCount > 0 ? `<b>${no.satCount} sát tinh</b> ở Nô Bộc (${no.aux.filter(s => SAT_TINH.includes(s)).join(', ')})` : 'rủi ro giao tiếp ngầm ở Nô Bộc'}${ttText(no)} — hay hứa hay, đổ lỗi khi có sự cố.`,
          twist: `Cái ít ai thấy là người từng góp ý khó nghe nhất đôi khi lại chính là người kéo bạn ra khỏi hố sâu khi khó khăn.`,
          warn: `Không hùn vốn, chia cổ phần hoặc giao quyền tài chính chỉ dựa trên "chơi thân lâu năm" mà thiếu văn bản chốt trách nhiệm.`,
          one: `Chọn đồng đội theo hành động dưới áp lực, không chọn theo lời nói lúc mọi thứ đang êm.`
        }),
        action: `Ghi rõ trách nhiệm, mốc bàn giao và điều kiện rút lui cho mọi hợp tác đang chạy.`
      },
      {
        num: 13, tag: 'PHỤ MẪU',
        visual: buildAnatomyCard(phumau, 'Giải phẫu cung Phụ Mẫu'),
        body: buildFiveBeats({
          hook: `Rất nhiều quyết định trưởng thành của bạn vẫn đang chịu bóng của mối quan hệ với song thân.`,
          verdict: `Cung Phụ Mẫu (${phumau.desc.names} tại ${phumau.chi}). Cách giữ bình an bền nhất là: <b>hiếu thuận bằng hành động thiết thực và giữ khoảng thở tôn trọng lẫn nhau</b>.`,
          deep: `Phụ Mẫu mang Trường Sinh <b>${phumau.truongSinh}</b>${ttText(phumau)}, hội <b>${auxText(phumau)}</b>. ${phumau.score >= 60 ? 'Gia đạo có nền nâng đỡ tốt, dễ được lời khuyên hoặc điểm tựa tinh thần lúc cần.' : 'Dễ có khoảng cách thế hệ hoặc khác cách nghĩ; càng sống quá sát hoặc tranh luận đúng sai càng dễ căng thẳng.'}`,
          twist: `Cái ít ai thấy là bạn không cần chứng minh mình đúng với cha mẹ — sự ổn định của cuộc sống bạn chính là câu trả lời mạnh nhất.`,
          warn: `Tránh trút áp lực công việc lên người nhà hoặc lôi chuyện cũ ra nhắc lại mỗi khi bất đồng quan điểm.`,
          one: `Giữ khoảng cách vừa đủ để thương được lâu.`
        }),
        action: `Chủ động gọi hoặc thăm song thân vào khung giờ cố định mỗi tuần với tâm thế lắng nghe, không tranh cãi.`
      },
      {
        num: 14, tag: 'PHU THÊ',
        visual: buildAnatomyCard(phu, 'Giải phẫu cung Phu Thê'),
        body: buildFiveBeats({
          hook: ageAm < 18 ? `Người hợp để chơi cùng và học cùng ở tuổi ${ageAm} thường là người giúp bạn bình tĩnh và tiến bộ hơn.` : `Bạn đời hợp với lá số không phải người giống hệt bạn — mà là người cân được đúng chỗ bạn thiếu.`,
          verdict: ageAm < 18 ? `Giai đoạn hiện tại (tuổi ${ageAm}), cung này phản ánh trước hết <b>cách bạn kết bạn và tương tác trong gia đình</b> — chưa cần luận chuyện hôn nhân.` : `Cung Phu Thê <b>${phu.desc.names}</b> hợp với mẫu người: <b>${pB.edge}</b>.`,
          deep: `Đóng tại <b>${phu.chi} (${phu.hanh})</b>, Trường Sinh <b>${phu.truongSinh}</b>${ttText(phu)}, hội <b>${auxText(phu)}</b>. Do Mệnh là ${mainStarName}, bạn cần một mối quan hệ tôn trọng nhịp riêng nhưng vẫn có trục trách nhiệm rõ ràng — ${pB.love}.`,
          twist: `Cái ít ai thấy là người bạn đời tốt nhất của lá số này thường không làm bạn hồi hộp kiểu kịch tính — mà làm bạn <b>nhẹ đầu và muốn tiến lên</b>.`,
          warn: `${phu.satCount >= 2 ? 'Có nhiều sát/ám tinh ở Phu Thê nên càng phải chậm lại ở giai đoạn tìm hiểu; cưới vội dễ vấp chuyện kiểm soát.' : 'Đừng vì quá bận việc ngoài mà bỏ rơi sự kết nối nhỏ mỗi ngày trong nhà.'}`,
          one: `Chọn người khiến bạn bình tĩnh hơn khi ở cạnh, không chỉ nồng nhiệt lúc đầu.`
        }),
        action: `Nói rõ 3 điều không thể thương lượng trong đời sống chung và lắng nghe 3 điều tương tự từ đối phương.`
      },
      {
        num: 15, tag: 'XUNG ĐỘT LẶP LẠI',
        visual: buildAnatomyCard(phu, 'Phu Thê · Vòng lặp cãi vã'),
        body: buildFiveBeats({
          hook: `Cãi nhau 10 lần thường chỉ xoay quanh đúng 1 kịch bản chưa ai chịu nói thẳng.`,
          verdict: `Kịch bản xung đột dễ lặp lại nhất của bạn là: <b>${mB.trap}</b> va vào nhu cầu cảm xúc chưa được nói thành lời ở cung Phu Thê (${phu.desc.main}).`,
          deep: `Khi áp lực tại <b>${hoaKyLoc.cung} (Hóa Kỵ)</b> dâng cao, bạn thường thu mình hoặc nói ngắn gọn quá lạnh. Đối phương không hiểu bạn đang mệt, lại tưởng bạn hết thương — thế là vòng lặp trách móc – phòng thủ tự động chạy.`,
          twist: `Cái ít ai thấy là hầu hết những trận cãi lớn đều có thể cắt ngay từ phút thứ 2 nếu có một người dám nói: "Hôm nay mình đang kiệt sức, chưa nói chuyện này được."`,
          warn: `Hạn chế im lặng kéo dài để trừng phạt hoặc dùng từ ngữ tuyệt đối ("lúc nào cũng", "chẳng bao giờ") khi đang nóng.`,
          one: `Sửa cách mở lời lúc mệt là phá được 80% vòng lặp cãi vã.`
        }),
        action: `Thống nhất tín hiệu tạm nghỉ 20 phút khi cuộc nói chuyện bắt đầu lên giọng — quay lại khi cả hai đã hạ nhiệt.`
      },
      {
        num: 16, tag: 'GIỮ HAY BUÔNG',
        visual: buildAnatomyCard(phu, 'Ngưỡng quyết định giữ hay buông'),
        body: buildFiveBeats({
          hook: `Câu khó nhất không phải là chịu đựng được bao lâu — mà là chịu đựng để đi tới đâu.`,
          verdict: `<b>Giữ</b> khi cả hai còn tôn trọng nhau và cùng sửa được hành vi cụ thể. <b>Buông</b> khi đã mất tôn trọng nền tảng, lặp lại tổn thương cốt lõi mà không có bất kỳ bước thay đổi thật nào.`,
          deep: `Với nền Phu Thê (${scoreLabel(phu.score).text}) và Mệnh <b>${mainStarName}</b>, bạn thường gồng lâu hơn người ngoài nghĩ vì sợ thất bại hoặc thương trách nhiệm chung. Nhưng lá số này không thưởng cho việc tự bào mòn mình trong một quan hệ một chiều.`,
          twist: `Cái ít ai thấy là ranh giới rõ ràng không giết chết mối quan hệ — nó là phép thử trung thực nhất để biết ai thật sự muốn đi tiếp cùng bạn.`,
          warn: `Đừng ra quyết định chia tay hay quay lại chỉ vì cô đơn, áp lực gia đình hoặc một phút hụt hẫng.`,
          one: `Đo bằng hành vi thay đổi trong 90 ngày, không đo bằng lời hứa.`
        }),
        action: `Nếu đang lưỡng lự: đặt 1 mốc đánh giá rõ ràng sau 60–90 ngày với 2 thay đổi cụ thể cần thấy từ cả hai phía.`
      },
      {
        num: 17, tag: 'TỔ ẤM · HẬU PHƯƠNG',
        visual: buildAnatomyCard(tu, 'Cung Tử Tức & nếp gia đình'),
        body: buildFiveBeats({
          hook: `Nhà là nơi hồi pin — nếu về nhà mà vẫn phải gồng thì ra đường rất dễ sập.`,
          verdict: `Tổ ấm hợp với lá số có nền <b>Tử Tức + Điền Trạch</b> là nếp nhà <b>ấm, rõ quy tắc sinh hoạt, ít so bì với bên ngoài</b>.`,
          deep: `Cung Tử Tức đóng tại <b>${tu.chi}</b> có <b>${tu.desc.names}</b>${ttText(tu)}, Trường Sinh <b>${tu.truongSinh}</b>. Đây là trục cho thấy cách bạn nuôi dưỡng thế hệ sau hoặc chăm chút không gian chung: càng gọn gàng, đều nhịp và minh bạch, tinh thần càng vững.`,
          twist: `Cái ít ai thấy là chất lượng giấc ngủ và sự yên tĩnh ở nhà ảnh hưởng trực tiếp tới khả năng ra quyết định tiền bạc của cung Tài Bạch.`,
          warn: `Đừng đem năng lượng tranh thắng nơi làm việc về nhà làm luật cho người thân.`,
          one: `Giữ nếp nhà gọn và ấm là giữ bình ắc-quy cho cả lá số.`
        }),
        action: `Thiết lập 1 nghi thức chung đơn giản mỗi tuần (bữa tối không điện thoại hoặc buổi dọn gọn không gian sống).`
      },
      {
        num: 18, tag: 'SỨC KHỎE',
        visual: buildAnatomyCard(tat, 'Giải phẫu cung Tật Ách'),
        body: buildFiveBeats({
          hook: `Cơ thể không báo lỗi bằng thông báo đỏ — nó tích dần cho tới lúc bắt bạn dừng hẳn.`,
          verdict: `Cung Tật Ách (${tat.desc.names} tại ${tat.chi}). Điểm yếu sinh học cần canh nhất là <b>giấc ngủ, thần kinh căng thẳng và nhịp ăn uống thất thường khi chạy áp lực</b>.`,
          deep: `Tật Ách ${tat.satCount > 0 ? `có <b>${tat.satCount} sát/ám tinh</b> (${tat.aux.filter(s => SAT_TINH.includes(s)).join(', ')})` : '<b>không có sát tinh nặng</b>'}${ttText(tat)}, Trường Sinh <b>${tat.truongSinh}</b>. Hành cung <b>${tat.hanh}</b> tương tác trực tiếp với bản mệnh <b>${banMenhHanh}</b> nhắc bạn đừng xem nhẹ các dấu hiệu nhỏ như mỏi cổ vai, trào ngược hoặc tỉnh giấc giữa đêm.`,
          twist: `Cái ít ai thấy là với lá số này, tập vừa sức đều đặn 30 phút mỗi ngày hiệu quả hơn gấp nhiều lần việc dồn tập nặng theo hứng rồi bỏ.`,
          warn: `Tuyệt đối không dùng cà phê/nước tăng lực để ép cơ thể chạy bù cho giấc ngủ thiếu kéo dài.`,
          one: `Giữ được giấc ngủ và nhịp vận động là giữ được độ sắc của đầu óc.`
        }),
        action: `Khám tổng quát định kỳ 1 lần/năm và chốt giờ đi ngủ cố định trước nửa đêm ít nhất 5 ngày/tuần.`
      },
      {
        num: 19, tag: 'MẠNG LƯỚI BẠN BÈ',
        visual: buildAnatomyCard(no, 'Nô Bộc · Lọc vòng quan hệ'),
        body: buildFiveBeats({
          hook: `Bạn không cần 50 mối quan hệ xã giao — bạn chỉ cần 5 người không rời đi khi trời mưa.`,
          verdict: `Vòng quan hệ hợp với ${name} là <b>ít mà chất</b>: người làm thật, giữ lời và cùng tầng giá trị dài hạn.`,
          deep: `Cung Nô Bộc (${no.desc.names}) kết nối chặt với cung Thiên Di. Khi bạn giữ vòng thân thiết gọn và rõ tiêu chuẩn, cơ hội chất lượng tự chảy vào qua lời giới thiệu đáng tin thay vì ồn ào bề mặt.`,
          twist: `Cái ít ai thấy là năng lượng bạn tiết kiệm được nhờ bước ra khỏi 2 nhóm bạn hay than vãn đủ để dựng xong 1 dự án tử tế.`,
          warn: `Tránh nhóm quan hệ chỉ gặp nhau để so bì, kích chi tiêu hoặc kéo vào các cuộc tranh cãi vô bổ.`,
          one: `Nâng chuẩn người đi cạnh là nâng chuẩn chính vận may của bạn.`
        }),
        action: `Chủ động kết nối lại với 2–3 người từng giúp bạn nghĩ rõ hơn trong 30 ngày tới.`
      },
      {
        num: 20, tag: 'ĐI XA & MỞ RỘNG',
        visual: buildAnatomyCard(di, 'Giải phẫu cung Thiên Di'),
        body: buildFiveBeats({
          hook: `Ở mãi trong ao quen, đôi khi bạn không thấy hết được tầm vóc của chính mình.`,
          verdict: `Cung Thiên Di (${di.desc.names} tại ${di.chi}) — ${di.score >= 60 ? '<b>rất hợp đi xa, đổi môi trường hoặc mở rộng thị trường mới</b>.' : '<b>đi xa phải có kế hoạch và điểm tựa rõ</b>, không nên đi kiểu ngẫu hứng.'}`,
          deep: `Thiên Di mang Trường Sinh <b>${di.truongSinh}</b>${ttText(di)}, hội <b>${auxText(di)}</b>. Đối chiếu sang cung Mệnh, bạn bước ra ngoài sẽ tạo được ${di.score >= menh.score ? 'ấn tượng sáng hơn cả khi ở nhà — môi trường rộng là đòn bẩy lớn' : 'sự dè dặt nhất định lúc đầu, nhưng càng đứng vững càng tạo uy tín thật'}.`,
          twist: `Cái ít ai thấy là "đi xa" không nhất thiết là di cư — chỉ cần bước sang một nhóm khách hàng mới, nền tảng mới hoặc tỉnh/thành mới đã đủ kích hoạt cung Thiên Di.`,
          warn: `Đừng rời bỏ nền cũ khi chưa nắm rõ luật chơi, chi phí sinh hoạt và người kết nối đầu tiên ở nơi mới.`,
          one: `Mở rộng theo vòng tròn có chuẩn bị, không đi mù.`
        }),
        action: `Thử nghiệm 1 cơ hội ngoài vùng quen (đối tác, kênh mới hoặc chuyến đi công tác học hỏi) trong quý tới.`
      },
      {
        num: 21, tag: 'ĐẠI VẬN 10 NĂM',
        visual: buildAnatomyCard(dvCung, `Đại vận hiện tại (${dvCung.dvStart}–${dvCung.dvEnd} tuổi) · Cung ${dvCungName}`) + buildYearMatrix(matrixRows, targetYear),
        body: buildFiveBeats({
          hook: `Mười năm đại vận là thời tiết cả một mùa — đi thuận mùa thì tốn ít sức mà được nhiều quả.`,
          verdict: `Ở tuổi <b>${ageAm} (năm ${targetYear})</b>, bạn đang đi trong đại vận cung <b>${dvCungName} (${dvCung.dvStart}–${dvCung.dvEnd} tuổi)</b> · nền cung ở mức <b>${scoreLabel(dvCung.score).text}</b>.`,
          deep: `Chính tinh đại vận là <b>${dvCung.desc.names}</b> tại <b>${dvCung.chi} (${dvCung.hanh})</b>${ttText(dvCung)}, Trường Sinh <b>${dvCung.truongSinh}</b>, hội <b>${auxText(dvCung)}</b>. Đây là chặng ép bạn tập trung sâu nhất vào bài toán của mảng <b>${dvCungName}</b> — mọi kết quả lớn của 10 năm này đều nảy mầm từ đây.`,
          twist: `Cái ít ai thấy là nếu năm lẻ có trồi sụt, đừng hoảng — hãy nhìn đường nền 10 năm của đại vận để quyết định lúc nào nên gom lực, lúc nào nên bung.`,
          warn: `Tránh chạy ngược chủ đề đại vận: đang ở vận tích nền thì đừng đánh bạc liều; đang ở vận bứt phá thì đừng ngồi chờ an toàn tuyệt đối.`,
          one: `Chơi đúng bài của đại vận ${dvCungName} để 10 năm không trôi phí.`
        }),
        action: `Đặt 1 mục tiêu 3 năm khớp thẳng với chủ đề cung "${dvCungName}" và kiểm tra lại mỗi đầu quý.`
      },
      {
        num: 22, tag: `LƯU NIÊN ${targetYear}`,
        visual: buildAnatomyCard(luuCung, `Lưu Niên ${targetYear} (${canChiTarget}) · Cung ${luuNienName}`) + buildMonthChart(months, targetYear, bestMonths, hardMonths),
        body: buildFiveBeats({
          hook: `Năm ${targetYear} (${canChiTarget}) không đều một màu — biết tháng nào đẩy, tháng nào ghìm mới giữ được thắng lợi.`,
          verdict: `Lưu Niên Thái Tuế nhập cung <b>${luuNienName} (${luuCung.chi}, ${scoreLabel(luuCung.score).text})</b>. Cửa mở lớn nhất của năm nằm ở <b>${luuLoc.name} (Lưu Hóa Lộc)</b>; điểm nghẽn phải canh kỹ là <b>${luuKy.name} (Lưu Hóa Kỵ)</b>.`,
          deep: `Theo <b>biểu đồ 12 tháng Âm lịch năm ${targetYear}</b>, 3 tháng sáng nhất là <b>${bestMonths.map(m => 'T' + m.m + ' (' + m.chi + ')').join(', ')}</b>; 2 tháng cần chậm nhịp là <b>${hardMonths.map(m => 'T' + m.m + ' (' + m.chi + ')').join(', ')}</b>. Các điểm kích hoạt động nổi bật trong năm (<i>bất trùng bất động</i>): <b>${luuHits.length ? luuHits.map(h => h.text).join('; ') : 'không có sao sát/lộc trùng phùng đột biến — nhịp năm đi đều theo năng lực cung'}</b>.`,
          twist: `Cái ít ai thấy là năm có Lưu Hóa Kỵ ở ${luuKy.name} thường không xấu nếu bạn chủ động dọn sạch nợ tồn, rà giấy tờ và chốt quy trình ngay từ đầu năm.`,
          warn: `Hạn chế bung vốn lớn hoặc đổi hướng đột ngột vào đúng 2 tháng đáy (${hardMonths.map(m => 'Tháng ' + m.m).join(', ')}) của năm ${targetYear}.`,
          one: `Ưu tiên tiến chắc ở ${bestMonths.map(m => 'T' + m.m).join('/')}, giữ nhịp phòng thủ ở ${hardMonths.map(m => 'T' + m.m).join('/')}.`
        }),
        action: `Đánh dấu ngay lịch 3 tháng thuận (${bestMonths.map(m => 'T' + m.m).join(', ')}) để chốt việc quan trọng và 2 tháng chậm (${hardMonths.map(m => 'T' + m.m).join(', ')}) để rà soát, nghỉ ngơi.`
      },
      {
        num: 23, tag: 'KẾ HOẠCH 90 NGÀY',
        visual: buildAnatomyCard(menh, 'Trục xuất phát 90 ngày tới'),
        body: buildFiveBeats({
          hook: `Xem lá số xong mà không đổi 3 việc trong 90 ngày thì lá số chỉ là câu chuyện đọc cho vui.`,
          verdict: `Ba việc tạo đòn bẩy mạnh nhất cho ${name} trong 90 ngày tới được rút thẳng từ bộ trục <b>${hoaLocLoc.cung} (Lộc) · ${hoaKyLoc.cung} (Kỵ) · ${dvCungName} (Đại vận)</b>.`,
          deep: `<b>1) Công việc & Tiền (Ngày 1–30):</b> Chốt 1 mũi nhọn duy nhất tại mảng <b>${hoaLocLoc.cung}</b> theo thế mạnh "${qB.edge}", cắt bớt 2 việc phụ gây loãng.<br><b>2) Chặn lỗ rò (Ngày 31–60):</b> Dọn sạch 1 điểm nghẽn đang treo ở mảng <b>${hoaKyLoc.cung}</b> (giấy tờ, ranh giới, chi tiêu cảm xúc hoặc thói quen trì hoãn).<br><b>3) Giữ nền bền (Ngày 61–90):</b> Cố định giờ ngủ và nhịp vận động của cung <b>Tật Ách (${tat.chi})</b> cùng 1 cam kết nền cho đại vận <b>${dvCungName}</b>.`,
          twist: `Cái ít ai thấy là bạn không cần làm cả 10 việc lớn — hoàn thành dứt điểm đúng 3 việc này sẽ tự kéo điểm vận lên một nấc mới.`,
          warn: `Đừng biến kế hoạch 90 ngày thành danh sách 15 mục tiêu để rồi tuần thứ 3 bỏ hết.`,
          one: `1 mũi nhọn để tiến, 1 lỗ rò để vá, 1 thói quen nền để giữ.`
        }),
        action: `Chọn ngày mai bắt đầu Việc 1, ghi hạn chót 30 ngày lên lịch và không thêm việc mới cho đến khi xong.`
      }
    ];

        // Cá nhân hóa theo độ tuổi & chuẩn văn phong (tránh áp dụng máy móc cho người dưới 25 tuổi)
    const isYoung = ageAm < 25;
    const isMature = ageAm >= 40;
    const ageRewrite = (txt) => {
      if (!txt || typeof txt !== 'string') return txt;
      let s = txt;
      // Gỡ mọi con số /100 tự đặt còn sót trong câu
      s = s.replace(/\s*\(\d{1,3}\/100(?:,\s*[^)]*)?\)/g, '');
      s = s.replace(/điểm nền (?:cung [^\s]+ )?đạt \d{1,3}\/100/gi, 'nền cung tương đối ổn định');
      s = s.replace(/Cung Nô Bộc\)/g, 'Cung Nô Bộc');
      s = s.replace(/\b(Mệnh|Phúc Đức|Quan|Tài|Phụ Mẫu|Điền Trạch|Phu Thê|Thiên Di|Tật Ách|Nô Bộc|Tử Tức|Huynh Đệ)\s*\(\d{1,3}\)/g, '$1');
      s = s.replace(/,\s*\d{1,3}\/100/g, '');
      s = s.replace(/\s+\d{1,3}\/100/g, '');
      s = s.replace(/\d{1,3}\/100/g, '');
      if (ageAm < 18) {
        s = s.replace(/đời sống hôn nhân|chuyện vợ chồng|bạn đời|cưới vội/gi, 'tình cảm gia đình và bạn bè đồng trang lứa');
      }
      if (isYoung) {
        s = s.replace(/làm chuyên môn thật sâu rồi tách làm chủ\/điều phối nhóm riêng/g, 'học sâu một kỹ năng cốt lõi và tích lũy kinh nghiệm thực tế trước khi nghĩ tới làm riêng');
        s = s.replace(/chia cổ phần hoặc giao quyền tài chính chỉ dựa trên "chơi thân lâu năm"/g, 'hợp tác làm ăn hoặc cho bạn bè vay tiền chỉ vì cả nể');
        s = s.replace(/tệp khách hàng quen, quy trình chuẩn, tài sản tích lũy dần/g, 'kỹ năng nghề chắc tay, uy tín cá nhân và thói quen tiết kiệm sớm');
        s = s.replace(/gánh lãi vay vượt 35% thu nhập ổn định hàng tháng/g, 'vay mượn vượt quá khả năng tự chi trả hàng tháng');
        s = s.replace(/tách làm chủ\/điều phối nhóm riêng/g, 'xây nền chuyên môn trước rồi mới tự chủ');
        s = s.replace(/công việc hiện tại trên thang 10 theo 2 tiêu chí: đúng sở trường/g, 'ngành học hoặc công việc đầu đời theo 2 tiêu chí: hợp tính cách');
        s = s.replace(/không rõ KPI hoặc nơi công sức không được đo bằng kết quả thật/g, 'thiếu định hướng rõ ràng hoặc không có người kèm cặp nghiêm túc');
        s = s.replace(/Cấm bung vốn lớn/g, 'Hạn chế quyết định vội vàng');
        s = s.replace(/Cấm nghỉ việc nóng vội/g, 'Tránh bỏ ngang học tập hoặc công việc khi chưa có phương án thay thế');
        s = s.replace(/Cấm quyết định lớn, ký kết hoặc cắt quan hệ/g, 'Tránh quyết định vội, hứa chắc hoặc cắt liên lạc');
        s = s.replace(/Cấm ký giấy tờ nhà đất/g, 'Cẩn trọng trước các cam kết tài chính lớn');
        s = s.replace(/Tuyệt đối không cho vay theo cảm tính/g, 'Hạn chế cho vay theo cảm tính');
        s = s.replace(/Tuyệt đối không dùng cà phê\/nước tăng lực/g, 'Hạn chế lạm dụng cà phê/nước tăng lực');
      } else {
        s = s.replace(/Cấm bung vốn lớn/g, 'Hạn chế bung vốn lớn');
        s = s.replace(/Cấm nghỉ việc nóng vội/g, 'Tránh nghỉ việc vội vàng');
        s = s.replace(/Cấm quyết định lớn, ký kết hoặc cắt quan hệ/g, 'Tránh quyết định lớn hoặc cắt quan hệ');
        s = s.replace(/Cấm ký giấy tờ nhà đất/g, 'Cẩn trọng khi ký giấy tờ tài sản');
        s = s.replace(/Tuyệt đối không/g, 'Hạn chế');
      }
      if (isMature) {
        s = s.replace(/trước khi nghĩ tới làm riêng/g, 'giữ vững nguồn lực ổn định');
      }
      return s;
    };
    const ageContextNote = isYoung
      ? `Ở tuổi ${ageAm}, trọng tâm nên đặt vào học tập, rèn kỹ năng nền tảng, chọn môi trường tốt và hiểu mình trong chuyện tình cảm — đây là góc nhìn chiêm nghiệm truyền thống để bạn tham khảo.`
      : isMature
        ? `Ở tuổi ${ageAm}, trọng tâm nên đặt vào giữ nhịp bền vững, cân bằng sức khỏe, gia đạo và truyền kinh nghiệm — đây là góc nhìn chiêm nghiệm truyền thống để bạn tham khảo.`
        : `Ở tuổi ${ageAm}, trọng tâm nên đặt vào phát triển sự nghiệp, tích lũy tài chính kỷ luật và xây dựng mối quan hệ bền lâu — đây là góc nhìn chiêm nghiệm truyền thống để bạn tham khảo.`;
    const menhObj = cungInfo['Mệnh'];
    const phuObj = cungInfo['Phu Thê'];
    const dualNote = (obj, label) => {
      if (!obj || !obj.stars) return '';
      const notes = [];
      if (obj.stars.length >= 2) {
        notes.push(`${label} có <b>song tinh đồng cung (${obj.desc.names})</b> — cần đọc kết hợp cả hai sao, không tách riêng một sao.`);
      }
      if (obj.desc && obj.desc.bright === 'Hãm') {
        notes.push(`${label} có sao ở thế <b>Hãm</b> — năng lượng dễ chậm hoặc nhiều thử thách hơn bình thường, nên đi chắc thay vì kỳ vọng thuận lợi ngay.`);
      }
      if (obj.ttBadges && obj.ttBadges.length) {
        notes.push(`${label} gặp <b>${obj.ttBadges.join('/')}</b> — nhịp phát triển giai đoạn đầu thường chậm lại rồi mới ổn định.`);
      }
      return notes.join(' ');
    };
    const menhDual = dualNote(menhObj, 'Cung Mệnh');
    const phuDual = dualNote(phuObj, 'Cung Phu Thê');

    sections.forEach(sec => {
      if ((sec.num === 1 || sec.num === 2) && menhDual) {
        sec.body = (sec.body || '') + `<p style="margin-top:6px"><i>Lưu ý song tinh &amp; độ sáng:</i> ${menhDual}</p>`;
      }
      if (sec.num === 14 && phuDual) {
        sec.body = (sec.body || '') + `<p style="margin-top:6px"><i>Lưu ý song tinh &amp; độ sáng:</i> ${phuDual}</p>`;
      }
      ['hook', 'verdict', 'body', 'twist', 'warning', 'oneLine', 'action'].forEach(k => {
        if (sec[k]) sec[k] = ageRewrite(sec[k]);
      });
      if (sec.num === 1 || sec.num === 21 || sec.num === 23) {
        sec.action = (sec.action ? sec.action + ' ' : '') + ageContextNote;
      }
    });

    return {
      input: { ...input }, name, gender, calendar: isLunar ? 'lunar' : 'solar',
      lunar, canChiYear, canChiTarget, targetYear,
      napAm: napAmName, banMenhHanh, cucNapAm, cucName: cuc.name, cucVal: cuc.val,
      isThuan, menhIdx, thanIdx, thanCungName,
      mainStarName, mainStarBright, ageAm,
      dvCungName, dvStart: dvCung.dvStart, dvEnd: dvCung.dvEnd,
      luuNienName, tuanPair, trietPair,
      amDuongThuan, diaState, patterns, originType, heritageScore, luuHits,
      tuHoaCards, matrixRows, months, bestMonths, hardMonths,
      cungInfo, sections
    };
  }

  global.TKD23 = {
    STAR_BLADE, CAN, CHI, CUNG_NAMES, TU_HOA, STARS,
    solarToLunar, buildReading,
    version: '4.0'
  };
})(typeof window !== 'undefined' ? window : globalThis);
