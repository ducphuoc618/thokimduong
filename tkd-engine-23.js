/* Thổ Kim Đường — Engine Luận Giải Tử Vi 23 Mục Tự Động (Client-side, 0 Backend, 0 API Cost) */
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
      slug: 'tu-vi', role: 'Đế Vương', hanh: 'Thổ', group: 'Bắc Đẩu',
      core: 'Cốt cách dẫn dắt, trọng thể diện và có thiên hướng muốn nắm quyền quyết định tổng thể thay vì làm việc vụn vặt.',
      bright: 'Khi sáng sủa (Miếu/Vượng), bạn có uy tín tự nhiên, dễ quy tụ người giỏi và biết điều phối nguồn lực đúng lúc.',
      dim: 'Khi đứng thế yếu, sự tự tôn dễ hóa thành bảo thủ hoặc ôm đồm một mình, khó giao việc vì sợ người khác làm chưa tới.',
      career: 'Hợp vai trò quản lý, điều phối dự án, chủ doanh nghiệp, tư vấn chiến lược hoặc xây dựng thương hiệu cá nhân.',
      money: 'Tiền đến từ vị thế, uy tín và khả năng đứng mũi chịu sào hơn là từ đầu cơ chớp nhoáng.',
      love: 'Trong tình cảm, bạn cần người đủ chín chắn để tôn trọng không gian làm chủ của mình và dám nói thẳng khi cần.',
      health: 'Chú ý căng thẳng do gánh trách nhiệm, hệ tiêu hóa và giấc ngủ khi ôm nhiều việc cùng lúc.',
      brightness: ['Bình', 'Đắc', 'Vượng', 'Bình', 'Đắc', 'Vượng', 'Miếu', 'Miếu', 'Vượng', 'Đắc', 'Đắc', 'Bình']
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
      brightness: ['Miếu', 'Hãm', 'Vượng', 'Vượng', 'Miếu', 'Bình', 'Miếu', 'Hãm', 'Đắc', 'Vượng', 'Miếu', 'Bình']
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
      brightness: ['Hãm', 'Hãm', 'Vượng', 'Vượng', 'Vượng', 'Miếu', 'Miếu', 'Đắc', 'Đắc', 'Bình', 'Hãm', 'Hãm']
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
      brightness: ['Vượng', 'Miếu', 'Đắc', 'Bình', 'Miếu', 'Bình', 'Vượng', 'Miếu', 'Đắc', 'Bình', 'Miếu', 'Bình']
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
      brightness: ['Vượng', 'Hãm', 'Bình', 'Miếu', 'Bình', 'Miếu', 'Hãm', 'Hãm', 'Vượng', 'Hãm', 'Bình', 'Miếu']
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
      brightness: ['Bình', 'Đắc', 'Miếu', 'Hãm', 'Vượng', 'Hãm', 'Bình', 'Đắc', 'Miếu', 'Hãm', 'Vượng', 'Hãm']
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
      brightness: ['Miếu', 'Miếu', 'Miếu', 'Bình', 'Vượng', 'Đắc', 'Vượng', 'Miếu', 'Đắc', 'Bình', 'Miếu', 'Đắc']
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
      brightness: ['Miếu', 'Miếu', 'Hãm', 'Hãm', 'Hãm', 'Hãm', 'Bình', 'Đắc', 'Đắc', 'Vượng', 'Miếu', 'Miếu']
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
      brightness: ['Vượng', 'Hãm', 'Miếu', 'Miếu', 'Bình', 'Bình', 'Vượng', 'Hãm', 'Đắc', 'Miếu', 'Bình', 'Vượng']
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
      brightness: ['Miếu', 'Đắc', 'Miếu', 'Hãm', 'Đắc', 'Bình', 'Miếu', 'Đắc', 'Miếu', 'Hãm', 'Đắc', 'Bình']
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
      brightness: ['Miếu', 'Vượng', 'Miếu', 'Miếu', 'Vượng', 'Hãm', 'Miếu', 'Vượng', 'Đắc', 'Hãm', 'Miếu', 'Hãm']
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
      brightness: ['Vượng', 'Đắc', 'Miếu', 'Bình', 'Bình', 'Bình', 'Vượng', 'Đắc', 'Miếu', 'Bình', 'Bình', 'Bình']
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

  function buildReading(input) {
    const name = (input.name || 'Bạn').trim();
    const isLunar = input.calendar === 'lunar';
    const dd = Math.max(1, Math.min(31, parseInt(input.day, 10) || 1));
    const mm = Math.max(1, Math.min(12, parseInt(input.month, 10) || 1));
    const yy = Math.max(1920, Math.min(2040, parseInt(input.year, 10) || 1995));
    const hourChi = Math.max(0, Math.min(11, parseInt(input.hour, 10) || 0));
    const gender = input.gender === 'nu' ? 'nu' : 'nam';
    const targetYear = Math.max(1950, Math.min(2060, parseInt(input.targetYear, 10) || 2026));

    const lunar = isLunar ? { day: dd, month: mm, year: yy, leap: 0 } : solarToLunar(dd, mm, yy, 7);
    const canYear = ((lunar.year - 4) % 10 + 10) % 10;
    const chiYear = ((lunar.year - 4) % 12 + 12) % 12;
    const canTarget = ((targetYear - 4) % 10 + 10) % 10;
    const chiTarget = ((targetYear - 4) % 12 + 12) % 12;

    const [napAmName, banMenhHanh] = napAmOf(lunar.year);
    const isDuong = (canYear % 2 === 0);
    const isThuan = (isDuong && gender === 'nam') || (!isDuong && gender === 'nu');

    // Cung Mệnh & Cung Thân (Dần = 2)
    const menhIdx = (2 + (lunar.month - 1) - hourChi + 24) % 12;
    const thanIdx = (2 + (lunar.month - 1) + hourChi) % 12;

    // Cung đóng Ngũ Hành Cục (theo Ngũ Hổ Độn tại cung Dần -> cung Mệnh)
    const canDan = ((canYear % 5) * 2 + 2) % 10;
    const offsetFromDan = (menhIdx - 2 + 12) % 12;
    const canMenh = (canDan + offsetFromDan) % 10;
    const cucHanh = CAN_HANH[canMenh] || banMenhHanh;
    const cuc = CUC_INFO[cucHanh] || CUC_INFO['Thổ'];

    const houses = placeStars(menhIdx, cuc.val, lunar.day);
    const getCung = (step) => (menhIdx + step) % 12; // 0: Mệnh, 1: Phụ, 2: Phúc, ... (thuận)
    const cungInfo = {};
    CUNG_NAMES.forEach((cn, i) => {
      const idx = getCung(i);
      const stars = houses[idx];
      cungInfo[cn] = {
        idx, chi: CHI[idx], stars,
        desc: describeStars(stars, idx, `cung ${cn}`)
      };
    });

    // Tìm tên cung Thân
    let thanCungName = 'Mệnh';
    CUNG_NAMES.forEach((cn, i) => {
      if (getCung(i) === thanIdx) thanCungName = cn;
    });

    const mainStarName = cungInfo['Mệnh'].stars[0] || 'Vô Chính Diệu';
    const mainStar = STARS[mainStarName];
    const oppIdx = (menhIdx + 6) % 12;
    const oppStars = houses[oppIdx];
    const tuHoa = TU_HOA[canYear];

    // Tuổi mụ & Đại vận hiện tại
    const age = Math.max(1, targetYear - lunar.year + 1);
    const dvStep = Math.floor(Math.max(0, age - cuc.val) / 10);
    const dvIdx = isThuan ? (menhIdx + dvStep) % 12 : (menhIdx - dvStep + 24) % 12;
    const dvStart = cuc.val + dvStep * 10;
    const dvEnd = dvStart + 9;
    let dvCungName = 'Mệnh';
    CUNG_NAMES.forEach((cn, i) => { if (getCung(i) === dvIdx) dvCungName = cn; });
    const dvDesc = describeStars(houses[dvIdx], dvIdx, `Đại vận ${dvStart}–${dvEnd} tuổi`);

    // Lưu niên tại cung chiTarget
    const lnStars = houses[chiTarget];
    let lnCungName = 'Mệnh';
    CUNG_NAMES.forEach((cn, i) => { if (getCung(i) === chiTarget) lnCungName = cn; });
    const lnDesc = describeStars(lnStars, chiTarget, `Lưu niên ${CAN[canTarget]} ${CHI[chiTarget]}`);

    const relMenhCuc = relHanh(banMenhHanh, cucHanh);

    // 3 tháng trọng điểm dựa theo lưu niên
    const m1 = ((chiTarget + 1) % 12) + 1;
    const m2 = ((chiTarget + 5) % 12) + 1;
    const m3 = ((chiTarget + 9) % 12) + 1;

    // Xây đủ 23 mục luận giải cá nhân hóa
    const sections = [
      // Phần I — Cục Diện & Cốt Cách
      {
        part: 'Phần I · Cục Diện & Cốt Cách', num: 1,
        title: 'Cục diện Mệnh bàn',
        tag: `${CAN[canYear]} ${CHI[chiYear]} · ${cuc.name}`,
        body: `Lá số của <strong>${name}</strong> (${gender === 'nam' ? 'Nam' : 'Nữ'}) thuộc tuổi <strong>${CAN[canYear]} ${CHI[chiYear]}</strong>, bản mệnh nạp âm <strong>${napAmName}</strong> (hành ${banMenhHanh}), đóng tại cung Mệnh <strong>${CHI[menhIdx]}</strong>, theo <strong>${cuc.name}</strong>. Tương quan giữa Bản mệnh và Cục là <em>${relMenhCuc}</em>. ${isThuan ? 'Âm dương thuận lý' : 'Âm dương nghịch lý'}, cho thấy cách bạn trưởng thành ${isThuan ? 'đi đúng nhịp tự nhiên, càng có môi trường rõ càng bật nhanh' : 'thường qua cọ xát và tự điều chỉnh sớm, nhờ vậy bản lĩnh dày hơn người cùng trang lứa'}.`
      },
      {
        part: 'Phần I · Cục Diện & Cốt Cách', num: 2,
        title: `Chân dung chính tinh thủ Mệnh: ${mainStarName}`,
        tag: `${mainStar.role} · ${cungInfo['Mệnh'].desc.bright}`,
        body: `${cungInfo['Mệnh'].desc.text} Khi đối chiếu với cung <strong>Thiên Di (${CHI[oppIdx]})</strong> đang có <em>${oppStars.length ? oppStars.join(', ') : 'Vô Chính Diệu'}</em>, bạn bộc lộ rõ phong thái của vai <strong>${mainStar.role}</strong>: bên trong có nguyên tắc riêng, bên ngoài biết ứng biến theo hoàn cảnh.`
      },
      {
        part: 'Phần I · Cục Diện & Cốt Cách', num: 3,
        title: `Thế đứng cung Thân (Thân cư ${thanCungName})`,
        tag: `Cung ${CHI[thanIdx]}`,
        body: `Cung Thân của bạn đặt tại <strong>${thanCungName} (${CHI[thanIdx]})</strong>, có <em>${houses[thanIdx].length ? houses[thanIdx].join(', ') : 'Vô Chính Diệu'}</em>. Sau tuổi 30, trọng tâm đời sống và nơi bạn đặt năng lượng lớn nhất sẽ dịch dần về chủ đề <strong>${thanCungName}</strong>. Hiểu sớm điều này giúp bạn đầu tư đúng hướng từ hôm nay thay vì đổi hướng muộn.`
      },
      {
        part: 'Phần I · Cục Diện & Cốt Cách', num: 4,
        title: 'Cốt cách Tam phương Tứ chính (Mệnh – Tài – Quan – Di)',
        tag: `${cungInfo['Tài Bạch'].chi} · ${cungInfo['Quan Lộc'].chi} · ${cungInfo['Thiên Di'].chi}`,
        body: `Trục hành động chính của bạn nối giữa Mệnh (<strong>${mainStarName}</strong>), Tài Bạch (<strong>${cungInfo['Tài Bạch'].desc.main}</strong> tại ${cungInfo['Tài Bạch'].chi}), Quan Lộc (<strong>${cungInfo['Quan Lộc'].desc.main}</strong> tại ${cungInfo['Quan Lộc'].chi}) và Thiên Di (<strong>${cungInfo['Thiên Di'].desc.main}</strong> tại ${cungInfo['Thiên Di'].chi}). Tổ hợp này cho thấy bạn hợp kiểu kiếm tiền và gây dựng uy tín dựa trên <em>năng lực lõi thật sự</em> hơn là đi đường tắt thiếu nền móng.`
      },
      {
        part: 'Phần I · Cục Diện & Cốt Cách', num: 5,
        title: 'Đòn bẩy & điểm nghẽn Tứ Hóa năm sinh',
        tag: `Can ${CAN[canYear]}`,
        body: `Năm sinh <strong>${CAN[canYear]}</strong> kích hoạt 4 dòng năng lượng chính: <strong>Hóa Lộc</strong> vào <em>${tuHoa.loc}</em> (cửa mở cơ hội & duyên thuận), <strong>Hóa Quyền</strong> vào <em>${tuHoa.quyen}</em> (nơi bạn muốn chủ động nắm lái), <strong>Hóa Khoa</strong> vào <em>${tuHoa.khoa}</em> (vùng dễ có uy tín/giải cứu), và <strong>Hóa Kỵ</strong> vào <em>${tuHoa.ky}</em> (nút thắt dễ tự tạo áp lực nếu cố kiểm soát quá tay).`
      },

      // Phần II — Sự Nghiệp & Tiền Bạc
      {
        part: 'Phần II · Sự Nghiệp & Tiền Bạc', num: 6,
        title: 'Đường hướng Công danh (Cung Quan Lộc)',
        tag: `${cungInfo['Quan Lộc'].desc.names} · ${cungInfo['Quan Lộc'].chi}`,
        body: `${STARS[cungInfo['Quan Lộc'].desc.main].career} Trên lá số, cung Quan Lộc tọa tại <strong>${cungInfo['Quan Lộc'].chi}</strong>: ${cungInfo['Quan Lộc'].desc.text}`
      },
      {
        part: 'Phần II · Sự Nghiệp & Tiền Bạc', num: 7,
        title: 'Mô hình kiếm tiền & giữ tiền (Cung Tài Bạch)',
        tag: `${cungInfo['Tài Bạch'].desc.names} · ${cungInfo['Tài Bạch'].chi}`,
        body: `${STARS[cungInfo['Tài Bạch'].desc.main].money} Tại cung Tài Bạch (<strong>${cungInfo['Tài Bạch'].chi}</strong>): ${cungInfo['Tài Bạch'].desc.text} Nên duy trì nguyên tắc tách bạch rõ dòng tiền chi tiêu, vốn xoay vòng và quỹ dự phòng dài hạn.`
      },
      {
        part: 'Phần II · Sự Nghiệp & Tiền Bạc', num: 8,
        title: 'Tích lũy tài sản & điền sản (Cung Điền Trạch)',
        tag: `${cungInfo['Điền Trạch'].desc.names} · ${cungInfo['Điền Trạch'].chi}`,
        body: `Cung Điền Trạch đóng tại <strong>${cungInfo['Điền Trạch'].chi}</strong>: ${cungInfo['Điền Trạch'].desc.text} Tài sản của bạn hợp chiến lược mua tích lũy chắc tay, ưu tiên tính thanh khoản và pháp lý sạch hơn là đòn bẩy quá căng.`
      },
      {
        part: 'Phần II · Sự Nghiệp & Tiền Bạc', num: 9,
        title: 'Môi trường cộng tác & đối tác (Cung Nô Bộc)',
        tag: `${cungInfo['Nô Bộc'].desc.names} · ${cungInfo['Nô Bộc'].chi}`,
        body: `Cung Nô Bộc tại <strong>${cungInfo['Nô Bộc'].chi}</strong> phản ánh chất lượng đồng đội và khách hàng: ${cungInfo['Nô Bộc'].desc.text} Khi hợp tác, hãy chốt rõ phạm vi việc và quyền lợi bằng văn bản ngay từ đầu để giữ trọn tình nghĩa.`
      },
      {
        part: 'Phần II · Sự Nghiệp & Tiền Bạc', num: 10,
        title: 'Mục tiêu nghề nghiệp 3–5 năm phù hợp',
        tag: 'Định hướng thực chiến',
        body: `Kết hợp Mệnh <strong>${mainStarName}</strong> với Quan Lộc <strong>${cungInfo['Quan Lộc'].desc.main}</strong> và Thân cư <strong>${thanCungName}</strong>, chiến lược tối ưu trong 3–5 năm tới là: (1) xây 1 năng lực mũi nhọn đủ sâu để không bị thay thế, (2) đóng gói thành quy trình hoặc uy tín cá nhân có thể nhân rộng, và (3) giữ nhịp tài chính an toàn để dám nắm cơ hội khi Đại vận chuyển pha.`
      },

      // Phần III — Con Người & Gia Đạo
      {
        part: 'Phần III · Con Người & Gia Đạo', num: 11,
        title: 'Nền tảng gốc rễ & phúc ấm (Cung Phúc Đức)',
        tag: `${cungInfo['Phúc Đức'].desc.names} · ${cungInfo['Phúc Đức'].chi}`,
        body: `Cung Phúc Đức đóng tại <strong>${cungInfo['Phúc Đức'].chi}</strong>: ${cungInfo['Phúc Đức'].desc.text} Khi tinh thần vững và giữ được lòng biết ơn, các bước ngoặt lớn thường gặp lối mở bất ngờ.`
      },
      {
        part: 'Phần III · Con Người & Gia Đạo', num: 12,
        title: 'Nhân duyên với cha mẹ & gia đình gốc (Cung Phụ Mẫu)',
        tag: `${cungInfo['Phụ Mẫu'].desc.names} · ${cungInfo['Phụ Mẫu'].chi}`,
        body: `Cung Phụ Mẫu tại <strong>${cungInfo['Phụ Mẫu'].chi}</strong>: ${cungInfo['Phụ Mẫu'].desc.text} Giữ đối thoại chừng mực, tôn trọng sự khác biệt thế hệ sẽ giúp bạn nhẹ lòng hơn rất nhiều.`
      },
      {
        part: 'Phần III · Con Người & Gia Đạo', num: 13,
        title: 'Tình cảm, hôn nhân & mẫu bạn đời (Cung Phu Thê)',
        tag: `${cungInfo['Phu Thê'].desc.names} · ${cungInfo['Phu Thê'].chi}`,
        body: `${STARS[cungInfo['Phu Thê'].desc.main].love} Cung Phu Thê đóng tại <strong>${cungInfo['Phu Thê'].chi}</strong>: ${cungInfo['Phu Thê'].desc.text}`
      },
      {
        part: 'Phần III · Con Người & Gia Đạo', num: 14,
        title: 'Anh em & bạn đồng hành (Cung Huynh Đệ)',
        tag: `${cungInfo['Huynh Đệ'].desc.names} · ${cungInfo['Huynh Đệ'].chi}`,
        body: `Cung Huynh Đệ tại <strong>${cungInfo['Huynh Đệ'].chi}</strong>: ${cungInfo['Huynh Đệ'].desc.text} Mối quan hệ bền nhất là mối quan hệ rõ ràng cả phần tình cảm lẫn ranh giới trách nhiệm.`
      },
      {
        part: 'Phần III · Con Người & Gia Đạo', num: 15,
        title: 'Con cái & duyên truyền thừa (Cung Tử Tức)',
        tag: `${cungInfo['Tử Tức'].desc.names} · ${cungInfo['Tử Tức'].chi}`,
        body: `Cung Tử Tức tại <strong>${cungInfo['Tử Tức'].chi}</strong>: ${cungInfo['Tử Tức'].desc.text} Với thế hệ sau hoặc học trò/đội ngũ kế cận, cách đồng hành khơi gợi tinh thần tự lập sẽ cho kết quả đẹp hơn áp đặt.`
      },
      {
        part: 'Phần III · Con Người & Gia Đạo', num: 16,
        title: 'Khả năng thích nghi & đi xa (Cung Thiên Di)',
        tag: `${cungInfo['Thiên Di'].desc.names} · ${cungInfo['Thiên Di'].chi}`,
        body: `Cung Thiên Di tại <strong>${cungInfo['Thiên Di'].chi}</strong>: ${cungInfo['Thiên Di'].desc.text} Mở rộng môi trường, đổi góc nhìn hoặc dịch chuyển ra ngoài vùng quen thuộc thường giúp bạn phát huy rõ năng lực tiềm ẩn.`
      },

      // Phần IV — Sức Khỏe & Tâm Lý
      {
        part: 'Phần IV · Sức Khỏe & Tâm Lý', num: 17,
        title: 'Sức khỏe & nhịp sinh hoạt (Cung Tật Ách)',
        tag: `${cungInfo['Tật Ách'].desc.names} · ${cungInfo['Tật Ách'].chi}`,
        body: `${mainStar.health} Tại cung Tật Ách (<strong>${cungInfo['Tật Ách'].chi}</strong>): ${cungInfo['Tật Ách'].desc.text} Ưu tiên ngủ đúng giờ và vận động đều 3–4 buổi/tuần để giữ sức bền dài hạn.`
      },
      {
        part: 'Phần IV · Sức Khỏe & Tâm Lý', num: 18,
        title: 'Nội tâm, điểm mù & cách cân bằng tinh thần',
        tag: `Hóa Kỵ tại ${tuHoa.ky}`,
        body: `Điểm mù lớn nhất của lá số nằm ở nơi <strong>Hóa Kỵ (${tuHoa.ky})</strong> đóng — khi mệt mỏi, bạn dễ bị cuốn vào tâm lý cầu toàn hoặc tự dằn vặt. Hãy coi cảm xúc căng thẳng là tín hiệu nhắc nghỉ và sắp xếp lại ưu tiên, không phải lỗi năng lực.`
      },

      // Phần V — Vận Hạn & Hành Động
      {
        part: 'Phần V · Vận Hạn & Hành Động', num: 19,
        title: `Đại vận 10 năm hiện tại (${dvStart}–${dvEnd} tuổi)`,
        tag: `Cung ${dvCungName} · ${CHI[dvIdx]}`,
        body: `Ở tuổi mụ <strong>${age}</strong> (năm ${targetYear}), bạn đang đi trong <strong>Đại vận ${dvStart}–${dvEnd} tuổi</strong> tại cung <strong>${dvCungName} (${CHI[dvIdx]})</strong>. Chủ đề lớn của 10 năm này: ${dvDesc.text} Giữ vững trục <strong>${dvCungName}</strong> là cách dùng vận khôn ngoan nhất.`
      },
      {
        part: 'Phần V · Vận Hạn & Hành Động', num: 20,
        title: `Lưu niên ${targetYear} (${CAN[canTarget]} ${CHI[chiTarget]})`,
        tag: `Rơi vào cung ${lnCungName}`,
        body: `Lưu niên năm <strong>${targetYear} (${CAN[canTarget]} ${CHI[chiTarget]})</strong> kích hoạt trực tiếp cung <strong>${lnCungName}</strong> trên lá số: ${lnDesc.text} Điểm sáng của năm là tập trung xử lý dứt điểm việc đang dang dở thay vì mở thêm quá nhiều mặt trận mới.`
      },
      {
        part: 'Phần V · Vận Hạn & Hành Động', num: 21,
        title: `Ba tháng âm lịch trọng điểm năm ${targetYear}`,
        tag: `Tháng ${m1}, ${m2}, ${m3} (ÂL)`,
        body: `Theo nhịp địa chi Lưu niên <strong>${CHI[chiTarget]}</strong>, 3 mốc đáng lưu tâm nhất là <strong>Tháng ${m1}</strong> (khởi động và sắp xếp lại kế hoạch), <strong>Tháng ${m2}</strong> (giai đoạn cao điểm kết quả hoặc va chạm cần giữ bình tĩnh), và <strong>Tháng ${m3}</strong> (chốt lại thành quả, rà soát tài chính và chuẩn bị cho chu kỳ mới).`
      },
      {
        part: 'Phần V · Vận Hạn & Hành Động', num: 22,
        title: 'Điều nên làm & điều nên tránh lúc này',
        tag: 'Nguyên tắc giữ vận',
        body: `<strong>Nên làm:</strong> tập trung làm sâu ở trục <em>${lnCungName}</em> và <em>${dvCungName}</em>, minh bạch giấy tờ/thỏa thuận và chăm sóc giấc ngủ.<br><strong>Nên tránh:</strong> quyết định tài chính lớn theo cảm xúc nhất thời, ôm đồm vượt sức tại điểm nghẽn <em>${tuHoa.ky}</em> hoặc tranh luận thắng thua vô ích với người thân.`
      },
      {
        part: 'Phần V · Vận Hạn & Hành Động', num: 23,
        title: '3 việc cụ thể nên làm trong 90 ngày tới',
        tag: 'Kế hoạch hành động',
        body: `<ol style="margin:.4rem 0 0 1.2rem;padding:0;line-height:1.7"><li><strong>Ngày 1–30 (Gọn nền):</strong> Rà soát toàn bộ việc đang mở ở mảng <em>${lnCungName}</em>, cắt bớt 1–2 đầu việc không sinh giá trị để lấy lại nhịp tập trung.</li><li><strong>Ngày 31–60 (Đẩy mũi nhọn):</strong> Đầu tư nguồn lực vào thế mạnh của <em>${mainStarName}</em> và cửa sáng <em>Hóa Lộc (${tuHoa.loc})</em> — đặt 1 mục tiêu đo được rõ ràng.</li><li><strong>Ngày 61–90 (Khóa thành quả):</strong> Củng cố quỹ dự phòng, kiểm tra lại sức khỏe/giấc ngủ và đánh giá người đồng hành đáng giữ dài hạn.</li></ol>`
      }
    ];

    return {
      name,
      gender,
      solar: { day: dd, month: mm, year: yy },
      lunar,
      canChiYear: `${CAN[canYear]} ${CHI[chiYear]}`,
      napAm: napAmName,
      banMenhHanh,
      cucName: cuc.name,
      menhChi: CHI[menhIdx],
      thanChi: CHI[thanIdx],
      thanCungName,
      mainStarName,
      mainStarRole: mainStar.role,
      mainStarSlug: mainStar.slug,
      mainStarBright: cungInfo['Mệnh'].desc.bright,
      targetYear,
      targetCanChi: `${CAN[canTarget]} ${CHI[chiTarget]}`,
      age,
      dvLabel: `${dvStart}–${dvEnd} tuổi (${dvCungName})`,
      tuHoa,
      houses: CUNG_NAMES.map((cn, i) => ({
        name: cn,
        chi: CHI[getCung(i)],
        stars: houses[getCung(i)].map(s => `${s} (${brightLabel(s, getCung(i))})`)
      })),
      sections
    };
  }

  global.TKD23 = { buildReading, STARS, CAN, CHI, CUNG_NAMES };
})(window);
