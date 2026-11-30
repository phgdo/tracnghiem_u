export interface SummarySection {
  title: string;
  points: string[];
}

export interface SummaryChapter {
  id: string;
  title: string;
  sections: SummarySection[];
}

export interface OralQuestion {
  id: string;
  chapterId: string;
  chapterName: string;
  question: string;
  keyPoints: string[];
}

export const TDTT_SUMMARY_CHAPTERS: SummaryChapter[] = [
  {
    id: 'tdtt-c1',
    title: 'Chương 1: Tín dụng ngân hàng',
    sections: [
      {
        title: '1. Khái niệm và 3 nguyên tắc tín dụng',
        points: [
          'Tín dụng là quan hệ vay mượn giữa người tạm thời thừa vốn và người cần vốn, thực hiện qua ngân hàng hoặc tổ chức tín dụng.',
          'Nguyên tắc 1 (Hoàn trả vốn và lãi): người vay phải trả đủ gốc và lãi đúng hạn đã cam kết.',
          'Nguyên tắc 2 (Bảo đảm giá trị): khoản vay cần có tài sản hoặc điều kiện bảo đảm tương đương để phòng rủi ro.',
          'Nguyên tắc 3 (Đúng mục đích): người vay phải dùng vốn đúng mục đích ghi trong hợp đồng.',
        ],
      },
      {
        title: '2. Vai trò của tín dụng',
        points: [
          'Với nền kinh tế: giúp tái sản xuất mở rộng, tăng tốc độ quay vòng vốn, giảm chi phí lưu thông tiền mặt.',
          'Với doanh nghiệp: bổ sung kịp thời vốn thiếu hụt để sản xuất kinh doanh, nâng sức cạnh tranh.',
          'Với cá nhân và hộ gia đình: hỗ trợ nhu cầu tiêu dùng, mua nhà, mua xe, cải thiện đời sống.',
        ],
      },
      {
        title: '3. Phân loại tín dụng ngân hàng',
        points: [
          'Theo mục đích: sản xuất kinh doanh, tiêu dùng cá nhân, bất động sản, nông nghiệp, xuất nhập khẩu.',
          'Theo thời hạn: ngắn hạn (dưới 1 năm), trung hạn (1 đến 5 năm), dài hạn (trên 5 năm).',
          'Theo mức độ tín nhiệm: không bảo đảm (tín chấp, dựa vào uy tín và năng lực tài chính) và có bảo đảm (cầm cố, thế chấp, bảo lãnh).',
          'Theo phương thức cho vay: cho vay từng lần hoặc cho vay theo hạn mức tín dụng.',
          'Theo phương thức trả nợ: trả một lần khi đáo hạn, trả góp nhiều kỳ, hoặc trả linh hoạt.',
        ],
      },
      {
        title: '4. Quy trình tín dụng (5 bước) và bảo đảm tiền vay',
        points: [
          'Bước 1: Lập hồ sơ và tiếp nhận thông tin khách hàng.',
          'Bước 2: Thẩm định hồ sơ, đánh giá phương án và khả năng trả nợ.',
          'Bước 3: Quyết định phê duyệt hoặc từ chối cho vay.',
          'Bước 4: Giải ngân, chuyển vốn cho khách hàng theo tiến độ hoặc hợp đồng.',
          'Bước 5: Giám sát sau cho vay, thu nợ gốc lãi và thanh lý hợp đồng.',
          '4 hình thức bảo đảm chính: thế chấp (bất động sản, quyền sử dụng đất), cầm cố (tiền gửi, cổ phiếu, trái phiếu, thương phiếu), tài sản hình thành từ vốn vay, bảo lãnh của bên thứ ba.',
          'Rủi ro tín dụng xảy ra khi khách hàng không trả được, hoặc không đủ khả năng trả một phần hay toàn bộ nợ gốc và lãi đúng hạn.',
        ],
      },
    ],
  },
  {
    id: 'tdtt-c2',
    title: 'Chương 2: Tín dụng quốc tế và Tỷ giá hối đoái',
    sections: [
      {
        title: '1. Khái niệm và 4 quan điểm về tín dụng quốc tế',
        points: [
          'Tín dụng quốc tế là quan hệ vay và cho vay giữa các chủ thể ở các quốc gia khác nhau, dựa trên nguyên tắc hoàn trả gốc và lãi có kỳ hạn và bồi thường nếu vi phạm hợp đồng.',
          'Chủ nghĩa tự do kinh tế: mở rộng tự do luân chuyển vốn để phân bổ hiệu quả nguồn lực từ nơi thừa sang nơi thiếu.',
          'Chủ nghĩa trọng thương hiện đại: dùng tín dụng làm công cụ chính sách thương mại để đẩy mạnh xuất khẩu và mở rộng thị trường.',
          'Chủ nghĩa hiện thực: coi tín dụng là công cụ tạo sức mạnh và ảnh hưởng chính trị quốc gia.',
          'Chủ nghĩa phụ thuộc: cảnh báo nước đang phát triển dễ rơi vào vòng xoáy nợ nần và mất chủ quyền tài chính.',
        ],
      },
      {
        title: '2. Vai trò, nguyên tắc và quy trình tín dụng quốc tế',
        points: [
          'Vai trò: bù đắp thiếu hụt vốn đầu tư (hạ tầng, năng lượng), hỗ trợ cân bằng cán cân thanh toán, chuyển giao công nghệ (như ODA), giúp doanh nghiệp tiếp cận vốn dài hạn.',
          '3 nguyên tắc: quản lý tập trung (tránh vay tràn lan), bảo đảm lợi ích hai bên (bên cho vay cấp đủ vốn, bên vay trả đúng hạn), san sẻ và giảm thiểu rủi ro.',
          'Phân loại đáng chú ý theo thời hạn rất ngắn: Overnight (O/N, vay qua đêm), Tomorrow Next (T/N, vay 1 ngày từ ngày mai), Spot Next (S/N, vay 2 ngày).',
          'Bao thanh toán (Factoring): có truy đòi (bên cấp tín dụng ứng trước 70% đến 90% giá trị chứng từ, không đòi được nợ thì đòi lại người bán) và không truy đòi (bên cấp tín dụng chịu rủi ro đòi nợ).',
          'Quy trình gồm 10 bước: xác lập quan hệ, thẩm định, ký hợp đồng, mở tài khoản/L/C, giải ngân, sử dụng vốn, giám sát, trả nợ, thanh lý hợp đồng, giải quyết tranh chấp.',
        ],
      },
      {
        title: '3. Tỷ giá hối đoái (TGHĐ) và phương pháp yết giá',
        points: [
          'Ngoại tệ là đồng tiền của quốc gia khác. Ngoại hối rộng hơn, gồm ngoại tệ, giấy tờ có giá bằng ngoại tệ, vàng tiêu chuẩn quốc tế, kim khí đá quý dùng trong thanh toán quốc tế.',
          'Tỷ giá hối đoái là giá của một đồng tiền được biểu thị bằng số lượng của đồng tiền khác.',
          'Yết giá trực tiếp (như Việt Nam): 1 đơn vị ngoại tệ = X đơn vị nội tệ (ngoại tệ là đồng yết giá, nội tệ là đồng định giá). Ví dụ: USD/VND = 22.670/22.720.',
          'Yết giá gián tiếp (như Anh, Mỹ với một số cặp): 1 đơn vị nội tệ = X đơn vị ngoại tệ (nội tệ là đồng yết giá). Ví dụ: tại London, 1 GBP = 1,2405 USD.',
          'Quy tắc mua bán với ngân hàng: luôn đứng từ góc độ ngân hàng niêm yết (Dm < Db). Khách hàng bán ngoại tệ cho ngân hàng theo tỷ giá mua (Dm), khách hàng mua ngoại tệ từ ngân hàng theo tỷ giá bán (Db).',
        ],
      },
      {
        title: '4. Các nhân tố ảnh hưởng đến TGHĐ và tỷ giá chéo',
        points: [
          'Cán cân thanh toán quốc tế: bội thu (xuất khẩu tăng) làm tăng cung ngoại tệ, nội tệ lên giá nên TGHĐ giảm; bội chi (nhập khẩu tăng) làm thiếu ngoại tệ, nội tệ mất giá nên TGHĐ tăng.',
          'Lạm phát: lạm phát trong nước tăng làm sức mua nội tệ giảm, TGHĐ giữa ngoại tệ và nội tệ tăng; lạm phát giảm thì TGHĐ giảm.',
          'Lãi suất: lãi suất nội tệ tăng thu hút vốn ngoại tệ đổ vào và hút tiền gửi tiết kiệm, làm nội tệ lên giá và TGHĐ giảm; lãi suất giảm thì TGHĐ tăng.',
          'Ngoài ra còn có chính sách kinh tế vĩ mô của Chính phủ và yếu tố tâm lý thị trường.',
          'Tỷ giá chéo tính gián tiếp qua đồng tiền thứ ba (thường là USD) theo 3 trường hợp: cùng đồng yết giá (X/Y, X/Z), cùng đồng định giá (X/Z, Y/Z), hoặc đồng thứ ba vừa là yết giá vừa là định giá (X/Y, Y/Z).',
        ],
      },
    ],
  },
  {
    id: 'tdtt-c3',
    title: 'Chương 3: Thanh toán trong nước',
    sections: [
      {
        title: '1. Khái niệm, đặc điểm và nguyên tắc thanh toán trong nước',
        points: [
          'Thanh toán trong nước là việc chuyển tiền giữa các tổ chức, cá nhân cư trú trong cùng lãnh thổ quốc gia để hoàn tất nghĩa vụ mua bán hàng hóa, dịch vụ hoặc vay mượn.',
          'Đặc điểm: diễn ra trong phạm vi quốc gia, dùng đồng nội tệ (VND), thực hiện bằng tiền mặt hoặc không dùng tiền mặt qua ngân hàng và trung gian thanh toán.',
          'Nguyên tắc: bên trả tiền phải đảm bảo đủ số dư trên tài khoản và lập chứng từ đúng mẫu; bên thụ hưởng giao hàng đúng hợp đồng và kiểm soát chứng từ; ngân hàng kiểm tra tính hợp lệ, bảo mật số dư, gửi giấy báo Nợ/Có và từ chối nếu chứng từ sai hoặc thiếu tiền.',
        ],
      },
      {
        title: '2. Các phương tiện thanh toán truyền thống',
        points: [
          'Séc: lệnh trả tiền vô điều kiện của chủ tài khoản. Thời hạn xuất trình thông thường là 30 ngày kể từ ngày ký phát (quá 30 ngày nhưng chưa quá 6 tháng vẫn có thể thanh toán nếu không có lệnh đình chỉ và đủ số dư). Nếu số tiền bằng số và bằng chữ lệch nhau thì lấy theo số tiền ghi bằng chữ.',
          'Các loại séc: séc chuyển khoản, séc bảo chi (được ngân hàng bảo đảm chi trả khi hai bên chưa tin tưởng nhau), séc chuyển tiền cầm tay (kết hợp ủy nhiệm chi và séc chuyển khoản để rút tiền mặt ở địa phương khác), séc cá nhân.',
          'Ủy nhiệm chi (UNC): lệnh chi của người mua gửi ngân hàng yêu cầu trích tiền từ tài khoản mình trả cho người bán.',
          'Ủy nhiệm thu (UNT): giấy ủy quyền đòi tiền do người bán lập gửi ngân hàng nhờ thu hộ tiền từ người mua; thường dùng khi hai bên tín nhiệm nhau hoặc thanh toán dịch vụ có đồng hồ đo đếm (điện, nước).',
          'Thẻ ngân hàng: thẻ ghi nợ (chi tiêu trong số dư tài khoản), thẻ tín dụng (chi tiêu trong hạn mức ngân hàng cấp), thẻ trả trước (chi tiêu trong số tiền đã nạp vào thẻ).',
        ],
      },
      {
        title: '3. Các phương thức thanh toán hiện đại',
        points: [
          'Internet Banking: giao dịch qua trình duyệt web trên máy tính hoặc điện thoại, hoạt động 24/7, xác thực OTP/Token.',
          'Mobile Banking: giao dịch qua ứng dụng cài trên điện thoại, tích hợp sinh trắc học (vân tay, khuôn mặt) và QR Pay.',
          'Ví điện tử (Momo, ZaloPay, ShopeePay...): tài khoản điện tử do trung gian thanh toán cung cấp, thường liên kết với ngân hàng để nạp và rút tiền.',
          'QR Code: gồm QR tĩnh (chỉ có thông tin người bán, người mua tự nhập tiền) và QR động (tạo riêng cho từng đơn hàng kèm sẵn số tiền). Chuẩn chung tại Việt Nam là VietQR.',
        ],
      },
    ],
  },
  {
    id: 'tdtt-c4',
    title: 'Chương 4: Thanh toán quốc tế',
    sections: [
      {
        title: '1. Khái niệm, đặc điểm và vai trò',
        points: [
          'Thanh toán quốc tế là việc thực hiện các nghĩa vụ tiền tệ phát sinh từ quan hệ thương mại, dịch vụ, đầu tư giữa các chủ thể ở các quốc gia khác nhau thông qua hệ thống ngân hàng.',
          'Đặc điểm: liên quan đến ngoại tệ và rủi ro tỷ giá; thanh toán chủ yếu không dùng tiền mặt qua ngân hàng; chịu sự điều chỉnh của luật pháp quốc gia và tập quán thương mại quốc tế (như UCP, URC).',
          'Vai trò: thúc đẩy xuất nhập khẩu và hội nhập kinh tế; hỗ trợ doanh nghiệp thu chi an toàn; mang lại nguồn thu phí và ngoại tệ cho ngân hàng thương mại.',
        ],
      },
      {
        title: '2. Hối phiếu (Bill of Exchange)',
        points: [
          'Khái niệm: mệnh lệnh đòi tiền vô điều kiện do người ký phát (thường là người bán) lập, yêu cầu người bị ký phát (người mua hoặc ngân hàng) trả một số tiền nhất định khi đến hạn.',
          '8 yếu tố bắt buộc: chữ "Hối phiếu" trên mặt trước, lệnh trả tiền vô điều kiện một số tiền nhất định, tên địa chỉ người bị ký phát, thời hạn thanh toán, địa điểm thanh toán, tên người thụ hưởng, ngày và nơi phát hành, chữ ký người phát hành.',
          '3 đặc điểm chính: tính trừu tượng (độc lập với hợp đồng mua bán gốc), tính bắt buộc trả tiền, tính lưu thông chuyển nhượng (ký hậu).',
          'Phân loại: theo thời hạn (trả ngay, có kỳ hạn), theo chứng từ (hối phiếu trơn, hối phiếu kèm chứng từ), theo tính chuyển nhượng (đích danh, vô danh, theo lệnh).',
        ],
      },
      {
        title: '3. Các phương thức thanh toán quốc tế',
        points: [
          'Chuyển tiền (Remittance): người mua yêu cầu ngân hàng chuyển tiền cho người bán qua ngân hàng đại lý. Gồm chuyển tiền trả trước (rủi ro cho người mua) và trả sau (rủi ro cho người bán).',
          'Ghi sổ (Open Account): người bán giao hàng và ghi nợ vào sổ, đến định kỳ (tháng, quý) người mua chuyển tiền trả. Chỉ dùng khi hai bên rất tin tưởng nhau.',
          'Nhờ thu phiếu trơn (Clean Collection): người bán gửi thẳng chứng từ hàng hóa cho người mua, chỉ nhờ ngân hàng thu hộ tiền qua hối phiếu. Rủi ro cao cho người bán vì người mua có thể nhận hàng rồi không trả tiền.',
          'Nhờ thu kèm chứng từ (Documentary Collection): người bán giao bộ chứng từ kèm hối phiếu qua ngân hàng. Ngân hàng bên mua chỉ giao bộ chứng từ để đi nhận hàng khi người mua đã trả tiền (D/P) hoặc ký chấp nhận hối phiếu (D/A).',
          'Tín dụng chứng từ (L/C): ngân hàng mở L/C cam kết trả tiền cho người xuất khẩu nếu người xuất khẩu xuất trình bộ chứng từ phù hợp đúng quy định trong L/C. Đây là phương thức an toàn nhất (rủi ro thấp nhất) cho cả hai bên trong thương mại quốc tế.',
        ],
      },
    ],
  },
];

export const TDTT_ORAL_QUESTIONS: OralQuestion[] = [
  // Chương 1
  {
    id: 'tdtt-q1',
    chapterId: 'tdtt-c1',
    chapterName: 'Chương 1: Tín dụng ngân hàng',
    question: 'Trình bày khái niệm và 3 nguyên tắc cơ bản của tín dụng ngân hàng.',
    keyPoints: [
      'Khái niệm: quan hệ chuyển nhượng quyền sử dụng vốn tạm thời từ nơi thừa sang nơi thiếu thông qua ngân hàng, có hoàn trả gốc và lãi.',
      'Nguyên tắc 1: Hoàn trả đầy đủ cả vốn gốc và lãi đúng thời hạn.',
      'Nguyên tắc 2: Có bảo đảm giá trị (tài sản hoặc điều kiện bảo đảm tương đương).',
      'Nguyên tắc 3: Sử dụng vốn vay đúng mục đích đã thỏa thuận trong hợp đồng.',
    ],
  },
  {
    id: 'tdtt-q2',
    chapterId: 'tdtt-c1',
    chapterName: 'Chương 1: Tín dụng ngân hàng',
    question: 'Phân loại tín dụng ngân hàng theo thời hạn, mức độ tín nhiệm và phương thức cho vay.',
    keyPoints: [
      'Theo thời hạn: ngắn hạn (dưới 1 năm), trung hạn (1 đến 5 năm), dài hạn (trên 5 năm).',
      'Theo mức độ tín nhiệm: không bảo đảm (tín chấp, dựa vào uy tín) và có bảo đảm (cầm cố, thế chấp, bảo lãnh).',
      'Theo phương thức cho vay: cho vay từng món và cho vay theo hạn mức tín dụng.',
    ],
  },
  {
    id: 'tdtt-q3',
    chapterId: 'tdtt-c1',
    chapterName: 'Chương 1: Tín dụng ngân hàng',
    question: 'Các bước trong quy trình tín dụng là gì? Nếu khách hàng vay theo hình thức tín chấp thì cần những thủ tục gì?',
    keyPoints: [
      '5 bước quy trình tín dụng: (1) Lập hồ sơ, (2) Thẩm định, (3) Quyết định cho vay, (4) Giải ngân, (5) Giám sát, thu nợ và thanh lý hợp đồng.',
      'Thủ tục vay tín chấp (không có tài sản bảo đảm): giấy đề nghị vay vốn theo mẫu của ngân hàng.',
      'Hồ sơ pháp lý cá nhân/doanh nghiệp: CCCD/hộ chiếu, đăng ký kết hôn hoặc xác nhận độc thân (cá nhân); giấy phép kinh doanh (doanh nghiệp).',
      'Chứng minh nguồn thu nhập và khả năng trả nợ: hợp đồng lao động, sao kê lương 3 đến 6 tháng gần nhất (hoặc báo cáo tài chính, phương án kinh doanh với doanh nghiệp).',
      'Lịch sử tín dụng tốt (kiểm tra CIC không có nợ xấu).',
    ],
  },
  {
    id: 'tdtt-q4',
    chapterId: 'tdtt-c1',
    chapterName: 'Chương 1: Tín dụng ngân hàng',
    question: 'Rủi ro tín dụng là gì? Ngân hàng sử dụng những hình thức bảo đảm tiền vay nào để phòng ngừa rủi ro?',
    keyPoints: [
      'Rủi ro tín dụng: khách hàng không thực hiện hoặc không đủ khả năng thực hiện một phần hay toàn bộ nghĩa vụ trả nợ gốc và lãi đúng hạn.',
      '4 hình thức bảo đảm chính: Thế chấp (bất động sản, quyền sử dụng đất), Cầm cố (sổ tiết kiệm, cổ phiếu, trái phiếu), Tài sản hình thành từ vốn vay, Bảo lãnh của bên thứ ba.',
    ],
  },
  // Chương 2
  {
    id: 'tdtt-q5',
    chapterId: 'tdtt-c2',
    chapterName: 'Chương 2: Tín dụng quốc tế & Tỷ giá',
    question: 'Tín dụng quốc tế là gì? Nêu 3 nguyên tắc của tín dụng quốc tế.',
    keyPoints: [
      'Khái niệm: quan hệ vay và cho vay giữa các chủ thể ở các quốc gia khác nhau, trên nguyên tắc hoàn trả vốn và lãi có kỳ hạn và bồi thường nếu vi phạm.',
      'Nguyên tắc 1: Quản lý tập trung (Nhà nước kiểm soát để chống vay nợ tràn lan, giữ ổn định tài chính).',
      'Nguyên tắc 2: Bảo đảm lợi ích của các bên (cấp vốn đúng hạn, trả nợ đúng cam kết, lập văn bản pháp lý rõ ràng).',
      'Nguyên tắc 3: San sẻ và giảm thiểu rủi ro (thỏa thuận chia sẻ rủi ro, áp dụng bảo lãnh/bảo đảm).',
    ],
  },
  {
    id: 'tdtt-q6',
    chapterId: 'tdtt-c2',
    chapterName: 'Chương 2: Tín dụng quốc tế & Tỷ giá',
    question: 'Phân biệt bao thanh toán (Factoring) có truy đòi và không truy đòi.',
    keyPoints: [
      'Bao thanh toán có truy đòi: bên cấp tín dụng ứng trước (70% đến 90% giá trị giấy tờ có giá) và giành quyền đòi nợ; nếu không đòi được nợ từ người mua thì truy đòi lại bên bán.',
      'Bao thanh toán không truy đòi: bên cấp tín dụng ứng trước và tự gánh chịu toàn bộ rủi ro nếu không đòi được nợ (thường dùng cho trung và dài hạn, hay kèm bảo lãnh tín dụng).',
    ],
  },
  {
    id: 'tdtt-q7',
    chapterId: 'tdtt-c2',
    chapterName: 'Chương 2: Tín dụng quốc tế & Tỷ giá',
    question: 'Nêu ngắn gọn 10 bước trong quy trình tín dụng quốc tế.',
    keyPoints: [
      '(1) Xác lập quan hệ tín dụng, (2) Thẩm định tín dụng, (3) Ký hợp đồng tín dụng quốc tế.',
      '(4) Mở tài khoản và thiết lập kênh thanh toán (hoặc L/C), (5) Giải ngân, (6) Sử dụng vốn đúng mục đích.',
      '(7) Theo dõi và giám sát, (8) Trả nợ gốc và lãi, (9) Thanh lý hợp đồng, (10) Giải quyết tranh chấp (nếu có).',
    ],
  },
  {
    id: 'tdtt-q8',
    chapterId: 'tdtt-c2',
    chapterName: 'Chương 2: Tín dụng quốc tế & Tỷ giá',
    question: 'Tỷ giá hối đoái là gì? Phân biệt phương pháp yết giá trực tiếp và gián tiếp.',
    keyPoints: [
      'Tỷ giá hối đoái: giá của đồng tiền nước này được biểu thị bằng số lượng của đồng tiền nước khác.',
      'Yết giá trực tiếp: 1 đơn vị ngoại tệ = X đơn vị nội tệ (ngoại tệ là đồng yết giá, nội tệ là đồng định giá). Ví dụ tại VN: USD/VND = 22.670/22.720.',
      'Yết giá gián tiếp: 1 đơn vị nội tệ = X đơn vị ngoại tệ (nội tệ là đồng yết giá, ngoại tệ là đồng định giá). Ví dụ tại London: 1 GBP = 1,2405 USD.',
    ],
  },
  {
    id: 'tdtt-q9',
    chapterId: 'tdtt-c2',
    chapterName: 'Chương 2: Tín dụng quốc tế & Tỷ giá',
    question: 'Tỷ giá mua (Dm) và tỷ giá bán (Db) ngân hàng niêm yết có ý nghĩa gì đối với doanh nghiệp?',
    keyPoints: [
      'Ngân hàng luôn niêm yết theo góc độ của ngân hàng (Dm < Db).',
      'Khi doanh nghiệp bán ngoại tệ cho ngân hàng: áp dụng tỷ giá mua (Dm).',
      'Khi doanh nghiệp mua ngoại tệ từ ngân hàng: áp dụng tỷ giá bán (Db).',
    ],
  },
  {
    id: 'tdtt-q10',
    chapterId: 'tdtt-c2',
    chapterName: 'Chương 2: Tín dụng quốc tế & Tỷ giá',
    question: 'Các nhân tố ảnh hưởng đến tỷ giá hối đoái? Phân tích tác động của lạm phát đến tỷ giá.',
    keyPoints: [
      '5 nhân tố chính: cán cân thanh toán quốc tế, lạm phát, lãi suất, chính sách kinh tế vĩ mô, yếu tố tâm lý thị trường.',
      'Tác động của lạm phát (theo thuyết ngang giá sức mua):',
      'Khi lạm phát trong nước tăng: sức mua đồng nội tệ giảm (nội tệ mất giá), làm tỷ giá giữa ngoại tệ và nội tệ tăng.',
      'Khi lạm phát giảm: sức mua nội tệ tăng (nội tệ lên giá), làm tỷ giá giữa ngoại tệ và nội tệ giảm.',
    ],
  },
  {
    id: 'tdtt-q11',
    chapterId: 'tdtt-c2',
    chapterName: 'Chương 2: Tín dụng quốc tế & Tỷ giá',
    question: 'Phân tích sự ảnh hưởng của cán cân thanh toán quốc tế và lãi suất đến tỷ giá hối đoái.',
    keyPoints: [
      'Cán cân thanh toán bội thu (xuất khẩu tăng): thu ngoại tệ nhiều hơn, cung ngoại tệ tăng nên nội tệ lên giá, tỷ giá giảm.',
      'Cán cân thanh toán bội chi (nhập khẩu tăng): thiếu hụt ngoại tệ, cầu ngoại tệ tăng nên nội tệ mất giá, tỷ giá tăng.',
      'Lãi suất nội tệ tăng: thu hút vốn ngoại tệ đổ vào để hưởng lãi cao và giảm tiền nội tệ lưu thông, làm nội tệ lên giá, tỷ giá giảm.',
      'Lãi suất nội tệ giảm: vốn dịch chuyển ra ngoài, cầu ngoại tệ tăng, làm nội tệ mất giá, tỷ giá tăng.',
    ],
  },
  // Chương 3
  {
    id: 'tdtt-q12',
    chapterId: 'tdtt-c3',
    chapterName: 'Chương 3: Thanh toán trong nước',
    question: 'Nêu khái niệm, đặc điểm và nguyên tắc cơ bản của thanh toán trong nước.',
    keyPoints: [
      'Khái niệm: quá trình chuyển giao tiền giữa các tổ chức, cá nhân trong phạm vi lãnh thổ một quốc gia để hoàn tất nghĩa vụ thanh toán.',
      'Đặc điểm: diễn ra trong nước, sử dụng đồng nội tệ (VND), dùng tiền mặt hoặc không dùng tiền mặt qua ngân hàng và trung gian thanh toán.',
      'Nguyên tắc: người trả tiền phải đủ số dư và lập chứng từ hợp lệ; ngân hàng kiểm tra chữ ký/con dấu/số dư, giữ bí mật tài khoản, gửi giấy báo Nợ/Có và từ chối thanh toán nếu sai hoặc thiếu tiền.',
    ],
  },
  {
    id: 'tdtt-q13',
    chapterId: 'tdtt-c3',
    chapterName: 'Chương 3: Thanh toán trong nước',
    question: 'Séc là gì? Nêu các quy định về thời hạn xuất trình séc và cách xử lý khi số tiền bằng số lệch số tiền bằng chữ.',
    keyPoints: [
      'Séc là lệnh trả tiền vô điều kiện của chủ tài khoản lập theo mẫu, yêu cầu ngân hàng trích tiền từ tài khoản mình trả cho người thụ hưởng.',
      'Thời hạn xuất trình thông thường: 30 ngày kể từ ngày ký phát.',
      'Quá 30 ngày nhưng chưa quá 6 tháng kể từ ngày ký phát: ngân hàng vẫn có thể thanh toán nếu không có thông báo đình chỉ thanh toán và tài khoản đủ tiền.',
      'Nếu số tiền bằng số và bằng chữ lệch nhau: thanh toán theo số tiền ghi bằng chữ.',
    ],
  },
  {
    id: 'tdtt-q14',
    chapterId: 'tdtt-c3',
    chapterName: 'Chương 3: Thanh toán trong nước',
    question: 'Phân biệt séc chuyển khoản, séc bảo chi và séc chuyển tiền cầm tay.',
    keyPoints: [
      'Séc chuyển khoản: chủ tài khoản ký phát giao trực tiếp cho người thụ hưởng để chuyển khoản giữa hai tài khoản.',
      'Séc bảo chi: séc chuyển khoản đặc biệt được ngân hàng xác nhận bảo đảm chi trả (dùng khi hai bên chưa tin tưởng khả năng thanh toán của nhau).',
      'Séc chuyển tiền cầm tay: kết hợp giữa ủy nhiệm chi và séc chuyển khoản; lệnh của ngân hàng nơi đi yêu cầu ngân hàng ở địa phương khác trả tiền mặt cho người đại diện.',
    ],
  },
  {
    id: 'tdtt-q15',
    chapterId: 'tdtt-c3',
    chapterName: 'Chương 3: Thanh toán trong nước',
    question: 'Trình bày quy trình thanh toán bằng séc chuyển tiền cầm tay.',
    keyPoints: [
      '(1) Chủ thể chuyển tiền lập ủy nhiệm chi nộp vào ngân hàng phục vụ mình đề nghị phát hành séc.',
      '(2) Ngân hàng kiểm tra số dư tài khoản và phát hành séc chuyển tiền cầm tay giao cho chủ thể chuyển tiền.',
      '(3) Chủ thể chuyển tiền giao séc cho người đại diện (đơn vị thụ hưởng) đi rút tiền ở địa phương khác.',
      '(4) Người thụ hưởng nộp séc vào ngân hàng tại địa phương nơi xin rút tiền.',
      '(5) Ngân hàng nơi rút tiền kiểm tra tờ séc và chi trả tiền mặt cho người thụ hưởng.',
      '(6) Ngân hàng nơi rút tiền tất toán lại với ngân hàng đã phát hành séc.',
    ],
  },
  {
    id: 'tdtt-q16',
    chapterId: 'tdtt-c3',
    chapterName: 'Chương 3: Thanh toán trong nước',
    question: 'So sánh Ủy nhiệm chi (UNC) và Ủy nhiệm thu (UNT). Khi nào nên dùng UNT?',
    keyPoints: [
      'Ủy nhiệm chi: do bên mua (người trả tiền) lập gửi ngân hàng yêu cầu trích tiền trả cho bên bán.',
      'Ủy nhiệm thu: do bên bán (người thụ hưởng) lập gửi ngân hàng nhờ thu hộ tiền từ tài khoản của bên mua.',
      'Trường hợp dùng UNT: hai bên mua bán có sự tín nhiệm lẫn nhau, hoặc thanh toán dịch vụ có phương tiện đo đếm chính xác bằng đồng hồ như điện, nước, viễn thông.',
    ],
  },
  {
    id: 'tdtt-q17',
    chapterId: 'tdtt-c3',
    chapterName: 'Chương 3: Thanh toán trong nước',
    question: 'Trình bày quy trình thanh toán Ủy nhiệm chi khi hai chủ thể mở tài khoản tại hai ngân hàng khác nhau.',
    keyPoints: [
      '(1) Đơn vị bán giao hàng hóa, dịch vụ cho đơn vị mua.',
      '(2) Đơn vị mua lập Ủy nhiệm chi nộp vào ngân hàng phục vụ mình.',
      '(3) Ngân hàng bên mua kiểm tra số dư tài khoản; nếu đủ thì trích tiền (ghi giảm) và gửi giấy báo Nợ cho bên mua.',
      '(4) Ngân hàng bên mua lập chứng từ thanh toán bù trừ liên ngân hàng chuyển sang ngân hàng bên bán.',
      '(5) Ngân hàng bên bán ghi tăng số tiền vào tài khoản đơn vị bán và gửi giấy báo Có.',
    ],
  },
  {
    id: 'tdtt-q18',
    chapterId: 'tdtt-c3',
    chapterName: 'Chương 3: Thanh toán trong nước',
    question: 'Phân biệt thẻ ghi nợ (Debit), thẻ tín dụng (Credit) và thẻ trả trước (Prepaid).',
    keyPoints: [
      'Thẻ ghi nợ (Debit card): chi tiêu trong phạm vi số dư tiền gửi trên tài khoản thanh toán của chủ thẻ.',
      'Thẻ tín dụng (Credit card): chi tiêu trước, trả tiền sau trong phạm vi hạn mức tín dụng được ngân hàng cấp.',
      'Thẻ trả trước (Prepaid card): chi tiêu trong phạm vi số tiền đã nạp sẵn vào thẻ (gồm thẻ định danh và thẻ vô danh).',
    ],
  },
  {
    id: 'tdtt-q19',
    chapterId: 'tdtt-c3',
    chapterName: 'Chương 3: Thanh toán trong nước',
    question: 'Phân biệt mã QR tĩnh và mã QR động trong thanh toán. Chuẩn QR chung tại Việt Nam là gì?',
    keyPoints: [
      'QR tĩnh (Static QR): mã cố định chỉ chứa thông tin tài khoản người bán; người mua tự nhập số tiền khi quét.',
      'QR động (Dynamic QR): mã tạo riêng cho từng giao dịch, chứa sẵn số tiền và nội dung thanh toán, giúp tránh nhập sai.',
      'Chuẩn QR chung tại Việt Nam là VietQR do NAPAS và Ngân hàng Nhà nước phối hợp ban hành.',
    ],
  },
  // Chương 4
  {
    id: 'tdtt-q20',
    chapterId: 'tdtt-c4',
    chapterName: 'Chương 4: Thanh toán quốc tế',
    question: 'Thanh toán quốc tế khác thanh toán trong nước ở những đặc điểm nào?',
    keyPoints: [
      'Mang yếu tố ngoại tệ: phải thỏa thuận đồng tiền thanh toán và có rủi ro biến động tỷ giá.',
      'Thanh toán không dùng tiền mặt, thực hiện thông qua hệ thống ngân hàng (điện chuyển tiền, hối phiếu, séc, L/C).',
      'Chịu sự điều chỉnh của luật pháp nhiều quốc gia, chính sách ngoại hối và các tập quán thương mại quốc tế (UCP, URC).',
    ],
  },
  {
    id: 'tdtt-q21',
    chapterId: 'tdtt-c4',
    chapterName: 'Chương 4: Thanh toán quốc tế',
    question: 'Hối phiếu là gì? Nêu 3 đặc điểm và các yếu tố bắt buộc của hối phiếu.',
    keyPoints: [
      'Khái niệm: mệnh lệnh đòi tiền vô điều kiện do người bán ký phát, yêu cầu người mua hoặc ngân hàng trả một số tiền nhất định khi đến hạn.',
      '3 đặc điểm: tính trừu tượng (độc lập với hợp đồng mua bán), tính bắt buộc trả tiền, tính lưu thông chuyển nhượng.',
      '8 yếu tố bắt buộc: tiêu đề "Hối phiếu", lệnh trả tiền vô điều kiện, tên địa chỉ người bị ký phát, thời hạn thanh toán, địa điểm thanh toán, tên người thụ hưởng, ngày và nơi phát hành, chữ ký người phát hành.',
    ],
  },
  {
    id: 'tdtt-q22',
    chapterId: 'tdtt-c4',
    chapterName: 'Chương 4: Thanh toán quốc tế',
    question: 'Phương thức chuyển tiền (Remittance) là gì? Phân biệt chuyển tiền trả trước và trả sau.',
    keyPoints: [
      'Khái niệm: người mua (người chuyển tiền) yêu cầu ngân hàng chuyển một số tiền cho người bán (người thụ hưởng) ở nước ngoài thông qua ngân hàng đại lý.',
      'Chuyển tiền trả trước: người mua trả tiền trước khi nhận hàng (rủi ro thuộc về người mua nếu người bán không giao hàng).',
      'Chuyển tiền trả sau: người bán giao hàng và chứng từ trước, người mua nhận hàng xong mới chuyển tiền (rủi ro thuộc về người bán).',
    ],
  },
  {
    id: 'tdtt-q23',
    chapterId: 'tdtt-c4',
    chapterName: 'Chương 4: Thanh toán quốc tế',
    question: 'Phương thức ghi sổ (Open Account) là gì? Khi nào áp dụng phương thức này?',
    keyPoints: [
      'Khái niệm: người bán giao hàng và chứng từ cho người mua rồi mở sổ ghi nợ; đến định kỳ (tháng, quý, năm) người mua chuyển tiền trả.',
      'Quy trình: (1) Giao hàng và chứng từ, (2) Báo nợ trực tiếp, (3) Đến hạn người mua chuyển tiền thanh toán.',
      'Áp dụng khi hai bên có độ tin cậy rất cao, quan hệ làm ăn lâu năm, hoặc giữa công ty mẹ và công ty con.',
    ],
  },
  {
    id: 'tdtt-q24',
    chapterId: 'tdtt-c4',
    chapterName: 'Chương 4: Thanh toán quốc tế',
    question: 'So sánh Nhờ thu phiếu trơn và Nhờ thu kèm chứng từ.',
    keyPoints: [
      'Nhờ thu phiếu trơn (Clean Collection): người bán gửi thẳng chứng từ hàng hóa cho người mua, chỉ nhờ ngân hàng thu hộ tiền theo hối phiếu. Rủi ro cao cho người bán vì người mua có thể lấy hàng mà không trả tiền.',
      'Nhờ thu kèm chứng từ (Documentary Collection): người bán gửi cả hối phiếu lẫn bộ chứng từ hàng hóa qua ngân hàng. Ngân hàng bên mua chỉ giao chứng từ để người mua đi nhận hàng khi người mua đã trả tiền (D/P) hoặc ký chấp nhận hối phiếu (D/A).',
      'Nhận xét: nhờ thu kèm chứng từ an toàn hơn cho người bán so với phiếu trơn, nhưng vẫn rủi ro nếu người mua từ chối nhận hàng và không trả tiền.',
    ],
  },
  {
    id: 'tdtt-q25',
    chapterId: 'tdtt-c4',
    chapterName: 'Chương 4: Thanh toán quốc tế',
    question: 'Phương thức tín dụng chứng từ (L/C) là gì? Trình bày ngắn gọn quy trình thanh toán L/C.',
    keyPoints: [
      'Khái niệm: ngân hàng mở L/C theo yêu cầu của người nhập khẩu cam kết trả tiền cho người xuất khẩu nếu người xuất khẩu xuất trình bộ chứng từ phù hợp đúng quy định trong L/C.',
      'Các bước chính: (1) Người nhập khẩu làm đơn xin mở L/C gửi ngân hàng mở L/C.',
      '(2-3) Ngân hàng mở L/C phát hành và thông báo L/C cho người xuất khẩu qua ngân hàng thông báo.',
      '(4) Người xuất khẩu kiểm tra L/C, đồng ý thì giao hàng.',
      '(5-6) Người xuất khẩu lập bộ chứng từ xuất trình đòi tiền; ngân hàng mở L/C kiểm tra, nếu hợp lệ thì thanh toán.',
      '(7-8) Ngân hàng mở L/C đòi tiền người nhập khẩu rồi trao bộ chứng từ để đi nhận hàng.',
    ],
  },
  {
    id: 'tdtt-q26',
    chapterId: 'tdtt-c4',
    chapterName: 'Chương 4: Thanh toán quốc tế',
    question: 'Trong các phương thức thanh toán quốc tế (chuyển tiền, ghi sổ, nhờ thu, L/C), phương thức nào có mức độ rủi ro thấp nhất? Vì sao?',
    keyPoints: [
      'Phương thức tín dụng chứng từ (L/C) có mức độ rủi ro thấp nhất.',
      'Vì có sự cam kết thanh toán trực tiếp của ngân hàng phát hành L/C thay cho uy tín cá nhân của người mua.',
      'Người bán yên tâm giao hàng vì chắc chắn được trả tiền nếu bộ chứng từ hợp lệ; người mua yên tâm trả tiền vì ngân hàng đã kiểm tra chứng từ đúng thỏa thuận.',
    ],
  },
];
