// ============================================================================
// BỘ ĐỀ THỰC CHIẾN — SINH HỌC A1 (ĐỀ MẪU 1 & 2, ĐÃ LỌC TRÙNG & SỬA LỖI ĐÁP ÁN)
// Tự động nối vào window.COURSES_DATA để áp dụng đồng bộ kiến trúc 4 cấp & Router
// ============================================================================
(function () {
  const COURSE_THUC_CHIEN = {
  "id": "sinh-hoc-a1-thuc-chien",
  "title": "Bộ đề thực chiến — Sinh học A1",
  "description": "85 câu hỏi chuẩn form đề thi thật (Đề mẫu 1 & 2, đã lọc trùng, sửa lỗi đáp án & có giải thích chi tiết) + 10 đề thi thử",
  "icon": "quiz",
  "color": "#fbbc05",
  "chapters": [
    {
      "id": "tc_de1",
      "title": "Đề mẫu 1: Tổng hợp Giữa kỳ & Cuối kỳ",
      "short": "Đề mẫu 1",
      "questions": [
        {
          "n": 1,
          "q": "Đại diện của tế bào chân hạch là:",
          "o": [
            "Nguyên sinh vật, động vật, thực vật",
            "Nguyên sinh vật, vi khuẩn",
            "Vi khuẩn, vi khuẩn cổ",
            "Vi khuẩn, vi khuẩn cổ, nấm"
          ],
          "a": 0,
          "exp": "Tế bào chân hạch (Eukaryote) có màng nhân hoàn chỉnh, bao gồm nguyên sinh vật, nấm, thực vật và động vật; vi khuẩn và vi khuẩn cổ thuộc nhóm sơ hạch."
        },
        {
          "n": 2,
          "q": "Sản phẩm của pha sáng trong quang hợp bao gồm:",
          "o": [
            "ATP, NADPH, Oxy",
            "ATP, FADH2, Oxy",
            "ATP, NADH, Oxy",
            "ATP, NADH, FADH2"
          ],
          "a": 0,
          "exp": "Pha sáng trên màng thylakoid quang phân ly nước giải phóng O2 và tạo năng lượng ATP cùng chất khử NADPH cung cấp cho pha tối."
        },
        {
          "n": 3,
          "q": "Các chất nào sau đây có thể khuếch tán đơn giản qua màng:",
          "o": [
            "CO2, O2, Na+, K+",
            "Ethanol, methanol, glucose",
            "CO2, O2, lipid",
            "Na+, K+, glucose"
          ],
          "a": 2,
          "exp": "Các phân tử nhỏ không phân cực (O2, CO2) và chất tan trong lipid có thể đi trực tiếp qua lớp kép phospholipid; ion và glucose cần kênh/protein mang."
        },
        {
          "n": 4,
          "q": "Nguồn gốc của tiêu thể (lysosome)?",
          "o": [
            "Từ peroxisome có trước",
            "Mạng nội chất",
            "Hệ Golgi",
            "Cả B và C đúng"
          ],
          "a": 3,
          "exp": "Enzyme thủy phân của lysosome được tổng hợp tại mạng nội chất hạt rồi chuyển qua bộ máy Golgi đóng gói thành túi lysosome."
        },
        {
          "n": 5,
          "q": "Nguồn gốc của peroxisome?",
          "o": [
            "Từ peroxisome có trước",
            "Mạng nội chất",
            "Hệ Golgi",
            "Cả B và C đúng"
          ],
          "a": 0,
          "exp": "Peroxisome không thuộc hệ thống nội màng mà tăng kích thước và tự phân chia từ các peroxisome có sẵn."
        },
        {
          "n": 6,
          "q": "Bào quan nào được bao quanh bởi 2 màng đôi phospholipid?",
          "o": [
            "Nhân",
            "Ti thể",
            "Lục lạp",
            "Tất cả đều đúng"
          ],
          "a": 3,
          "exp": "Nhân tế bào, ti thể và lục lạp đều là các bào quan có cấu trúc màng kép (2 lớp màng đôi phospholipid)."
        },
        {
          "n": 7,
          "q": "Bào quan nào được xem là bộ máy hô hấp của tế bào?",
          "o": [
            "Nhân",
            "Ti thể",
            "Lục lạp",
            "Tất cả đều đúng"
          ],
          "a": 1,
          "exp": "Ti thể là nơi diễn ra chu trình Krebs và chuỗi chuyền điện tử hô hấp, sản xuất phần lớn ATP cho tế bào chân hạch."
        },
        {
          "n": 8,
          "q": "Trong hô hấp yếm khí, chất nhận điện tử cuối cùng là:",
          "o": [
            "O2",
            "Pyruvate",
            "NAD+",
            "Acid lactic"
          ],
          "a": 1,
          "exp": "Khi không có O2, pyruvate (hoặc dẫn xuất acetaldehyde) nhận điện tử từ NADH để tạo acid lactic hoặc ethanol, giúp tái tạo NAD+."
        },
        {
          "n": 9,
          "q": "Điều nào sau đây SAI khi nói về áp suất thẩm thấu:",
          "o": [
            "Áp suất thẩm thấu của dung dịch tỉ lệ thuận với nồng độ chất tan của dung dịch đó.",
            "Áp suất thẩm thấu của một dung dịch thể hiện lực hút nước của dung dịch đó.",
            "Dung dịch ưu trương có áp suất thẩm thấu lớn.",
            "Áp suất thẩm thấu của dung dịch nhược trương lớn do nồng độ chất tan lớn."
          ],
          "a": 3,
          "exp": "Dung dịch nhược trương có nồng độ chất tan thấp nên áp suất thẩm thấu nhỏ, không phải lớn."
        },
        {
          "n": 10,
          "q": "Sự khác biệt về nồng độ và điện tích K+ ở hai phía của màng nguyên sinh được gọi là:",
          "o": [
            "Khuynh độ nồng độ",
            "Khuynh độ hóa học",
            "Khuynh độ điện tích",
            "Khuynh độ điện hóa học"
          ],
          "a": 3,
          "exp": "Khuynh độ điện hóa học (electrochemical gradient) là tổ hợp của cả sự chênh lệch nồng độ hóa học và hiệu điện thế màng."
        },
        {
          "n": 11,
          "q": "Sự quang phosphoryl hóa vòng chỉ xảy ra trong điều kiện nào?",
          "o": [
            "Khi lục lạp thiếu NADP+",
            "Không có oxy",
            "Khi lục lạp thiếu NAD+",
            "Trong điều kiện ánh sáng yếu"
          ],
          "a": 0,
          "exp": "Khi thiếu NADP+ nhận điện tử (nhu cầu ATP cao hơn NADPH), điện tử quay vòng qua hệ quang I để tổng hợp thêm ATP."
        },
        {
          "n": 12,
          "q": "Chu trình Calvin - Benson là một loạt các phản ứng gồm ba bước chính theo trình tự:",
          "o": [
            "Cố định CO2, chuyển hóa CO2, tái tạo chất nhận",
            "Cố định CO2, tái tạo chất nhận và chuyển hóa CO2",
            "Chuyển hóa CO2, cố định CO2 và tái tạo chất nhận",
            "Chuyển hóa CO2, tái tạo chất nhận và cố định CO2"
          ],
          "a": 0,
          "exp": "Trình tự 3 giai đoạn của chu trình Calvin-Benson: Cố định CO2 (nhờ Rubisco) → Khử/chuyển hóa tạo đường 3C → Tái tạo chất nhận RuBP."
        },
        {
          "n": 13,
          "q": "Phản ứng tổng hợp ATP trong quá trình đường phân được gọi là:",
          "o": [
            "Quang phosphoryl hóa",
            "Quang tổng hợp ATP",
            "Phosphoryl hóa oxy hóa",
            "Phosphoryl mức cơ chất"
          ],
          "a": 3,
          "exp": "Đường phân tạo ATP trực tiếp bằng cách chuyển nhóm phosphate từ cơ chất hữu cơ sang ADP (phosphoryl hóa mức cơ chất)."
        },
        {
          "n": 14,
          "q": "Thí nghiệm của Griffith đã chứng minh:",
          "o": [
            "ADN là vật liệu di truyền của vi khuẩn",
            "Cấu trúc hóa phân tử ADN",
            "Protein không phải là vật liệu di truyền",
            "Sự biến nạp của vi khuẩn"
          ],
          "a": 3,
          "exp": "Griffith (1928) phát hiện hiện tượng biến nạp ở phế cầu khuẩn (chủng R nhận yếu tố di truyền từ chủng S chết thành chủng S gây bệnh)."
        },
        {
          "n": 15,
          "q": "Trong sự quang hợp ở lục lạp, O2 được sinh ra từ .......... qua một loạt phản ứng trong ..........:",
          "o": [
            "CO2, hệ thống quang I",
            "CO2, hệ thống quang II",
            "H2O, hệ thống quang I",
            "H2O, hệ thống quang II"
          ],
          "a": 3,
          "exp": "O2 quang hợp có nguồn gốc từ quá trình quang phân ly nước (H2O) diễn ra tại hệ thống quang II (PSII)."
        },
        {
          "n": 16,
          "q": "Vai trò chính của chu trình Calvin - Benson trong sự quang hợp là:",
          "o": [
            "Hấp thu quang năng trực tiếp",
            "Cố định CO2 và tổng hợp chất hữu cơ (đường)",
            "Phân giải glucose thành CO2",
            "Quang phân ly nước giải phóng O2"
          ],
          "a": 1,
          "exp": "Chu trình Calvin-Benson (pha tối) sử dụng ATP và NADPH từ pha sáng để cố định CO2 tạo chất hữu cơ (đường). (Đã chuẩn hóa lại từ câu lỗi đáp án trong đề gốc)."
        },
        {
          "n": 17,
          "q": "Trong hô hấp yếm khí, ATP được tạo ra từ quá trình nào?",
          "o": [
            "Đường phân",
            "Sự vận chuyển điện tử trên màng ti thể",
            "Sự lên men rượu",
            "Chu trình Krebs"
          ],
          "a": 0,
          "exp": "Trong điều kiện yếm khí, chỉ có đường phân tạo ra lượng nhỏ ATP (2 ATP/glucose); lên men chỉ giúp tái tạo NAD+."
        },
        {
          "n": 18,
          "q": "Trong hô hấp yếm khí, vai trò của quá trình lên men là:",
          "o": [
            "Cung cấp ATP trực tiếp",
            "Hấp thu năng lượng từ sự đường phân",
            "Tái tạo NAD+",
            "Tái tạo NADPH từ sự đường phân"
          ],
          "a": 2,
          "exp": "Lên men oxy hóa NADH thành NAD+ để quá trình đường phân có thể tiếp tục diễn ra tạo ATP khi thiếu oxy."
        },
        {
          "n": 19,
          "q": "Sự cạnh tranh hoạt điểm của CO2 với O2 trên enzyme Rubisco dẫn đến sự lãng phí trong chu trình Calvin - Benson, được gọi là:",
          "o": [
            "Sự quang phosphoryl hóa",
            "Sự oxy hóa acid pyruvic",
            "Sự quang hô hấp",
            "Sự hóa thẩm thấu"
          ],
          "a": 2,
          "exp": "Quang hô hấp xảy ra khi O2 cạnh tranh gắn vào Rubisco thay cho CO2, làm tiêu hao năng lượng và giảm hiệu suất quang hợp."
        },
        {
          "n": 20,
          "q": "Trong sự kiểm soát dương tính, chất nào sau đây có vai trò gắn lên vùng hoạt hóa, hỗ trợ sự gắn kết giữa RNA polymerase và vùng khởi động:",
          "o": [
            "CAP",
            "cAMP",
            "Allolactose",
            "Tryptophan"
          ],
          "a": 0,
          "exp": "Protein hoạt hóa CAP (khi được cAMP kích hoạt lúc glucose thấp) bám phía trước promoter giúp RNA polymerase gắn mạnh hơn."
        },
        {
          "n": 21,
          "q": "Trong sự sao chép DNA, enzyme Topoisomerase có vai trò gì?",
          "o": [
            "Tháo xoắn (giảm sức căng siêu xoắn)",
            "Kéo căng mạch khuôn",
            "Cắt liên kết hydro giữa 2 mạch",
            "Tổng hợp đoạn mồi Primer"
          ],
          "a": 0,
          "exp": "Topoisomerase cắt, xoay và nối lại khung đường–phosphate phía trước chạc sao chép để giải tỏa sức căng xoắn."
        },
        {
          "n": 22,
          "q": "Điều nào sau đây đúng khi nói về sự phiên mã ở E. coli:",
          "o": [
            "mARN do phiên mã có thể thực hiện được chức năng ngay",
            "Có sự cắt bỏ intron và nối các exon sau phiên mã",
            "Có sự cắt bỏ các exon và nối các intron sau phiên mã",
            "Sự phiên mã diễn ra bên trong nhân có màng bao"
          ],
          "a": 0,
          "exp": "Ở vi khuẩn E. coli (sơ hạch), không có màng nhân và không có cắt nối intron nên mARN tạo ra được ribosome giải mã ngay."
        },
        {
          "n": 23,
          "q": "Trong sự kiểm soát âm tính, ở mô hình Lac – operon, chất nào đóng vai trò là chất cảm ứng:",
          "o": [
            "CAP",
            "cAMP",
            "Allolactose",
            "Tryptophan"
          ],
          "a": 2,
          "exp": "Allolactose (đồng phân của lactose) gắn vào protein ức chế làm bất hoạt nó, mở khóa operon lac."
        },
        {
          "n": 24,
          "q": "Trp operon “mở” khi:",
          "o": [
            "Chất ức chế hoạt động gắn lên vùng vận hành",
            "Có sự hiện diện của chất đồng ức chế",
            "Không có tryptophan trong tế bào",
            "Có nhiều tryptophan trong tế bào"
          ],
          "a": 2,
          "exp": "Khi thiếu tryptophan, protein ức chế ở trạng thái bất hoạt không bám được vào operator nên trp operon mở để tổng hợp tryptophan."
        },
        {
          "n": 25,
          "q": "Vùng khởi động (promoter) của một operon vi khuẩn là:",
          "o": [
            "Đoạn mã hoá protein ức chế",
            "Vị trí gắn protein ức chế",
            "Vị trí gắn ARN polymerase",
            "Vị trí gắn chất cảm ứng"
          ],
          "a": 2,
          "exp": "Promoter là trình tự đặc hiệu để enzyme ARN polymerase nhận diện và gắn vào khởi đầu phiên mã."
        },
        {
          "n": 26,
          "q": "Giai đoạn lưỡng bội trong chu kỳ sống của người bắt đầu bằng sự:",
          "o": [
            "Sự nguyên phân",
            "Sự giảm phân",
            "Sự thụ tinh",
            "Lần phân chia đầu tiên của hợp tử"
          ],
          "a": 2,
          "exp": "Sự thụ tinh kết hợp 2 giao tử đơn bội (n + n) tạo hợp tử lưỡng bội (2n), mở đầu giai đoạn lưỡng bội."
        },
        {
          "n": 27,
          "q": "Thành phần nào dưới đây không cần thiết cho sự sao chép DNA:",
          "o": [
            "Ribosome",
            "ADN khuôn",
            "Nucleotide (dNTP)",
            "Enzyme sao chép"
          ],
          "a": 0,
          "exp": "Ribosome là bào quan thực hiện giải mã tổng hợp protein, không tham gia vào quá trình sao chép ADN."
        },
        {
          "n": 28,
          "q": "Quá trình nào xảy ra ở tế bào chất của một tế bào chân hạch:",
          "o": [
            "Sao chép ADN",
            "Phiên mã tạo tiền mARN",
            "Giải mã tổng hợp protein",
            "Phiên mã và giải mã"
          ],
          "a": 2,
          "exp": "Ở tế bào chân hạch, sao chép và phiên mã diễn ra trong nhân; sau khi xử lý, mARN ra tế bào chất để giải mã tại ribosome."
        },
        {
          "n": 29,
          "q": "Quá trình nào xảy ra ở tế bào chất của một tế bào sơ hạch:",
          "o": [
            "Sao chép và phiên mã",
            "Sao chép và giải mã",
            "Phiên mã và giải mã",
            "Sao chép, phiên mã và giải mã"
          ],
          "a": 3,
          "exp": "Tế bào sơ hạch không có màng nhân ngăn cách nên cả ba quá trình sao chép, phiên mã và giải mã đều diễn ra trong tế bào chất."
        },
        {
          "n": 30,
          "q": "Sự sao chép DNA được thực hiện chính xác nhờ vào:",
          "o": [
            "Mã di truyền",
            "Nguyên tắc bổ sung giữa các nucleotide",
            "ADN nằm trong nhân tế bào",
            "Sự nguyên phân"
          ],
          "a": 1,
          "exp": "Nguyên tắc bắt cặp bổ sung (A–T, G–C) cùng khả năng sửa sai của ADN polymerase đảm bảo bản sao chính xác."
        },
        {
          "n": 31,
          "q": "RNA vận chuyển (tRNA) có nhiệm vụ:",
          "o": [
            "Chuyển chở RNA từ ribosome đến mRNA",
            "Chuyển chở RNA từ nhân đến tế bào chất",
            "Kết hợp với protein tạo thành ribosome",
            "Chuyển chở acid amin đến ribosome"
          ],
          "a": 3,
          "exp": "tRNA mang acid amin đặc hiệu đến ribosome và khớp anticodon với codon trên mRNA để lắp ráp chuỗi polypeptide."
        },
        {
          "n": 32,
          "q": "Chọn câu ĐÚNG về sự sao chép DNA:",
          "o": [
            "Ở vi khuẩn, sự sao chép DNA tạo thành nhiều bóng sao chép trên mạch DNA",
            "Ở tế bào chân hạch, sự sao chép DNA diễn ra tại một điểm khởi đầu sao chép",
            "Sự sao chép DNA bắt đầu khi protein khởi đầu dò được điểm khởi đầu sao chép",
            "Mạch tổng hợp sớm còn được gọi là đoạn Okazaki"
          ],
          "a": 2,
          "exp": "Vi khuẩn thường chỉ có 1 điểm khởi đầu, chân hạch có nhiều điểm khởi đầu, và đoạn Okazaki nằm trên mạch muộn (chỉ C đúng)."
        },
        {
          "n": 33,
          "q": "Kỹ thuật điện di dùng để làm gì?",
          "o": [
            "Tái tổ hợp ADN",
            "Khuếch đại ADN",
            "Chọn dòng tế bào",
            "Phân tích các đoạn ADN có kích thước khác nhau"
          ],
          "a": 3,
          "exp": "Điện di trên gel phân tách và ước lượng kích thước các đoạn ADN nhờ sự khác biệt tốc độ di chuyển trong điện trường."
        },
        {
          "n": 34,
          "q": "Trong kỹ thuật điện di, tốc độ di chuyển của phân tử ADN trong băng gel phụ thuộc vào yếu tố nào?",
          "o": [
            "Kích thước ADN",
            "Nồng độ agarose",
            "Điện thế",
            "Tất cả đều đúng"
          ],
          "a": 3,
          "exp": "Tốc độ chạy điện di chịu ảnh hưởng bởi kích thước đoạn ADN, nồng độ gel, hiệu điện thế, dung dịch đệm và nhiệt độ."
        },
        {
          "n": 35,
          "q": "Các enzyme cắt giới hạn có nguồn gốc từ đâu?",
          "o": [
            "Thực khuẩn thể",
            "Vi khuẩn",
            "Nấm",
            "Virus"
          ],
          "a": 1,
          "exp": "Enzyme giới hạn có nguồn gốc tự nhiên từ vi khuẩn, dùng để cắt ADN ngoại lai (như ADN virus xâm nhập) bảo vệ tế bào."
        },
        {
          "n": 36,
          "q": "Trong kỹ thuật tái tổ hợp ADN, thành phần nào sau đây được dùng làm vector chuyển gen?",
          "o": [
            "Plasmid",
            "Thực khuẩn thể",
            "YAC (NST nhân tạo ở nấm men)",
            "Tất cả đều đúng"
          ],
          "a": 3,
          "exp": "Tùy kích thước đoạn gen cần chuyển mà chọn plasmid (≤10 kb), thực khuẩn thể (≤20 kb) hoặc YAC (đến 1,5 Mb)."
        },
        {
          "n": 37,
          "q": "Giai đoạn đầu tiên trong một phản ứng PCR là:",
          "o": [
            "Gắn mồi",
            "Biến tính",
            "Kéo dài",
            "Làm lạnh"
          ],
          "a": 1,
          "exp": "Mỗi chu kỳ PCR luôn bắt đầu bằng bước Biến tính (gia nhiệt cao phá liên kết hydro tách hai mạch ADN)."
        },
        {
          "n": 38,
          "q": "Enzyme nào sau đây tham gia vào sự giải mã:",
          "o": [
            "ADN polymerase",
            "Aminoacyl tARN synthetase",
            "ARN polymerase",
            "ATP synthetase"
          ],
          "a": 1,
          "exp": "Aminoacyl-tRNA synthetase xúc tác gắn đúng loại acid amin vào phân tử tARN tương ứng phục vụ quá trình giải mã."
        },
        {
          "n": 39,
          "q": "Điều nào sau đây đúng khi nói về sự kiểm soát dương tính:",
          "o": [
            "CAP gắn lên vùng hoạt hóa ngăn cản sự phiên mã",
            "CAP bất hoạt không gắn lên được vùng hoạt hóa làm tăng sự phiên mã",
            "Trong điều kiện môi trường có nhiều glucose, CAP hoạt hóa do có nhiều cAMP",
            "cAMP hoạt hóa CAP, CAP gắn lên vùng hoạt hóa làm tăng sự phiên mã"
          ],
          "a": 3,
          "exp": "Khi glucose thấp, cAMP tăng và hoạt hóa CAP; phức hợp CAP–cAMP bám gần promoter giúp tăng mạnh tốc độ phiên mã."
        }
      ]
    },
    {
      "id": "tc_de2",
      "title": "Đề mẫu 2: Trọng tâm Cuối kỳ",
      "short": "Đề mẫu 2",
      "questions": [
        {
          "n": 40,
          "q": "Trong sự sao chép DNA, mạch nào cần nhiều primer hơn?",
          "o": [
            "Mạch khuôn 5' → 3'",
            "Mạch tổng hợp muộn",
            "Mạch tổng hợp sớm",
            "Mạch dẫn"
          ],
          "a": 1,
          "exp": "Mạch tổng hợp muộn được tổng hợp gián đoạn thành nhiều đoạn Okazaki, mỗi đoạn cần một đoạn mồi primer riêng."
        },
        {
          "n": 41,
          "q": "Yếu tố nào đảm bảo sao chép DNA diễn ra theo hướng 5' → 3'?",
          "o": [
            "Tính kỵ nước của các base nitơ",
            "Cấu trúc hoạt động của DNA polymerase chỉ gắn thêm nucleotide vào nhóm 3'-OH tự do",
            "Sự tháo xoắn liên tục của enzyme helicase",
            "Do chuỗi poly-A nằm ở cuối mạch khuôn"
          ],
          "a": 1,
          "exp": "Mọi DNA polymerase đều chỉ có thể xúc tác gắn nucleotide mới vào nhóm 3'-OH tự do của mạch đang kéo dài."
        },
        {
          "n": 42,
          "q": "Trong quá trình sao chép DNA, đoạn Okazaki được tổng hợp trên:",
          "o": [
            "Mạch tổng hợp sớm",
            "Mạch tổng hợp muộn",
            "Cả hai mạch",
            "Không liên quan đến sao chép DNA"
          ],
          "a": 1,
          "exp": "Đoạn Okazaki là các đoạn ADN ngắn hình thành do tổng hợp gián đoạn trên mạch muộn (lagging strand)."
        },
        {
          "n": 43,
          "q": "Phiên mã là quá trình:",
          "o": [
            "Sao chép DNA thành một bản sao mới",
            "Tổng hợp RNA từ mạch khuôn của DNA",
            "Chuyển thông tin từ RNA sang protein",
            "Sửa chữa DNA bị tổn thương"
          ],
          "a": 1,
          "exp": "Phiên mã (transcription) sử dụng một mạch khuôn ADN để tổng hợp phân tử ARN bổ sung."
        },
        {
          "n": 44,
          "q": "Vai trò của primase là:",
          "o": [
            "Tổng hợp đường deoxyribose",
            "Tổng hợp đoạn mồi RNA",
            "Ngăn cản sự tái bắt cặp hai mạch",
            "Nối các đoạn Okazaki"
          ],
          "a": 1,
          "exp": "Primase tổng hợp đoạn mồi RNA ngắn cung cấp đầu 3'-OH tự do để DNA polymerase bắt đầu kéo dài mạch mới."
        },
        {
          "n": 45,
          "q": "Bộ nhiễm sắc thể lưỡng bội (2n) có nghĩa là:",
          "o": [
            "Có 2 NST giới tính trong tế bào",
            "Có 2 tâm động trên mỗi NST",
            "Có 2 bộ NST tương đồng (một từ bố, một từ mẹ)",
            "Có 2 nhân riêng biệt trong tế bào"
          ],
          "a": 2,
          "exp": "Tế bào lưỡng bội (2n) chứa các cặp NST tương đồng, trong đó một chiếc có nguồn gốc từ bố và một chiếc từ mẹ."
        },
        {
          "n": 46,
          "q": "Chức năng chính của operon là gì?",
          "o": [
            "Sao chép gene",
            "Kiểm soát sự biểu hiện gene",
            "Tạo ra ribosome",
            "Loại bỏ gen không cần thiết"
          ],
          "a": 1,
          "exp": "Operon là đơn vị điều hòa ở vi khuẩn giúp bật hoặc tắt đồng thời một cụm gen cấu trúc có liên quan chức năng."
        },
        {
          "n": 47,
          "q": "Đơn vị cấu tạo nên nhiễm sắc thể (NST) là:",
          "o": [
            "Ribosome",
            "Nucleosome",
            "Gene",
            "8 loại protein Histone"
          ],
          "a": 1,
          "exp": "Nucleosome (gồm lõi 8 phân tử histone quấn bởi đoạn ADN) là đơn vị cấu trúc cơ bản tạo nên sợi nhiễm sắc."
        },
        {
          "n": 48,
          "q": "Trong nghiên cứu trên chuột và vi khuẩn gây bệnh phế cầu (viêm phổi), Griffith phát hiện ra rằng:",
          "o": [
            "Một số chất từ tế bào không gây bệnh truyền sang làm tế bào gây bệnh mất độc tính",
            "Các tế bào gây bệnh sau khi đun nóng vẫn tự sống lại gây bệnh",
            "Vỏ polysaccharide của vi khuẩn tự nhân đôi độc lập",
            "Vi khuẩn có hiện tượng biến nạp"
          ],
          "a": 3,
          "exp": "Griffith (1928) phát hiện hiện tượng biến nạp khi vi khuẩn R sống tiếp nhận yếu tố di truyền từ vi khuẩn S đã bị giết bằng nhiệt."
        },
        {
          "n": 49,
          "q": "Phát biểu nào sau đây đúng:",
          "o": [
            "DNA tích điện dương nên di chuyển về cực âm",
            "Mạch tổng hợp sớm tạo ra các đoạn Okazaki",
            "Ribosome có vai trò mang acid amin trong sự giải mã",
            "Helicase cắt liên kết hydro, tách hai mạch DNA tạo chạc chữ Y"
          ],
          "a": 3,
          "exp": "Helicase phá vỡ liên kết hydro giữa hai mạch ADN để mở xoắn tạo chạc sao chép hình chữ Y (A, B, C đều sai)."
        },
        {
          "n": 50,
          "q": "Trình tự nào trên DNA đóng vai trò khởi động quá trình phiên mã?",
          "o": [
            "Promoter",
            "Exon",
            "Intron",
            "Điểm ORI"
          ],
          "a": 0,
          "exp": "Promoter (vùng khởi động) là nơi ARN polymerase (cùng các nhân tố phiên mã ở nhân thực) gắn vào bắt đầu phiên mã."
        },
        {
          "n": 51,
          "q": "RNA vận chuyển (tRNA) có chức năng gì trong giải mã?",
          "o": [
            "Mang thông tin từ DNA đến ribosome",
            "Mang acid amin đến ribosome để gắn vào chuỗi polypeptide",
            "Tạo liên kết peptide trực tiếp giữa các acid amin",
            "Giúp phiên mã xảy ra nhanh hơn"
          ],
          "a": 1,
          "exp": "tRNA vận chuyển đúng acid amin tương ứng với mã bộ ba đến ribosome để tổng hợp chuỗi polypeptide."
        },
        {
          "n": 52,
          "q": "Trong tên enzyme HindIII, chữ \"Hind\" chỉ:",
          "o": [
            "Loại enzyme cắt giới hạn loại III",
            "Vi khuẩn Haemophilus influenzae chủng d",
            "Trình tự DNA mà enzyme nhận biết",
            "Tên nhà khoa học phát hiện enzyme"
          ],
          "a": 1,
          "exp": "Theo quy ước đặt tên enzyme giới hạn: H (Haemophilus), in (influenzae), d (chủng d), III (enzyme thứ ba được phân lập)."
        },
        {
          "n": 53,
          "q": "Trong điện di gel agarose, ADN di chuyển về phía:",
          "o": [
            "Cực âm",
            "Cực dương",
            "Phần trung tính của gel",
            "Đứng yên tại giếng nạp"
          ],
          "a": 1,
          "exp": "ADN mang điện tích âm do các nhóm phosphate trên khung xương nên luôn di chuyển về phía cực dương trong điện trường."
        },
        {
          "n": 54,
          "q": "Vai trò của tryptophan trong trp-operon là:",
          "o": [
            "Hoạt hóa quá trình phiên mã",
            "Ngăn protein ức chế gắn vào operator",
            "Điều chỉnh quá trình dịch mã",
            "Là chất đồng ức chế (corepressor)"
          ],
          "a": 3,
          "exp": "Khi dư thừa, tryptophan gắn vào protein ức chế trp để hoạt hóa nó bám lên operator, tắt phiên mã trp operon."
        },
        {
          "n": 55,
          "q": "Ứng dụng chính của enzyme cắt giới hạn trong công nghệ sinh học là gì?",
          "o": [
            "Tạo dòng gen (Tái tổ hợp DNA)",
            "Tổng hợp trực tiếp protein",
            "Đọc trình tự protein",
            "Dịch mã gen trong ribosome"
          ],
          "a": 0,
          "exp": "Enzyme cắt giới hạn cắt mở vector và đoạn gen đích tại các trình tự đặc hiệu để ghép nối tạo ADN tái tổ hợp."
        },
        {
          "n": 56,
          "q": "Enzyme nào sau đây tham gia vào sự phiên mã?",
          "o": [
            "RNA polymerase",
            "DNA polymerase I",
            "DNA polymerase III",
            "Aminoacyl tARN synthetase"
          ],
          "a": 0,
          "exp": "RNA polymerase xúc tác tổng hợp mạch ARN mới theo chiều 5' → 3' dựa trên mạch khuôn ADN."
        },
        {
          "n": 57,
          "q": "Enzyme cắt giới hạn là gì?",
          "o": [
            "Enzyme tham gia vào quá trình sao chép DNA",
            "Enzyme cắt DNA tại các vị trí ngẫu nhiên",
            "Enzyme nhận biết và cắt DNA tại các trình tự đặc hiệu",
            "Enzyme giúp kết nối các đoạn DNA lại với nhau"
          ],
          "a": 2,
          "exp": "Enzyme cắt giới hạn nhận diện trình tự nucleotide đặc hiệu (thường đối xứng nghịch đảo 4–6 bp) và cắt liên kết phosphodiester."
        },
        {
          "n": 58,
          "q": "Điều gì sẽ xảy ra nếu gen tổng hợp chất ức chế của một operon cảm ứng bị đột biến làm cho chất ức chế không thể gắn vào vùng vận hành (vùng chỉ huy)?",
          "o": [
            "Giảm sự phiên mã của gen cấu trúc",
            "Chất ức chế sẽ gắn với vùng khởi động",
            "CAP được tạo ra quá mức",
            "Gen cấu trúc được phiên mã liên tục"
          ],
          "a": 3,
          "exp": "Khi protein ức chế mất khả năng bám vào operator, không còn gì chặn ARN polymerase nên các gen cấu trúc phiên mã liên tục (biểu hiện cơ định)."
        },
        {
          "n": 59,
          "q": "Operon là một:",
          "o": [
            "Nhóm gen cấu trúc có quan hệ về chức năng được điều hòa chung",
            "Protein ức chế sự biểu hiện của gen",
            "Protein kích hoạt sự biểu hiện của gen",
            "Enzyme xúc tác cắt bỏ intron"
          ],
          "a": 0,
          "exp": "Operon gồm promoter, operator và một cụm gen cấu trúc cùng tham gia một con đường chuyển hóa được điều khiển chung."
        },
        {
          "n": 60,
          "q": "Vùng khởi động của một operon vi khuẩn là:",
          "o": [
            "Nơi mã hoá protein ức chế",
            "Vị trí gắn protein ức chế",
            "Vị trí gắn ARN polymerase",
            "Vị trí gắn chất cảm ứng"
          ],
          "a": 2,
          "exp": "Vùng khởi động (promoter) là vị trí gắn của ARN polymerase để khởi phát phiên mã cả cụm gen cấu trúc."
        },
        {
          "n": 61,
          "q": "Thành phần nào dưới đây KHÔNG cần thiết cho sự sao chép DNA:",
          "o": [
            "Ribosome",
            "ADN khuôn",
            "Nucleotide tự do",
            "Enzyme sao chép"
          ],
          "a": 0,
          "exp": "Ribosome chỉ tham gia dịch mã tổng hợp protein, không cần cho quá trình nhân đôi ADN."
        },
        {
          "n": 62,
          "q": "Ở tế bào sơ hạch, mRNA sau khi được tổng hợp sẽ được:",
          "o": [
            "Cắt bỏ intron trước khi giải mã",
            "Sử dụng ngay cho quá trình giải mã",
            "Gắn mũ 5' và đuôi poly-A",
            "Methyl hóa để tránh enzyme giới hạn"
          ],
          "a": 1,
          "exp": "Tế bào sơ hạch không có màng nhân nên ribosome có thể bám vào dịch mã ngay khi mRNA đang hoặc vừa được phiên mã."
        },
        {
          "n": 63,
          "q": "Quá trình nào xảy ra ở tế bào chất của một tế bào sơ hạch:",
          "o": [
            "Sao chép và phiên mã",
            "Sao chép và giải mã",
            "Phiên mã và giải mã",
            "Sao chép, phiên mã và giải mã"
          ],
          "a": 3,
          "exp": "Do không có màng nhân, toàn bộ các quá trình sao chép ADN, phiên mã và giải mã ở tế bào sơ hạch đều diễn ra trong tế bào chất."
        },
        {
          "n": 64,
          "q": "Quá trình sao chép DNA ở tế bào chân hạch khác với tế bào sơ hạch ở điểm:",
          "o": [
            "Diễn ra theo cơ chế bán bảo toàn",
            "Xảy ra ở vùng nhân không màng bao",
            "Có nhiều điểm khởi đầu sao chép trên mỗi NST",
            "Tổng hợp mạch mới theo chiều 5' → 3'"
          ],
          "a": 2,
          "exp": "ADN nhân thực rất dài nên có nhiều điểm khởi đầu sao chép hoạt động đồng thời để rút ngắn thời gian pha S."
        },
        {
          "n": 65,
          "q": "Kỹ thuật PCR dựa trên nguyên lý nào:",
          "o": [
            "Sao chép ADN",
            "Phiên mã",
            "Giải mã",
            "Tái tổ hợp gen"
          ],
          "a": 0,
          "exp": "PCR mô phỏng quá trình sao chép ADN trong ống nghiệm qua nhiều chu kỳ nhiệt (biến tính – gắn mồi – kéo dài) nhờ Taq polymerase."
        },
        {
          "n": 66,
          "q": "Các enzyme cắt giới hạn có nguồn gốc tự nhiên từ đâu?",
          "o": [
            "Thực khuẩn thể",
            "Vi khuẩn",
            "Nấm men",
            "Virus thực vật"
          ],
          "a": 1,
          "exp": "Vi khuẩn tổng hợp enzyme cắt giới hạn như hệ thống phòng vệ tự nhiên cắt đứt ADN của phage xâm nhập."
        },
        {
          "n": 67,
          "q": "Trong các lựa chọn sau, thành phần nào được dùng làm vector chuyển gen trong kỹ thuật tái tổ hợp ADN?",
          "o": [
            "Tế bào vi khuẩn nguyên vẹn",
            "Nấm sợi",
            "Thực khuẩn thể (bacteriophage)",
            "Tảo đơn bào"
          ],
          "a": 2,
          "exp": "Thực khuẩn thể (đã cải biến loại bỏ vùng gen sinh tan) là một loại vector chuyển gen phổ biến mang được đoạn ADN đến ~20 kb."
        },
        {
          "n": 68,
          "q": "Đơn vị cơ bản của NST (nhiễm sắc thể) là:",
          "o": [
            "Ribosome",
            "Nucleosome",
            "Lysosome",
            "Polysome"
          ],
          "a": 1,
          "exp": "Nucleosome là đơn vị đóng gói cơ bản của chất nhiễm sắc ở sinh vật nhân thực."
        },
        {
          "n": 69,
          "q": "Bước nào trong quy trình PCR yêu cầu nhiệt độ cao để phá vỡ liên kết hydro giữa các chuỗi DNA?",
          "o": [
            "Gắn mồi",
            "Biến tính",
            "Kéo dài",
            "Làm lạnh"
          ],
          "a": 1,
          "exp": "Bước Biến tính (Denaturation, thường ~94–95°C) phá vỡ liên kết hydro tách ADN mạch kép thành hai mạch đơn làm khuôn."
        },
        {
          "n": 70,
          "q": "Quá trình nào chuyển đổi năng lượng từ thức ăn thành ATP trong tế bào?",
          "o": [
            "Quang hợp",
            "Tiêu hóa cơ học",
            "Hô hấp tế bào",
            "Phiên mã gen"
          ],
          "a": 2,
          "exp": "Hô hấp tế bào phân giải các hợp chất hữu cơ (như glucose) để chuyển hóa năng lượng hóa học thành ATP."
        },
        {
          "n": 71,
          "q": "Lysosome thực hiện chức năng nào sau đây?",
          "o": [
            "Phân giải chất thải và bào quan già của tế bào",
            "Tổng hợp ATP cung cấp năng lượng",
            "Lưu giữ và tổ chức vật chất di truyền",
            "Tổng hợp chuỗi polypeptide"
          ],
          "a": 0,
          "exp": "Lysosome chứa các enzyme thủy phân giúp tiêu hóa nội bào, phân giải đại phân tử và tái chế bào quan hư hỏng."
        },
        {
          "n": 72,
          "q": "Trong hô hấp tế bào, quá trình nào giúp tái tạo NAD+ trong dịch bào khi không có oxy?",
          "o": [
            "Sự đường phân",
            "Chu trình acid citric",
            "Chuỗi vận chuyển điện tử",
            "Sự lên men"
          ],
          "a": 3,
          "exp": "Khi thiếu O2, lên men chuyển electron từ NADH sang pyruvate (hoặc dẫn xuất) để tái tạo NAD+ duy trì đường phân."
        },
        {
          "n": 73,
          "q": "Đối với các phân tử không phân cực như benzen, quá trình nào giúp chúng đi qua màng tế bào dễ dàng nhất?",
          "o": [
            "Vận chuyển tích cực (Active transport)",
            "Sự thẩm thấu (Osmosis)",
            "Vận chuyển thụ động (Passive transport)",
            "Nhập bào (Endocytosis)"
          ],
          "a": 2,
          "exp": "Benzen không phân cực, tan tốt trong lõi kỵ nước của lớp kép phospholipid nên khuếch tán thụ động qua màng dễ dàng."
        },
        {
          "n": 74,
          "q": "Đặc điểm giúp phân biệt giữa mạng nội chất láng (trơn) và mạng nội chất sần (hạt) là:",
          "o": [
            "Thành phần lipid màng",
            "Nguồn gốc hình thành",
            "Sự hiện diện của Ribosome bám trên màng",
            "Vị trí xa hay gần màng sinh chất"
          ],
          "a": 2,
          "exp": "Mạng nội chất hạt (sần) có các hạt ribosome đính trên bề mặt ngoài để tổng hợp protein; mạng nội chất trơn không có ribosome."
        },
        {
          "n": 75,
          "q": "Trong sự kiểm soát dương tính lac operon, chất nào gắn lên vùng hoạt hóa hỗ trợ RNA polymerase bám promoter?",
          "o": [
            "CAP",
            "cAMP",
            "Allolactose",
            "Tryptophan"
          ],
          "a": 0,
          "exp": "Protein CAP (sau khi kết hợp cAMP) gắn trực tiếp lên vùng hoạt hóa cạnh promoter để ổn định RNA polymerase."
        },
        {
          "n": 76,
          "q": "Phương pháp nào được sử dụng để tách DNA dựa trên điện tích và kích thước của phân tử?",
          "o": [
            "Tái tổ hợp DNA",
            "Khuếch đại PCR",
            "Sắc ký cột",
            "Điện di trên gel"
          ],
          "a": 3,
          "exp": "Điện di lợi dụng điện tích âm của ADN để kéo các đoạn ADN di chuyển qua lưới gel và phân tách theo kích thước."
        },
        {
          "n": 77,
          "q": "Loại gel nào thường được sử dụng phổ biến nhất trong điện di phân tách DNA đoạn lớn?",
          "o": [
            "Agarose gel",
            "DNA gel",
            "Gelatin gel",
            "Collagen gel"
          ],
          "a": 0,
          "exp": "Gel agarose (thường tách 70–10.000 bp) là loại gel phổ biến nhất trong điện di ADN phòng thí nghiệm."
        },
        {
          "n": 78,
          "q": "Ở mô hình Lac - operon, chất nào đóng vai trò là chất cảm ứng:",
          "o": [
            "CAP",
            "cAMP",
            "Allolactose",
            "Tryptophan"
          ],
          "a": 2,
          "exp": "Allolactose gắn vào repressor lacI làm đổi cấu hình khiến nó tách khỏi operator, bật phiên mã lac operon."
        },
        {
          "n": 79,
          "q": "Nguồn gốc của protein ức chế (repressor) là:",
          "o": [
            "Đồng phân của chất đồng ức chế",
            "Sản phẩm của gen cấu trúc",
            "Sản phẩm của gen điều hòa",
            "Đồng phân của chất cảm ứng"
          ],
          "a": 2,
          "exp": "Gen điều hòa (như lacI) phiên mã và dịch mã tạo ra protein ức chế kiểm soát hoạt động của operon."
        },
        {
          "n": 80,
          "q": "Giải mã (dịch mã) KHÔNG liên quan trực tiếp đến thành phần nào sau đây?",
          "o": [
            "mRNA",
            "DNA",
            "tRNA",
            "Ribosome"
          ],
          "a": 1,
          "exp": "Giải mã diễn ra tại ribosome sử dụng khuôn mRNA và tRNA mang acid amin; DNA chỉ làm khuôn trực tiếp cho phiên mã."
        },
        {
          "n": 81,
          "q": "Tế bào chân hạch (Eukaryotic) có đặc điểm chung gì?",
          "o": [
            "Hệ thống gene không có màng bảo vệ",
            "Chất nhân không có màng nhân bao quanh",
            "Có màng tế bào và màng nhân hoàn chỉnh",
            "Không có vật chất di truyền"
          ],
          "a": 2,
          "exp": "Đặc trưng nhận diện cốt lõi của tế bào chân hạch là có màng nhân bao bọc vật chất di truyền cùng các bào quan có màng."
        },
        {
          "n": 82,
          "q": "Enzyme nào tổng hợp chuỗi ADN mới trong quá trình sao chép DNA?",
          "o": [
            "DNA polymerase",
            "RNA polymerase",
            "DNA ligase",
            "Topoisomerase"
          ],
          "a": 0,
          "exp": "DNA polymerase đọc mạch khuôn 3' → 5' và lắp ghép các dNTP tạo mạch ADN mới theo chiều 5' → 3'."
        },
        {
          "n": 83,
          "q": "Điểm bắt đầu sao chép ADN được gọi là:",
          "o": [
            "Điểm kết thúc sao chép",
            "Ngã ba sao chép (replication fork)",
            "Vùng ORI (origin of replication)",
            "Đoạn Okazaki"
          ],
          "a": 2,
          "exp": "Vùng ORI (origin of replication) là trình tự đặc hiệu nơi phức hợp khởi đầu bám vào mở xoắn bắt đầu sao chép."
        },
        {
          "n": 84,
          "q": "Trong một gel điện di, dải DNA nào di chuyển xa hơn từ điểm xuất phát?",
          "o": [
            "Dải nhỏ (đoạn ADN ngắn)",
            "Dải lớn (đoạn ADN dài)",
            "Cả dải nhỏ và lớn đi như nhau",
            "Không thể xác định theo kích thước"
          ],
          "a": 0,
          "exp": "Đoạn ADN có kích thước càng nhỏ thì lực cản của lưới gel càng ít nên chạy càng nhanh và xa giếng nạp hơn."
        },
        {
          "n": 85,
          "q": "Để quan sát kết quả của điện di DNA dưới tia UV, thường nhuộm DNA bằng chất nào?",
          "o": [
            "Ethidium bromide",
            "Dung dịch Lugol",
            "Acetocarmin",
            "Bromophenol blue"
          ],
          "a": 0,
          "exp": "Ethidium bromide xen kẽ vào giữa các cặp base của ADN và phát huỳnh quang sáng rõ dưới ánh sáng tử ngoại (UV)."
        }
      ]
    }
  ],
  "mockExams": [
    {
      "id": "tc_exam_1",
      "num": 1,
      "title": "Đề thi mẫu 1 (39 câu chuẩn form)",
      "questionCount": 39,
      "items": [
        {
          "n": 1,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 2,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 3,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 4,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 5,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 6,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 7,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 8,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 9,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 10,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 11,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 12,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 13,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 14,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 15,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 16,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 17,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 18,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 19,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 20,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 21,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 22,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 23,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 24,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 25,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 26,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 27,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 28,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 29,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 30,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 31,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 32,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 33,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 34,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 35,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 36,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 37,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 38,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 39,
          "p": [
            3,
            2,
            1,
            0
          ]
        }
      ]
    },
    {
      "id": "tc_exam_2",
      "num": 2,
      "title": "Đề thi mẫu 2 (46 câu trọng tâm Cuối kỳ)",
      "questionCount": 46,
      "items": [
        {
          "n": 40,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 41,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 42,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 43,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 44,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 45,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 46,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 47,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 48,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 49,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 50,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 51,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 52,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 53,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 54,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 55,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 56,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 57,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 58,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 59,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 60,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 61,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 62,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 63,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 64,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 65,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 66,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 67,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 68,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 69,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 70,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 71,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 72,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 73,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 74,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 75,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 76,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 77,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 78,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 79,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 80,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 81,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 82,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 83,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 84,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 85,
          "p": [
            2,
            1,
            0,
            3
          ]
        }
      ]
    },
    {
      "id": "tc_mix_1",
      "num": 3,
      "title": "Đề thực chiến trộn số 1 (50 câu)",
      "questionCount": 50,
      "items": [
        {
          "n": 68,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 30,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 73,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 3,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 46,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 65,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 12,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 7,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 14,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 16,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 85,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 59,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 21,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 81,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 64,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 54,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 75,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 62,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 38,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 80,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 69,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 50,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 15,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 83,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 22,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 39,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 37,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 58,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 13,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 32,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 4,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 61,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 84,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 25,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 78,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 29,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 47,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 41,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 79,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 36,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 49,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 44,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 26,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 24,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 53,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 6,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 43,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 77,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 45,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 35,
          "p": [
            2,
            3,
            1,
            0
          ]
        }
      ]
    },
    {
      "id": "tc_mix_2",
      "num": 4,
      "title": "Đề thực chiến trộn số 2 (50 câu)",
      "questionCount": 50,
      "items": [
        {
          "n": 78,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 76,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 60,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 13,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 84,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 65,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 15,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 30,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 7,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 53,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 54,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 20,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 8,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 2,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 57,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 1,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 83,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 64,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 24,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 61,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 75,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 85,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 26,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 79,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 81,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 80,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 42,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 69,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 35,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 9,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 41,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 36,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 43,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 19,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 34,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 52,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 66,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 58,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 17,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 51,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 32,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 33,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 44,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 27,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 28,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 68,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 48,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 16,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 82,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 23,
          "p": [
            3,
            2,
            0,
            1
          ]
        }
      ]
    },
    {
      "id": "tc_mix_3",
      "num": 5,
      "title": "Đề thực chiến trộn số 3 (50 câu)",
      "questionCount": 50,
      "items": [
        {
          "n": 45,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 14,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 28,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 79,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 64,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 65,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 51,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 34,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 71,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 37,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 23,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 8,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 58,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 85,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 60,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 25,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 73,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 42,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 81,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 20,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 72,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 16,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 29,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 66,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 27,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 47,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 49,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 52,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 74,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 35,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 84,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 36,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 1,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 83,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 68,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 62,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 31,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 32,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 54,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 46,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 41,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 80,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 18,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 9,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 50,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 43,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 38,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 13,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 78,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 26,
          "p": [
            1,
            0,
            3,
            2
          ]
        }
      ]
    },
    {
      "id": "tc_mix_4",
      "num": 6,
      "title": "Đề thực chiến trộn số 4 (50 câu)",
      "questionCount": 50,
      "items": [
        {
          "n": 85,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 60,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 10,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 3,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 17,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 51,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 52,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 47,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 23,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 56,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 40,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 49,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 82,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 12,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 43,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 78,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 81,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 48,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 21,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 84,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 14,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 11,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 20,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 69,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 54,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 58,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 57,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 22,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 32,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 5,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 6,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 71,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 15,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 26,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 39,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 13,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 44,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 75,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 36,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 30,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 28,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 53,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 79,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 33,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 70,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 73,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 65,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 19,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 4,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 74,
          "p": [
            0,
            1,
            2,
            3
          ]
        }
      ]
    },
    {
      "id": "tc_mix_5",
      "num": 7,
      "title": "Đề thực chiến trộn số 5 (50 câu)",
      "questionCount": 50,
      "items": [
        {
          "n": 85,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 39,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 80,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 14,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 2,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 18,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 6,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 36,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 52,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 33,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 54,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 31,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 37,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 73,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 47,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 63,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 46,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 40,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 49,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 16,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 64,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 51,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 12,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 77,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 5,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 66,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 68,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 3,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 19,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 28,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 67,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 72,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 74,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 53,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 71,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 58,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 70,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 4,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 24,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 42,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 9,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 60,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 69,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 76,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 23,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 48,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 29,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 11,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 10,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 57,
          "p": [
            2,
            1,
            3,
            0
          ]
        }
      ]
    },
    {
      "id": "tc_mix_6",
      "num": 8,
      "title": "Đề thực chiến trộn số 6 (50 câu)",
      "questionCount": 50,
      "items": [
        {
          "n": 42,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 56,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 79,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 70,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 67,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 45,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 1,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 54,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 38,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 73,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 15,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 21,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 23,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 5,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 47,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 68,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 39,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 11,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 80,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 83,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 34,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 82,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 2,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 12,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 3,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 29,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 4,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 40,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 53,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 9,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 28,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 57,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 35,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 16,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 58,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 74,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 64,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 19,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 48,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 7,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 69,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 61,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 72,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 26,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 32,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 85,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 31,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 60,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 77,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 17,
          "p": [
            0,
            2,
            1,
            3
          ]
        }
      ]
    },
    {
      "id": "tc_mix_7",
      "num": 9,
      "title": "Đề thực chiến trộn số 7 (50 câu)",
      "questionCount": 50,
      "items": [
        {
          "n": 71,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 65,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 62,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 83,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 73,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 70,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 56,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 16,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 6,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 54,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 50,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 31,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 23,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 57,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 4,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 17,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 15,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 48,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 39,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 78,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 36,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 58,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 41,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 35,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 45,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 25,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 72,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 82,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 20,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 38,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 14,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 42,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 43,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 32,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 40,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 75,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 64,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 85,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 2,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 46,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 13,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 74,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 49,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 29,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 8,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 47,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 10,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 19,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 18,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 34,
          "p": [
            3,
            1,
            0,
            2
          ]
        }
      ]
    },
    {
      "id": "tc_mix_8",
      "num": 10,
      "title": "Đề thực chiến trộn số 8 (50 câu)",
      "questionCount": 50,
      "items": [
        {
          "n": 60,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 51,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 43,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 75,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 70,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 48,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 80,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 62,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 71,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 50,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 24,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 38,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 34,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 32,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 35,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 46,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 81,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 56,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 40,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 18,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 85,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 78,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 57,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 49,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 74,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 73,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 84,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 14,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 8,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 39,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 11,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 64,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 76,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 4,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 23,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 36,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 15,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 20,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 83,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 77,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 63,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 72,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 68,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 1,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 17,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 12,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 67,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 31,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 2,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 82,
          "p": [
            0,
            3,
            1,
            2
          ]
        }
      ]
    }
  ]
};

  if (!window.COURSES_DATA) window.COURSES_DATA = [];
  window.COURSES_DATA.push(COURSE_THUC_CHIEN);
  window.SUBJECTS_DATA = window.COURSES_DATA;
})();
