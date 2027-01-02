/* Thổ Kim Đường — LỜI KHUYÊN bằng tiếng đời thường cho 23 mục.
   Phán và khuyên bằng lời thường; tên sao/cung chỉ nằm ở dòng "Vì sao nói vậy".
   Tuổi âm: dưới 13 = trẻ em (nói với cha mẹ), 13–17 = tuổi học, từ 60 = đổi phần công việc. */
(function (global) {
  'use strict';
  const ADULT_ONLY = [7, 8, 9, 10, 11, 12, 14, 15, 16, 22];
  const cap = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
  const lv = c => !c ? 1 : c.score >= 62 ? 2 : c.score >= 48 ? 1 : 0;
  const pick = (c, hi, mid, lo) => [lo, mid, hi][lv(c)];
  const ms = a => a.map(m => 'tháng ' + m.m).join(', ');

  // Tuổi tây tính đủ ngày, tháng, năm. Nhập thẳng âm lịch thì không đổi được ngày, nên tính theo hướng cẩn thận (coi như chưa tới sinh nhật).
  const realAge = (y, m, d) => (function(y,m,d){const n=new Date(Date.now()+7*3600e3);let t=n.getUTCFullYear()-y;if(n.getUTCMonth()+1<m||(n.getUTCMonth()+1===m&&n.getUTCDate()<d))t--;return t;})(y, m || 12, d || 31);

  // Bản nói dễ hiểu cho lá không có chính tinh ở cung đang xét
  const PLAIN_VCD = { edge: 'linh hoạt, học nhanh cái hay của người khác', trap: 'dễ bị người xung quanh kéo đổi ý', money: 'làm cùng đúng người, ở nơi đã có nền sẵn', work: 'việc phối hợp nhiều bên, trong môi trường tốt', love: 'người đi cạnh ảnh hưởng nhiều tới bạn, nên chọn kỹ' };
  function traits(r, starKey) {
    const T = global.TKD23.STAR_BLADE;
    return (starKey !== 'Vô Chính Diệu' && T[starKey]) || PLAIN_VCD;
  }

  /* ===== Lời khuyên theo từng lá số: ghép từ sao của cung + độ sáng + sao đi kèm ===== */
  // n: tính, f: chỗ vấp, a: cách gỡ, w: nghề, m: đường tiền, ma: việc làm với tiền, l: chỗ rò,
  // lv: chuyện đôi lứa, pa: cha mẹ, fr: người quanh mình, h: nhà cửa, tr: ra ngoài, s: giữ sức, wr: nỗi lòng
  const K = {
  'Tử Vi': { n:'Bạn thích tự quyết, không chịu làm cái bóng của ai.', f:'Ôm hết việc rồi bực vì người khác làm không tới.', a:'Giao hẳn một việc cho người khác và đừng làm lại giúp họ.', w:'quản lý, điều hành, làm thương hiệu riêng, cố vấn', m:'từ vị trí và uy tín: càng được người ta tin giao việc lớn, tiền càng đều', ma:'Tính công cho chức trách mình gánh, đừng nhận thêm việc không lương vì sĩ diện.', l:'chi cho thể diện: đãi đằng, mua cho bằng người', lv:'Bạn cần người nể mình nhưng dám nói thật; người chỉ biết chiều sẽ làm bạn chán.', pa:'Cha mẹ có nếp, kỳ vọng cao; bạn vừa được đỡ vừa thấy áp lực.', fr:'Người quanh bạn hay trông vào bạn; chọn người gánh được việc, đừng nuôi người ỷ lại.', h:'Hợp nhà đàng hoàng, giữ lâu; dễ mua quá tầm vì thích đẹp.', tr:'Ra ngoài được nể, hợp đại diện, đứng tên.', s:'Đừng để công việc ăn mất giờ ngủ; mỗi tuần có một ngày không giải quyết việc ai.', wr:'sợ mất mặt, sợ mình không còn được cần' },
  'Thiên Cơ': { n:'Bạn nhanh trí, nhìn ra đường đi trước người khác.', f:'Tính tới tính lui đến lỡ việc, rồi sốt ruột lại quyết vội.', a:'Cho mỗi quyết định một hạn chót; tới hạn thì chọn, không tính lại.', w:'kế hoạch, phân tích, kỹ thuật, tư vấn, làm quy trình, nội dung', m:'từ cái đầu: gỡ rối, tư vấn, sắp việc cho người khác', ma:'Bán lời giải của mình thành gói rõ giá, đừng tư vấn miệng cho không.', l:'đổi ý liên tục: đang làm cái này nhảy sang cái kia, mất vốn lẫn công', lv:'Bạn cần người nói chuyện được và để bạn yên lúc đang nghĩ.', pa:'Cha mẹ hay lo, hay góp ý; nói rõ việc nào bạn tự quyết.', fr:'Bạn bè đông theo từng giai đoạn; giữ người hỏi thăm cả khi không cần nhờ.', h:'Hay đổi chỗ ở, đổi ý về nhà; đừng mua khi chưa chắc ở ít nhất vài năm.', tr:'Đi ra là mở đầu óc, gặp cơ hội; hợp việc hay di chuyển.', s:'Đầu chạy nhiều nên khó ngủ: tắt điện thoại một giờ trước khi ngủ.', wr:'sợ chọn sai, cứ nghĩ lại chuyện đã qua' },
  'Thái Dương': { n:'Bạn rộng rãi, nhiệt tình, hay gánh việc chung.', f:'Cho đi nhiều, không ai ghi nhận thì tủi và cáu.', a:'Trước khi giúp, hỏi mình: không được cảm ơn thì có còn muốn làm không.', w:'đối ngoại, giảng dạy, truyền thông, bán hàng, việc công', m:'từ tiếng tăm và quan hệ rộng: người biết tới bạn càng nhiều thì càng có việc', ma:'Cho xem việc mình làm được; giúp thì giúp, làm thì tính tiền.', l:'bao người khác: trả hộ, đứng ra gánh, cho mà không đòi', lv:'Bạn thương bằng việc làm; cần người thấy công của bạn và nói ra.', pa:'Gắn với cha, người lớn trong nhà; bạn hay là người phải gánh.', fr:'Quen rộng, nhiều người nhờ; tập nói "không" với người chỉ tới khi cần.', h:'Nhà hay đông người ra vào; giữ một góc riêng và đứng tên rõ ràng.', tr:'Càng ra ngoài càng được việc.', s:'Làm hăng dễ quên nghỉ; hẹn giờ dừng mỗi ngày.', wr:'thấy mình làm nhiều mà ít được hiểu' },
  'Vũ Khúc': { n:'Bạn thẳng, quyết nhanh, thực tế với tiền bạc.', f:'Cứng quá thành mất lòng, người ta ngại góp ý.', a:'Trước khi chốt, hỏi một người khác ý và nghe hết.', w:'tài chính, kế toán, kinh doanh, kỹ thuật, việc đo được kết quả', m:'từ tay nghề và quyết đoán: việc có con số rõ là việc ra tiền', ma:'Lập quỹ riêng và quy tắc: mức lỗ tới đâu thì dừng.', l:'dồn vốn một chỗ vì tin mình đúng', lv:'Bạn ít lời ngọt; nên nói ra điều mình quý ở người kia, đừng chỉ lo tiền.', pa:'Trong nhà hay khô khan, thương mà khó nói.', fr:'Bạn ít mà chắc; chuyện tiền với bạn bè phải sòng phẳng.', h:'Có đầu óc giữ của; nhà đất là chỗ cất tiền hợp.', tr:'Đi ra để làm ăn thì được, đi để chơi ít hứng.', s:'Hay gồng: giãn cơ, đi bộ mỗi ngày.', wr:'sợ thiếu, sợ phải dựa vào người khác' },
  'Thiên Đồng': { n:'Bạn hiền, biết nhường, thích êm ấm.', f:'Ngại khó, ngại mất lòng nên để việc trôi.', a:'Mỗi sáng làm việc ngại nhất trước tiên.', w:'dịch vụ, chăm sóc khách, giáo dục, ẩm thực, nghề làm người ta dễ chịu', m:'từ lòng tin và sự dễ chịu: khách quen quay lại, người quen giới thiệu', ma:'Chăm khách cũ trước khi tìm khách mới.', l:'chi cho vui, nể nang không dám đòi', lv:'Bạn cần sự nhẹ nhàng; nhưng chuyện khó vẫn phải nói, đừng cười cho qua.', pa:'Được thương, dễ gần; có lúc bị coi như còn nhỏ.', fr:'Dễ có người giúp; cũng dễ bị nhờ vả vì hiền.', h:'Thích tổ ấm yên, không cần to.', tr:'Đi xa hay gặp người tốt.', s:'Dễ lười vận động: rủ người đi bộ cùng.', wr:'sợ xích mích, sợ bị bỏ lại' },
  'Liêm Trinh': { n:'Bạn tự trọng cao, rạch ròi đúng sai, có sức hút.', f:'Để bụng, đã ghét thì khó bỏ qua.', a:'Giận thì viết ra, hôm sau mới quyết có nói hay không.', w:'quản lý, pháp chế, giám sát, kỹ thuật, việc cần kỷ luật', m:'từ sự chuẩn chỉnh: làm đúng hẹn, giữ lời thì việc tự tìm tới', ma:'Mọi khoản đều có giấy; không đi đường tắt dù lời nhiều.', l:'chi theo cảm xúc lúc hứng hoặc lúc tức', lv:'Bạn yêu đậm và hay ghen; cần người minh bạch.', pa:'Dễ cãi vì ai cũng giữ lý.', fr:'Chơi chọn lọc; phản bạn một lần là bạn đóng cửa.', h:'Nhà đất cần soát pháp lý kỹ hơn người khác.', tr:'Ra ngoài giao thiệp tốt, coi chừng vạ miệng.', s:'Bực dồn lại hại giấc ngủ: xả bằng vận động.', wr:'sợ bị coi thường, bị đối xử không công bằng' },
  'Thiên Phủ': { n:'Bạn chắc chắn, biết lo xa và giữ của.', f:'Cầu an quá nên chậm nắm cơ hội.', a:'Mỗi năm thử một việc mới với số vốn nhỏ chịu mất được.', w:'quản trị, tài chính, kho vận, hành chính, giữ nền cho tổ chức', m:'từ tích lũy: để dành đều rồi đẻ thêm', ma:'Chia tiền ba phần: chi, dự phòng, đầu tư chắc.', l:'tiền nằm yên mất giá, hoặc cho người nhà mượn không hẹn', lv:'Bạn cần nhà yên, tiền rõ; người bốc đồng làm bạn mệt.', pa:'Gia đình có nền, đỡ được lúc khó.', fr:'Bạn được tin giữ giùm, lo giùm; đừng đứng bảo lãnh.', h:'Rất hợp giữ nhà đất lâu dài.', tr:'Đi đâu cũng kiếm được chỗ đứng, nhưng bạn thích ở gần nền cũ.', s:'Dễ ít động: giữ lịch đi bộ cố định.', wr:'sợ mất cái đang có' },
  'Thái Âm': { n:'Bạn tinh tế, nhạy cảm, để ý điều người khác bỏ qua.', f:'Nghĩ nhiều về đêm, giữ buồn trong lòng, ngại đối mặt.', a:'Chuyện làm bạn mất ngủ hai đêm liền thì phải nói ra.', w:'thiết kế, nội dung, tài chính cá nhân, nhà đất, chăm sóc', m:'từ sự tỉ mỉ, gu tốt và kiên nhẫn: tiền đến chậm mà bền', ma:'Gom đều thành tài sản, đừng để ở dạng dễ rút.', l:'mua để giải buồn, cho mượn vì thương', lv:'Bạn thương sâu, hay đoán ý; hỏi thẳng thay vì tự buồn.', pa:'Gắn với mẹ, người phụ nữ trong nhà; hay lo cho nhau mà ít nói.', fr:'Thân ít người; người ta tìm bạn để trút, nhớ giữ sức mình.', h:'Có duyên với nhà cửa, thích chăm chỗ ở.', tr:'Đi xa dễ nhớ nhà, đi có chuẩn bị thì tốt.', s:'Giấc ngủ là gốc: ngủ trước 23 giờ.', wr:'hay tủi, sợ mình không quan trọng' },
  'Tham Lang': { n:'Bạn ham sống, giỏi giao tiếp, nhiều tài lẻ.', f:'Thích nhiều thứ quá, việc nào cũng nửa chừng.', a:'Chỉ giữ hai việc; muốn thêm thì bỏ một.', w:'bán hàng, tiếp thị, giải trí, làm đẹp, ngoại giao, khởi sự cái mới', m:'từ quan hệ và nắm ý người: biết người ta thích gì là bán được', ma:'Lãi về thì rút vốn gốc ra trước.', l:'ăn chơi, giao tế, lao vào món đang nổi', lv:'Bạn cần người cùng vui cùng làm; nhàm chán là chỗ dễ sinh chuyện.', pa:'Sớm thích tự lập, ít chịu khuôn.', fr:'Rất nhiều bạn; phân rõ bạn chơi và bạn làm ăn.', h:'Thích đổi mới nhà cửa, coi chừng tốn.', tr:'Ra ngoài là sân của bạn.', s:'Bớt rượu bia, thức khuya.', wr:'sợ chán, sợ bỏ lỡ' },
  'Cự Môn': { n:'Bạn soi kỹ, lý lẽ sắc, ăn nói được.', f:'Nói thẳng hoặc nghi ngờ làm sinh thị phi.', a:'Góp ý riêng, không góp trước đám đông; hỏi lại trước khi kết luận.', w:'luật, nghiên cứu, giảng dạy, bán hàng bằng lời, kiểm định', m:'từ lời nói và chuyên môn: thuyết phục được là có tiền', ma:'Thỏa thuận bằng chữ, đừng tin lời hứa.', l:'tranh chấp, hiểu lầm làm mất mối', lv:'Lời nói là chỗ giữ hoặc phá; cãi để hiểu, đừng cãi để thắng.', pa:'Hay tranh luận, hiểu lầm; nhắn rõ, đừng đoán.', fr:'Dễ bị nói sau lưng; ít kể chuyện riêng ở chỗ làm.', h:'Coi chừng ranh đất, giấy tờ, hàng xóm.', tr:'Đi xa làm nghề nói thì tốt, nhớ giữ lời.', s:'Ăn đúng giờ, bớt nghĩ chuyện hơn thua lúc ăn.', wr:'khó tin người, sợ bị lừa' },
  'Thiên Tướng': { n:'Bạn đàng hoàng, biết điều, hay đứng ra giữ công bằng.', f:'Cả nể, gánh chuyện người khác thành chuyện mình.', a:'Hỏi: việc này của ai? Không phải của mình thì chỉ góp ý.', w:'quản lý, nhân sự, hành chính, trợ lý cấp cao, dịch vụ chuyên nghiệp', m:'từ uy tín làm người thứ hai đáng tin: ai giao gì cũng yên', ma:'Thỏa rõ phần mình được trước khi phụ.', l:'đứng ra bảo lãnh, giúp vì ngại từ chối', lv:'Bạn chu đáo; cần người cùng gánh, đừng chọn người cần cứu.', pa:'Có nề nếp, bạn biết nghĩ cho nhà.', fr:'Hay được tín nhiệm; chọn bạn tử tế thì được nhờ lâu.', h:'Thích nhà gọn gàng, đầy đủ.', tr:'Đi ra gặp người đỡ.', s:'Ngồi nhiều thì đứng dậy mỗi giờ.', wr:'sợ mang tiếng không trọn nghĩa' },
  'Thiên Lương': { n:'Bạn chín chắn, thích che chở, khuyên người giỏi.', f:'Hay dạy người khác, xen vào chuyện họ chưa hỏi.', a:'Chỉ khuyên khi được hỏi.', w:'y tế, giáo dục, cố vấn, bảo hiểm, công tác cộng đồng', m:'từ sự tin cậy lâu năm: càng già nghề càng có giá', ma:'Đặt giá cho kinh nghiệm của mình.', l:'làm phước quá tay, tin người vì thấy tội', lv:'Bạn hay làm anh làm chị; để người kia cũng được lo cho mình.', pa:'Được che chở; về sau bạn lo ngược lại.', fr:'Dễ gặp người lớn tuổi đỡ đầu.', h:'Hợp nhà yên tĩnh, dễ được cho hoặc thừa hưởng.', tr:'Đi xa gặp nạn nhỏ cũng có người gỡ.', s:'Lo cho người thì nhớ khám cho mình.', wr:'lo cho người thân quá mức' },
  'Thất Sát': { n:'Bạn gan, độc lập, chịu được việc khó.', f:'Nóng, làm liều, thích một mình một ngựa.', a:'Việc lớn phải có một người phản biện trước khi làm.', w:'khởi nghiệp, kỹ thuật, công trường, an ninh, thị trường cạnh tranh', m:'từ việc khó người khác ngại: rủi nhiều, ăn cũng nhiều', ma:'Sau mỗi đợt thắng, cất một nửa.', l:'đánh lớn quá sức, mất một lần là nặng', lv:'Bạn cần người độc lập, không kiểm soát; nóng thì đi ra ngoài đã.', pa:'Sớm tự lập, hay xa nhà hoặc khó gần.', fr:'Ít người theo kịp; giữ người dám can bạn.', h:'Nhà cửa hay thay đổi; đừng cầm cố nhà để làm ăn.', tr:'Ra ngoài mới phát.', s:'Khởi động kỹ, chạy xe chậm lại.', wr:'không chịu được cảm giác bị trói' },
  'Phá Quân': { n:'Bạn dám phá cũ làm mới, không sợ đổi.', f:'Bỏ ngang, đập đi làm lại tốn kém.', a:'Muốn bỏ việc gì thì đợi 30 ngày, vẫn muốn mới bỏ.', w:'làm mới sản phẩm, công nghệ, sáng tạo, vận tải, xoay chuyển chỗ đang bí', m:'từ việc mới, ngách mới: đi trước thì lời', ma:'Thử nhỏ, có lời mới đổ thêm.', l:'đổi liên tục, phá cái đang ra tiền', lv:'Bạn cần người chịu được thay đổi; đừng lấy chia tay ra dọa.', pa:'Khác nếp nhà, hay bất đồng.', fr:'Bạn thay đổi theo chặng đời.', h:'Hay sửa, hay dời; tính kỹ chi phí.', tr:'Đi xa, đổi nghề dễ mở vận.', s:'Đừng ép sức theo đợt; tập đều.', wr:'không yên với cái đang có' }
  };
  const VERDICT = {
    self:['Nửa đầu dễ chật vật, bền thì càng về sau càng vững.','Nền của bạn vừa đủ; hơn nhau ở chỗ bền.','Bạn có cái nền mạnh.'],
    work:['Đường nghề hay gặp khúc quanh; đổi việc không phải là thua.','Đường nghề đi được, lên bằng tay nghề chứ không nhờ may.','Đường nghề của bạn sáng, làm đúng sở trường thì lên được.'],
    money:['Tiền lên xuống thất thường, để dành là chuyện sống còn.','Có đường tiền, nhưng phải chăm mới đều.','Đường tiền của bạn thuận.'],
    love:['Đường đôi lứa không êm, để chuyện dồn lại là lệch nhịp.','Đường đôi lứa được, nhưng phải vun.','Đường đôi lứa khá êm.'],
    home:['Nhà đất dễ vướng, đừng vay quá sức.','Có nhà được, đi từng bước.','Chuyện nhà đất thuận.'],
    parents:['Với cha mẹ dễ xa cách hoặc khó nói chuyện.','Với cha mẹ: thương nhau nhưng hay khác ý.','Cha mẹ là chỗ dựa của bạn.'],
    friends:['Phải chọn người: dễ phiền vì người quen.','Quanh bạn có người tốt, cũng có người chỉ tới khi cần.','Bạn dễ gặp người giúp được việc.'],
    travel:['Đi xa dễ tốn sức tốn tiền.','Đi xa được nếu chuẩn bị kỹ.','Ra ngoài bạn gặp thời hơn ở nhà.'],
    health:['Sức là chỗ phải giữ, đừng đợi mệt mới nghỉ.','Sức ở mức thường, đừng ỷ.','Nền sức khá bền.'],
    inner:['Bạn hay nghĩ, khó thấy yên.','Lòng bạn lúc yên lúc động.','Bạn có chỗ tựa trong lòng, ngã rồi đứng dậy được.'],
    kids:['Chuyện con cái, người dưới dễ làm bạn mệt; đừng ép.','Con cái, người dưới cần bạn kiên nhẫn.','Con cái, người dưới là niềm vui và đỡ được bạn.']
  };
  // Sao đi kèm: [câu phán, việc làm]. Thứ tự = mức ưu tiên.
  const MOD = [
    ['Hóa Kỵ','Đây là chỗ vướng lặp lại: dễ hiểu lầm, tiếc nuối, làm đi làm lại.','Nói và ghi cho rõ ngay từ đầu, đừng để hiểu ngầm.'],
    ['Hóa Lộc','Riêng chuyện này có lộc, cơ hội dễ tới.','Cơ hội tới thì nhận, nhưng giữ lại một phần.'],
    ['Địa Không','Dễ hụt: tính một đằng ra một nẻo.','Đừng đặt hết vào một chỗ.'],
    ['Địa Kiếp','Có lúc hụt ngoài tính toán; chừa đường lui thì nhẹ hơn.','Luôn chừa đường lui và khoản dự phòng.'],
    ['Kình Dương','Dễ va chạm, tranh giành; nóng là hỏng.','Nóng thì để qua đêm rồi mới trả lời.'],
    ['Đà La','Hay dây dưa, chậm hơn bạn muốn.','Đặt hạn chót cho từng việc.'],
    ['Hỏa Tinh','Chuyện đến nhanh và gắt, dễ quyết vội.','Hoãn một ngày trước khi chốt.'],
    ['Linh Tinh','Bực mà giữ trong lòng, âm ỉ rồi mới bùng.','Khó chịu thì nói sớm, nói nhỏ.'],
    ['Hóa Quyền','Bạn muốn nắm quyền quyết ở đây; làm được việc nhưng dễ lấn người.','Hỏi ý người liên quan trước khi quyết.'],
    ['Hóa Khoa','Hay có người hiểu biết gỡ rối giùm.','Vướng thì tìm người rành hỏi sớm.'],
    ['Triệt','Chuyện này hay đứt quãng giữa chừng, phải làm lại.','Chia thành chặng ngắn, xong chặng nào chắc chặng đó.'],
    ['Tuần','Chuyện này đầu chậm, về sau mới mở.','Đừng nản khi mấy lần đầu chưa được.'],
    ['Lộc Tồn','Có của để giữ, giữ chặt thì còn.','Khoản tích lũy không đụng tới.'],
    ['Thiên Mã','Phải đi, phải chạy mới ra việc.','Chủ động đi gặp, đừng ngồi chờ.'],
    ['Thiên Khôi','Hay gặp người trên đỡ đúng lúc.',''],['Thiên Việt','Hay gặp người trên đỡ đúng lúc.',''],
    ['Tả Phù','Có người phụ một tay.',''],['Hữu Bật','Có người phụ một tay.',''],
    ['Văn Xương','Học hành, giấy tờ là lợi thế.',''],['Văn Khúc','Ăn nói khéo giúp bạn được việc.',''],
    ['Đào Hoa','Bạn có duyên, người ta dễ mến; chuyện tình cảm dễ chen vào.',''],
    ['Hồng Loan','Có duyên gặp gỡ, tin vui.',''],
    ['Cô Thần','Hay thấy một mình dù đông người.','Chủ động hẹn gặp, đừng đợi người ta rủ.'],
    ['Quả Tú','Hay thấy một mình dù đông người.','Chủ động hẹn gặp, đừng đợi người ta rủ.'],
    ['Thiên Hình','Cần rạch ròi giấy tờ, luật lệ.',''],
    ['Thiên Riêu','Dễ tin lời ngọt.','Nghe hay quá thì kiểm lại.']
  ];

  // Hai chính tinh đồng cung: [hai sao đi với nhau thành người thế nào, nên, tránh]
  const PAIRS = {
    'Tử Vi+Thiên Phủ': ['vừa muốn dẫn đầu vừa giữ của giỏi, hợp làm người quản cả việc lẫn tiền', 'nhận việc có quyền quyết và có ngân sách rõ', 'giữ thể diện mà không chịu nhờ ai'],
    'Tử Vi+Tham Lang': ['có tham vọng và có duyên giao tiếp, được lòng người nhưng dễ ham vui', 'đặt một đích lớn rồi buộc mọi mối quan hệ phục vụ đích đó', 'để tiệc tùng, cái mới lạ kéo đi'],
    'Tử Vi+Thiên Tướng': ['đĩnh đạc, trọng phép tắc, hay đứng ra gánh việc khó nhưng trong lòng dễ bức bối', 'làm nơi có quy củ, được giao trách nhiệm rõ', 'chống đối ngầm khi không phục người trên'],
    'Tử Vi+Thất Sát': ['quyết và dám làm, hợp mở đường và cầm quân', 'nhận việc khó có quyền tự quyết', 'quyết một mình rồi ép người khác theo'],
    'Tử Vi+Phá Quân': ['thích làm lại theo ý mình, dám bỏ cái cũ để dựng cái mới', 'làm dự án mới, có đích và hạn rõ', 'đập bỏ vì chán hoặc vì không phục'],
    'Liêm Trinh+Thiên Phủ': ['chặt chẽ, biết giữ mà cũng biết xoay', 'làm việc quản trị, tài chính, có chuẩn mực', 'tính quá kỹ rồi lỡ việc'],
    'Liêm Trinh+Tham Lang': ['mạnh cảm xúc, giỏi giao thiệp, lên nhanh mà vấp cũng nhanh', 'làm nghề gặp người, có kỷ luật tiền và giờ giấc', 'rượu chè, may rủi, tình cảm lẫn với công việc'],
    'Liêm Trinh+Thiên Tướng': ['nguyên tắc mà mềm mỏng, hợp đứng giữa phân xử', 'làm pháp chế, hành chính, giữ chuẩn', 'cả nể rồi ký thay, bảo lãnh thay'],
    'Liêm Trinh+Thất Sát': ['lì và chịu được việc nặng, càng khó càng làm', 'chọn nghề cần kỷ luật, rèn một kỹ năng thật sâu', 'liều khi đang bực'],
    'Liêm Trinh+Phá Quân': ['bứt phá, không chịu khuôn, đời nhiều lần đổi hướng', 'có nghề trong tay trước khi đổi', 'đi đường tắt, bỏ qua luật'],
    'Vũ Khúc+Thiên Phủ': ['rất giỏi giữ và làm ra tiền, chắc tay', 'làm tài chính, kinh doanh, quản tài sản', 'so đo từng đồng làm mất tình người'],
    'Vũ Khúc+Tham Lang': ['vừa thực tế vừa ham làm ăn, thường khá muộn mà bền', 'học một nghề chắc trước, ngoài ba mươi mới mở rộng', 'muốn giàu nhanh lúc trẻ'],
    'Vũ Khúc+Thiên Tướng': ['thẳng, giữ chữ tín, làm việc đâu ra đó', 'làm vận hành, kỹ thuật, quản lý tiền cho tổ chức', 'cứng lời với người thân'],
    'Vũ Khúc+Thất Sát': ['quyết rất nhanh, chịu đánh lớn', 'làm việc cạnh tranh nhưng đặt trước mức lỗ tối đa', 'dốc hết vốn một lần'],
    'Vũ Khúc+Phá Quân': ['dám chi dám làm, tiền vào ra mạnh', 'kiếm bằng tay nghề, tách quỹ giữ riêng', 'vay để mở khi chưa có khách'],
    'Thiên Đồng+Thái Âm': ['dịu dàng, tinh tế, được người giúp, hợp việc êm', 'làm việc chăm người, sáng tạo, rèn tính đúng hạn', 'mơ nhiều làm ít'],
    'Thiên Đồng+Cự Môn': ['nghĩ nhiều, dễ tủi và dễ bị hiểu lầm', 'viết ra rồi nói rõ, chọn nghề dùng lời có chuẩn bị', 'nói bóng gió, giữ trong lòng'],
    'Thiên Đồng+Thiên Lương': ['hiền, thích giúp và hay được giúp', 'làm giáo dục, y tế, tư vấn', 'thong dong quá tới lúc gấp mới làm'],
    'Thiên Cơ+Thái Âm': ['nhạy, khéo tính toán, hay đổi chỗ đổi việc', 'làm việc đầu óc, lập kế hoạch giấy trắng mực đen', 'đổi ý theo tâm trạng'],
    'Thiên Cơ+Cự Môn': ['lý luận sắc, học sâu, hay tranh cãi', 'làm nghiên cứu, phân tích, giảng dạy', 'bắt bẻ người trong nhà'],
    'Thiên Cơ+Thiên Lương': ['nhiều mưu mà có lòng, là người góp ý giỏi', 'làm cố vấn, lập kế hoạch, phòng rủi ro', 'bàn hay mà không tự tay làm'],
    'Thái Dương+Thái Âm': ['lúc hăng lúc lặng, hai mặt cứng mềm thay nhau', 'chia rõ việc ban ngày và giờ nghỉ, chốt việc khi đầu óc yên', 'sáng quyết tối đổi'],
    'Thái Dương+Cự Môn': ['ăn nói có sức, dám nói điều người khác ngại', 'làm truyền thông, bán hàng, dạy học', 'nói thẳng chỗ đông người'],
    'Thái Dương+Thiên Lương': ['rộng lượng, trọng lẽ phải, hay che chở', 'làm giáo dục, công việc cộng đồng, chuyên môn có uy tín', 'ôm chuyện thiên hạ, bỏ quỹ riêng']
  };
  // cùng hai sao nhưng ở cung Tài Bạch và Phu Thê thì nói chuyện tiền, chuyện đôi lứa
  const PAIR_MONEY = {
    'Tử Vi+Thiên Phủ': ['kiếm được và giữ được, nhưng chi nhiều cho thể diện', 'tách quỹ giữ riêng, không đụng', 'mua sắm, đãi đằng cho xứng vai'],
    'Tử Vi+Tham Lang': ['kiếm nhờ quan hệ, vào nhanh ra cũng nhanh', 'đặt trần chi cho tiệc tùng, giao tế', 'vung tay khi đang vui'],
    'Tử Vi+Thiên Tướng': ['hợp thu nhập đều từ chức trách rõ ràng', 'thỏa rõ tiền công trước khi nhận việc', 'gánh việc khó mà không tính tiền'],
    'Tử Vi+Thất Sát': ['dám đánh lớn, được thì lớn mà hụt cũng đau', 'định trước mức lỗ tối đa rồi dừng đúng mức', 'dồn hết vào một vụ'],
    'Tử Vi+Phá Quân': ['tiền lên xuống theo từng lần làm lại', 'giữ riêng sáu tháng tiền sống trước khi đổi hướng', 'bỏ nguồn đang ra tiền vì chán'],
    'Liêm Trinh+Thiên Phủ': ['biết xoay mà cũng biết giữ', 'ghi sổ đều, để tiền dư sinh lời chỗ chắc', 'tính quá kỹ rồi lỡ dịp'],
    'Liêm Trinh+Tham Lang': ['tiền đến theo đợt, dễ mất theo cảm xúc', 'có tiền là cất một phần ngay', 'may rủi, đầu cơ, tiêu khi đang hứng'],
    'Liêm Trinh+Thiên Tướng': ['hợp tiền lương, phí dịch vụ, khoản có giấy tờ', 'mọi khoản vay mượn đều viết ra', 'đứng tên, bảo lãnh giùm người khác'],
    'Liêm Trinh+Thất Sát': ['kiếm bằng sức và độ lì, cực mà có', 'để dành ngay lúc đang khỏe việc', 'liều vốn khi đang bực'],
    'Liêm Trinh+Phá Quân': ['tiền vào ra mạnh, ít khi đứng yên', 'khóa một phần vào chỗ khó rút', 'đi đường tắt, lời nhanh không giấy tờ'],
    'Vũ Khúc+Thiên Phủ': ['rất có khiếu làm ra và giữ tiền', 'chia rõ chi, dự phòng, đầu tư', 'so đo từng đồng làm sứt tình thân'],
    'Vũ Khúc+Tham Lang': ['thường khá muộn mà bền', 'tích vốn và nghề trước, mở rộng sau', 'ham giàu nhanh'],
    'Vũ Khúc+Thiên Tướng': ['giữ chữ tín nên được giao giữ tiền', 'tách tiền mình với tiền người', 'cho mượn vì cả nể'],
    'Vũ Khúc+Thất Sát': ['quyết nhanh, được mất đều mạnh', 'mỗi lần thắng thì cất một nửa', 'dốc hết vốn một lần'],
    'Vũ Khúc+Phá Quân': ['dám chi dám làm, khó giữ của', 'tự động trích để dành ngay khi nhận tiền', 'vay để mở khi chưa có khách'],
    'Thiên Đồng+Thái Âm': ['tiền đến từ sự tỉ mỉ, người quen giúp, chậm mà đều', 'gom đều hằng tháng thành tài sản', 'nể nang không dám đòi'],
    'Thiên Đồng+Cự Môn': ['dễ mất vì hiểu lầm, hứa miệng', 'thỏa thuận bằng chữ', 'giận dỗi rồi bỏ luôn khoản của mình'],
    'Thiên Đồng+Thiên Lương': ['ít lo thiếu nhưng khó dư nếu thong thả', 'đặt một mức để dành cố định', 'giúp người quá tay'],
    'Thiên Cơ+Thái Âm': ['kiếm bằng đầu óc, nguồn hay đổi', 'giữ một nguồn chính rồi mới thử nguồn phụ', 'đổi kế hoạch tiền theo tâm trạng'],
    'Thiên Cơ+Cự Môn': ['kiếm bằng phân tích và lời nói', 'ra giá rõ cho lời tư vấn', 'tranh cãi làm mất khách'],
    'Thiên Cơ+Thiên Lương': ['kiếm nhờ mưu tính và uy tín', 'bán kinh nghiệm thành gói có giá', 'góp ý không công mãi'],
    'Thái Dương+Thái Âm': ['lúc rộng tay lúc thắt chặt', 'quyết chuyện tiền sau một đêm', 'sáng chi hào phóng, tối lại tiếc'],
    'Thái Dương+Cự Môn': ['kiếm bằng tiếng nói và quan hệ', 'làm xong là gửi hóa đơn, nhắc nợ đúng hẹn', 'trả giùm, nói mạnh rồi mất mối'],
    'Thái Dương+Thiên Lương': ['rộng rãi, tiền hay đi vào việc chung', 'để quỹ giúp người riêng, hết thì thôi', 'đem tiền nhà đi lo chuyện thiên hạ']
  };
  const PAIR_LOVE = {
    'Tử Vi+Thiên Phủ': ['người kia có bản lĩnh, biết vun nhà nhưng cũng muốn cầm quyền', 'chia rõ ai quyết việc gì', 'hơn thua thể diện trong nhà'],
    'Tử Vi+Tham Lang': ['chuyện tình nhiều sức hút, dễ có người chen vào', 'giữ ranh giới rõ với người ngoài', 'để tiệc tùng thay giờ cho nhau'],
    'Tử Vi+Thiên Tướng': ['cần người đàng hoàng, giữ lời', 'nói bức bối ra sớm, lúc còn nhỏ', 'im lặng chịu rồi chống ngầm'],
    'Tử Vi+Thất Sát': ['hai cái tôi đều mạnh, thương mà dễ đụng', 'mỗi người có một khoảng tự quyết', 'ép người kia theo ý mình'],
    'Tử Vi+Phá Quân': ['tình cảm nhiều đổi thay', 'đi chậm trước khi gắn bó, bàn kỹ chuyện lớn', 'đòi làm lại từ đầu mỗi khi chán'],
    'Liêm Trinh+Thiên Phủ': ['người kia chừng mực, lo xa', 'nói điều mình ghi nhận, đừng chỉ tính việc', 'kiểm soát tiền và giờ giấc của nhau'],
    'Liêm Trinh+Tham Lang': ['yêu nhanh, ghen mạnh, dễ rắc rối', 'minh bạch giờ giấc và bạn bè khác phái', 'thử lòng nhau'],
    'Liêm Trinh+Thiên Tướng': ['trọng nghĩa, cần người cư xử rõ ràng', 'thỏa trước việc nhà và tiền bạc', 'cả nể chuyện hai bên họ rồi bỏ bên nhau'],
    'Liêm Trinh+Thất Sát': ['đường tình gắt, thường nên muộn mới yên', 'chờ hiểu nhau qua một lần khó rồi hãy cưới', 'nói lời cạn khi đang nóng'],
    'Liêm Trinh+Phá Quân': ['dễ có lúc đứt rồi nối', 'đặt vài điều không bên nào được phạm', 'lấy chia tay ra dọa'],
    'Vũ Khúc+Thiên Phủ': ['người kia thực tế, giỏi lo', 'dành giờ không nói chuyện tiền', 'lấy tiền đo tình'],
    'Vũ Khúc+Tham Lang': ['thường hợp cưới muộn, chín rồi mới bền', 'nói rõ điều mình cần từ đầu', 'vội gắn bó lúc còn trẻ'],
    'Vũ Khúc+Thiên Tướng': ['chung thủy mà ít lời ngọt', 'nói lời cảm ơn thành tiếng', 'cứng giọng với người nhà'],
    'Vũ Khúc+Thất Sát': ['thẳng và nóng, dễ xa cách', 'cãi thì nghỉ hai mươi phút rồi nói tiếp', 'quyết chuyện hai người một mình'],
    'Vũ Khúc+Phá Quân': ['dễ lệch nhau vì tiền và tính quyết nhanh', 'có quỹ chung và quỹ riêng rõ ràng', 'giấu chi tiêu, giấu nợ'],
    'Thiên Đồng+Thái Âm': ['êm, tình cảm, biết chăm nhau', 'vẫn nói thẳng chuyện khó', 'cười cho qua rồi tủi một mình'],
    'Thiên Đồng+Cự Môn': ['hay hiểu lầm, nghĩ một đằng nói một nẻo', 'hỏi lại trước khi giận', 'nói bóng gió'],
    'Thiên Đồng+Thiên Lương': ['hiền hòa, người kia biết che chở', 'cùng lên kế hoạch cho việc chung', 'để mặc việc khó cho một người'],
    'Thiên Cơ+Thái Âm': ['nhiều cảm xúc, dễ đổi ý', 'hẹn giờ nói chuyện khi cả hai bình tĩnh', 'đoán bụng nhau'],
    'Thiên Cơ+Cự Môn': ['hợp nói chuyện mà cũng hay cãi lý', 'cãi để hiểu, xong thì dừng', 'bắt bẻ từng câu'],
    'Thiên Cơ+Thiên Lương': ['người kia chín chắn, hay góp ý', 'nghe nhau như bạn', 'dạy đời người thương'],
    'Thái Dương+Thái Âm': ['lúc nồng lúc lạnh', 'giữ một buổi mỗi tuần cho hai người', 'để tâm trạng quyết thay'],
    'Thái Dương+Cự Môn': ['nói nhiều, thẳng, dễ va', 'góp ý riêng, không nói trước người ngoài', 'cãi để thắng'],
    'Thái Dương+Thiên Lương': ['biết lo cho nhau và cho người', 'đặt nhà mình lên trước việc ngoài', 'ôm việc thiên hạ, bỏ người nhà']
  };
  const pairOf = (C, name) => {
    const c = C[name] || {}, own = (c.stars || []).filter(x => K[x]), list = own.length ? own : (c.oppStars || []).filter(x => K[x]);
    if (list.length < 2) return null;
    const table = name === 'Tài Bạch' ? PAIR_MONEY : name === 'Phu Thê' ? PAIR_LOVE : PAIRS;
    const p = table[list[0] + '+' + list[1]] || table[list[1] + '+' + list[0]];
    if (!p || name === 'Tật Ách') return null;
    const ham = !!own.length && /\(Hãm\)/.test((c.desc && c.desc.names) || '');
    const text = ham ? `Ở cung này có sao đang hãm (yếu thế), nên mặt dở dễ lộ trước: dễ ${p[2]}. Chịu rèn thì mới được mặt hay. Nên ${p[1]}.`
      : `${name === 'Tài Bạch' ? 'Chuyện tiền của bạn: ' : name === 'Phu Thê' ? 'Trong đôi lứa: ' : 'Hai sao này đi với nhau thì bạn '}${p[0]}. Nên ${p[1]}. Tránh ${p[2]}.`;
    return { names: list[0] + ' – ' + list[1], borrowed: !own.length, text };
  };

  function info(C, name, domain) {
    const c = C[name] || {};
    const own = (c.stars || []).filter(x => K[x]), opp = (c.oppStars || []).filter(x => K[x]);
    const stars = own.length ? own : opp;
    const main = stars[0] || 'Thiên Cơ', k = K[main], k2 = stars[1] ? K[stars[1]] : null;
    const have = [...(c.thBadges || []), ...(c.aux || []), ...(c.ttBadges || [])];
    // Có sao chỉ nói được ở vài chuyện: không đem giấy tờ vào sức khỏe, đào hoa vào con cái...
    const fits = x => domain === 'health' ? false
      : ['Đào Hoa', 'Hồng Loan'].includes(x) ? (domain === 'love' || domain === 'self')
      : ['Thiên Hình', 'Văn Xương', 'Văn Khúc', 'Thiên Mã'].includes(x) ? ['self', 'work', 'money', 'travel'].includes(domain)
      : ['Cô Thần', 'Quả Tú'].includes(x) ? ['self', 'love', 'friends'].includes(domain)
      : x === 'Hóa Lộc' ? !['love', 'kids'].includes(domain)
      : x === 'Lộc Tồn' ? ['money', 'home'].includes(domain) : true;
    const mods = MOD.filter(m => have.includes(m[0]) && fits(m[0]));
    const seen = new Set(), top = [];
    for (const m of mods) { if (!seen.has(m[1])) { seen.add(m[1]); top.push(m); } if (top.length === 2) break; }
    const why = `Cung ${name}: ` + (own.length ? (c.desc && c.desc.names) || own.join(', ') : `không có chính tinh, mượn ${opp.join(', ')} ở cung đối`)
      + (top.length ? '; có ' + top.map(m => m[0]).join(', ') : '') + '.';
    return { c, main, k, k2, has: n => have.includes(n), verdict: VERDICT[domain][lv(c)],
      extra: top.length ? top.map((m, i) => /^(Riêng )?(Chuyện|chuyện)|:/.test(m[1]) ? m[1] : (i ? '' : ({ money: 'Về tiền: ', love: 'Trong đôi lứa: ', work: 'Trong công việc: ' }[domain] || '')) + (i || !['money', 'love', 'work'].includes(domain) ? m[1] : m[1].charAt(0).toLowerCase() + m[1].slice(1))).join(' ') : '', acts: top.filter(m => !['Tuần', 'Triệt'].includes(m[0]) || domain === 'self' || domain === 'work').map(m => m[2]).filter(Boolean), why };
  }
  const low = s => s.charAt(0).toLowerCase() + s.slice(1);
  const join = (...a) => a.filter(Boolean).join(' ');
  const item = (lead, todo, avoid, ...src) => ({ lead, do: [...new Set(todo.filter(Boolean))].slice(0, 3), avoid,
    why: [...new Set(src.map(x => x.why))].join(' ') });

  // Tháng còn ở phía trước; năm âm sắp hết thì chuyển sang năm sau
  function monthItem(r, opts) {
    const now = opts.now, next = opts.next;
    let year = r.targetYear, list = r.months || [], note = '';
    if (now && year === now.year) {
      const left = list.filter(x => x.m >= now.month);
      if (left.length <= 3 && next) { year = next.targetYear; list = next.months; note = `Năm ${now.year} âm lịch sắp hết, nên nhìn sang ${year}. `; }
      else { list = left; note = 'Tính từ tháng này: '; }
    } else if (now && year < now.year) note = 'Năm này đã qua, đọc để đối chiếu. ';
    const sorted = [...list].filter(x => x.cungName !== 'Tật Ách').sort((a, b) => b.rankScore - a.rankScore || b.score - a.score);
    const n = Math.min(3, Math.ceil(sorted.length / 2));
    const byM = a => a.sort((x, y) => x.m - y.m);
    const best = byM(sorted.slice(0, n)), hard = byM(sorted.slice(n).slice(-2));
    const out = { lead: `${note}Năm ${year}: tháng thuận để đẩy việc là ${ms(best)} âm lịch.` + (hard.length ? ` Nên chậm tay ở ${ms(hard)}.` : ''),
      do: [`Ký kết, ra mắt, xin việc, hỏi chuyện lớn: xếp vào ${ms(best)}.`], avoid: '',
      why: 'Theo cung mà từng tháng âm đi qua.' };
    if (hard.length) out.do.push(`${cap(ms(hard))}: giữ tiền, soát giấy tờ, không mở việc mới.`);
    return out;
  }

  function adult(r, opts) {
    const C = r.cungInfo, old = r.ageAm >= 60;
    const me = info(C, 'Mệnh', 'self'), job = info(C, 'Quan Lộc', 'work'), mo = info(C, 'Tài Bạch', 'money'),
      sp = info(C, 'Phu Thê', 'love'), ho = info(C, 'Điền Trạch', 'home'), pa = info(C, 'Phụ Mẫu', 'parents'),
      no = info(C, 'Nô Bộc', 'friends'), sib = info(C, 'Huynh Đệ', 'friends'), go = info(C, 'Thiên Di', 'travel'),
      he = info(C, 'Tật Ách', 'health'), ph = info(C, 'Phúc Đức', 'inner'), kid = info(C, 'Tử Tức', 'kids');
    const thanDom = { 'Mệnh': ['self', 'chính mình: tính nết, chỗ đứng của riêng bạn'], 'Phu Thê': ['love', 'bạn đời và chuyện đôi lứa'], 'Quan Lộc': ['work', 'sự nghiệp'], 'Tài Bạch': ['money', 'tiền bạc'], 'Thiên Di': ['travel', 'việc bên ngoài, đi đây đó'], 'Phúc Đức': ['inner', 'sự yên lòng và gốc gác gia đình'] };
    const td = thanDom[r.thanCungName] || thanDom['Mệnh'], than = info(C, r.thanCungName in C ? r.thanCungName : 'Mệnh', td[0]);
    const dv = info(C, r.dvCungName in C ? r.dvCungName : 'Mệnh', 'self');
    const goodHome = (r.matrixRows || []).filter(x => x.year > (opts.now ? opts.now.year : r.targetYear) && (x.home.cls === 'sig-hi' || x.home.cls === 'sig-good')).slice(0, 3).map(x => x.year);
    const risky = job.has('Địa Không') || job.has('Địa Kiếp') || mo.has('Địa Không') || mo.has('Địa Kiếp') || mo.has('Hóa Kỵ');
    const own = !old && lv(job.c) === 2 && !risky;
    const dvLv = lv(dv.c);
    return {
      1: item(join(me.verdict, me.k.n, me.k2 && me.k2.n), [`Năm nay chọn một đích thuộc đúng sở trường: ${me.k.w.split(', ').slice(0, 2).join(' hoặc ')}.`], '', me),
      2: item(join(`Cái hơn người của bạn: ${low(traits(r, me.main).edge)}.`, me.k2 && `Thêm nữa: ${low(traits(r, r.cungInfo['Mệnh'].stars[1] || me.main).edge)}.`), [`Chọn việc dùng được điểm này, ví dụ: ${me.k.w}.`, job.k !== me.k ? `Trong công việc, nghiêng về: ${job.k.w}.` : ''], '', me),
      3: item(join(`Chỗ bạn hay vấp: ${low(me.k.f)}`, me.k2 && `Kèm thêm: ${low(me.k2.f)}`, me.extra), [me.k.a, ...me.acts], `Đừng quyết chuyện lớn lúc đang thấy ${me.k.wr}.`, me),
      4: item(join(`Càng lớn tuổi, bạn càng dồn tâm vào ${td[1]}.`, than.c === me.c ? 'Đời bạn hơn thua ở việc tự sửa được tính mình.' : join(than.verdict, than.extra)), than.c === me.c ? ['Mỗi năm chọn đúng một tật để sửa.'] : [than.k.a, ...than.acts], '', than),
      5: item(join(ph.verdict, `Gốc của nỗi lo: ${ph.k.wr}.`, ph.extra), ['Viết chuyện đang canh cánh ra giấy, ghi rõ làm tới đâu là đủ.', ...ph.acts], '', ph),
      6: item(`Dồn sức vào đúng một hướng: ${job.k.w.split(', ').slice(0, 2).join(' hoặc ')}. Tiền của bạn đi theo hướng ${mo.k.m.split(':')[0].replace(/^từ /, '')}.`, ['Chọn một việc chính cho 12 tháng tới, ghi ra con số phải đạt.', job.k.a], '', job, mo),
      7: item(join(job.verdict, old ? `Giai đoạn này hợp truyền nghề, cố vấn trong mảng: ${job.k.w}.` : `Nghề hợp: ${job.k.w}.`, job.k2 && more(job.k.w, job.k2.w) && `Cũng hợp: ${more(job.k.w, job.k2.w)}.`, job.extra), [old ? 'Làm vừa sức, giờ giấc đều.' : 'Chấm việc đang làm: có dùng đúng sở trường và có lên tay không.', ...job.acts], `Đừng để tật này phá việc: ${low(job.k.f)}`, job),
      8: item(old ? 'Nên giữ việc nhẹ, chắc. Muốn làm riêng thì làm nhỏ.' : r.ageAm <= 25 ? 'Giờ chưa cần chọn hẳn. Đi làm để lấy nghề và hiểu người, khi có tay nghề rồi mới tính riêng.' : r.ageAm >= 50 ? 'Ở tuổi này đừng làm lại từ đầu: dùng nghề và mối quen đã có. Muốn làm riêng thì thử nhỏ, không đụng tiền dưỡng già.' : own ? 'Bạn làm chủ được. Vẫn nên chạy thử song song rồi mới tách.' : risky ? 'Chưa nên ra riêng bằng vốn lớn: lá số có chỗ dễ hụt tiền. Đi làm, làm thêm nhỏ bên ngoài là đường chắc.' : 'Lúc này làm thuê lợi hơn: lấy nghề, lấy khách, rồi mới tính riêng.',
        old ? ['Giữ riêng khoản dưỡng già, không đụng tới.'] : ['Để dành đủ 6 tháng tiền sống trước khi nghỉ việc.', own ? 'Có khách trả tiền thật rồi mới tách.' : 'Thử việc riêng 6 tháng vào buổi tối, đo lãi thật.'], '', job, mo),
      9: item(join(mo.verdict, `Tiền tới ${mo.k.m}.`, mo.k2 && `Còn một nguồn nữa cũng ${mo.k2.m}.`, mo.extra), [mo.k.ma, ...mo.acts], '', mo),
      10: item(join(`Tiền của bạn dễ mất vì ${mo.k.l}.`, mo.has('Hóa Kỵ') || mo.has('Địa Không') || mo.has('Địa Kiếp') ? 'Lá số báo rõ chuyện hụt tiền, đừng xem thường.' : '', no.has('Hóa Kỵ') ? 'Chỗ rò lớn là người quen: bạn bè, người làm cùng, người nhờ vả.' : ''),
        [no.has('Hóa Kỵ') ? 'Ghi ra ai đang nợ bạn, bao nhiêu, hẹn ngày nào.' : 'Có thu nhập là trích để dành ngay.', 'Món lớn thì chờ 3 ngày rồi mới xuống tiền.', ...mo.acts], 'Đừng cho vay miệng, đừng ham lãi cao bất thường.', mo, no),
      11: item(join(ho.verdict, ho.k.h, ho.extra, goodHome.length ? `Năm dễ tính chuyện nhà: ${goodHome.join(', ')}.` : ''), ['Soát pháp lý trước khi đặt cọc.', 'Trả góp mỗi tháng không quá một phần ba thu nhập.', ...ho.acts], '', ho),
      12: item(join(no.verdict, no.k.fr, no.extra), [...no.acts], '', no),
      13: item(join(pa.verdict, pa.k.pa, pa.extra), [...pa.acts], '', pa),
      14: item(join(sp.verdict, sp.k.lv, sp.k2 && sp.k2.lv, sp.extra), ['Nói rõ 3 điều mình cần trong đời sống chung.', ...sp.acts], '', sp),
      15: item(join(`Trong nhà, chuyện hay nổ ra từ tật của bạn: ${low(me.k.f)}`, `Người kia thì dễ có nét này: ${low(sp.k.f)}`), [me.k.a, 'Ai nóng thì xin nghỉ 20 phút rồi nói tiếp.'], '', me, sp),
      16: item(lv(sp.c) === 0 ? 'Mối này phải cố nhiều. Giữ được khi cả hai chịu sửa; một người gánh mãi thì nên dừng lại nhìn cho rõ.' : lv(sp.c) === 1 ? 'Đáng giữ, miễn còn tôn trọng nhau và chịu nói chuyện.' : 'Nền đôi lứa tốt: chuyện vặt đừng làm lớn.',
        [lv(sp.c) === 2 ? 'Mỗi tuần dành một buổi chỉ cho hai người.' : 'Đặt mốc 90 ngày với hai thay đổi cụ thể của cả hai.', ...sp.acts], 'Đừng ở lại nơi có đánh đập, đe dọa; hãy tìm người giúp ngay.', sp),
      17: item(join(kid.verdict, kid.extra), [...kid.acts], '', kid),
      18: item(join(he.verdict, he.extra), [he.k.s, ...he.acts.slice(0, 1)], 'Đây không phải chẩn đoán bệnh. Trong người khó chịu thì đi bác sĩ.', he),
      19: item(join(sib.verdict, sib.k.fr, sib.extra), [...sib.acts], '', sib),
      20: item(join(go.verdict, go.k.tr, go.extra), [lv(go.c) === 2 ? 'Có cơ hội đổi chỗ, mở thị trường mới thì đi.' : 'Thử một chuyến ngắn hoặc một kênh mới trước.', ...go.acts], '', go),
      21: item(join(`Mười năm này (${r.dvStart}–${r.dvEnd} tuổi):`, ['là chặng phải giữ sức, giữ tiền.', 'đi đều thì có kết quả, chưa phải lúc đánh lớn.', 'là chặng thuận, việc lớn nên làm trong quãng này.'][dvLv], `Trọng tâm rơi vào chuyện ${low(r.dvCungName)}.`, dv.extra), [dvLv === 2 ? 'Đặt một mục tiêu lớn 3 năm và bắt đầu ngay năm nay.' : dvLv === 1 ? 'Đặt một mục tiêu 3 năm, mỗi quý xem lại.' : 'Ưu tiên trả nợ, học nghề, dưỡng sức.', ...dv.acts], '', dv),
      22: monthItem(r, opts),
      23: item('Ba việc cho 90 ngày tới, xong việc này mới qua việc kia.', [...(risky || lv(mo.c) === 0 || mo.has('Hóa Kỵ') ? [`30 ngày đầu (tiền): ${low(mo.k.ma)}`, `30 ngày kế (nghề): ${low(job.k.a)}`] : [`30 ngày đầu (nghề): ${low(job.k.a)}`, `30 ngày kế (tiền): ${low(mo.k.ma)}`]), `30 ngày cuối (sức): ${low(he.k.s)}`], '', job, mo, he)
    };
  }

  /* ===== LỜI GIẢI: bài đọc liền mạch cho một người, ghép từ 12 cung ===== */
  // Chuyện gắn với từng cung: [tên chuyện, khi sáng, khi vừa, khi yếu]
  const DOM = {
    'Mệnh':['chính bạn','tự mình vươn lên, làm chủ được hướng đi','tự xoay, đi đều thì tới','hay hoang mang về chính mình, phải giữ nếp'],
    'Phụ Mẫu':['cha mẹ, giấy tờ, người trên','được người trên đỡ','chuyện gia đình, giấy tờ cần để ý','vướng chuyện cha mẹ, giấy tờ, người trên'],
    'Phúc Đức':['tinh thần, dòng họ','trong lòng có chỗ tựa, được phúc nhà','lúc yên lúc động','nặng lòng, hay lo chuyện họ hàng'],
    'Điền Trạch':['nhà cửa','chuyện nhà đất, chỗ ở thuận','ổn dần chỗ ở','nhà cửa xáo trộn, dời đổi'],
    'Quan Lộc':['công việc','nghề nghiệp lên rõ','công việc đi đều','công việc gãy khúc, đổi chỗ'],
    'Nô Bộc':['người quanh mình','nhiều người giúp được việc','người tốt người phiền lẫn lộn','dễ khổ vì bạn bè, người làm cùng'],
    'Thiên Di':['việc bên ngoài, đi xa','đi ra ngoài gặp thời','đi lại nhiều, được mất ngang nhau','ra ngoài tốn sức, tốn tiền'],
    'Tật Ách':['sức khỏe, trở ngại','sức bền, qua được khó','có trở ngại nhỏ, giữ sức là qua','nhiều trở ngại, phải giữ sức'],
    'Tài Bạch':['tiền bạc','tiền và việc kiếm sống thuận','kiếm được, phải chăm','tiền chật vật'],
    'Tử Tức':['con cái, việc mình gây dựng','con cái hoặc việc mình gây dựng có quả','gây dựng từng bước, chăm lo phần mình vun trồng','lo nhiều vì người dưới hoặc việc mình gây dựng'],
    'Phu Thê':['đôi lứa','chuyện đôi lứa nở ra','nặng chuyện tình cảm, được mất đan nhau','tình cảm nhiều ấm ức, trắc trở'],
    'Huynh Đệ':['anh em, người ngang hàng','anh em, bạn đồng trang lứa đỡ được','tự lo là chính','dễ hụt, mất mát bất ngờ; anh em bạn bè khó nhờ']
  };
  const DECADE_DO = {
    'Tài Bạch':'Gom tiền, giữ khách. Đây là lúc đắp nền.', 'Quan Lộc':'Dồn cho tay nghề và chỗ đứng.', 'Mệnh':'Định lại mình muốn sống kiểu gì.',
    'Phụ Mẫu':'Lo giấy tờ cho rõ, chăm người trên.', 'Phúc Đức':'Giữ lòng cho yên, bớt ôm chuyện họ hàng.', 'Điền Trạch':'Lo chỗ ở cho chắc, không vay quá sức.',
    'Nô Bộc':'Chọn người mà chơi, mà hùn.', 'Thiên Di':'Đi, gặp, mở mối; giữ lời nói.', 'Tật Ách':'Giữ sức trước, làm sau. Sống bằng kinh nghiệm, không dốc vốn dưỡng già.',
    'Tử Tức':'Dạy việc, giao việc, đừng làm thay.', 'Phu Thê':'Vun người bên cạnh.', 'Huynh Đệ':'Tự giữ phần mình, sòng phẳng với người thân.'
  };
  const MONTH_DO = { 'Mệnh':'Xem lại hướng đi.', 'Phụ Mẫu':'Lo giấy tờ, hỏi người lớn.', 'Phúc Đức':'Gặp người, lo gia đạo.', 'Điền Trạch':'Xem chuyện nhà, chưa vội đặt cọc.', 'Quan Lộc':'Làm cho xong việc cũ.', 'Nô Bộc':'Cẩn thận hùn hạp, lời hứa.', 'Thiên Di':'Đi gặp người, mở mối.', 'Tật Ách':'Nghỉ, khám tổng quát.', 'Tài Bạch':'Thu tiền, soát sổ.', 'Tử Tức':'Để ý con cái, người dưới.', 'Phu Thê':'Nói chuyện cho rõ, đừng ra tối hậu thư.', 'Huynh Đệ':'Giữ tiền, không cho mượn.' };

  const esc = s => String(s).replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
  const P = (h, p) => `<h4>${h}</h4><p>${p}</p>`;
  const UL = a => `<ul>${a.filter(Boolean).map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = rows => `<table>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
  const MID_WORK = 'Ở tuổi này đừng làm lại từ đầu: dùng nghề và mối quen đã có. Muốn làm riêng thì thử nhỏ, không đụng tiền dưỡng già.';
  const BOX = (h, p) => `<div class="lg-box"><b>${h}</b><p>${p}</p></div>`;

  // nghề của sao thứ hai: bỏ mục đã có ở sao thứ nhất
  const more = (a, b) => { const have = a.split(/[,;] */); return b.split(/; */).map(g => g.split(/, */).filter(x => !have.some(h => h === x || h.startsWith(x + ' '))).join(', ')).filter(Boolean).join('; '); };

  function longRead(r, opts) {
    const C = r.cungInfo, age = r.ageAm, old = age >= 60, born = r.lunar.year;
    const me = info(C, 'Mệnh', 'self'), job = info(C, 'Quan Lộc', 'work'), mo = info(C, 'Tài Bạch', 'money'), sp = info(C, 'Phu Thê', 'love'),
      ho = info(C, 'Điền Trạch', 'home'), pa = info(C, 'Phụ Mẫu', 'parents'), no = info(C, 'Nô Bộc', 'friends'), go = info(C, 'Thiên Di', 'travel'),
      kid = info(C, 'Tử Tức', 'kids'), ph = info(C, 'Phúc Đức', 'inner'), he = info(C, 'Tật Ách', 'health');
    const nowY = opts.now ? opts.now.year : r.targetYear;
    const decades = Object.keys(DOM).map(n => ({ n, from: C[n].dvStart, to: C[n].dvStart + 9, lv: lv(C[n]) })).sort((a, b) => a.from - b.from);
    const curAge = nowY - born + 1, cur = decades.find(d => curAge >= d.from && curAge <= d.to);
    const years = d => `${born + d.from - 1}–${born + d.to - 1}`;
    const risky = [job, mo].some(x => x.has('Địa Không') || x.has('Địa Kiếp')) || mo.has('Hóa Kỵ');
    const leaky = no.has('Hóa Kỵ') || lv(no.c) === 0;
    const jobWeak = lv(job.c) === 0 || job.has('Triệt') || job.has('Đà La') || job.has('Hóa Kỵ');
    const late = me.has('Tuần') || me.has('Triệt') || lv(me.c) === 0;
    const jobs = job.k.w.split(', ');

    // ---- năm và tháng ----
    const year = r.targetYear, src = r;
    // chặng hiện tại hết trước năm đang xem thì mốc đích tính theo chặng kế
    const nxt = cur && born + cur.to - 1 < year ? decades.find(d => d.from === cur.to + 1) : null;
    const goal = nxt || cur;

    // ---- trang lời giải ----
    const where = !cur ? '' : [`Bạn đang trong chặng mười năm (${cur.from}–${cur.to} tuổi âm) phải giữ: ${DOM[cur.n][3]}. Giữ được nền là thắng, chưa phải lúc đánh lớn.`,
      `Bạn đang trong chặng mười năm (${cur.from}–${cur.to} tuổi âm) đi đều: ${DOM[cur.n][2]}. Làm chắc thì có.`,
      `Bạn đang trong chặng mười năm (${cur.from}–${cur.to} tuổi âm) sáng: ${DOM[cur.n][1]}. ${old ? 'Việc gì còn dang dở, làm cho xong trong quãng này.' : 'Việc lớn nên làm trong quãng này.'}`][cur.lv];
    const knots = [jobWeak ? 'đường công việc hay đứt quãng, dây dưa' : lv(job.c) === 2 ? 'công việc có lối lên nhưng đòi bạn gánh nhiều' : 'công việc đi được mà chậm lên',
      'cộng thêm cái tật hay vấp của chính bạn',
      leaky ? 'người quen rút của bạn cả tiền lẫn sức' : lv(mo.c) === 0 ? 'tiền vào không đều' : lv(sp.c) === 0 ? 'chuyện trong nhà làm bạn hao tâm' : ''].filter(Boolean);
    const road = old ? `Đừng mở cuộc làm ăn lớn nữa. Đi bằng cái đã có: nghề, kinh nghiệm, người quen cũ. Dạy lại, cố vấn, làm vừa sức, và giữ cho chắc khoản dưỡng già.` : `Sống bằng đúng cái người ta tin ở bạn: ${jobs.slice(0, 3).join(', ')}. ${lv(mo.c) === 0 || risky ? 'Làm nhỏ, thu tiền ngay, không vay để làm.' : 'Làm sâu nguồn đó trước khi mở nguồn khác.'}`;
    const firstAct = leaky ? 'Ghi ra ai đang nợ bạn tiền hoặc công, hẹn từng người một ngày.' : risky || lv(mo.c) === 0 ? 'Ghi hết thu chi và nợ của ba tháng gần nhất ra một tờ giấy.' : 'Ghi ra năm người từng tìm bạn nhờ việc và trả công đàng hoàng. Nhắn hỏi thăm từng người.';
    const sec = [];
    const add = (title, ...cards) => sec.push({ title, cards: cards.filter(Boolean) });

    // Khách chọn chuyện đang bận tâm thì trả lời chuyện đó trước
    const F = {
      work: ['công việc', job, 'work', ['Viết ra việc đang kẹt nhất và một người có thể gỡ, nhắn họ trong tuần này.', 'Đặt hạn cho một việc dang dở, làm xong rồi mới tính việc mới.']],
      money: ['tiền bạc', mo, 'money', ['Ghi hết thu, chi, nợ ra một tờ giấy.', 'Chưa vay thêm, chưa hùn vốn cho tới khi biết mỗi tháng còn dư bao nhiêu.']],
      love: ['tình cảm', sp, 'love', ['Chọn một chuyện đang vướng và nói đúng chuyện đó, lúc cả hai đã nguội.', 'Cho mình một mốc ba tháng để nhìn việc người kia làm, không chỉ nghe lời.']],
      health: ['sức khỏe', he, null, ['Đi khám nếu có chỗ khó chịu kéo dài; lá số không chẩn đoán bệnh.', 'Giữ giờ ngủ cố định trong hai tuần.']]
    }[opts.focus];
    if (F) {
      const [label, inf, key, steps] = F, row = key && (r.matrixRows || []).find(x => x.year === r.targetYear);
      const pair = pairOf(C, { work: 'Quan Lộc', money: 'Tài Bạch', love: 'Phu Thê', health: 'Tật Ách' }[opts.focus]);
      add(`Chuyện bạn đang hỏi: ${label}`,
        P('Trả lời thẳng', `${inf.verdict}${row ? ` Riêng năm ${row.year}: ${'★'.repeat(row[key].stars)}${'☆'.repeat(5 - row[key].stars)}, ${row[key].stars >= 4 ? 'thuận để làm' : row[key].stars === 3 ? 'làm chắc từng bước' : 'nên giữ, chưa nên đánh lớn'}.` : ''} ${inf.extra}`),
        pair && P('Bạn hay xử chuyện này thế nào', pair.text),
        `<h4>Làm ngay</h4>` + UL([...new Set([...inf.acts, ...steps])].slice(0, 3)));
    }
    add('Lời giải cho bạn',
      P('Bạn là ai', `${me.k.n}${me.k2 ? ' ' + me.k2.n : ''} ${me.verdict}`),
      where && P('Bạn đang ở đâu', nxt ? `${where} Chặng này hết trong năm ${born + cur.to - 1}; từ ${born + nxt.from - 1} bạn sang chặng ${nxt.from}–${nxt.to} tuổi âm.` : where),
      P('Vì sao vẫn thấy bí', `${cap(knots.join('; '))}. Mấy thứ đó quấn vào nhau nên tưởng là hết đường; gỡ từng cái thì được.`),
      BOX('ĐƯỜNG NÊN ĐI', road),
      leaky && P('Thứ phải bỏ', 'Cả nể với người quen.'));

    // ---- lời phán chung ----
    const areas = [[old ? 'Việc đang làm' : 'Công việc', job], ['Tiền bạc', mo], ['Đôi lứa', sp], ['Nhà cửa', ho], [old ? 'Giấy tờ, chuyện trong nhà' : 'Cha mẹ', pa], ['Người quanh mình', no], ['Đi xa', go], ['Con cái, người dưới', kid], ['Trong lòng', ph]];
    // mục mạnh mà có sao cản thì ghi rõ, để bảng không đá với lời bên dưới
    const shaky = x => ['Triệt', 'Đà La', 'Hóa Kỵ', 'Địa Không', 'Địa Kiếp'].some(s => x.has(s));
    const group = k => areas.filter(a => lv(a[1].c) === k).map(a => a[0].toLowerCase() + (k === 2 && shaky(a[1]) ? ' (tốt nhưng còn chỗ vướng)' : '')).join(', ') || ['không có mục nào phải giữ riêng', '—', 'chưa có mục nào trội hẳn'][k];
    const fate = lv(me.c) === 2 ? (late ? 'Số có nền tốt nhưng mở chậm' : 'Số có nền, tự đi được xa') : lv(me.c) === 1 ? 'Số tự gỡ' : 'Số đi lên từ khó';
    const past = cur ? decades.filter(d => d.from < cur.from && d.to >= 15) : [];
    add('Lời phán chung',
      BOX(fate, `${lv(me.c) === 0 ? 'Đường đầu không được lót sẵn, nhưng không phải số bỏ đi.' : 'Không phải số ngồi chờ người cho.'} Cái nuôi được bạn là ${low(traits(r, me.main).edge)}.`),
      TB([['<b>Mạnh</b>', cap(group(2))], ['<b>Vừa</b>', cap(group(1))], ['<b>Cần giữ</b>', cap(group(0))]]),
      '<p>Bảng này là nền cả đời. Phần “Mấy năm sau” chấm riêng từng năm, nên mục cần giữ vẫn có năm dễ thở.</p>',
      past.length && `<h4>Nhìn lại đường đã đi</h4><p>Đọc và tự đối chiếu. Đoạn nào sai với đời bạn thì đừng tin lời khuyên dựa trên đoạn đó.</p>` + TB(past.map(d => [`<b>${d.from}–${d.to} tuổi âm</b><br>${years(d)}`, cap(DOM[d.n][[3, 2, 1][d.lv]]) + '.'])));

    const vcd = !(C['Mệnh'].stars || []).filter(x => K[x]).length;
    const pairs = [['Mệnh', 'Bản thân'], ['Quan Lộc', 'Công việc'], ['Tài Bạch', 'Tiền bạc'], ['Phu Thê', 'Đôi lứa']]
      .map(([cung, label]) => [label, pairOf(C, cung)]).filter(x => x[1]);
    if (vcd || pairs.length) add(vcd ? 'Mệnh không có chính tinh' : 'Hai sao đi cùng nhau',
      vcd && P('Nghĩa là gì với bạn', 'Cung Mệnh của bạn không có sao chính nào, nên đọc bằng sao mượn ở cung đối diện. Bạn đổi theo môi trường rất nhanh: ở gần người giỏi thì lên nhanh, ở chỗ xô bồ thì dễ mất mình.'),
      vcd && P('Việc cần làm', 'Chọn người để học và chỗ để ở trước khi chọn việc. Viết ra ba điều mình không chịu làm và giữ lấy.'),
      ...pairs.map(([label, p]) => P(`${label}: ${p.names}${p.borrowed ? ' (mượn cung đối)' : ''}`, p.text)));
    add('Con người bạn',
      P('Cái hơn người', `${cap(traits(r, me.main).edge)}. ${me.k2 ? 'Thêm nữa: ' + low(me.k2.n) : ''} ${me.has('Hóa Quyền') ? 'Bạn có chất cầm quyền quyết: giao cho bạn thì việc chạy.' : ''}`),
      P('Cái làm bạn tự khổ', `${me.k.f} Gốc của nó: ${me.k.wr}.`),
      P('Cách gỡ', me.k.a),
      late && P('Đời bạn đi kiểu gì', age >= 50 ? 'Đường mở muộn: phần tốt nằm ở nửa sau, đừng tính là đã lỡ. Giữ cái đang làm được, đừng bỏ ngang.' : 'Đầu chậm, về sau mới mở. Mấy lần đầu chưa được không có nghĩa là không được. Cái làm bạn thua là bỏ ngang rồi tính lại từ đầu.'),
      `<h4>Cách quyết một việc khi đang rối (lời khuyên chung)</h4>` + UL(['Viết ra đúng một câu: tôi đang phải chọn giữa cái gì và cái gì.', 'Ghi mức xấu nhất của mỗi bên. Bên nào xấu nhất mà bạn vẫn chịu được thì chọn được.', 'Đặt ngày chốt, xa nhất bảy ngày. Tới ngày thì chọn, không mở lại.']));

    const own = !old && lv(job.c) === 2 && !risky;
    // khuyên làm thuê thì lộ trình không bảo đi tìm khách trả tiền
    const hired = !old && age > 25 && age < 50 && !own;
    add('Công việc',
      P('Chuyện của đường nghề bạn', `${job.verdict} ${jobWeak ? (lv(job.c) === 2 ? 'Thế nghề mạnh nhưng có chỗ kẹt: dễ gián đoạn, việc dễ bị kéo dài. Phải tự đặt hạn và giữ nhịp thì thế mạnh mới ra kết quả.' : 'Đang làm dễ gián đoạn, đang tính dễ bị kéo dài. Đừng lấy đó đo giá trị mình.') : ''} ${job.extra}`),
      P('Hợp', cap(job.k.w) + (job.k2 && more(job.k.w, job.k2.w) ? '; ' + more(job.k.w, job.k2.w) : '') + '. Đây là gợi ý theo sao: chọn việc bạn có nghề hoặc chịu học. Nghề cần bằng, giấy phép (y tế, luật, tài chính) thì phải có đủ rồi mới hành nghề.'),
      P('Tật dễ làm hỏng việc', job.k.f),
      !old && P('Làm thuê hay làm chủ', age >= 50 ? MID_WORK : age <= 25 ? 'Giờ chưa cần chọn hẳn. Đi làm để lấy nghề và hiểu người, khi có tay nghề rồi mới tính riêng.' : own ? 'Bạn làm chủ được. Vẫn nên chạy thử song song, có khách trả tiền thật rồi mới tách.' : risky ? 'Chưa nên bỏ hết để ra riêng bằng vốn lớn. Giữ nguồn đang có, mở một việc nhỏ bên ngoài.' : 'Lúc này làm thuê lợi hơn: lấy nghề, lấy khách, rồi mới tính riêng.'),
      old ? P('Ở tuổi này', 'Làm vừa sức, sống bằng kinh nghiệm: chỉ dạy, cố vấn. Không dốc tiền dưỡng già vào việc mới.')
        : age >= 50 ? `<h4>Lộ trình sáu tháng</h4>` + TB([['<b>Tháng 1–2</b>', 'Ghi ra việc đang làm, khoản đang có, khoản đang nợ hoặc đang cho mượn.'], ['<b>Tháng 3–4</b>', 'Gọi lại mối quen cũ. Bỏ bớt một việc tốn sức mà không ra gì.'], ['<b>Tháng 5–6</b>', 'Đếm lại tiền và sức. Giữ cái đang ra kết quả, không dốc vốn vào việc mới.']])
        : age <= 25 ? `<h4>Lộ trình sáu tháng</h4>` + TB([['<b>Tháng 1–2</b>', `Chọn một kỹ năng để học cho ra nghề, trong nhóm: ${jobs.slice(0, 2).join(', ')}. Đang đi học thì gắn với ngành đang học.`], ['<b>Tháng 3–4</b>', 'Đi thực tập, làm thêm hoặc nhận một việc nhỏ để thử sức thật.'], ['<b>Tháng 5–6</b>', 'Xem mình làm việc gì không thấy ngán và được người ta khen. Theo tiếp việc đó.']])
        : `<h4>Lộ trình sáu tháng</h4>` + TB([['<b>Tháng 1–2</b>', `Chọn một việc trong nhóm: ${jobs.slice(0, 2).join(', ')}. Viết được trong ba dòng: giúp ai, việc gì, giá hoặc lương bao nhiêu.`], ['<b>Tháng 3–4</b>', hired ? 'Gửi hồ sơ hoặc hẹn gặp ba nơi; đang có việc thì xin nhận thêm một phần có trả thêm.' : 'Có ba người trả tiền thật, hoặc ba nơi hẹn gặp.'], ['<b>Tháng 5–6</b>', hired ? 'Đếm: lương và tay nghề lên gì, có được giao việc hơn không. Có thì làm tiếp; không thì đổi cách hoặc đổi chỗ.' : 'Đếm: thu bao nhiêu, tốn bao nhiêu công, ai quay lại. Được thì làm tiếp; không thì sửa, chưa đổ thêm vốn.']]));

    add('Tiền bạc',
      P('Đường vào', `${mo.verdict} Tiền tới ${mo.k.m}.${mo.k2 ? ' Còn một nguồn nữa cũng ' + mo.k2.m + '.' : ''} ${mo.extra}`),
      P('Đường ra', `${cap(mo.k.l)}. ${leaky ? 'Chỗ rò lớn nữa là người quen: bạn bè, người làm cùng, người nhờ vả.' : ''}`),
      `<h4>Câu nói sẵn để khỏi nể</h4>` + UL(['Hỏi mượn: “Để mai mình trả lời.”', 'Nhờ làm không: “Việc này mình tính phí, mình gửi giá nhé.”', 'Rủ hùn: “Viết ra giấy rồi mình xem.”']),
      `<h4>Chia tiền mỗi lần thu</h4>` + TB([['Để dành không đụng', 'trích trước, ngay ngày nhận'], ['Sinh hoạt', 'phần lớn, theo mức đang sống'], ['Giúp người', 'một mức cố định, hết thì thôi']]),
      P('Nhà cửa', `${ho.verdict} ${ho.k.h} Trả góp không quá một phần ba thu nhập.`));

    add('Tình cảm và gia đình',
      P('Vợ chồng, đôi lứa', `${sp.verdict} ${sp.k.lv} ${sp.extra}`),
      ...loveCards(me, sp),
      P('Nếu đang có đôi', 'Nói trước khi mệt quá: một việc cụ thể, một thời điểm, không kèm trách. Cãi mà nóng thì nghỉ hai mươi phút.'),
      P('Nếu đang một mình', `Đừng vội lấp chỗ trống. Chọn người làm bạn bình tĩnh, đừng chọn người cần bạn cứu.`),
      P('Khi nào nên dừng', 'Một mình bạn sửa mãi mà người kia không đổi gì sau ba tháng đã nói rõ. Có đánh đập, đe dọa thì tìm người giúp ngay.'),
      old ? P('Nếp nhà, giấy tờ', 'Sổ đỏ, tiền để dành, ai được gì: ghi rõ ra giấy lúc còn khỏe, con cháu đỡ lục đục. Cha mẹ còn thì dành giờ cho các cụ.') : P('Cha mẹ', `${pa.verdict} ${pa.k.pa}`),
      P('Con cái, người dưới', `${kid.verdict}`),
      P('Bạn bè', `${no.verdict} ${/đỡ đầu|người giúp/.test(no.verdict + no.k.fr) ? no.extra.replace('Hay gặp người trên đỡ đúng lúc.', '') : no.k.fr + ' ' + no.extra}`));

    add(`Năm ${year}, từng tháng âm lịch`,
      `<p>${opts.now && year > opts.now.year ? `Năm ${opts.now.year} sắp hết nên xem ${year}. ` : ''}Tháng đậm là tháng thuận để làm việc ${old ? 'quan trọng' : 'lớn'}.</p>` +
      TB([['<b>Tháng</b>', '<b>Chuyện dễ nổi lên</b>', '<b>Nên làm</b>'], ...monthPlan(src).list.filter(m => !(opts.now && year === opts.now.year && m.m < opts.now.month)).map(m =>
        [m.good ? `<b>${m.m}</b>` : m.m, DOM[m.cung][0], m.good ? `<b>Thuận. ${m.text}</b>` : (m.slow ? 'Đi chậm. ' : '') + m.text])]));

    const rows = (r.matrixRows || []).filter(x => x.year >= year && x.year < year + 5);
    const STARS = n => '★'.repeat(n) + '☆'.repeat(5 - n);
    const AREAS = [['work', old ? 'Việc đang làm' : 'Công việc'], ['money', 'Tiền bạc'], ['love', 'Tình cảm'], ['home', 'Nhà cửa']];
    const say = x => {
      const v = AREAS.map(([k, n]) => [n.toLowerCase(), x[k].stars]), hi = Math.max(...v.map(a => a[1])), lo = Math.min(...v.map(a => a[1]));
      const list = n => v.filter(a => a[1] === n).map(a => a[0]).join(', ');
      return (hi === lo ? 'Các mặt ngang nhau, giữ nhịp đều.' : hi >= 4 ? `Thuận nhất: ${list(hi)}.` : 'Chưa mặt nào nổi trội, làm chắc từng việc.')
        + (lo <= 2 ? ` Cần giữ: ${list(lo)}.` : '') + (x.home.stars <= 2 ? ' Chưa nên mua bán nhà.' : '');
    };
    const yearCard = x => {
      const why = AREAS.flatMap(([k, n]) => (x[k].why.length ? x[k].why : ['Không có sao lưu nào tác động.']).map(t => `${n} – ${t}`));
      return `<div class="yr-card"><div class="yr-head"><b>${x.year} · ${x.canChi}</b></div><p>${say(x)}</p><div class="yr-areas">${AREAS.map(([k, n]) => `<span>${n} <span class="yr-stars">${STARS(x[k].stars)}</span></span>`).join('')}</div>`
        + `<details><summary>Vì sao chấm vậy</summary>${UL(why)}</details></div>`;
    };
    add('Mấy năm sau',
      rows.length && '<p>5 sao là thuận, 1 sao là khó. Đây là quy ước của web để bạn cân nhắc. Tử Vi chấm theo sao lưu từng cung, Bát Tự chấm theo ngũ hành, nên hai bản có thể lệch nhau. Chỗ nào lệch thì theo bên thận trọng hơn.</p>' + rows.map(yearCard).join(''),
      goal && P(nxt ? `Đích cho chặng mới (${years(nxt)})` : `Đích trước khi hết chặng này (${born + cur.to - 1})`, 'Có một nguồn thu đủ nuôi mình, một khoản để dành không đụng tới, và không còn khoản nợ hay món cho mượn nào mà không có ngày hẹn.'),
      cur && decades.some(d => d.from > cur.from && d.from <= 75) && `<h4>Các chặng sau</h4>` + TB(decades.filter(d => d.from > cur.from && d.from <= Math.max(75, cur.from + 10)).map(d => [`<b>${d.from}–${d.to}</b><br>${years(d)}`, `${cap(DOM[d.n][[3, 2, 1][d.lv]])}. ${DECADE_DO[d.n]}`])));

    add('Bạn đang kẹt chỗ nào?', '<p>Phần này là lời khuyên chung, lá số nào cũng dùng được. Chọn đúng chuyện của mình, đọc đoạn đó trước.</p>',
      !old && P('Mất việc, hoặc việc đang lung lay', 'Đừng đợi tìm được chỗ ưng ý mới làm. Nhận một việc đủ sống trước, song song gọi lại khách và đồng nghiệp cũ: người đã biết mình dễ giúp hơn hồ sơ gửi đại trà.'),
      `<h4>Đang nợ, thiếu tiền</h4>` + UL(['Ghi hết nợ: nợ ai, bao nhiêu, lãi bao nhiêu, hạn nào.', 'Trả khoản lãi cao nhất trước. Không vay mới để gỡ, không chơi may rủi.', 'Xin giãn trước hạn, đừng tránh mặt.']),
      P('Buồn chuyện người thương', 'Đừng quyết trong tuần đang giận. Viết ra ba điều mình chịu được và một điều không. Nói đúng điều đó, rồi cho ba tháng và nhìn việc người kia làm.'),
      P('Không biết mình muốn gì', `Đừng ngồi nghĩ tiếp. Trong một tháng thử ba việc nhỏ ${old ? 'vừa sức mà trước giờ muốn làm' : `quanh: ${jobs.slice(0, 3).join(', ')}`}. Việc nào làm xong còn muốn làm lại là hướng.`),
      P('Mệt, không còn sức', 'Bớt một gánh trước khi thêm việc. Nếu buồn kéo dài, mất ngủ, không thiết gì thì đi gặp bác sĩ hoặc người làm tâm lý; đó không phải chuyện số.'));

    add('90 ngày tới',
      TB([['<b>Tuần 1</b>', firstAct], ['<b>Tuần 2</b>', 'Nhắn hỏi thăm những người từng giúp mình. Chưa xin, chưa bán gì.'], ['<b>Tuần 3–4</b>', age >= 50 ? 'Chọn một việc vừa sức để làm đều.' : age <= 25 ? `Tìm một người đang làm ${jobs[0]} để hỏi việc thật ra sao.` : `Viết một việc mình đã làm được và được phép làm trong ba dòng (ưu tiên hướng ${jobs[0]}), ${hired ? 'làm hồ sơ xin việc hoặc xin tăng việc' : 'định giá'}.`], ['<b>Tuần 5–8</b>', age >= 50 ? 'Làm đều việc đã chọn, giữ giờ giấc.' : age <= 25 ? 'Học và làm thử đều mỗi tuần, lưu lại sản phẩm đã làm.' : hired ? 'Đưa việc đã viết cho ba người trong nghề xem, hỏi còn thiếu gì. Gửi hồ sơ.' : 'Mời ba người dùng và trả tiền. Ghi lại ai từ chối, vì sao.'], ['<b>Tuần 9–10</b>', 'Sửa theo điều nghe được. Bỏ một việc đang làm không công.'], ['<b>Tuần 11–13</b>', 'Đếm lại tiền và sức. Việc nào ra kết quả thì làm tiếp ba tháng nữa; chưa ra thì sửa một chỗ rồi thử lại.']]),
      BOX('Lời gửi bạn', `${late ? 'Bạn không chậm vì kém. Đường của bạn mở muộn.' : 'Bạn có sẵn cái để đi tiếp.'} Làm một bước nhỏ rồi mới thấy bước kế. Lúc nào nghi mình, mở lại phần Lời giải cho bạn và làm đúng một việc trong đó.`) +
      P('Giữ sức', `${he.k.s} ${ph.k.wr ? 'Bí thì nói với một người tin được, đừng gồng.' : ''} Khó chịu trong người thì đi khám; lá số không chẩn đoán bệnh.`) +
      `<p class="lg-why">Cơ sở trên lá số (ai rành thì xem). ${[me, job, mo, sp, no].map(x => x.why).join(' ')} Đây là gợi ý để bạn có hướng thử, không phải điều chắc chắn xảy ra.</p>`);
    return sec;
  }


  /* ===== Tình cảm viết sâu: mình khi yêu (sao cung Mệnh) và người hợp (sao cung Phu Thê) ===== */
  // [khi yêu, điểm mạnh, điều nên sửa]
  const LOVE_SELF = {
    'Tử Vi':['yêu có chừng mực, muốn được tôn trọng','dám đứng ra lo, là chỗ dựa được','bớt quyết thay người kia; hỏi ý trước'],
    'Thiên Cơ':['để ý nhiều, hay suy đoán','hiểu ý nhanh, khéo gỡ chuyện','nghĩ gì thì hỏi, đừng tự dựng chuyện trong đầu'],
    'Thái Dương':['thương là làm, cho đi nhiều','rộng lượng, ấm áp','nói ra lúc mình cần được thương lại'],
    'Vũ Khúc':['thương bằng việc làm hơn lời nói','thẳng thắn, đáng tin','thêm một câu dịu trước khi góp ý'],
    'Thiên Đồng':['mềm, thích êm ấm','biết nhường, dễ gần','chuyện khó vẫn phải nói, đừng cười cho qua'],
    'Liêm Trinh':['yêu đậm, giữ lòng tự trọng','chung tình khi đã tin','bớt để bụng; ghen thì nói thẳng, đừng dò xét'],
    'Thiên Phủ':['chậm mở lòng nhưng đã thương thì lo lâu dài','chu đáo, biết vun vén','bớt tính được mất; nói lời thương thành tiếng'],
    'Thái Âm':['tinh tế, nhớ từng chuyện nhỏ','dịu dàng, biết chăm','buồn thì nói, đừng chờ người kia tự hiểu'],
    'Tham Lang':['nồng nhiệt, thích có nhiều điều mới','vui, biết làm mới chuyện hai người','giữ ranh giới rõ với người ngoài'],
    'Cự Môn':['quan sát kỹ, lý lẽ','nói chuyện được tới nơi tới chốn','nghe hết câu rồi mới phản bác'],
    'Thiên Tướng':['đàng hoàng, giữ lời','công bằng, biết điều','đừng cả nể chuyện người ngoài mà bỏ người trong nhà'],
    'Thiên Lương':['che chở, hay lo cho người kia','chín chắn, bình tĩnh','bớt khuyên, thêm lắng nghe'],
    'Thất Sát':['thương thật nhưng cần khoảng riêng','dứt khoát, chịu được lúc khó','đang nóng thì đừng quyết chuyện hai người'],
    'Phá Quân':['yêu mạnh, ghét nhàm','dám đổi để tốt hơn','đợi nguội rồi mới nói chuyện dừng hay tiếp']
  };
  // [người hợp, chỗ hai bên hay vấp]
  const MATE = {
    'Tử Vi':['người có chính kiến, biết nể nhau mà dám nói thật','ai cũng muốn được nghe theo'],
    'Thiên Cơ':['người nhanh ý, chịu trò chuyện','nghĩ nhiều, đổi ý làm người kia bất an'],
    'Thái Dương':['người rộng rãi, ấm, biết ghi nhận công của nhau','lo việc ngoài nhiều hơn việc nhà'],
    'Vũ Khúc':['người thực tế, giữ chữ tín, biết lo kinh tế','ít lời ngọt, dễ cứng giọng vì chuyện tiền'],
    'Thiên Đồng':['người hiền, vui, không hơn thua','né chuyện khó rồi để dồn lại'],
    'Liêm Trinh':['người rõ ràng, minh bạch giờ giấc và tiền bạc','ghen, tự ái, khó làm hoà trước'],
    'Thiên Phủ':['người chín chắn, ổn định, biết giữ nhà','giữ nếp quá thành gò bó'],
    'Thái Âm':['người tinh tế, biết để ý và nói nhẹ','đoán bụng nhau, buồn không nói'],
    'Tham Lang':['người hoạt bát, cùng vui cùng làm','nhiều mối quan hệ dễ sinh nghi'],
    'Cự Môn':['người nói chuyện được, chịu nghe lý lẽ','lời qua tiếng lại, bắt bẻ từng câu'],
    'Thiên Tướng':['người đàng hoàng, biết chia việc','chuyện họ hàng, người ngoài chen vào'],
    'Thiên Lương':['người lớn hơn về suy nghĩ, biết che chở','một bên cứ dạy, bên kia cứ nghe cho qua'],
    'Thất Sát':['người tự lập, không kiểm soát nhau','nóng tính đụng nhau, dễ xa cách'],
    'Phá Quân':['người chịu được thay đổi và dám làm lại','đứt rồi nối, khó yên lâu']
  };
  const loveCards = (me, sp) => {
    const a = LOVE_SELF[me.main], b = MATE[sp.main];
    return [P('Bạn khi yêu', `Bạn ${a[0]}. Điểm mạnh: ${a[1]}.`), P('Nên sửa', `${cap(a[2])}.`),
      P('Người hợp đi cùng', `Hợp ${b[0]}. Hai người hay vấp ở chỗ ${b[1]}. Đây là xu hướng để bạn đối chiếu, không phải tiêu chuẩn để loại ai.`)];
  };

  /* ===== Trang trả lời nhanh: đọc khoảng ba phút ===== */
  const HAI_BEN = 'Nếu xem cả Tử Vi lẫn Bát Tự mà hai bên nói khác nhau: đó là hai cách nhìn khác nhau, chuyện tiền và chuyện lớn thì bạn đi theo bên cẩn thận hơn.';
  function ageLine(r, opts) {
    const i = r.input || {}, d = new Date(Date.now() + 7 * 3600e3);
    let tay = d.getUTCFullYear() - +i.year;
    if (d.getUTCMonth() + 1 < +i.month || (d.getUTCMonth() + 1 === +i.month && d.getUTCDate() < +i.day)) tay--;
    return `Hiện bạn ${tay} tuổi tây. Năm ${r.targetYear} là ${r.ageAm} tuổi âm.`;
  }
  function yearMonths(r, opts) {
    const sorted = [...r.months].sort((a, b) => b.rankScore - a.rankScore || b.score - a.score);
    const good = sorted.filter(m => m.cungName !== 'Tật Ách').slice(0, 3).map(m => m.m), slow = sorted.slice(-3).map(m => m.m);
    const left = m => !(opts.now && r.targetYear === opts.now.year && m < opts.now.month);
    return { good: good.filter(left).sort((a, b) => a - b), slow: slow.filter(m => left(m) && !good.includes(m)).sort((a, b) => a - b) };
  }
  function topPage(r, opts) {
    const C = r.cungInfo, old = r.ageAm >= 60;
    const me = info(C, 'Mệnh', 'self'), job = info(C, 'Quan Lộc', 'work'), mo = info(C, 'Tài Bạch', 'money'), sp = info(C, 'Phu Thê', 'love');
    const row = (r.matrixRows || []).find(x => x.year === r.targetYear);
    const st = n => '★'.repeat(n) + '☆'.repeat(5 - n);
    const avg = row ? (row.work.stars + row.money.stars + row.love.stars + row.home.stars) / 4 : 3;
    const say = avg >= 3.5 ? 'Năm thuận. Việc đã chuẩn bị thì làm.' : avg >= 2.5 ? 'Năm này đi được. Làm chắc thì có.' : 'Năm nên giữ. Chưa phải lúc đánh lớn.';
    const home = row && row.home.stars <= 2 ? ' Riêng nhà cửa còn khó: chưa nên mua bán nhà.' : '';
    const m = yearMonths(r, opts), jobs = job.k.w.split(', ').slice(0, 3).join(', ');
    const risky = [job, mo].some(x => x.has('Địa Không') || x.has('Địa Kiếp')) || mo.has('Hóa Kỵ');
    const first = risky || lv(mo.c) === 0 ? 'Ghi hết thu chi và nợ ba tháng gần nhất ra một tờ giấy.' : 'Ghi ra năm người từng nhờ bạn và trả công đàng hoàng, nhắn hỏi thăm từng người.';
    const line = (h, key, text) => `<p><b>${h}</b>${row ? ` <span class="yr-stars">${st(row[key].stars)}</span>` : ''}<br>${text}</p>`;
    return `<div class="sec"><div class="mblock lk-box top-box"><b>Trả lời cho bạn · năm ${r.targetYear}</b>`
      + `<p class="lk-lead">${say}${home}</p>`
      + `<p><b>Bạn là ai</b><br>${me.k.n} Chỗ hay vấp: ${low(me.k.f)}</p>`
      + line('Công việc', 'work', `Hợp: ${jobs}.`)
      + line('Tiền bạc', 'money', `${mo.verdict} ${mo.k.ma}`)
      + line('Tình cảm', 'love', `${sp.verdict} Hợp ${MATE[sp.main][0]}.`)
      + `<p><b>Tháng âm lịch</b><br>${m.good.length ? `Thuận: ${m.good.join(', ')}. ` : ''}${m.slow.length ? `Đi chậm: ${m.slow.join(', ')}.` : ''}</p>`
      + `<p><b>Tuần này làm đúng một việc</b><br>${first}</p>`
      + `<p class="lk-why">${ageLine(r, opts)} Ít sao là năm nên đi chậm, không phải điềm xấu. ${HAI_BEN}</p></div></div>`;
  }

  function longHtml(sec) {
    return sec.map((s, i) => `<div class="lg-sec${i ? '' : ' lg-first'}">${s.cards.map((c, j) => `<div class="lg-card">${j ? '' : `<h3>${s.title}</h3>`}${c}</div>`).join('')}</div>`).join('');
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

  /* ===== 12 tháng: mỗi cung 3 câu [thuận, bình thường, đi chậm] — dùng chung cho bảng và ảnh lời khuyên ===== */
  const MONTH3 = {
    'Mệnh':      ['Khởi động việc đã chuẩn bị.', 'Xem lại hướng đi của mình.', 'Giữ sức, chưa đổi hướng lớn.'],
    'Phụ Mẫu':   ['Làm giấy tờ, nhờ người trên.', 'Hỏi thăm, nghe người lớn.', 'Đọc kỹ giấy tờ rồi mới ký.'],
    'Phúc Đức':  ['Lo việc nhà, gặp họ hàng.', 'Dành một ngày cho gia đình.', 'Bớt ôm việc, ngủ cho đủ.'],
    'Điền Trạch':['Xem nhà, tính chuyện chỗ ở.', 'Sắp xếp, sửa sang chỗ ở.', 'Chưa vội đặt cọc, mua bán.'],
    'Quan Lộc':  ['Đẩy việc chính, nhận vai trò.', 'Làm cho xong việc cũ.', 'Giữ việc đang có, chưa nhảy.'],
    'Nô Bộc':    ['Bàn việc chung, ghi giấy rõ.', 'Giữ lời, bớt hứa thêm.', 'Khoan hùn hạp, đứng tên giùm.'],
    'Thiên Di':  ['Đi gặp người, mở mối.', 'Gọi lại mối quen cũ.', 'Đi xa thì chuẩn bị kỹ.'],
    'Tật Ách':   ['Sức ổn, bắt đầu tập đều.', 'Khám sức khỏe định kỳ.', 'Nghỉ ngơi, thấy lạ thì đi khám.'],
    'Tài Bạch':  ['Thu tiền, chốt hợp đồng.', 'Ghi thu chi, soát sổ.', 'Giữ tiền, không vay thêm.'],
    'Tử Tức':    ['Ra mắt việc mình gây dựng.', 'Để ý con cháu, người dưới.', 'Nhẹ lời với con, người dưới.'],
    'Phu Thê':   ['Bàn chuyện lớn của hai người.', 'Dành giờ cho người thương.', 'Đang giận thì khoan quyết.'],
    'Huynh Đệ':  ['Gặp anh em, bạn cùng làm.', 'Hỏi thăm anh chị em, bạn thân.', 'Tiền với người quen: ghi rõ.']
  };
  const OLD_JOB = ['Việc dang dở, làm cho xong.', 'Làm vừa sức, chỉ dạy lại.', 'Giữ việc đang làm, đừng ôm thêm.'];
  const AREA = { 'Mệnh':'Bản thân', 'Phụ Mẫu':'Giấy tờ', 'Phúc Đức':'Gia đạo', 'Điền Trạch':'Nhà cửa', 'Quan Lộc':'Công việc', 'Nô Bộc':'Hợp tác', 'Thiên Di':'Đi lại', 'Tật Ách':'Sức khỏe', 'Tài Bạch':'Tiền bạc', 'Tử Tức':'Con cái', 'Phu Thê':'Đôi lứa', 'Huynh Đệ':'Anh em' };
  function monthPlan(r) {
    const year = r.targetYear, old = r.ageAm >= 60;
    const homeBad = ((r.matrixRows || []).find(x => x.year === year) || { home: { stars: 3 } }).home.stars <= 2;
    const sorted = [...r.months].sort((a, b) => b.rankScore - a.rankScore || b.score - a.score);
    // tháng đi qua cung sức khỏe, trở ngại thì không đánh dấu là tháng để chốt chuyện lớn
    const good = sorted.filter(m => m.cungName !== 'Tật Ách').slice(0, 3).map(m => m.m), slow = sorted.slice(-3).map(m => m.m), top = sorted.slice(0, 3).map(m => m.m);
    return { year, list: r.months.map(m => {
      const g = good.includes(m.m), s = !g && slow.includes(m.m), lv = g || (m.cungName === 'Tật Ách' && top.includes(m.m)) ? 0 : s ? 2 : 1;
      let text = (old && m.cungName === 'Quan Lộc' ? OLD_JOB : MONTH3[m.cungName])[lv];
      if (homeBad && m.cungName === 'Điền Trạch' && lv === 0) text = 'Sửa sang, dọn dẹp. Chưa mua bán.';
      return { m: m.m, cung: m.cungName, area: AREA[m.cungName], good: g, slow: s, text };
    }) };
  }

  const LOCKED = { locked: true, lead: 'Mục này dành cho người từ 18 tuổi nên không luận cho trẻ em.', do: [], avoid: '' };

  function build(r, opts = {}) {
    if (!r || !r.cungInfo) return null;
    const i = r.input || {}, age = r.calendar === 'lunar' || !i.year ? realAge(r.lunar.year) : realAge(+i.year, +i.month, +i.day);
    const isChild = age < 18;
    const data = isChild ? child(r, age) : null;
    if (isChild) ADULT_ONLY.forEach(n => { data[n] = LOCKED; });
    // Tự tính "hôm nay" (giờ Việt Nam) và năm sau, để web nào gọi cũng không khuyên vào tháng đã qua
    const full = Object.assign({}, opts);
    if (!full.now && global.TKD23) {
      const d = new Date(Date.now() + 7 * 3600e3);
      full.now = global.TKD23.solarToLunar(d.getUTCDate(), d.getUTCMonth() + 1, d.getUTCFullYear(), 7);
    }
    const out = { isChild, sections: isChild ? data : adult(r, full) };
    if (!isChild && r.months) out.months = monthPlan(r);
    if (!isChild) { out.long = longHtml(longRead(r, full)); out.top = topPage(r, full); }
    return out;
  }

  function html(a) {
    if (!a) return '';
    if (a.locked) return `<p class="lk-lead">${a.lead}</p>`;
    return `<p class="lk-lead">${a.lead}</p>`
      + (a.do.length ? `<div class="lk-h">Nên làm</div><ul class="lk-do">${a.do.map(x => `<li>${x}</li>`).join('')}</ul>` : '')
      + (a.avoid ? `<div class="lk-h lk-h2">Nên tránh</div><p class="lk-avoid">${a.avoid}</p>` : '')
      + (a.why ? `<p class="lk-why">Vì sao nói vậy: ${a.why}</p>` : '');
  }

  global.TKDLoiKhuyen = { build, html, realAge, ADULT_ONLY };
})(typeof window !== 'undefined' ? window : globalThis);
