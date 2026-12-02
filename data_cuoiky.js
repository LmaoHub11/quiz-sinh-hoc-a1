// ============================================================================
// MÔN HỌC: SINH HỌC ĐẠI CƯƠNG A1 (CUỐI KỲ) — 250 CÂU HỎI & 25 ĐỀ THI THỬ
// Đã cân bằng độ dài 4 đáp án A/B/C/D (~25% dài nhất, tỷ lệ ~1.00x)
// ============================================================================
(function () {
  const COURSE_CUOI_KY = {
  "id": "sinh-hoc-a1-cuoi-ky",
  "title": "Sinh học đại cương A1 (Cuối kỳ)",
  "description": "Ngân hàng 250 câu hỏi trắc nghiệm cuối kỳ (Chương 6, 8, 9, 10, 11) — 2 chế độ: Ôn tập tổng hợp & 25 Đề thi thử 50 câu",
  "icon": "genetics",
  "color": "#9b72cb",
  "hasDualModes": true,
  "chapters": [
    {
      "id": "ck_c6",
      "title": "Chương 6: Nhiễm sắc thể và sự phân bào",
      "short": "Chương 6",
      "questions": [
        {
          "n": 1,
          "q": "Nhiễm sắc thể (NST) được cấu tạo chủ yếu từ thành phần nào?",
          "o": [
            "ADN và protein",
            "ARN và lipid",
            "Protein và gluxit",
            "ADN và phospholipid"
          ],
          "a": 0,
          "exp": "NST gồm chủ yếu ADN và protein, giúp đóng gói, bảo vệ và phân phối vật chất di truyền."
        },
        {
          "n": 2,
          "q": "Chức năng chính của NST trong tế bào là gì?",
          "o": [
            "Tổng hợp ATP cung cấp năng lượng cho các hoạt động tế bào",
            "Đóng gói, bảo vệ và phân phối vật chất di truyền khi phân bào",
            "Vận chuyển chủ động các ion và phân tử qua màng sinh chất",
            "Phân giải protein hư hỏng và tái sử dụng các amino acid"
          ],
          "a": 1,
          "exp": "NST giúp đóng gói gọn phân tử ADN dài và phân chia đồng đều cho các tế bào con."
        },
        {
          "n": 3,
          "q": "Đặc điểm của NST chính ở đa số sinh vật nhân sơ là gì?",
          "o": [
            "Nhiều phân tử ADN mạch thẳng nằm trong nhân có màng bao",
            "Một phân tử ADN dạng vòng nằm ở vùng nhân không có màng bao",
            "Một phân tử ADN mạch đơn liên kết với protein histone",
            "Nhiều đoạn ADN dạng vòng nằm trong chất nền ty thể"
          ],
          "a": 1,
          "exp": "Sinh vật nhân sơ thường có một ADN NST dạng vòng cuộn gấp trong vùng nhân không màng bao."
        },
        {
          "n": 4,
          "q": "Phân tử ADN nhỏ, thường dạng vòng, tồn tại độc lập với NST chính ở vi khuẩn gọi là gì?",
          "o": [
            "Chromatin",
            "Plasmid",
            "Chromatid",
            "Nucleosome"
          ],
          "a": 1,
          "exp": "Plasmid là ADN vòng nhỏ ngoài NST chính ở vi khuẩn, có khả năng tự nhân đôi độc lập."
        },
        {
          "n": 5,
          "q": "Chất nhiễm sắc (chromatin) ở sinh vật nhân thực là gì?",
          "o": [
            "Phân tử ADN trần không gắn protein tồn tại tự do trong tế bào chất",
            "Phức hợp ADN và protein ít co đặc trong nhân tế bào chưa phân chia",
            "Hệ thống sợi vi ống tạo nên thoi phân bào kéo NST về hai cực tế bào",
            "Vùng trình tự lặp lại tại tâm động giúp gắn kết hai chromatid chị em"
          ],
          "a": 1,
          "exp": "Ở kỳ trung gian, ADN kết hợp protein tạo sợi chromatin mảnh; khi phân bào mới co đặc thành NST."
        },
        {
          "n": 6,
          "q": "Hai đơn vị cấu trúc giống hệt nhau của một NST đã nhân đôi, gắn nhau tại tâm động được gọi là gì?",
          "o": [
            "Hai NST tương đồng kép",
            "Hai chromatid chị em",
            "Hai phân tử plasmid",
            "Hai đơn vị nucleosome"
          ],
          "a": 1,
          "exp": "Sau khi nhân đôi ADN, NST kép gồm hai chromatid chị em dính nhau ở vùng tâm động."
        },
        {
          "n": 7,
          "q": "Vai trò của vùng tâm động (centromere) trên NST là gì?",
          "o": [
            "Khởi đầu phiên mã các gen cấu trúc ở kỳ trung gian",
            "Gắn kết hai chromatid chị em và lắp ráp kinetochore bám thoi",
            "Tổng hợp rARN và lắp ráp các tiểu phần ribosome",
            "Bảo vệ đầu mút ADN khỏi bị ngắn dần sau phân bào"
          ],
          "a": 1,
          "exp": "Tâm động gắn kết hai chromatid chị em và là nơi lắp ráp kinetochore bám vào vi ống thoi phân bào."
        },
        {
          "n": 8,
          "q": "Trình tự đúng của quá trình phân đôi (binary fission) ở vi khuẩn E. coli là gì?",
          "o": [
            "Tạo vách ngăn ở giữa → Tách hai tế bào con → Sao chép ADN → Kéo dài tế bào",
            "Sao chép ADN → Kéo dài tế bào phân bố ADN → Tạo vách ngăn → Tách 2 tế bào",
            "Đóng xoắn NST → Phân rã màng nhân → Lắp thoi phân bào → Tách 2 tế bào con",
            "Tiếp hợp cặp NST → Trao đổi chéo đoạn ADN → Phân ly về cực → Tạo vách ngăn"
          ],
          "a": 1,
          "exp": "Vi khuẩn nhân đôi ADN vòng, kéo dài tế bào để tách hai bản sao rồi tạo vách ngăn ở giữa."
        },
        {
          "n": 9,
          "q": "Nhận định nào đúng về quá trình phân đôi ở vi khuẩn?",
          "o": [
            "Là dạng nguyên phân điển hình có sự tham gia của thoi vô sắc",
            "Là hình thức sinh sản hữu tính tạo ra các giao tử mang tổ hợp mới",
            "Không phải nguyên phân nhưng vẫn sao chép và chia đều ADN cho 2 tế bào",
            "Gồm hai lần phân bào liên tiếp tạo ra 4 tế bào con đơn bội"
          ],
          "a": 2,
          "exp": "Vi khuẩn không có bộ máy nguyên phân kiểu nhân thực; phân đôi là sinh sản vô tính tạo 2 tế bào giống mẹ."
        },
        {
          "n": 10,
          "q": "Hình thái đặc trưng của NST nhân thực được quan sát rõ nhất ở kỳ nào?",
          "o": [
            "Kỳ trung gian",
            "Kỳ trước",
            "Kỳ giữa",
            "Kỳ cuối"
          ],
          "a": 2,
          "exp": "Ở kỳ giữa, NST co đặc cực đại và xếp trên mặt phẳng xích đạo nên dễ quan sát và lập karyotype."
        },
        {
          "n": 11,
          "q": "Bộ NST được sắp xếp theo từng cặp dựa trên đặc điểm hình thái gọi là gì?",
          "o": [
            "Genotype",
            "Karyotype",
            "Phenotype",
            "Operon"
          ],
          "a": 1,
          "exp": "Karyotype (nhiễm sắc thể đồ) là cách sắp xếp các cặp NST theo kích thước và vị trí tâm động."
        },
        {
          "n": 12,
          "q": "Tâm động chia NST thành hai cánh được quy ước ký hiệu là gì?",
          "o": [
            "Cánh ngắn p và cánh dài q",
            "Cánh ngắn a và cánh dài b",
            "Đầu 5′ ngắn và đầu 3′ dài",
            "Cánh trái L và cánh phải R"
          ],
          "a": 0,
          "exp": "Theo quy ước di truyền học tế bào, p là cánh ngắn và q là cánh dài của NST."
        },
        {
          "n": 13,
          "q": "NST có tâm động nằm ngay vị trí trung tâm, chia NST thành hai cánh bằng nhau thuộc loại nào?",
          "o": [
            "Tâm giữa (metacentric)",
            "Tâm lệch (submetacentric)",
            "Tâm gần đầu (acrocentric)",
            "Tâm đầu (telocentric)"
          ],
          "a": 0,
          "exp": "NST tâm giữa (metacentric) có tâm động ở giữa tạo hai cánh có chiều dài tương đương."
        },
        {
          "n": 14,
          "q": "NST có tâm động nằm rất gần một đầu mút, tạo một cánh cực ngắn và một cánh rất dài thuộc loại nào?",
          "o": [
            "Tâm giữa (metacentric)",
            "Tâm lệch (submetacentric)",
            "Tâm gần đầu (acrocentric)",
            "Tâm đầu (telocentric)"
          ],
          "a": 2,
          "exp": "Acrocentric là NST tâm gần đầu; còn telocentric là tâm nằm hẳn ở đầu mút."
        },
        {
          "n": 15,
          "q": "Số lượng NST trong tế bào soma và giao tử bình thường ở người (Homo sapiens) lần lượt là bao nhiêu?",
          "o": [
            "2n = 48 và n = 24",
            "2n = 46 và n = 23",
            "2n = 44 và n = 22",
            "2n = 23 và n = 46"
          ],
          "a": 1,
          "exp": "Tế bào soma người có 46 NST (23 cặp), giao tử (trứng, tinh trùng) có 23 NST."
        },
        {
          "n": 16,
          "q": "Theo bảng số lượng NST trong bài giảng, cặp loài nào sau đây có cùng số NST 2n = 78?",
          "o": [
            "Bò nhà (Bos taurus) và Chuột nhà (Mus musculus)",
            "Chó (Canis familiaris) và Gà (Gallus domesticus)",
            "Ruồi giấm (Drosophila) và Ruồi nhà (Musca domestica)",
            "Lúa gạo (Oryza sativa) và Lúa mì (Triticum aestivum)"
          ],
          "a": 1,
          "exp": "Theo bảng slide, cả chó và gà đều có bộ NST lưỡng bội 2n = 78."
        },
        {
          "n": 17,
          "q": "Bộ NST lưỡng bội (2n) của giun tròn (Ascaris sp.), muỗi (Culex pipiens) và ruồi giấm (Drosophila melanogaster) lần lượt là bao nhiêu?",
          "o": [
            "2, 6 và 8",
            "4, 8 và 12",
            "6, 12 và 16",
            "2, 12 và 24"
          ],
          "a": 0,
          "exp": "Theo slide: giun tròn 2n = 2, muỗi 2n = 6, ruồi giấm 2n = 8, ruồi nhà 2n = 12."
        },
        {
          "n": 18,
          "q": "Bộ NST 2n của cóc (Bufo americanus), ếch (Rana pipiens), mèo (Felis domesticus) và chuột nhà (Mus musculus) lần lượt là bao nhiêu?",
          "o": [
            "22, 26, 38 và 40",
            "12, 24, 36 và 48",
            "20, 30, 40 và 50",
            "14, 16, 24 và 42"
          ],
          "a": 0,
          "exp": "Theo bảng slide: cóc 2n = 22, ếch 2n = 26, mèo 2n = 38, chuột nhà 2n = 40, bò 2n = 60."
        },
        {
          "n": 19,
          "q": "Bộ NST 2n của lúa gạo (Oryza sativa), lúa mì (Triticum aestivum) và dương xỉ Ấn Độ (Ophioglossum reticulatum) lần lượt là bao nhiêu?",
          "o": [
            "24, 42 và 1260",
            "14, 16 và 48",
            "20, 40 và 60",
            "12, 24 và 126"
          ],
          "a": 0,
          "exp": "Theo bảng thực vật: đậu Hà Lan 14, củ hành 16, lúa gạo 24, lúa mì 42, khoai tây 48, dương xỉ Ấn Độ 1260."
        },
        {
          "n": 20,
          "q": "Nhận định nào đúng về mối liên hệ giữa số lượng NST và mức độ tiến hóa của sinh vật?",
          "o": [
            "Số lượng NST càng lớn thì mức độ tiến hóa của loài càng cao",
            "Số lượng NST không phản ánh trực tiếp mức độ tiến hóa của loài",
            "Các loài động vật luôn sở hữu số lượng NST nhiều hơn thực vật",
            "Hai loài sinh vật khác nhau không bao giờ có cùng số NST"
          ],
          "a": 1,
          "exp": "Dương xỉ Ấn Độ có 2n = 1260 nhưng không tiến hóa hơn người (2n = 46)."
        },
        {
          "n": 21,
          "q": "Nguyên tắc đếm số lượng NST trong một tế bào dựa vào cấu trúc nào?",
          "o": [
            "Số lượng đầu mút",
            "Số đơn vị có tâm động",
            "Số lượng nucleosome",
            "Chiều dài phân tử ADN"
          ],
          "a": 1,
          "exp": "Mỗi tâm động ứng với 1 NST (dù ở trạng thái đơn 1 chromatid hay kép 2 chromatid)."
        },
        {
          "n": 22,
          "q": "Tế bào soma người (2n = 46) ngay sau khi kết thúc pha S sẽ có số NST và số chromatid là bao nhiêu?",
          "o": [
            "46 NST đơn, 46 chromatid",
            "46 NST kép, 92 chromatid",
            "92 NST kép, 92 chromatid",
            "23 NST kép, 46 chromatid"
          ],
          "a": 1,
          "exp": "Nhân đôi ADN làm tăng gấp đôi lượng ADN và số chromatid (92), nhưng số tâm động vẫn là 46."
        },
        {
          "n": 23,
          "q": "Ở kỳ sau nguyên phân của tế bào soma người, khi các chromatid chị em tách nhau ra, tế bào tạm thời chứa bao nhiêu NST?",
          "o": [
            "46 NST kép",
            "46 NST đơn",
            "92 NST đơn",
            "23 NST đơn"
          ],
          "a": 2,
          "exp": "Mỗi chromatid sau khi tách khỏi tâm động được tính là một NST đơn độc lập (46 × 2 = 92)."
        },
        {
          "n": 24,
          "q": "Theo bảng thành phần tương đối của chromatin tuyến ức bê (ADN = 100), khối lượng tương đối của protein histone, phi histone và ARN lần lượt là bao nhiêu?",
          "o": [
            "Histone: 114; Phi histone: 33; ARN: 1",
            "Histone: 33; Phi histone: 114; ARN: 10",
            "Histone: 100; Phi histone: 50; ARN: 5",
            "Histone: 200; Phi histone: 10; ARN: 0"
          ],
          "a": 0,
          "exp": "Số liệu slide tuyến ức bê: ADN = 100, Histone = 114, Phi histone = 33, ARN = 1."
        },
        {
          "n": 25,
          "q": "Vai trò của các protein phi histone trong nhiễm sắc thể là gì?",
          "o": [
            "Tạo lõi octamer gồm tám phân tử protein ở trung tâm mỗi nucleosome",
            "Tham gia cấu trúc, điều hòa, tổ chức chromatin và hoạt động của ADN",
            "Thay thế hoàn toàn mạch ADN khi nhiễm sắc thể co đặc cực đại ở kỳ giữa",
            "Vận chuyển các amino acid tự do trong tế bào chất đến ribosome"
          ],
          "a": 1,
          "exp": "Protein phi histone rất đa dạng về chủng loại và vai trò điều hòa/tổ chức hoạt động của ADN."
        },
        {
          "n": 26,
          "q": "Vì sao protein histone có thể liên kết chặt chẽ với phân tử ADN?",
          "o": [
            "Histone tích điện âm mạnh nên tạo liên kết tĩnh điện với ADN tích điện dương",
            "Histone giàu amino acid dương, hút tĩnh điện với khung ADN tích điện âm",
            "Cả histone và phân tử ADN đều trung hòa điện nên liên kết kỵ nước chặt chẽ",
            "Histone hình thành liên kết cộng hóa trị bền vững trực tiếp với các base A, T"
          ],
          "a": 1,
          "exp": "Nhóm phosphate của ADN mang điện âm hút mạnh các gốc amino acid kiềm tích điện dương của histone."
        },
        {
          "n": 27,
          "q": "Lõi của một nucleosome điển hình gồm bao nhiêu phân tử histone?",
          "o": [
            "4 phân tử (1 H2A, 1 H2B, 1 H3, 1 H4)",
            "8 phân tử (2 H2A, 2 H2B, 2 H3, 2 H4)",
            "8 phân tử histone H1 liên kết thành vòng",
            "6 phân tử (2 H1, 2 H2A, 1 H3, 1 H4)"
          ],
          "a": 1,
          "exp": "Lõi octamer của nucleosome gồm 8 phân tử histone: 2 H2A, 2 H2B, 2 H3 và 2 H4."
        },
        {
          "n": 28,
          "q": "Histone H1 nằm ở vị trí nào trong cấu trúc chromatin?",
          "o": [
            "Nằm bên trong lõi octamer tạo khung quấn cho đoạn phân tử ADN",
            "Gắn vào đoạn ADN nối giữa các nucleosome để ổn định cuộn bậc cao",
            "Tập trung tại vùng đầu mút telomere nhằm ngăn chặn mất đoạn ADN",
            "Liên kết trực tiếp với tiểu phần lớn ribosome trong tế bào chất"
          ],
          "a": 1,
          "exp": "Histone H1 không thuộc lõi 8 histone mà liên kết với đoạn ADN nối để cuộn sợi 100 Å thành 300 Å."
        },
        {
          "n": 29,
          "q": "Đường kính của sợi cơ bản và sợi nhiễm sắc (solenoid) theo mô hình đóng gói ADN trong slide lần lượt là bao nhiêu?",
          "o": [
            "100 Å và 300 Å",
            "20 Å và 34 Å",
            "300 Å và 2400 Å",
            "10 Å và 100 Å"
          ],
          "a": 0,
          "exp": "Chuỗi hạt nucleosome tạo sợi cơ bản ~100 Å; cuộn nhờ histone H1 thành sợi solenoid ~300 Å."
        },
        {
          "n": 30,
          "q": "Cấu trúc ống rỗng cuộn bậc cao của chromatin có đường kính khoảng 2400 Å được tổ chức nhờ loại protein nào?",
          "o": [
            "Protein scaffold",
            "Protein SSB",
            "Enzyme helicase",
            "Yếu tố phóng thích RF"
          ],
          "a": 0,
          "exp": "Theo slide, sợi 300 Å tiếp tục cuộn và gắn vào khung protein scaffold tạo ống rỗng ~2400 Å (1 Å = 10⁻¹⁰ m)."
        },
        {
          "n": 31,
          "q": "Kỳ trung gian của chu kỳ tế bào bao gồm các pha nào theo đúng trình tự?",
          "o": [
            "G1 → S → G2",
            "S → G1 → M",
            "G1 → G2 → S",
            "M → G1 → S"
          ],
          "a": 0,
          "exp": "Kỳ trung gian gồm G1 (tăng trưởng), S (nhân đôi ADN) và G2 (chuẩn bị phân bào)."
        },
        {
          "n": 32,
          "q": "Nhận định nào đúng về kỳ trung gian trong chu kỳ tế bào?",
          "o": [
            "Tế bào ở trạng thái nghỉ ngơi hoàn toàn, ngừng mọi hoạt động trao đổi chất",
            "Tế bào tăng trưởng mạnh, tổng hợp RNA, protein và tiến hành nhân đôi ADN",
            "Các nhiễm sắc thể co đặc cực đại và tập trung rõ nhất trên mặt phẳng giữa",
            "Màng nhân phân rã hoàn toàn để thoi phân bào tiếp cận với các nhiễm sắc thể"
          ],
          "a": 1,
          "exp": "Kỳ trung gian không phải kỳ nghỉ; tế bào thực hiện mọi hoạt động sinh tổng hợp và nhân đôi ADN."
        },
        {
          "n": 33,
          "q": "Sự kiện trọng tâm diễn ra tại pha S của kỳ trung gian là gì?",
          "o": [
            "Phân chia tế bào chất thành hai tế bào con có kích thước tương đương",
            "Nhân đôi ADN, chuyển NST từ 1 chromatid sang 2 chromatid chị em",
            "Hình thành đĩa tế bào từ vùng trung tâm lan dần ra thành tế bào mới",
            "Tiếp hợp các cặp NST tương đồng và trao đổi chéo giữa các chromatid"
          ],
          "a": 1,
          "exp": "Pha S (Synthesis) tổng hợp bản sao ADN mới, tạo nên các NST kép gồm 2 chromatid chị em."
        },
        {
          "n": 34,
          "q": "Trong nguyên phân, sự kiện nào diễn ra ở kỳ trước (prophase)?",
          "o": [
            "Chromatin co đặc thành NST kép, thoi phân bào hình thành, trung thể về cực",
            "Các chromatid chị em tách nhau tại tâm động và di chuyển về hai cực",
            "Màng nhân tái lập quanh hai bộ NST đơn ở hai cực và thoi phân bào tháo dỡ",
            "Các NST kép co đặc cực đại và xếp thành một hàng trên mặt phẳng xích đạo"
          ],
          "a": 0,
          "exp": "Kỳ trước bắt đầu đóng xoắn NST, hình thành thoi vô sắc và tiến tới phân rã màng nhân."
        },
        {
          "n": 35,
          "q": "Đặc điểm của NST tại kỳ giữa (metaphase) của nguyên phân là gì?",
          "o": [
            "Tháo xoắn hoàn toàn thành sợi chromatin mảnh và nằm phân tán trong nhân",
            "Co đặc cực đại, xếp ở mặt phẳng xích đạo, kinetochore gắn vi ống hai cực",
            "Tiến hành nhân đôi ADN lần thứ hai nhằm tăng gấp đôi số lượng chromatid",
            "Tách đôi tại vùng tâm động và trượt dọc theo thoi phân bào về hai cực"
          ],
          "a": 1,
          "exp": "Tại kỳ giữa, các NST kép tập trung ở mặt phẳng xích đạo và gắn vào thoi phân bào từ hai phía."
        },
        {
          "n": 36,
          "q": "Sự kiện nào xảy ra ở kỳ sau (anaphase) của nguyên phân?",
          "o": [
            "Các cặp NST tương đồng kép tách rời nhau và phân ly độc lập về hai cực tế bào",
            "Chromatid chị em tách tại tâm động thành NST đơn và di chuyển về hai cực",
            "Màng nhân và nhân con hình thành trở lại bao bọc quanh hai bộ NST ở hai cực",
            "Diễn ra sự tiếp hợp và trao đổi chéo các đoạn tương ứng giữa các chromatid"
          ],
          "a": 1,
          "exp": "Tâm động tách đôi giúp các chromatid chị em phân ly đồng đều về hai cực tế bào."
        },
        {
          "n": 37,
          "q": "Diễn biến chính của kỳ cuối (telophase) trong nguyên phân là gì?",
          "o": [
            "NST tới hai cực rồi tháo xoắn, màng nhân tái lập, thoi phân bào tháo dỡ",
            "Trung thể nhân đôi trong tế bào chất và bắt đầu di chuyển về hai cực đối lập",
            "Các NST kép co đặc tối đa và tập trung thành một hàng trên mặt phẳng xích đạo",
            "Sợi chromatin bắt đầu đóng xoắn dày lên và màng nhân dần phân rã thành túi nhỏ"
          ],
          "a": 0,
          "exp": "Kỳ cuối khôi phục cấu trúc nhân tế bào (tái lập màng nhân, tháo xoắn NST) ở hai cực."
        },
        {
          "n": 38,
          "q": "Phân biệt giữa nguyên phân (mitosis) và cytokinesis:",
          "o": [
            "Nguyên phân là phân chia tế bào chất; cytokinesis là phân chia nhân",
            "Nguyên phân là phân chia nhân; cytokinesis là phân chia tế bào chất",
            "Hai thuật ngữ hoàn toàn đồng nghĩa, cùng chỉ quá trình chia đôi tế bào",
            "Cytokinesis chỉ có ở vi khuẩn, còn nguyên phân chỉ có ở sinh vật nhân thực"
          ],
          "a": 1,
          "exp": "Mitosis chia đều vật chất di truyền cho hai nhân con; cytokinesis chia tế bào thành hai tế bào con."
        },
        {
          "n": 39,
          "q": "Cơ chế phân chia tế bào chất (cytokinesis) ở tế bào động vật diễn ra như thế nào?",
          "o": [
            "Các túi màng tập hợp tạo đĩa tế bào lan dần từ vùng trung tâm ra vách ngoài",
            "Vòng co rút actin–myosin tạo rãnh phân cắt thắt sâu dần chia đôi tế bào",
            "Màng nhân tự kéo dài dọc theo trục tế bào rồi cắt đôi khối tế bào chất",
            "Các sợi cellulose kết tụ tạo vách ngăn cứng chia đôi mặt phẳng xích đạo"
          ],
          "a": 1,
          "exp": "Tế bào động vật không có vách cứng nên vòng actin–myosin co thắt tạo rãnh phân cắt từ ngoài vào."
        },
        {
          "n": 40,
          "q": "Cơ chế phân chia tế bào chất ở tế bào thực vật diễn ra bằng cách nào?",
          "o": [
            "Vòng co rút actin–myosin hình thành rãnh phân cắt thắt sâu từ bên ngoài vào",
            "Các túi màng tập hợp ở giữa tạo đĩa tế bào, lan ra ngoài thành vách ngăn mới",
            "Màng sinh chất thắt eo mạnh từ hai bên để tách thành hai tế bào con",
            "Không diễn ra phân chia tế bào chất mà chỉ tạo thành một tế bào đa nhân lớn"
          ],
          "a": 1,
          "exp": "Do có vách cellulose cứng, tế bào thực vật tạo đĩa tế bào từ giữa lan dần ra vách ngoài."
        },
        {
          "n": 41,
          "q": "Bản chất của giảm phân (meiosis) là gì?",
          "o": [
            "Hai lần nhân đôi ADN và hai lần phân chia liên tiếp, giữ nguyên bộ NST 2n",
            "Một lần nhân đôi ADN và hai lần phân chia liên tiếp, giảm NST từ 2n xuống n",
            "Một lần nhân đôi ADN và một lần phân chia duy nhất, giữ nguyên bộ NST 2n",
            "Hai lần phân chia liên tiếp không cần nhân đôi ADN, giảm NST từ 2n xuống n"
          ],
          "a": 1,
          "exp": "Giảm phân gồm 1 pha S duy nhất trước giảm phân I, qua 2 lần phân bào tạo các tế bào đơn bội n."
        },
        {
          "n": 42,
          "q": "Trình tự 5 giai đoạn nhỏ của kỳ trước I (prophase I) trong giảm phân là gì?",
          "o": [
            "Leptotene → Zygotene → Pachytene → Diplotene → Diakinesis",
            "Zygotene → Leptotene → Pachytene → Diakinesis → Diplotene",
            "Pachytene → Zygotene → Leptotene → Diplotene → Diakinesis",
            "Leptotene → Pachytene → Zygotene → Diplotene → Diakinesis"
          ],
          "a": 0,
          "exp": "Thứ tự chuẩn: Leptotene (sợi mảnh) → Zygotene (tiếp hợp) → Pachytene (sợi dày) → Diplotene (tách đôi) → Diakinesis."
        },
        {
          "n": 43,
          "q": "Cấu trúc tứ tử (tetrad) ở kỳ trước I của giảm phân bao gồm thành phần nào?",
          "o": [
            "Bốn NST tương đồng ở trạng thái đơn liên kết dọc nhau",
            "Hai NST tương đồng đã nhân đôi, gồm tổng cộng 4 chromatid",
            "Bốn chromatid chị em thuộc cùng một NST đã nhân đôi hai lần",
            "Bốn tâm động của các NST khác cặp gắn liền nhau thành cụm"
          ],
          "a": 1,
          "exp": "Tứ tử (bivalent/tetrad) hình thành khi cặp NST tương đồng kép tiếp hợp, gồm 4 chromatid."
        },
        {
          "n": 44,
          "q": "Trao đổi chéo (crossing-over) trong giảm phân I diễn ra như thế nào?",
          "o": [
            "Giữa hai chromatid chị em của cùng một NST kép, giữ nguyên tổ hợp gen",
            "Giữa chromatid không chị em của cặp NST tương đồng, tạo tổ hợp gen mới",
            "Giữa các chromatid đơn khi tách tâm động ở kỳ sau II, tạo biến dị mới",
            "Giữa hai NST không tương đồng ở kỳ trung gian, tạo các đoạn gen lặp"
          ],
          "a": 1,
          "exp": "Trao đổi đoạn giữa chromatid không chị em tạo tái tổ hợp alen mới, biểu hiện qua các điểm chiasma."
        },
        {
          "n": 45,
          "q": "Điểm khác biệt cốt lõi của kỳ sau I so với kỳ sau nguyên phân là gì?",
          "o": [
            "Phân ly cặp NST tương đồng về hai cực, chromatid chị em vẫn gắn tại tâm động",
            "Tách đôi tâm động của từng NST kép để kéo các chromatid chị em về hai cực",
            "Diễn ra sự nhân đôi phân tử ADN trước khi kéo NST đơn về hai cực",
            "Không hình thành thoi phân bào mà dùng màng nhân kéo các NST về hai cực"
          ],
          "a": 0,
          "exp": "Giảm phân I là phân chia giảm nhiễm nên phân ly cặp NST tương đồng, giữ nguyên liên kết chromatid chị em."
        },
        {
          "n": 46,
          "q": "Giai đoạn nghỉ ngắn giữa giảm phân I và giảm phân II (interkinesis) có đặc điểm gì?",
          "o": [
            "Xảy ra nhân đôi ADN lần thứ hai",
            "Không xảy ra quá trình nhân đôi ADN",
            "Diễn ra tiếp hợp và trao đổi chéo NST",
            "Tế bào trở lại trạng thái lưỡng bội 2n"
          ],
          "a": 1,
          "exp": "Không có pha S nhân đôi ADN trong interkinesis; tế bào đơn bội n bước thẳng vào giảm phân II."
        },
        {
          "n": 47,
          "q": "Kết quả điển hình của giảm phân từ một tế bào mẹ lưỡng bội (2n) là gì?",
          "o": [
            "2 tế bào con lưỡng bội (2n) có bộ gen giống hệt nhau",
            "4 tế bào con đơn bội (n) có tổ hợp di truyền đa dạng",
            "4 tế bào con lưỡng bội (2n) có bộ gen giống hệt mẹ",
            "2 tế bào con đơn bội (n) có bộ gen giống hệt tế bào mẹ"
          ],
          "a": 1,
          "exp": "Qua hai lần phân bào (giảm nhiễm và đồng nhiễm), 1 tế bào 2n tạo 4 tế bào n."
        },
        {
          "n": 48,
          "q": "Đặc điểm chu kỳ sống của thực vật bậc thấp (ví dụ một số loài tảo trong slide) là gì?",
          "o": [
            "Giai đoạn lưỡng bội chiếm ưu thế; cơ thể lưỡng bội giảm phân tạo giao tử đơn bội",
            "Giai đoạn đơn bội chiếm ưu thế; hợp tử lưỡng bội giảm phân tạo bào tử đơn bội",
            "Không có giai đoạn đơn bội; toàn bộ chu kỳ sống chỉ diễn ra nguyên phân lưỡng bội",
            "Cơ thể trưởng thành đơn bội giảm phân trực tiếp tạo thành tinh trùng và tế bào trứng"
          ],
          "a": 1,
          "exp": "Ở kiểu chu kỳ này, cơ thể trưởng thành đơn bội tạo giao tử bằng nguyên phân; hợp tử 2n giảm phân ngay."
        },
        {
          "n": 49,
          "q": "Sự luân phiên thế hệ ở thực vật trung gian (rêu, dương xỉ) và thực vật bậc cao diễn ra như thế nào?",
          "o": [
            "Thể bào tử 2n giảm phân tạo bào tử n; bào tử nguyên phân thành thể giao tử n",
            "Thể giao tử 2n giảm phân tạo bào tử n; bào tử thụ tinh trực tiếp thành hợp tử",
            "Chỉ có thế hệ thể giao tử n tồn tại độc lập, hoàn toàn không có thể bào tử 2n",
            "Hợp tử 2n nguyên phân phát triển trực tiếp thành thể giao tử n không qua bào tử"
          ],
          "a": 0,
          "exp": "Ở thực vật có luân phiên thế hệ, giảm phân tạo bào tử đơn bội chứ không tạo trực tiếp giao tử."
        },
        {
          "n": 50,
          "q": "So sánh sự sinh tinh (spermatogenesis) và sinh trứng (oogenesis) ở động vật:",
          "o": [
            "Sinh tinh chia đều tạo 4 tinh trùng n; sinh trứng chia không đều tạo 1 trứng lớn và các thể cực",
            "Cả sinh tinh và sinh trứng đều chia tế bào chất đồng đều tạo ra 4 giao tử có kích thước bằng nhau",
            "Sinh tinh trải qua hai lần giảm phân tạo 4 tinh trùng; sinh trứng chỉ trải qua nguyên phân tạo trứng",
            "Sinh tinh chia không đều tạo 1 tinh trùng lớn và 3 thể cực; sinh trứng chia đều tạo 4 tế bào trứng"
          ],
          "a": 0,
          "exp": "Sinh trứng dồn tế bào chất cho 1 tế bào trứng duy nhất để dự trữ dinh dưỡng cho phôi, loại bỏ các thể cực."
        }
      ]
    },
    {
      "id": "ck_c8",
      "title": "Chương 8: Cơ sở phân tử của sự di truyền",
      "short": "Chương 8",
      "questions": [
        {
          "n": 51,
          "q": "Phân tử vật liệu di truyền của sinh vật lưỡng bội cần đáp ứng yêu cầu nào về số lượng trong giao tử?",
          "o": [
            "Bằng hai lần tế bào soma để tăng dự trữ khi thụ tinh",
            "Bằng một nửa tế bào soma để thụ tinh khôi phục bộ 2n",
            "Bằng không cho đến khi hợp tử bắt đầu quá trình nguyên phân",
            "Bằng nguyên vẹn tế bào soma ở mọi giai đoạn phát triển"
          ],
          "a": 1,
          "exp": "Giao tử mang một nửa vật liệu di truyền của tế bào soma để hợp tử khôi phục bộ lưỡng bội 2n."
        },
        {
          "n": 52,
          "q": "Vì sao vật liệu di truyền vừa cần tính ổn định vừa cần khả năng biến đổi (đột biến)?",
          "o": [
            "Ổn định để truyền tin chính xác; biến đổi để tạo nguồn biến dị",
            "Ổn định để chặn sao chép thừa; biến đổi để đẩy nhanh quá trình phân hủy",
            "Ổn định để giảm tiêu hao ATP; biến đổi để tăng tốc độ dịch mã protein",
            "Ổn định để giữ kích thước nhân; biến đổi để mở rộng màng tế bào"
          ],
          "a": 0,
          "exp": "Tính ổn định duy trì đặc trưng loài, còn đột biến cung cấp nguyên liệu cho tiến hóa và thích nghi."
        },
        {
          "n": 53,
          "q": "Nhà khoa học nào mô tả chất \"nuclein\" trong nhân tế bào vào năm 1869 và ai phát triển phương pháp nhuộm nuclein năm 1914?",
          "o": [
            "Miescher (1869) và Feulgen (1914)",
            "Griffith (1869) và Avery (1914)",
            "Watson (1869) và Crick (1914)",
            "Hershey (1869) và Chase (1914)"
          ],
          "a": 0,
          "exp": "Năm 1869 Miescher phát hiện nuclein trong nhân; năm 1914 Feulgen tìm ra thuốc nhuộm nhận diện ADN."
        },
        {
          "n": 54,
          "q": "Đối tượng nghiên cứu trong thí nghiệm biến nạp của Frederick Griffith (1928) là loài vi khuẩn nào?",
          "o": [
            "Escherichia coli (vi khuẩn đường ruột)",
            "Streptococcus pneumoniae (phế cầu khuẩn)",
            "Thermus aquaticus (vi khuẩn ưa nhiệt)",
            "Bacillus thuringiensis (trực khuẩn đất)"
          ],
          "a": 1,
          "exp": "Griffith sử dụng hai chủng S (khuẩn lạc trơn, có vỏ polysaccharide) và R (nhăn, không vỏ) của phế cầu khuẩn."
        },
        {
          "n": 55,
          "q": "Trong thí nghiệm của Griffith (1928), vì sao tiêm chủng S đã bị giết bằng nhiệt vào chuột thì chuột vẫn sống, nhưng trộn S chết với R sống thì chuột chết?",
          "o": [
            "Vi khuẩn S chết tự phục hồi hoạt tính nhờ nhiệt độ ổn định của chuột",
            "Yếu tố di truyền từ S chết biến nạp R sống thành chủng S gây bệnh",
            "Chủng R sống tự đột biến thành virus gây viêm phổi cấp tính ở chuột",
            "Nhiệt độ cao kích thích vi khuẩn R tổng hợp độc tố phá hủy tế bào"
          ],
          "a": 1,
          "exp": "Hiện tượng biến nạp (transformation) xảy ra khi R tiếp nhận vật liệu di truyền từ S chết và tổng hợp được vỏ gây bệnh."
        },
        {
          "n": 56,
          "q": "Thí nghiệm của Avery, MacLeod và McCarty (1944) đã chứng minh điều gì?",
          "o": [
            "Protein dịch chiết chủng S là tác nhân trực tiếp gây biến nạp",
            "ADN là tác nhân biến nạp vì phá hủy ADN làm mất khả năng này",
            "ARN thông tin là vật liệu di truyền duy nhất của mọi vi khuẩn",
            "Vỏ polysaccharide có khả năng tự nhân đôi độc lập trong tế bào"
          ],
          "a": 1,
          "exp": "Khi phá hủy protein hoặc ARN của dịch chiết chủng S thì biến nạp vẫn xảy ra; chỉ phá hủy ADN mới làm mất biến nạp."
        },
        {
          "n": 57,
          "q": "Trong thí nghiệm Hershey–Chase (1952) trên thực khuẩn thể T2, đồng vị phóng xạ ³²P và ³⁵S được dùng để đánh dấu thành phần nào?",
          "o": [
            "³²P đánh dấu phân tử ADN; ³⁵S đánh dấu lớp vỏ protein",
            "³²P đánh dấu lớp vỏ protein; ³⁵S đánh dấu phân tử ADN",
            "Cả hai đồng vị đều gắn chọn lọc vào lớp vỏ protein của phage",
            "Cả hai đồng vị đều đánh dấu lớp màng tế bào vi khuẩn E. coli"
          ],
          "a": 0,
          "exp": "ADN chứa phospho (không lưu huỳnh), còn protein chứa lưu huỳnh ở một số amino acid (không phospho)."
        },
        {
          "n": 58,
          "q": "Kết quả ly tâm trong thí nghiệm Hershey–Chase (1952) khẳng định kết luận gì?",
          "o": [
            "Vỏ protein mang ³⁵S đi vào vi khuẩn để chỉ đạo tạo phage mới",
            "ADN phage mang ³²P đi vào vi khuẩn để tạo phage mới, vỏ ở bên ngoài",
            "Cả vỏ protein và ADN phage đều xâm nhập hoàn toàn vào tế bào chủ",
            "Phage chỉ bám ngoài màng chứ không đưa vật liệu di truyền vào"
          ],
          "a": 1,
          "exp": "Tín hiệu ³²P tập trung ở phần cặn tế bào vi khuẩn chứng tỏ ADN chính là vật chất di truyền của phage."
        },
        {
          "n": 59,
          "q": "Điểm khác biệt về hệ thống thí nghiệm giữa nhóm Avery–MacLeod–McCarty (1944) và Hershey–Chase (1952) là gì?",
          "o": [
            "Avery chứng minh trên hệ vi khuẩn; Hershey–Chase chứng minh trên thực khuẩn thể",
            "Avery sử dụng thực khuẩn thể T2; Hershey–Chase sử dụng phế cầu khuẩn trên chuột",
            "Avery khảo sát hoạt tính của protein; Hershey–Chase khảo sát vai trò của phân tử ARN",
            "Cả hai nhóm đều dùng phương pháp nhiễu xạ tia X trên tinh thể axit nucleic"
          ],
          "a": 0,
          "exp": "Hai thí nghiệm bổ sung bằng chứng độc lập trên hai hệ đối tượng khác nhau (vi khuẩn và phage)."
        },
        {
          "n": 60,
          "q": "Đơn phân nucleotide của ADN gồm ba thành phần nào?",
          "o": [
            "Nhóm phosphate, đường deoxyribose và một base nitơ (A, T, G, C)",
            "Nhóm phosphate, đường ribose 5 carbon và một base nitơ (A, U, G, C)",
            "Đường glucose 6 carbon, chuỗi acid béo và một nhóm base nitơ tự do",
            "Nhóm amin đầu mạch, nhóm carboxyl cuối mạch và một gốc R biến đổi"
          ],
          "a": 0,
          "exp": "Nucleotide ADN gồm phosphate, đường pentose deoxyribose và 1 trong 4 base A, T, G, C."
        },
        {
          "n": 61,
          "q": "Đường deoxyribose trong ADN khác với đường ribose trong ARN ở điểm nào?",
          "o": [
            "Có cấu trúc vòng 6 nguyên tử carbon thay vì 5 carbon",
            "Thiếu một nguyên tử oxy tại vị trí carbon số 2′",
            "Gắn thêm một nhóm phosphate cố định tại vị trí 3′",
            "Không thể tạo liên kết cộng hóa trị với base nitơ"
          ],
          "a": 1,
          "exp": "Deoxyribose là đường 5 carbon bị mất oxy ở vị trí 2′ so với ribose."
        },
        {
          "n": 62,
          "q": "Phân biệt giữa nucleoside và nucleotide:",
          "o": [
            "Nucleoside gồm đường và base; nucleotide gồm nucleoside và phosphate",
            "Nucleoside gồm phosphate và base; nucleotide gồm đường pentose và base",
            "Nucleoside chỉ tồn tại trong ADN; nucleotide chỉ tồn tại trong phân tử ARN",
            "Hai thuật ngữ hoàn toàn đồng nghĩa và chỉ khác nhau theo quy ước gọi tên"
          ],
          "a": 0,
          "exp": "Gắn thêm nhóm phosphate vào nucleoside sẽ tạo thành nucleotide (dNTP là nguyên liệu tổng hợp ADN)."
        },
        {
          "n": 63,
          "q": "Các nucleotide tự do được sử dụng làm nguyên liệu trực tiếp trong tổng hợp ADN tồn tại ở dạng nào?",
          "o": [
            "Deoxyribonucleoside triphosphate (dATP, dTTP, dGTP, dCTP)",
            "Deoxyribonucleoside monophosphate (dAMP, dTMP, dGMP, dCMP)",
            "Ribonucleoside triphosphate tự do (ATP, UTP, GTP, CTP)",
            "Các base nitơ tự do tách rời khỏi khung đường phosphate"
          ],
          "a": 0,
          "exp": "Các deoxyribonucleoside triphosphate (dNTP) cung cấp cả đơn phân và năng lượng qua liên kết cao năng phosphate."
        },
        {
          "n": 64,
          "q": "Các nucleotide trên một mạch đơn ADN liên kết với nhau bằng liên kết nào?",
          "o": [
            "Liên kết hydro bền vững hình thành giữa hai nhóm đường kế tiếp",
            "Liên kết phosphodiester nối nhóm 3′-OH với nhóm 5′-phosphate kế tiếp",
            "Liên kết peptide hình thành giữa nhóm amin và nhóm carboxyl kề nhau",
            "Liên kết ion tĩnh điện giữa các gốc base nitơ mang điện trái dấu"
          ],
          "a": 1,
          "exp": "Liên kết phosphodiester nối đầu 3′-OH với nhóm 5′-phosphate tạo nên khung đường–phosphate bền vững."
        },
        {
          "n": 65,
          "q": "Tính phân cực hai đầu của một mạch polynucleotide ADN được xác định như thế nào?",
          "o": [
            "Đầu 5′ có nhóm phosphate tự do và đầu 3′ có nhóm –OH tự do",
            "Đầu 5′ gắn nhóm –OH tự do và đầu 3′ gắn trực tiếp base nitơ",
            "Hai đầu mạch hoàn toàn đối xứng về cấu trúc và nhóm chức hóa học",
            "Đầu tận cùng là nhóm amin (đầu N) và đầu đối diện là carboxyl (đầu C)"
          ],
          "a": 0,
          "exp": "Chiều mạch ADN quy ước theo khung đường–phosphate từ đầu 5′-phosphate đến đầu 3′-OH."
        },
        {
          "n": 66,
          "q": "Trong cấu trúc xoắn kép ADN, khung đường–phosphate và các base nitơ được bố trí ở vị trí nào?",
          "o": [
            "Khung đường–phosphate quay ra ngoài; các base nitơ hướng vào trong",
            "Các base nitơ quay ra phía ngoài; khung đường–phosphate nằm ở lõi trong",
            "Khung đường–phosphate và các base nitơ sắp xếp xen kẽ ngẫu nhiên nhau",
            "Chỉ có khung đường–phosphate tạo chuỗi xoắn còn base gắn ở đầu mạch"
          ],
          "a": 0,
          "exp": "Khung đường–phosphate tích điện âm ưa nước quay ra ngoài, còn các base kỵ nước bắt cặp ở bên trong."
        },
        {
          "n": 67,
          "q": "Watson và Crick (1953) xây dựng mô hình xoắn kép ADN dựa trên những nguồn dữ liệu khoa học quan trọng nào?",
          "o": [
            "Quy tắc hóa học Chargaff và dữ liệu nhiễu xạ tia X của Franklin",
            "Thí nghiệm biến nạp phế cầu khuẩn trên chuột của Frederick Griffith",
            "Dữ liệu giải trình tự hoàn chỉnh toàn bộ bộ gen người và vi khuẩn",
            "Hình ảnh quan sát trực tiếp cấu trúc chuỗi đơn qua kính hiển vi quét"
          ],
          "a": 0,
          "exp": "Ảnh nhiễu xạ tia X của Rosalind Franklin kết hợp quy tắc A=T, G=C của Chargaff là chìa khóa giải mã cấu trúc ADN."
        },
        {
          "n": 68,
          "q": "Nhóm base purine (cấu trúc hai vòng) và pyrimidine (cấu trúc một vòng) trong ADN lần lượt gồm những base nào?",
          "o": [
            "Purine: A, G; Pyrimidine: C, T",
            "Purine: A, T; Pyrimidine: G, C",
            "Purine: C, T; Pyrimidine: A, G",
            "Purine: A, U; Pyrimidine: G, C"
          ],
          "a": 0,
          "exp": "Adenine (A) và Guanine (G) là purine hai vòng; Cytosine (C) và Thymine (T) là pyrimidine một vòng."
        },
        {
          "n": 69,
          "q": "Theo quy tắc Chargaff trong phân tử ADN mạch kép, biểu thức nào sau đây luôn đúng?",
          "o": [
            "A = G, T = C và tổng (A + T) luôn bằng tổng (G + C)",
            "A = T, G = C và tổng (A + G) luôn bằng tổng (T + C)",
            "A + T = G + C cố định giống nhau ở mọi loài sinh vật",
            "A + C = G + U và số lượng purine luôn gấp đôi pyrimidine"
          ],
          "a": 1,
          "exp": "Do nguyên tắc bắt cặp bổ sung A–T và G–C nên số purine (A+G) luôn bằng số pyrimidine (T+C)."
        },
        {
          "n": 70,
          "q": "Số lượng liên kết hydro hình thành giữa các cặp base bổ sung trong ADN mạch kép là bao nhiêu?",
          "o": [
            "A–T có 2 liên kết hydro; G–C có 3 liên kết hydro",
            "A–T có 3 liên kết hydro; G–C có 2 liên kết hydro",
            "Cả hai cặp A–T và G–C đều nối bằng 2 liên kết hydro",
            "Cả hai cặp A–T và G–C đều nối bằng 3 liên kết hydro"
          ],
          "a": 0,
          "exp": "Cặp A–T nối bằng 2 liên kết hydro, cặp G–C bền vững hơn nhờ 3 liên kết hydro."
        },
        {
          "n": 71,
          "q": "Các thông số chuẩn của mô hình xoắn kép ADN dạng B (Watson & Crick, 1953) là gì?",
          "o": [
            "Đường kính 2 nm; mỗi cặp base cách 0,34 nm; một vòng xoắn dài 3,4 nm",
            "Đường kính 3,4 nm; cặp base cách 2 nm; một vòng xoắn dài 0,34 nm",
            "Đường kính 2 nm; mỗi cặp base cách 2 nm; một vòng xoắn dài 20 nm",
            "Xoắn trái, đường kính 3,4 nm và hai mạch chạy song song cùng chiều"
          ],
          "a": 0,
          "exp": "ADN B xoắn phải, đối song song, đường kính ~2 nm, mỗi cặp base cách nhau 0,34 nm, 10 cặp base/vòng = 3,4 nm."
        },
        {
          "n": 72,
          "q": "Vai trò của rãnh lớn (major groove) và rãnh nhỏ (minor groove) trên phân tử ADN xoắn kép là gì?",
          "o": [
            "Là vị trí protein điều hòa và enzyme nhận diện trình tự đặc hiệu",
            "Là vị trí ribosome gắn trực tiếp vào ADN để tiến hành dịch mã",
            "Là vị trí yếu dễ xảy ra đứt gãy tự nhiên khi tế bào bước vào phân bào",
            "Là đặc điểm chỉ xuất hiện tạm thời ở phân tử ARN mạch đơn gấp cuộn"
          ],
          "a": 0,
          "exp": "Rãnh lớn và rãnh nhỏ để lộ các nhóm hóa học của cặp base giúp protein nhận diện trình tự gen."
        },
        {
          "n": 73,
          "q": "Cho mạch đơn ADN có trình tự 5′-TATTCCGA-3′. Trình tự mạch bổ sung viết theo chiều 5′→3′ là gì?",
          "o": [
            "5′-ATAAGGCT-3′",
            "5′-TCGGAATA-3′",
            "5′-AGCCTTAT-3′",
            "5′-UCGGAAUA-3′"
          ],
          "a": 1,
          "exp": "Mạch đối song song là 3′-ATAAGGCT-5′; đảo ngược để viết theo chiều 5′→3′ được 5′-TCGGAATA-3′."
        },
        {
          "n": 74,
          "q": "Ba mô hình sao chép ADN từng được đề xuất trước thí nghiệm Meselson–Stahl gồm những mô hình nào?",
          "o": [
            "Bảo tồn, bán bảo tồn và phân tán",
            "Cảm ứng, ức chế và điều hòa dương",
            "Đơn bội, lưỡng bội và đa bội hóa",
            "Mở đầu, kéo dài và kết thúc mạch"
          ],
          "a": 0,
          "exp": "Ba giả thuyết từng đặt ra là sao chép bảo tồn, bán bảo tồn và phân tán."
        },
        {
          "n": 75,
          "q": "Trong thí nghiệm Meselson–Stahl (1958), kết quả ly tâm sau 1 vòng và 2 vòng sao chép khi chuyển vi khuẩn từ môi trường ¹⁵N sang ¹⁴N là gì?",
          "o": [
            "Vòng 1: chỉ có băng trung gian; Vòng 2: có băng nhẹ và trung gian",
            "Vòng 1: có hai băng nặng và nhẹ; Vòng 2: chỉ còn một băng nhẹ",
            "Vòng 1 và vòng 2 đều chỉ xuất hiện duy nhất một băng trung gian",
            "Vòng 1: chỉ còn băng nặng; Vòng 2: tách thành băng nặng và nhẹ"
          ],
          "a": 0,
          "exp": "Băng trung gian ở vòng 1 loại mô hình bảo tồn; sự xuất hiện băng nhẹ và trung gian ở vòng 2 chứng minh bán bảo tồn."
        },
        {
          "n": 76,
          "q": "So sánh điểm khởi đầu sao chép (origin of replication) ở tế bào nhân thực và vi khuẩn điển hình:",
          "o": [
            "NST nhân thực có nhiều điểm khởi đầu; vi khuẩn thường chỉ có một điểm",
            "Vi khuẩn có nhiều điểm khởi đầu hơn hẳn so với một NST nhân thực",
            "Tại mỗi điểm khởi đầu, quá trình sao chép chỉ tiến theo một hướng duy nhất",
            "Tế bào nhân thực sao chép từ đầu mút nên không hình thành bóng sao chép"
          ],
          "a": 0,
          "exp": "Từ mỗi điểm khởi đầu, sao chép thường mở rộng theo hai hướng tạo hai chạc sao chép (replication fork)."
        },
        {
          "n": 77,
          "q": "Enzyme nào làm giảm sức căng xoắn phía trước chạc sao chép khi ADN bị tháo xoắn?",
          "o": [
            "ADN helicase",
            "Topoisomerase",
            "ARN primase",
            "ADN ligase"
          ],
          "a": 1,
          "exp": "Topoisomerase cắt, xoay và nối lại mạch ADN để giải tỏa lực căng siêu xoắn."
        },
        {
          "n": 78,
          "q": "Vai trò của enzyme Helicase và protein SSB trong sao chép ADN lần lượt là gì?",
          "o": [
            "Helicase phá liên kết hydro tách mạch; SSB giữ mạch đơn không tái bắt cặp",
            "Helicase nối các đoạn Okazaki lại với nhau; SSB tổng hợp các đoạn mồi RNA",
            "Helicase tổng hợp trực tiếp mạch ADN mới; SSB cắt bỏ đoạn mồi RNA dư thừa",
            "Helicase methyl hóa các base nitơ; SSB cắt nối giải tỏa sức căng siêu xoắn"
          ],
          "a": 0,
          "exp": "Helicase mở khóa chuỗi xoắn kép, còn protein gắn mạch đơn (SSB) giữ hai mạch khuôn tách rời."
        },
        {
          "n": 79,
          "q": "Vì sao sao chép ADN cần có enzyme Primase tổng hợp đoạn mồi RNA?",
          "o": [
            "ADN polymerase không tự khởi đầu mà cần đầu 3′-OH sẵn có",
            "Đoạn mồi RNA cung cấp trực tiếp năng lượng ATP cho phản ứng",
            "Đoạn mồi RNA phá vỡ liên kết hydro để tách rời hai mạch khuôn",
            "Mạch khuôn ADN tại điểm khởi đầu không chứa đủ bốn loại base nitơ"
          ],
          "a": 0,
          "exp": "Primase tạo đoạn mồi RNA ngắn cung cấp nhóm 3′-OH tự do cho ADN polymerase kéo dài."
        },
        {
          "n": 80,
          "q": "Chiều tổng hợp mạch ADN mới của enzyme ADN polymerase là chiều nào?",
          "o": [
            "Luôn tổng hợp theo chiều 5′ → 3′ bằng cách gắn vào đầu 3′-OH",
            "Luôn tổng hợp theo chiều 3′ → 5′ bằng cách gắn vào đầu 5′-P",
            "Tổng hợp linh hoạt đồng thời cả hai chiều 5′→3′ và 3′→5′",
            "Không có chiều cố định mà thay đổi tùy theo mạch sớm hay muộn"
          ],
          "a": 0,
          "exp": "ADN polymerase đọc mạch khuôn 3′→5′ và kéo dài mạch mới theo chiều 5′→3′."
        },
        {
          "n": 81,
          "q": "Nguồn năng lượng trực tiếp để gắn nucleotide mới vào mạch ADN đang kéo dài đến từ đâu?",
          "o": [
            "Giải phóng nhóm pyrophosphate từ chính các phân tử dNTP",
            "Quá trình thủy phân các phức hợp protein histone quanh ADN",
            "Sự phá vỡ các liên kết hydro giữa hai mạch khuôn ban đầu",
            "Năng lượng ánh sáng được enzyme hấp thụ trực tiếp trong nhân"
          ],
          "a": 0,
          "exp": "Các nguyên liệu dNTP mang 3 nhóm phosphate; việc cắt giải phóng pyrophosphate cung cấp năng lượng tạo liên kết phosphodiester."
        },
        {
          "n": 82,
          "q": "Phân biệt mạch sớm (leading strand) và mạch muộn (lagging strand) tại một chạc sao chép:",
          "o": [
            "Mạch sớm tổng hợp liên tục cùng chiều chạc; mạch muộn gián đoạn thành đoạn Okazaki",
            "Mạch sớm cần nhiều đoạn mồi RNA liên tiếp; mạch muộn chỉ cần duy nhất một đoạn mồi",
            "Mạch sớm được tổng hợp theo chiều 3′→5′; mạch muộn được tổng hợp theo chiều 5′→3′",
            "Cả hai mạch đều tổng hợp gián đoạn thành từng đoạn ngắn rồi mới nối lại bằng ligase"
          ],
          "a": 0,
          "exp": "Do hai mạch khuôn đối song song và polymerase chỉ chạy 5′→3′, một mạch kéo dài liên tục còn mạch kia phải tạo từng đoạn Okazaki."
        },
        {
          "n": 83,
          "q": "Ở vi khuẩn E. coli, enzyme nào loại bỏ mồi RNA thay bằng ADN và enzyme nào nối liền các đoạn ADN?",
          "o": [
            "ADN pol I thay mồi RNA bằng ADN; ADN ligase nối các đoạn ADN",
            "ADN pol III cắt bỏ mồi RNA cũ; Helicase nối kín các đoạn mạch mới",
            "Primase trực tiếp thay thế mồi RNA; Topoisomerase nối liền hai đoạn mạch",
            "ADN ligase cắt loại bỏ mồi RNA; ADN pol I hàn gắn liên kết phosphodiester"
          ],
          "a": 0,
          "exp": "ADN pol III tổng hợp chính, ADN pol I thay thế mồi RNA bằng ADN và ADN ligase hàn gắn liên kết phosphodiester."
        },
        {
          "n": 84,
          "q": "Protein nào ở E. coli gắn vào trình tự kết thúc để cản trở helicase khi kết thúc sao chép ADN?",
          "o": [
            "Protein Tus",
            "Protein SSB",
            "Protein CAP",
            "Yếu tố RF1"
          ],
          "a": 0,
          "exp": "Trong E. coli, protein Tus bám vùng kết thúc sao chép và chặn hoạt động tháo xoắn của helicase."
        },
        {
          "n": 85,
          "q": "Trong cơ chế sửa sai bắt cặp (mismatch repair) ở E. coli, hệ thống phân biệt mạch cũ với mạch mới bằng cách nào?",
          "o": [
            "Mạch cũ được methyl hóa tại trình tự GATC, mạch mới chưa methyl hóa",
            "Mạch mới tổng hợp luôn được gắn thêm đuôi poly-A ở đầu tận cùng",
            "Mạch cũ ngắn hơn mạch mới nên dễ phân biệt qua chiều dài chuỗi",
            "Mạch mới luôn chứa base uracil thay cho thymine ở vùng bắt cặp"
          ],
          "a": 0,
          "exp": "Dấu methyl hóa GATC trên mạch khuôn cũ giúp enzyme nhận diện mạch mới tổng hợp để cắt bỏ vị trí bắt cặp sai."
        },
        {
          "n": 86,
          "q": "Trong sửa chữa cắt bỏ base (BER), enzyme nào nhận diện base hư hỏng (do khử amin, alkyl hóa) và cắt tạo vị trí AP?",
          "o": [
            "ADN glycosylase",
            "ADN helicase",
            "ADN photolyase",
            "ARN primase"
          ],
          "a": 0,
          "exp": "ADN glycosylase cắt liên kết giữa base biến đổi và đường, tạo vị trí khuyết base (AP site)."
        },
        {
          "n": 87,
          "q": "Sau khi ADN glycosylase tạo vị trí AP trong cơ chế BER, các enzyme nào tiếp tục hoàn thiện sửa chữa?",
          "o": [
            "AP endonuclease mở vị trí AP → ADN pol điền base → ADN ligase nối mạch",
            "Phức hợp UvrA, UvrB, UvrC nhận diện vùng hỏng rồi cắt bỏ toàn bộ gen",
            "Enzyme photolyase hấp thụ năng lượng ánh sáng để nối trực tiếp mạch đứt",
            "ARN polymerase bám vào vị trí AP để phiên mã bổ sung lại trình tự mới"
          ],
          "a": 0,
          "exp": "AP endonuclease mở khung đường–phosphate tại vị trí AP để polymerase điền nucleotide mới và ligase nối kín."
        },
        {
          "n": 88,
          "q": "Tia cực tím (UV) thường gây ra dạng tổn thương đặc trưng nào làm biến dạng cấu trúc ADN?",
          "o": [
            "Dimer pyrimidine (thường là dimer thymine)",
            "Mất hoàn toàn vùng tâm động của nhiễm sắc thể",
            "Chuyển đổi trực tiếp mạch ADN thành mạch ARN",
            "Đứt gãy hàng loạt liên kết peptide trong nhân"
          ],
          "a": 0,
          "exp": "Tia UV làm hai base pyrimidine liền kề (thường là T–T) liên kết cộng hóa trị tạo dimer làm biến dạng xoắn kép."
        },
        {
          "n": 89,
          "q": "Trong cơ chế sửa chữa cắt bỏ nucleotide (NER) ở E. coli, những protein nào nhận diện và cắt bỏ đoạn tổn thương?",
          "o": [
            "UvrA, UvrB và UvrC phối hợp nhận diện và cắt đoạn hỏng",
            "Dam methylase và protein Tus nhận diện vùng bị biến dạng",
            "Các yếu tố mở đầu IF, kéo dài EF và kết thúc RF của dịch mã",
            "Protein ức chế lacI cùng phức hợp hoạt hóa CAP của operon"
          ],
          "a": 0,
          "exp": "Phức hợp UvrA, UvrB, UvrC nhận diện vùng ADN biến dạng do dimer UV và cắt bỏ đoạn nucleotide hỏng."
        },
        {
          "n": 90,
          "q": "Các protein RAD (ví dụ RAD3, RAD10) được đề cập trong bài giảng tham gia con đường sửa chữa ADN ở sinh vật nào?",
          "o": [
            "Nấm men nhân thực",
            "Vi khuẩn đường ruột E. coli",
            "Thực khuẩn thể T2",
            "Phế cầu khuẩn S"
          ],
          "a": 0,
          "exp": "Ở nấm men, nhóm protein RAD (như RAD3, RAD10) tham gia con đường sửa chữa cắt bỏ nucleotide tương ứng."
        },
        {
          "n": 91,
          "q": "Cơ chế quang phục hồi (photoreactivation) sửa chữa dimer pyrimidine nhờ hoạt động của enzyme nào?",
          "o": [
            "Photolyase dùng ánh sáng đảo ngược dimer",
            "ADN ligase dùng ATP hàn gắn liên kết đứt gãy",
            "Topoisomerase cắt nối tháo sức căng xoắn",
            "ARN polymerase tổng hợp đoạn bù bổ sung"
          ],
          "a": 0,
          "exp": "Ở một số sinh vật, enzyme photolyase hấp thụ năng lượng ánh sáng để cắt trực tiếp liên kết dimer pyrimidine."
        },
        {
          "n": 92,
          "q": "Khái niệm \"AP site\" trong sửa chữa ADN có nghĩa là gì?",
          "o": [
            "Vị trí trên ADN bị mất base nitơ (khuyết purine hoặc pyrimidine)",
            "Vị trí khởi đầu sao chép đặc hiệu trên nhiễm sắc thể vi khuẩn",
            "Vị trí gắn vùng promoter cho enzyme ARN polymerase bám vào",
            "Vị trí kết thúc phiên mã làm giải phóng phân tử mARN mới tạo"
          ],
          "a": 0,
          "exp": "AP site (apurinic/apyrimidinic site) là vị trí khung đường–phosphate bị mất base nitơ do tổn thương hoặc hoạt động của glycosylase."
        },
        {
          "n": 93,
          "q": "Thuật ngữ \"Antiparallel\" dùng để chỉ đặc điểm gì của phân tử ADN mạch kép?",
          "o": [
            "Hai mạch polynucleotide chạy ngược chiều nhau (5′→3′ và 3′→5′)",
            "Hai mạch xoắn kép cuộn theo chiều xoắn trái ngược kim đồng hồ",
            "Hai mạch ADN có trình tự nucleotide giống hệt nhau mọi vị trí",
            "Hai mạch khuôn tách rời hoàn toàn không còn bắt cặp bổ sung"
          ],
          "a": 0,
          "exp": "Hai mạch của ADN xoắn kép có tính đối song song (antiparallel) để các cặp base bắt cặp đúng hình học."
        },
        {
          "n": 94,
          "q": "Khái niệm \"Replication fork\" (chạc sao chép) mô tả cấu trúc nào?",
          "o": [
            "Vùng ADN đang mở xoắn hình chữ Y và được sao chép tích cực",
            "Điểm kết thúc phiên mã nơi ARN polymerase tách khỏi mạch khuôn",
            "Phức hợp cắt nối loại bỏ intron trên tiền mARN ở sinh vật nhân thực",
            "Vùng tâm động nơi các sợi tơ vô sắc của thoi phân bào gắn vào"
          ],
          "a": 0,
          "exp": "Tại điểm khởi đầu sao chép, ADN mở tạo bóng sao chép với hai chạc sao chép tiến theo hai hướng ngược nhau."
        },
        {
          "n": 95,
          "q": "Các đoạn Okazaki được tạo thành ở đâu trong quá trình sao chép ADN?",
          "o": [
            "Trên mạch muộn do tổng hợp gián đoạn ngược chiều mở chạc",
            "Trên mạch sớm do tổng hợp liên tục cùng chiều mở chạc sao chép",
            "Trên phân tử mARN trưởng thành sau khi hoàn tất quá trình cắt nối",
            "Ở vùng trình tự promoter nơi điều hòa sự biểu hiện của operon"
          ],
          "a": 0,
          "exp": "Mỗi đoạn Okazaki đều cần một đoạn mồi RNA riêng để khởi đầu tổng hợp theo chiều 5′→3′."
        },
        {
          "n": 96,
          "q": "Cấu tạo của đoạn mồi (primer) trong sao chép ADN tự nhiên ở tế bào là gì?",
          "o": [
            "Đoạn ARN ngắn do primase tổng hợp, cung cấp đầu 3′-OH",
            "Đoạn protein ngắn gắn trực tiếp ở đầu 5′ của mạch khuôn",
            "Phân tử ATP tự do bám vào vị trí khởi đầu của chạc sao chép",
            "Một đoạn protein histone H1 làm điểm tựa cho ADN polymerase"
          ],
          "a": 0,
          "exp": "Mồi ARN sau khi hoàn thành nhiệm vụ sẽ được ADN polymerase I cắt bỏ và thay bằng ADN."
        },
        {
          "n": 97,
          "q": "Hệ thống sửa chữa ADN đóng vai trò sinh học quan trọng nào đối với tế bào?",
          "o": [
            "Hạn chế phát sinh đột biến và duy trì ổn định bộ gen",
            "Tăng nhanh tốc độ phân chia tế bào chất trong nguyên phân",
            "Chuyển đổi trực tiếp phân tử ADN thành chuỗi polypeptide",
            "Cắt bỏ toàn bộ các đoạn intron không mã hóa trên nhiễm sắc thể"
          ],
          "a": 0,
          "exp": "Nhờ các cơ chế sửa sai bắt cặp, BER, NER, tỷ lệ sai sót di truyền được giữ ở mức rất thấp."
        },
        {
          "n": 98,
          "q": "Khái niệm \"Biến nạp\" (Transformation) được định nghĩa chính xác như thế nào?",
          "o": [
            "Tế bào tiếp nhận vật liệu di truyền từ môi trường làm đổi kiểu di truyền",
            "Sự trao đổi chéo các đoạn tương ứng giữa hai nhiễm sắc thể tương đồng",
            "Quá trình phân chia đồng đều vật chất nhân trong kỳ sau nguyên phân",
            "Quá trình gắn đặc hiệu từng amino acid tự do vào đầu của phân tử tARN"
          ],
          "a": 0,
          "exp": "Biến nạp lần đầu được Griffith phát hiện năm 1928 ở phế cầu khuẩn và được ứng dụng rộng rãi trong kỹ thuật di truyền."
        },
        {
          "n": 99,
          "q": "Đóng góp của enzym ADN ligase trong cả sao chép ADN và sửa chữa ADN là gì?",
          "o": [
            "Xúc tác tạo liên kết phosphodiester nối các đoạn ADN thành mạch liền",
            "Phá vỡ các liên kết hydro giữa cặp base để tách rời hai mạch đơn ADN",
            "Nhận diện và cắt bỏ trực tiếp các cặp base thymine bị dimer hóa do UV",
            "Thực hiện methyl hóa đặc hiệu gốc adenine tại trình tự GATC trên mạch cũ"
          ],
          "a": 0,
          "exp": "Ligase luôn thực hiện bước hàn gắn cuối cùng trên khung xương đường–phosphate."
        },
        {
          "n": 100,
          "q": "Nhận định nào sau đây đúng khi tổng kết quá trình sao chép ADN?",
          "o": [
            "ADN polymerase có thể tự khởi đầu tổng hợp mạch mới mà không cần mồi",
            "Sao chép bán bảo tồn; mạch mới tổng hợp 5′→3′ và cần mồi có đầu 3′-OH",
            "Cả mạch sớm lẫn mạch muộn đều tổng hợp liên tục cùng chiều mở chạc",
            "Chỉ tế bào nhân thực mới cần enzyme ADN ligase để nối liền các đoạn mạch"
          ],
          "a": 1,
          "exp": "Mọi ADN polymerase đều chỉ gắn nucleotide vào đầu 3′-OH có sẵn (tổng hợp 5′→3′), dẫn tới cơ chế mạch sớm và mạch muộn."
        }
      ]
    },
    {
      "id": "ck_c9",
      "title": "Chương 9: Sinh tổng hợp Protein",
      "short": "Chương 9",
      "questions": [
        {
          "n": 101,
          "q": "Phiên mã (transcription) là quá trình gì và sản phẩm ban đầu đối với gen mã hóa protein ở tế bào chân hạch là gì?",
          "o": [
            "Tổng hợp ARN từ một mạch ADN khuôn; sản phẩm ban đầu ở chân hạch là tiền mARN",
            "Tổng hợp protein từ khuôn mARN trưởng thành; sản phẩm ban đầu là chuỗi polypeptide",
            "Nhân đôi toàn bộ phân tử ADN trong nhân; sản phẩm ban đầu là hai mạch ADN con",
            "Tổng hợp mạch ADN bổ sung từ khuôn ARN; sản phẩm ban đầu là phân tử cADN kép"
          ],
          "a": 0,
          "exp": "Phiên mã dùng một mạch khuôn ADN để tổng hợp ARN; ở tế bào chân hạch tạo ra tiền mARN (pre-mRNA)."
        },
        {
          "n": 102,
          "q": "Giải mã (translation) là quá trình gì?",
          "o": [
            "Ribosome đọc mã trên mARN và phối hợp tARN nối amino acid thành polypeptide",
            "ARN polymerase đọc mạch ADN khuôn và nối ribonucleotide thành phân tử tiền mARN",
            "Phức hợp spliceosome nhận diện ranh giới intron để cắt bỏ và nối liền các exon",
            "Enzyme trong nhân gắn mũ 5′ và thêm đoạn đuôi poly-A vào hai đầu của mARN"
          ],
          "a": 0,
          "exp": "Giải mã chuyển đổi trình tự mã bộ ba trên mARN thành trình tự amino acid của chuỗi polypeptide."
        },
        {
          "n": 103,
          "q": "Theo bảng tổng hợp trong bài giảng, đầu vào và nơi diễn ra chủ yếu của quá trình giải mã là gì?",
          "o": [
            "Đầu vào: mARN, aminoacyl-tARN, ribosome; nơi diễn ra: ribosome ở tế bào chất",
            "Đầu vào: ADN khuôn, dNTP và ADN polymerase; nơi diễn ra: trong nhân tế bào",
            "Đầu vào: ATP, GTP, CTP, UTP và mạch khuôn; nơi diễn ra: vùng nhân vi khuẩn",
            "Đầu vào: tiền mARN, spliceosome và snRNP; nơi diễn ra: tại màng nhân"
          ],
          "a": 0,
          "exp": "Giải mã diễn ra tại ribosome ở tế bào chất ở cả tế bào sơ hạch và tế bào chân hạch."
        },
        {
          "n": 104,
          "q": "Học thuyết trung tâm của sinh học phân tử tóm tắt dòng truyền đạt thông tin di truyền theo thứ tự nào?",
          "o": [
            "ADN → ARN → protein",
            "Protein → ARN → ADN",
            "ARN → ADN → protein",
            "ADN → protein → ARN"
          ],
          "a": 0,
          "exp": "ADN lưu giữ thông tin, mARN mang bản sao thông tin đến ribosome để lắp ghép amino acid tạo protein."
        },
        {
          "n": 105,
          "q": "Thay đổi trình tự nucleotide trong gen (đột biến) có thể dẫn đến hệ quả nào theo học thuyết trung tâm?",
          "o": [
            "Làm biến đổi ARN hoặc protein, từ đó ảnh hưởng hoạt động tế bào và cơ thể",
            "Không bao giờ gây thay đổi cấu trúc bậc một hay chức năng của chuỗi protein",
            "Làm thay đổi trực tiếp khung đường–phosphate trong cấu trúc tiểu đơn vị ribosome",
            "Chuyển hóa trực tiếp các phân tử tARN tự do thành mạch ADN kép bổ sung"
          ],
          "a": 0,
          "exp": "Vì thông tin truyền từ ADN sang ARN và protein nên biến đổi ở gen có thể làm thay đổi sản phẩm protein."
        },
        {
          "n": 106,
          "q": "Sự khác biệt cơ bản về không gian và thời gian giữa phiên mã và giải mã ở tế bào sơ hạch so với chân hạch là gì?",
          "o": [
            "Sơ hạch giải mã ngay khi đang phiên mã; chân hạch tách biệt bởi màng nhân và phải xử lý tiền mARN",
            "Sơ hạch phiên mã trong nhân rồi xuất ra tế bào chất; chân hạch thực hiện cả hai quá trình trong nhân",
            "Chân hạch cho ribosome đi qua lỗ màng nhân để giải mã trực tiếp tiền mARN ngay trên mạch ADN khuôn",
            "Cả sơ hạch và chân hạch đều phải cắt bỏ intron và gắn đuôi poly-A xong mới bắt đầu giai đoạn giải mã"
          ],
          "a": 0,
          "exp": "Tế bào sơ hạch không có màng nhân ngăn ADN với ribosome, còn tế bào chân hạch có màng nhân phân tách hai quá trình."
        },
        {
          "n": 107,
          "q": "Theo bảng so sánh sơ hạch và chân hạch ở Chương 9, quá trình xử lý tiền mARN (gắn mũ 5′, đuôi poly-A, cắt nối intron–exon) diễn ra ở đâu?",
          "o": [
            "Ở tế bào chân hạch, trong nhân trước khi mARN xuất ra tế bào chất",
            "Ở tế bào sơ hạch, ngay tại vùng nhân trước khi ribosome bám vào",
            "Ở cả tế bào sơ hạch và chân hạch ngay trên bề mặt tiểu đơn vị lớn",
            "Chỉ diễn ra tại tế bào chất khi tế bào bước vào kỳ giữa nguyên phân"
          ],
          "a": 0,
          "exp": "Tế bào sơ hạch không có kiểu xử lý tiền mARN điển hình như ở tế bào chân hạch."
        },
        {
          "n": 108,
          "q": "Nguyên liệu và chiều tổng hợp của quá trình phiên mã là gì?",
          "o": [
            "ATP, GTP, CTP, UTP; đọc mạch khuôn 3′ → 5′ và tổng hợp ARN chiều 5′ → 3′",
            "dATP, dGTP, dCTP, dTTP; đọc mạch khuôn 5′ → 3′ và tổng hợp ARN chiều 3′ → 5′",
            "20 loại amino acid tự do; đọc mạch khuôn 5′ → 3′ và kéo dài mạch chiều 5′ → 3′",
            "ATP, GTP, CTP, TTP; đọc mạch khuôn 3′ → 5′ và tổng hợp ARN chiều 3′ → 5′"
          ],
          "a": 0,
          "exp": "ARN được tổng hợp bằng cách nối các ribonucleotide vào đầu 3′ (chiều 5′→3′)."
        },
        {
          "n": 109,
          "q": "Nguyên tắc bổ sung giữa mạch khuôn ADN và mạch ARN đang tổng hợp trong phiên mã là gì?",
          "o": [
            "A khuôn bắt cặp U; T bắt cặp A; G bắt cặp C; C bắt cặp G",
            "A khuôn bắt cặp T; T bắt cặp A; G bắt cặp C; C bắt cặp G",
            "A khuôn bắt cặp G; T bắt cặp C; G bắt cặp A; C bắt cặp U",
            "A khuôn bắt cặp C; T bắt cặp U; G bắt cặp T; C bắt cặp A"
          ],
          "a": 0,
          "exp": "Phân tử ARN sử dụng Uracil (U) thay cho Thymine (T) để bắt cặp bổ sung với Adenine (A) trên mạch khuôn ADN."
        },
        {
          "n": 110,
          "q": "Khái niệm \"Transcription unit\" (đơn vị phiên mã) dùng để chỉ đoạn ADN nào?",
          "o": [
            "Đoạn ADN nằm giữa promoter và terminator được phiên mã thành một ARN",
            "Toàn bộ phân tử ADN cấu tạo nên bộ gen lưỡng bội của một loài sinh vật",
            "Một bộ ba nucleotide kế tiếp trên phân tử mARN mã hóa cho một amino acid",
            "Đoạn trình tự intron không mã hóa bị phức hợp spliceosome cắt bỏ hoàn toàn"
          ],
          "a": 0,
          "exp": "Đơn vị phiên mã là vùng trình tự ADN được ARN polymerase đọc để tạo ra một bản sao ARN."
        },
        {
          "n": 111,
          "q": "Vai trò của Promoter (vùng khởi động) và Terminator (vùng kết thúc) trên ADN là gì?",
          "o": [
            "Promoter giúp ARN polymerase nhận biết khởi đầu; Terminator báo hiệu kết thúc phiên mã",
            "Promoter mang tín hiệu dừng phiên mã; Terminator định vị điểm bám đầu tiên cho enzyme",
            "Promoter mã hóa trực tiếp amino acid mở đầu; Terminator chỉ đạo gắn đoạn đuôi poly-A",
            "Cả hai đều là các trình tự intron không mã hóa bị cắt bỏ khỏi tiền mARN trong nhân"
          ],
          "a": 0,
          "exp": "Promoter định vị điểm bắt đầu và mạch khuôn cho ARN polymerase, còn terminator báo hiệu kết thúc."
        },
        {
          "n": 112,
          "q": "Ba sự kiện chính trong giai đoạn mở đầu phiên mã (Initiation) diễn ra theo trình tự nào?",
          "o": [
            "ARN polymerase gắn promoter → ADN mở xoắn cục bộ → Các ribonucleotide đầu tiên bắt cặp và nối lại",
            "ADN tháo xoắn toàn bộ nhiễm sắc thể → ARN polymerase gắn terminator → Cắt bỏ các đoạn intron",
            "Tiểu đơn vị nhỏ ribosome gắn promoter → Gắn mũ 5′ vào đầu mạch → Kéo dài chuỗi tiền mARN",
            "ARN polymerase cắt liên kết phosphodiester → Tách hoàn toàn hai mạch → Gắn thêm đuôi poly-A"
          ],
          "a": 0,
          "exp": "Mở đầu phiên mã bắt đầu bằng việc gắn vào promoter, mở xoắn cục bộ và nối các ribonucleotide đầu tiên."
        },
        {
          "n": 113,
          "q": "Ở tế bào chân hạch, giai đoạn mở đầu phiên mã (Initiation) có đặc điểm nào nổi bật?",
          "o": [
            "Các yếu tố phiên mã nhận biết hộp TATA trên promoter và tuyển mộ ARN polymerase",
            "ARN polymerase tự nhận biết và bám trực tiếp vào vùng kết thúc mà không cần yếu tố hỗ trợ",
            "Enzyme primase phải tổng hợp trước một đoạn mồi ARN ngắn để tạo đầu 3′-OH tự do",
            "Phức hệ khởi đầu chỉ hình thành trên bề mặt màng lưới nội chất hạt gần ribosome"
          ],
          "a": 0,
          "exp": "Tế bào chân hạch cần các transcription factors gắn vào hộp TATA trên promoter để tuyển mộ ARN polymerase."
        },
        {
          "n": 114,
          "q": "Theo số liệu trong slide bài giảng, trong giai đoạn kéo dài phiên mã ở tế bào chân hạch, ARN polymerase tháo xoắn khoảng bao nhiêu cặp base và đạt tốc độ bao nhiêu?",
          "o": [
            "Tháo xoắn 10–20 cặp base; tốc độ khoảng 40 nucleotide/giây",
            "Tháo xoắn 100–200 cặp base; tốc độ khoảng 1000 nucleotide/giây",
            "Tháo xoắn toàn bộ chiều dài gen; tốc độ khoảng 5 nucleotide/giây",
            "Tháo xoắn 2–4 cặp base; tốc độ khoảng 500 nucleotide/giây"
          ],
          "a": 0,
          "exp": "Slide nêu enzyme mở xoắn cục bộ 10–20 bp, tốc độ phiên mã ~40 nt/giây và nhiều ARN polymerase có thể phiên mã đồng thời một gen."
        },
        {
          "n": 115,
          "q": "Trong giai đoạn kéo dài phiên mã, trạng thái của chuỗi xoắn kép ADN ở phía sau enzyme ARN polymerase là gì?",
          "o": [
            "Hai mạch ADN tái bắt cặp bổ sung và đóng xoắn kép trở lại",
            "Hai mạch ADN giữ nguyên trạng thái tách rời cho đến hết kỳ trung gian",
            "Mạch ADN khuôn bị các enzyme nuclease phân hủy ngay sau khi đọc xong",
            "Mạch ARN mới tổng hợp giữ liên kết hydro bền vững với mạch khuôn ADN"
          ],
          "a": 0,
          "exp": "Khi ARN polymerase trượt qua, chuỗi ARN tách ra và hai mạch ADN phía sau enzyme tái bắt cặp đóng xoắn lại."
        },
        {
          "n": 116,
          "q": "Vì sao một gen có thể được nhiều phân tử ARN polymerase phiên mã đồng thời?",
          "o": [
            "Khi enzyme trước rời khỏi promoter, enzyme tiếp theo bám vào khởi đầu ngay lập tức",
            "Vì mỗi đơn vị phiên mã trên ADN đều sở hữu hàng trăm vùng promoter lặp lại liên tiếp",
            "Vì các phân tử ARN polymerase đọc đồng thời cả hai mạch đơn của gen theo hai chiều",
            "Vì quá trình phiên mã ở tế bào bỏ qua hoàn toàn giai đoạn kết thúc để chạy liên tục"
          ],
          "a": 0,
          "exp": "Nhiều ARN polymerase nối tiếp nhau trên cùng một đơn vị phiên mã giúp tăng nhanh lượng bản phiên mã."
        },
        {
          "n": 117,
          "q": "Giai đoạn kết thúc phiên mã (Termination) ở tế bào chân hạch khác với vi khuẩn ở điểm nào?",
          "o": [
            "Ở chân hạch, ARN polymerase vẫn tiếp tục phiên mã sau khi tiền mARN đã được cắt tách",
            "Ở vi khuẩn tạo tiền mARN cần xử lý, còn ở chân hạch tạo ngay mARN trưởng thành",
            "Ở tế bào chân hạch, ARN polymerase không bao giờ tách khỏi mạch khuôn ADN",
            "Vi khuẩn bắt buộc phải huy động phức hợp spliceosome mới có thể kết thúc phiên mã"
          ],
          "a": 0,
          "exp": "Ở vi khuẩn enzyme dừng khi hết terminator; ở chân hạch sản phẩm thu được là tiền mARN cần qua xử lý."
        },
        {
          "n": 118,
          "q": "Vì sao tiền mARN ở tế bào chân hạch cần được xử lý trước khi ra tế bào chất?",
          "o": [
            "Để tạo mARN ổn định, có chức năng, dễ xuất nhân và được ribosome nhận biết",
            "Để chuyển đổi phân tử ARN mạch đơn thành phân tử ADN mạch kép bền vững hơn",
            "Để gắn thêm các protein histone giúp đóng xoắn bảo vệ trình tự mã hóa gen",
            "Để loại bỏ toàn bộ vùng mã hóa protein và chỉ giữ lại các đoạn trình tự intron"
          ],
          "a": 0,
          "exp": "Xử lý sau phiên mã bảo vệ hai đầu mARN khỏi phân hủy, nối liền vùng mã hóa và hỗ trợ xuất nhân."
        },
        {
          "n": 119,
          "q": "Biến đổi ở đầu 5′ của tiền mARN trong nhân tế bào chân hạch là gì và có vai trò gì?",
          "o": [
            "Gắn mũ 7-methylguanosine giúp bảo vệ mARN, hỗ trợ xuất nhân và định vị ribosome",
            "Gắn đoạn đuôi poly-A dài giúp xúc tác quá trình tự nhân đôi phân tử mARN trong nhân",
            "Cắt bỏ khoảng 50 nucleotide đầu tiên nhằm rút ngắn vùng không dịch mã ở đầu 5′",
            "Gắn trực tiếp phân tử tARN khởi đầu mang methionine vào nucleotide đầu tiên của mạch"
          ],
          "a": 0,
          "exp": "Mũ 5′ là cấu trúc 7-methylguanosine bảo vệ đầu 5′ và là tín hiệu để ribosome bám vào."
        },
        {
          "n": 120,
          "q": "Biến đổi ở đầu 3′ của tiền mARN là gì?",
          "o": [
            "Thêm 100–200 adenine tạo đuôi poly-A giúp tăng độ ổn định và hỗ trợ vận chuyển",
            "Gắn mũ 7-methylguanosine nhằm giúp tiểu đơn vị nhỏ ribosome nhận diện đầu mạch",
            "Gắn thêm khoảng 100–200 uracil để tạo tín hiệu kết thúc cho phức hợp spliceosome",
            "Nối cộng hóa trị đầu 3′ với đầu 5′ tạo thành phân tử mARN dạng vòng khép kín"
          ],
          "a": 0,
          "exp": "Đuôi poly-A ở đầu 3′ kéo dài tuổi thọ của mARN trong tế bào chất và hỗ trợ xuất nhân."
        },
        {
          "n": 121,
          "q": "Mũ 5′ và đuôi poly-A có tham gia mã hóa trực tiếp các amino acid trong chuỗi polypeptide không?",
          "o": [
            "Không mã hóa amino acid, nhưng bảo vệ hai đầu và giúp mARN hoạt động hiệu quả",
            "Có tham gia, trong đó cấu trúc mũ 5′ trực tiếp mã hóa cho amino acid methionine",
            "Có tham gia, trong đó đoạn đuôi poly-A mã hóa cho một chuỗi dài các gốc lysine",
            "Chỉ có đuôi poly-A tham gia mã hóa amino acid còn mũ 5′ đóng vai trò tín hiệu dừng"
          ],
          "a": 0,
          "exp": "Mũ 5′ và đuôi poly-A là các vùng không dịch mã ở hai đầu tận cùng giúp ổn định và điều hòa hoạt động mARN."
        },
        {
          "n": 122,
          "q": "Phân biệt Intron và Exon trong quá trình cắt nối ARN (RNA splicing):",
          "o": [
            "Intron là đoạn không mã hóa bị cắt bỏ; Exon được giữ lại và nối thành mARN trưởng thành",
            "Intron được giữ lại để nối thành khung đọc; Exon bị cắt bỏ và phân hủy trong nhân",
            "Cả hai đoạn intron và exon đều bị cắt bỏ hoàn toàn trước khi mARN đi qua lỗ màng nhân",
            "Intron chỉ xuất hiện trên tARN; Exon chỉ tồn tại trên phân tử rARN của ribosome"
          ],
          "a": 0,
          "exp": "Tiền mARN gồm xen kẽ exon–intron–exon; sau khi cắt bỏ intron, các exon nối lại tạo khung đọc liên tục."
        },
        {
          "n": 123,
          "q": "Phức hợp phân tử nào thực hiện quá trình cắt bỏ intron và nối exon, và vai trò của snRNA bên trong phức hợp đó là gì?",
          "o": [
            "Spliceosome (protein và snRNP); snRNA giúp nhận biết chính xác vị trí cắt nối",
            "Ribosome (protein và rARN); rARN nhận diện ranh giới và cắt bỏ các đoạn exon",
            "Proteasome (enzyme thủy phân); ubiquitin gắn nhãn để định vị các đoạn intron",
            "ARN polymerase II; trình tự hộp TATA xúc tác phản ứng cắt và nối liền hai exon"
          ],
          "a": 0,
          "exp": "snRNA bắt cặp bổ sung với các trình tự ranh giới intron–exon để định vị chính xác điểm cắt nối."
        },
        {
          "n": 124,
          "q": "Cấu trúc hoàn chỉnh của một phân tử mARN trưởng thành ở tế bào chân hạch trước khi đi qua màng nhân ra tế bào chất gồm những gì?",
          "o": [
            "Có mũ 5′, đuôi poly-A và các đoạn exon đã nối liền mạch",
            "Chỉ gồm các đoạn intron nối liên tiếp sau khi cắt bỏ exon",
            "Có gắn mũ 5′ ở đầu nhưng vẫn giữ nguyên các đoạn intron",
            "Còn gắn chặt phức hợp ARN polymerase tại vùng kết thúc"
          ],
          "a": 0,
          "exp": "Chỉ khi hoàn tất gắn mũ 5′, gắn đuôi poly-A và cắt nối exon, mARN trưởng thành mới được xuất nhân."
        },
        {
          "n": 125,
          "q": "Đặc điểm \"không gối lên nhau\" của mã di truyền có nghĩa là gì?",
          "o": [
            "Codon được đọc liên tiếp từng bộ ba 5′→3′, mỗi nucleotide chỉ thuộc một codon",
            "Một nucleotide trên mARN được dùng chung cho ba bộ ba mã hóa đứng liền kề nhau",
            "Giữa hai codon kế tiếp luôn có một nucleotide đệm không tham gia quy định mã",
            "Ribosome đọc các bộ ba theo thứ tự ngẫu nhiên tùy thuộc nồng độ aminoacyl-tARN"
          ],
          "a": 0,
          "exp": "Ribosome đọc liên tục từng nhóm 3 nucleotide kế tiếp nhau mà không chồng lấn lên nhau."
        },
        {
          "n": 126,
          "q": "Tính \"suy thoái\" của mã di truyền được giải thích như thế nào?",
          "o": [
            "Có 61 codon mã hóa amino acid nên nhiều codon khác nhau cùng quy định một amino acid",
            "Một codon duy nhất trên mARN có thể đồng thời mã hóa cho nhiều loại amino acid khác nhau",
            "Trình tự mã di truyền trên mARN bị giảm độ chính xác dần theo tuổi thọ của tế bào",
            "Chỉ có 20 codon tham gia mã hóa amino acid còn 44 codon còn lại là tín hiệu kết thúc"
          ],
          "a": 0,
          "exp": "61 codon quy định ~20 loại amino acid nên một amino acid thường có nhiều codon đồng nghĩa."
        },
        {
          "n": 127,
          "q": "Tính \"đặc hiệu\" và \"phổ biến\" của mã di truyền có ý nghĩa gì?",
          "o": [
            "Đặc hiệu: một codon quy định một amino acid hoặc dừng; Phổ biến: dùng chung hầu hết sinh vật",
            "Đặc hiệu: mỗi loài sinh vật sở hữu một bảng mã di truyền riêng biệt không trùng lặp nhau",
            "Phổ biến: tất cả 64 bộ ba trên mARN đều có khả năng mã hóa cho amino acid methionine",
            "Đặc hiệu: một bộ ba nucleotide trên mARN quy định đồng thời ba loại amino acid khác nhau"
          ],
          "a": 0,
          "exp": "Mã di truyền có tính chuẩn xác cao (không mập mờ) và thống nhất ở hầu hết sinh giới."
        },
        {
          "n": 128,
          "q": "Codon mở đầu và ba codon kết thúc trên mARN lần lượt là gì?",
          "o": [
            "Mở đầu: AUG (Methionine); Kết thúc: UAA, UAG, UGA",
            "Mở đầu: UAA (Methionine); Kết thúc: AUG, UAG, UGA",
            "Mở đầu: GUG (Valine); Kết thúc: AAA, UUU, GGG",
            "Mở đầu: AUG (Methionine); Kết thúc: UAC, UAU, UGC"
          ],
          "a": 0,
          "exp": "AUG khởi đầu dịch mã và quy định Met; UAA, UAG, UGA là tín hiệu dừng giải mã."
        },
        {
          "n": 129,
          "q": "Đặc điểm cấu trúc của phân tử tARN theo bài giảng là gì?",
          "o": [
            "Mạch đơn ~80 nucleotide, tự bắt cặp tạo dạng lá chẻ ba và cấu trúc bậc ba",
            "Mạch kép xoắn đều dài khoảng 8000 cặp base liên kết chặt với protein histone",
            "Cấu tạo chủ yếu từ chuỗi polypeptide gấp cuộn kết hợp màng lipid hai lớp",
            "Phân tử ARN dạng vòng khép kín có cấu trúc tương tự plasmid ở tế bào vi khuẩn"
          ],
          "a": 0,
          "exp": "tARN là ARN mạch đơn ngắn (~80 nt) gấp cuộn thành dạng lá chẻ ba nhờ bắt cặp nội phân tử."
        },
        {
          "n": 130,
          "q": "Hai vùng chức năng quan trọng nhất trên một phân tử tARN là gì?",
          "o": [
            "Đầu gắn amino acid đặc hiệu và vùng mang anticodon bắt cặp với codon mARN",
            "Cấu trúc mũ 7-methylguanosine ở đầu 5′ và đoạn đuôi poly-A ở đầu 3′",
            "Vùng trình tự promoter khởi động phiên mã và vùng terminator kết thúc",
            "Tiểu đơn vị lớn chứa trung tâm xúc tác và tiểu đơn vị nhỏ định vị mARN"
          ],
          "a": 0,
          "exp": "tARN đóng vai trò cầu nối chuyển đổi ngôn ngữ nucleotide (anticodon) sang ngôn ngữ amino acid."
        },
        {
          "n": 131,
          "q": "Enzyme nào chịu trách nhiệm nhận biết và gắn đúng amino acid vào phân tử tARN tương ứng?",
          "o": [
            "Aminoacyl-tRNA synthetase",
            "Peptidyl transferase",
            "RNA polymerase II",
            "DNA ligase phụ thuộc ATP"
          ],
          "a": 0,
          "exp": "Aminoacyl-tRNA synthetase xúc tác nạp đúng loại amino acid vào tARN đặc hiệu tạo aminoacyl-tARN."
        },
        {
          "n": 132,
          "q": "Hiện tượng tính linh động (wobble) trong giải mã là gì?",
          "o": [
            "Bắt cặp linh động ở base thứ ba của codon giúp một tARN nhận diện nhiều codon đồng nghĩa",
            "Ribosome trượt ngẫu nhiên một hoặc hai nucleotide khi di chuyển dọc theo phân tử mARN",
            "Base thứ nhất của codon bắt cặp tự do với bất kỳ nucleotide nào trên vòng anticodon",
            "Enzyme synthetase gắn linh động nhiều loại amino acid khác nhau vào cùng một phân tử tARN"
          ],
          "a": 0,
          "exp": "Tính linh động (wobble) ở vị trí base thứ 3 của codon giúp giảm số loại tARN cần thiết trong tế bào."
        },
        {
          "n": 133,
          "q": "Thành phần cấu tạo và chức năng chung của ribosome là gì?",
          "o": [
            "Gồm tiểu đơn vị lớn và nhỏ (protein, rARN); định vị mARN, tARN và tạo liên kết peptide",
            "Chỉ cấu tạo từ các chuỗi protein; xúc tác phản ứng phiên mã mạch khuôn ADN thành mARN",
            "Gồm phân tử ADN mạch kép và protein histone; đóng gói vật chất di truyền trong nhân",
            "Chỉ cấu tạo từ phân tử rARN; nhận diện ranh giới và cắt bỏ các đoạn intron của tiền mARN"
          ],
          "a": 0,
          "exp": "Ribosome là nhà máy tổng hợp protein của tế bào."
        },
        {
          "n": 134,
          "q": "Thứ tự sắp xếp và chức năng của ba vị trí A, P, E trên ribosome (theo chiều E–P–A) là gì?",
          "o": [
            "A nhận tARN mới; P giữ tARN mang polypeptide; E là lối ra của tARN đã nhả chuỗi",
            "A là lối ra của tARN trống; P nhận aminoacyl-tARN mới; E giữ tARN mang polypeptide",
            "E nhận tARN khởi đầu mang Met; P gắn yếu tố phóng thích RF; A chỉ giữ mạch mARN",
            "Cả ba vị trí E, P, A đều chỉ có chức năng cố định mạch mARN và không gắn phân tử tARN"
          ],
          "a": 0,
          "exp": "Mẹo nhớ: A nhận tARN mới, P giữ chuỗi peptide, E là lối ra (sắp xếp theo thứ tự E–P–A)."
        },
        {
          "n": 135,
          "q": "Vai trò của các yếu tố IF, EF và RF trong giải mã lần lượt là gì?",
          "o": [
            "IF hỗ trợ mở đầu; EF hỗ trợ kéo dài và chuyển vị; RF nhận codon dừng để kết thúc",
            "IF thúc đẩy kết thúc; EF hỗ trợ mở đầu; RF xúc tác kéo dài chuỗi peptide",
            "IF gắn amino acid vào tARN; EF cắt bỏ đoạn intron; RF nối liền các đoạn exon",
            "Cả ba đều là các bộ ba nucleotide đặc biệt nằm ở hai đầu không dịch mã của mARN"
          ],
          "a": 0,
          "exp": "IF (Initiation factors), EF (Elongation factors) và RF (Release factors) điều khiển ba giai đoạn giải mã."
        },
        {
          "n": 136,
          "q": "Trong giai đoạn mở đầu giải mã (Initiation), tARN khởi đầu mang Methionine nằm ở vị trí nào khi phức hệ mở đầu hoàn chỉnh?",
          "o": [
            "Vị trí P, để trống vị trí A đón aminoacyl-tARN kế tiếp",
            "Vị trí A, để trống vị trí P đón tARN mang chuỗi peptide",
            "Vị trí E, chuẩn bị tách rời khỏi tiểu đơn vị lớn ribosome",
            "Nằm bên ngoài tiểu đơn vị nhỏ và chưa bắt cặp với mARN"
          ],
          "a": 0,
          "exp": "Tiểu đơn vị nhỏ định vị AUG, tARN khởi đầu mang Met gắn vào, tiểu đơn vị lớn kết hợp đưa tARN khởi đầu vào vị trí P."
        },
        {
          "n": 137,
          "q": "Ba sự kiện lặp lại trong một chu kỳ kéo dài giải mã (Elongation) theo đúng trình tự là gì?",
          "o": [
            "Nhận dạng codon ở vị trí A → Tạo liên kết peptide → Chuyển vị dịch 1 codon 5′→3′",
            "Chuyển vị ribosome 1 codon → Hình thành liên kết peptide → Nhận dạng codon tại A",
            "Nhận dạng codon tại vị trí A → Thủy phân chuỗi polypeptide → Tách hai tiểu đơn vị",
            "Hình thành liên kết peptide → Chuyển vị ribosome → Gắn yếu tố phóng thích RF vào A"
          ],
          "a": 0,
          "exp": "Chuỗi polypeptide từ tARN ở P được chuyển sang amino acid ở A, sau đó ribosome dịch 1 codon (A→P, P→E)."
        },
        {
          "n": 138,
          "q": "Hoạt tính xúc tác hình thành liên kết peptide giữa các amino acid trên ribosome được gọi là gì?",
          "o": [
            "Peptidyl transferase",
            "Aminoacyl-tRNA synthetase",
            "RNA polymerase phụ thuộc ADN",
            "DNA topoisomerase loại II"
          ],
          "a": 0,
          "exp": "Peptidyl transferase của ribosome xúc tác nối chuỗi polypeptide từ vị trí P sang amino acid ở vị trí A."
        },
        {
          "n": 139,
          "q": "Trong bước chuyển vị (translocation) của giai đoạn kéo dài giải mã, các tARN di chuyển như thế nào?",
          "o": [
            "tARN mang chuỗi chuyển từ A sang P; tARN trống chuyển từ P sang E rồi rời đi",
            "tARN mang chuỗi chuyển từ E sang P; tARN mới nạp chuyển từ P sang A",
            "Cả hai phân tử tARN ở vị trí A và P đồng thời tách rời khỏi phức hệ ribosome",
            "Ribosome trượt ngược một codon theo chiều 3′→5′ đưa tARN từ P quay lại A"
          ],
          "a": 0,
          "exp": "Ribosome dịch chuyển đúng 1 codon theo chiều 5′→3′ làm tARN dịch chuyển theo hướng A → P → E."
        },
        {
          "n": 140,
          "q": "Nguồn năng lượng cung cấp cho một số bước kéo dài và chuyển vị trên ribosome được yếu tố EF hỗ trợ là phân tử nào?",
          "o": [
            "GTP",
            "CTP",
            "UTP",
            "dTTP"
          ],
          "a": 0,
          "exp": "GTP cung cấp năng lượng cho quá trình đưa aminoacyl-tARN vào vị trí A và bước chuyển vị ribosome."
        },
        {
          "n": 141,
          "q": "Điều gì xảy ra khi một codon kết thúc (UAA, UAG hoặc UGA) đi vào vị trí A của ribosome?",
          "o": [
            "Yếu tố phóng thích RF gắn vào vị trí A, giải phóng polypeptide và tách rời ribosome",
            "Một phân tử tARN đặc hiệu mang amino acid kết thúc tiến vào bắt cặp tại vị trí A",
            "Ribosome bỏ qua tín hiệu dừng và tiếp tục dịch mã xuyên suốt đoạn đuôi poly-A",
            "Chuỗi polypeptide đang kéo dài quay ngược trở lại vị trí E để tách khỏi mARN"
          ],
          "a": 0,
          "exp": "Codon kết thúc không mã hóa amino acid; RF nhận diện nó để thủy phân tách chuỗi polypeptide khỏi tARN ở P."
        },
        {
          "n": 142,
          "q": "Sau khi giải phóng chuỗi polypeptide ở giai đoạn kết thúc giải mã, số phận của hai tiểu đơn vị ribosome và các thành phần liên quan là gì?",
          "o": [
            "Tách rời nhau và được tái sử dụng cho chu trình giải mã tiếp theo",
            "Bị gắn nhãn ubiquitin và phân hủy hoàn toàn bởi phức hợp proteasome",
            "Vận chuyển ngược qua lỗ màng nhân để tham gia lắp ráp lại trong hạch nhân",
            "Gắn cố định vào đoạn đuôi poly-A nhằm bảo vệ đầu 3′ của phân tử mARN"
          ],
          "a": 0,
          "exp": "Phức hệ giải mã tháo rời để các tiểu đơn vị ribosome tái sử dụng nhiều lần."
        },
        {
          "n": 143,
          "q": "Polyribosome (polysome) là gì và có ý nghĩa gì đối với tế bào?",
          "o": [
            "Nhiều ribosome cùng giải mã một mARN giúp tạo nhanh nhiều chuỗi polypeptide giống nhau",
            "Nhiều phân tử mARN khác nhau cùng gắn lên một ribosome duy nhất để tiết kiệm năng lượng",
            "Tổ hợp nhiều phức hợp enzyme cắt bỏ intron hoạt động đồng thời trên một phân tử tiền mARN",
            "Một phân tử protein hoàn chỉnh được lắp ghép từ nhiều chuỗi polypeptide có cấu trúc khác nhau"
          ],
          "a": 0,
          "exp": "Polysome giúp tăng mạnh hiệu suất tổng hợp protein từ cùng một khuôn mARN."
        },
        {
          "n": 144,
          "q": "Vì sao chuỗi polypeptide vừa tổng hợp xong chưa chắc đã là protein có chức năng hoàn chỉnh?",
          "o": [
            "Cần cắt bỏ đoạn peptide, biến đổi hóa học, gấp cuộn cấu trúc 3D và định vị đúng nơi",
            "Vì giữa các amino acid kế tiếp trong chuỗi mới tổng hợp vẫn chưa có liên kết peptide",
            "Vì chuỗi polypeptide mới hình thành vẫn còn liên kết cộng hóa trị với mạch khuôn ADN",
            "Vì chuỗi polypeptide cần được gắn thêm mũ 5′ và đuôi poly-A mới tránh bị phân hủy"
          ],
          "a": 0,
          "exp": "Biến đổi sau giải mã giúp chuỗi polypeptide gấp cuộn đúng cấu hình không gian 3D và định vị đúng nơi hoạt động."
        },
        {
          "n": 145,
          "q": "Theo bảng so sánh phiên mã và giải mã (Mục 6 Chương 9), nguyên liệu trực tiếp và chiều của hai quá trình là gì?",
          "o": [
            "Phiên mã dùng ATP, GTP, CTP, UTP (5′→3′); giải mã dùng aminoacyl-tARN (đọc mARN 5′→3′)",
            "Phiên mã dùng dNTP tổng hợp 3′→5′; giải mã dùng ATP, GTP đọc mạch khuôn chiều 3′→5′",
            "Cả phiên mã và giải mã đều sử dụng bốn loại deoxyribonucleotide dNTP theo chiều 5′→3′",
            "Phiên mã không có chiều tổng hợp cố định; giải mã luôn đọc mạch mARN theo chiều 3′→5′"
          ],
          "a": 0,
          "exp": "Cả tổng hợp ARN mới và chiều trượt đọc mARN của ribosome đều theo hướng 5′ → 3′."
        },
        {
          "n": 146,
          "q": "Sơ đồ tổng hợp đầy đủ 8 bước của quá trình sinh tổng hợp protein ở tế bào chân hạch bắt đầu và kết thúc như thế nào?",
          "o": [
            "ADN → phiên mã tiền mARN → xử lý và xuất nhân → giải mã → biến đổi, gấp cuộn tạo protein chức năng",
            "mARN trưởng thành → phiên mã ngược tạo ADN → nhân đôi → giải mã trực tiếp trong nhân tạo polypeptide",
            "Ribosome bám trực tiếp lên ADN → tổng hợp chuỗi polypeptide → cắt nối intron → xuất ra tế bào chất",
            "Protein chức năng → giải mã ngược tạo mARN → gắn mũ 5′ và đuôi poly-A → phiên mã tạo mạch ADN mới"
          ],
          "a": 0,
          "exp": "Thông tin di truyền đi từ gen trên ADN qua xử lý mARN trong nhân, dịch mã ở tế bào chất và hoàn thiện protein."
        },
        {
          "n": 147,
          "q": "Phân biệt vị trí tồn tại của Codon và Anticodon:",
          "o": [
            "Codon nằm trên mARN; Anticodon nằm trên tARN",
            "Codon nằm trên tARN; Anticodon nằm trên mARN",
            "Cả codon và anticodon đều nằm trên mạch khuôn ADN",
            "Cả codon và anticodon đều nằm trên phân tử rARN"
          ],
          "a": 0,
          "exp": "Codon là bộ ba mã hóa trên mARN, còn anticodon là bộ ba đối mã trên tARN bắt cặp bổ sung với codon."
        },
        {
          "n": 148,
          "q": "Trình tự sự kiện phiên mã đúng ở sinh vật sơ hạch (theo bài tập sắp xếp trong slide) là gì?",
          "o": [
            "ARN polymerase bám promoter → ADN mở xoắn → kéo dài ARN → đến vùng kết thúc và rời khuôn",
            "ADN mở xoắn toàn bộ → ARN polymerase gắn terminator → kéo dài ARN chiều 3′→5′ → rời khuôn",
            "Tiểu đơn vị nhỏ ribosome bám promoter → tổng hợp ARN → kết thúc tại bộ ba AUG → rời khuôn",
            "ARN polymerase bám mạch khuôn → cắt bỏ các đoạn intron → nối liền exon → giải phóng mARN"
          ],
          "a": 0,
          "exp": "Phiên mã sơ hạch bắt đầu tại promoter, mở xoắn cục bộ, kéo dài 5′→3′ và dừng tại vùng kết thúc."
        },
        {
          "n": 149,
          "q": "Trình tự logic của một chu trình giải mã hoàn chỉnh (theo bài tập sắp xếp trong slide) là gì?",
          "o": [
            "Tiểu đơn vị nhỏ gắn mARN và nhận AUG → tiểu đơn vị lớn kết hợp → kéo dài, chuyển vị → gặp codon dừng và tách rời",
            "Tiểu đơn vị lớn gắn đầu 5′ mARN → nhận diện codon kết thúc → gắn tARN khởi đầu mang Met → tạo liên kết peptide",
            "Ribosome bám vào vùng promoter trên ADN → tổng hợp phân tử mARN → cắt bỏ intron → giải phóng chuỗi polypeptide",
            "tARN rời khỏi vị trí E → gắn vào vị trí A → nhận dạng bộ ba mở đầu AUG → tiểu đơn vị nhỏ tách khỏi mARN"
          ],
          "a": 0,
          "exp": "Chu trình giải mã diễn ra qua 3 giai đoạn nối tiếp: Mở đầu → Kéo dài (lặp lại nhiều chu kỳ) → Kết thúc."
        },
        {
          "n": 150,
          "q": "Mục 10.3 cuối bài giảng Chương 9 lưu ý điều gì về câu hỏi sắp xếp sự kiện tự nhân đôi ADN ở cuối slide?",
          "o": [
            "Tự nhân đôi ADN thuộc chương trước, không phải một giai đoạn của sinh tổng hợp protein",
            "Tự nhân đôi ADN là bước mở đầu bắt buộc ngay trước khi phức hệ giải mã lắp ráp trên mARN",
            "Tự nhân đôi ADN diễn ra trực tiếp tại các ribosome trong tế bào chất song song với dịch mã",
            "Tự nhân đôi ADN và phiên mã là cùng một quá trình đều tạo ra phân tử mARN mang mã di truyền"
          ],
          "a": 0,
          "exp": "Cần phân biệt rõ 3 quá trình: nhân đôi tạo ADN, phiên mã tạo ARN và giải mã tạo chuỗi polypeptide."
        }
      ]
    },
    {
      "id": "ck_c10",
      "title": "Chương 10: Kiểm soát sự biểu hiện của gen",
      "short": "Chương 10",
      "questions": [
        {
          "n": 151,
          "q": "Biểu hiện gen (gene expression) là gì?",
          "o": [
            "Quá trình sử dụng thông tin di truyền trong gen để tạo sản phẩm có chức năng",
            "Quá trình nhân đôi phân tử ADN mạch kép diễn ra trước mỗi kỳ phân bào nguyên nhiễm",
            "Quá trình đóng xoắn chặt sợi chromatin thành nhiễm sắc thể kép ở kỳ giữa phân bào",
            "Quá trình phân chia tế bào chất và các bào quan về hai tế bào con mới hình thành"
          ],
          "a": 0,
          "exp": "Với gen mã hóa protein, biểu hiện gen gồm phiên mã tạo RNA và giải mã tạo chuỗi polypeptide."
        },
        {
          "n": 152,
          "q": "Điều hòa biểu hiện gen là gì?",
          "o": [
            "Kiểm soát gen nào được biểu hiện, vào lúc nào, ở loại tế bào nào và với mức độ nào",
            "Quá trình nhân đôi toàn bộ hệ gen trong nhân trước khi tế bào bước vào kỳ phân chia",
            "Quá trình phát hiện và sửa chữa các đột biến điểm sai hỏng trên hai mạch của ADN",
            "Quá trình phân phối đồng đều các nhiễm sắc thể kép về hai cực của thoi phân bào"
          ],
          "a": 0,
          "exp": "Tế bào chỉ \"bật\" những gen cần thiết phù hợp với nhu cầu sinh lý và giai đoạn phát triển."
        },
        {
          "n": 153,
          "q": "Vì sao tế bào cần điều hòa sự biểu hiện của gen?",
          "o": [
            "Thích nghi môi trường, tiết kiệm năng lượng, đảm bảo biệt hóa và duy trì hoạt động bình thường",
            "Loại bỏ vĩnh viễn các đoạn gen không dùng đến khỏi nhân tế bào sau mỗi lần phân bào nguyên nhiễm",
            "Làm giảm dần số lượng nhiễm sắc thể và kích thước bộ gen qua các thế hệ tế bào chuyên hóa",
            "Chỉ phục vụ cơ chế nhận diện và tiêu diệt vật chất di truyền của virus xâm nhập vào tế bào"
          ],
          "a": 0,
          "exp": "Điều hòa gen giúp tiết kiệm nguồn lực ở vi khuẩn và điều khiển biệt hóa tế bào ở sinh vật đa bào."
        },
        {
          "n": 154,
          "q": "Các tế bào chuyên hóa khác nhau trong một cơ thể đa bào (như tế bào thần kinh, cơ tim, tuyến tụy) có đặc điểm di truyền gì?",
          "o": [
            "Mang cùng bộ thông tin di truyền ADN nhưng bật hoặc tắt các nhóm gen khác nhau",
            "Mỗi loại tế bào chuyên hóa chỉ giữ lại duy nhất các gen mà mô đó trực tiếp sử dụng",
            "Sử dụng các bảng mã di truyền khác nhau để dịch mã cùng một trình tự phân tử mARN",
            "Không còn mang các gen chuyển hóa cơ bản mà chỉ giữ các gen đặc thù của từng cơ quan"
          ],
          "a": 0,
          "exp": "Sự khác biệt về cấu trúc và chức năng giữa các mô chủ yếu do chương trình bật/tắt gen khác nhau."
        },
        {
          "n": 155,
          "q": "Ở vi khuẩn (tế bào sơ hạch), điều hòa biểu hiện gen diễn ra như thế nào là chủ yếu?",
          "o": [
            "Diễn ra nhanh chóng và được kiểm soát chủ yếu ở giai đoạn phiên mã gen",
            "Chủ yếu diễn ra ở mức đóng xoắn chromatin và cắt nối loại bỏ đoạn intron",
            "Chỉ diễn ra sau khi chuỗi polypeptide đã được tổng hợp xong tại ribosome",
            "Không có cơ chế điều hòa phiên mã vì mọi gen đều hoạt động liên tục"
          ],
          "a": 0,
          "exp": "Vi khuẩn thích nghi nhanh với biến động dinh dưỡng bằng cách bật/tắt phiên mã các gen mã hóa enzyme."
        },
        {
          "n": 156,
          "q": "Phân biệt hai cách kiểm soát con đường chuyển hóa ở vi khuẩn: điều hòa hoạt động enzyme (ức chế ngược) và điều hòa sản xuất enzyme:",
          "o": [
            "Ức chế ngược tác động lên hoạt tính enzyme đã có; điều hòa sản xuất tác động lên phiên mã gen",
            "Ức chế ngược làm tăng tốc phiên mã gen cấu trúc; điều hòa sản xuất trực tiếp phân hủy ribosome",
            "Cả hai cơ chế đều tác động trực tiếp lên cấu hình không gian của enzyme sau khi dịch mã xong",
            "Ức chế ngược chỉ xuất hiện ở tế bào nhân thực; điều hòa sản xuất enzyme chỉ có ở tế bào vi khuẩn"
          ],
          "a": 0,
          "exp": "Ức chế ngược điều chỉnh nhanh enzyme hiện có, còn điều hòa gen kiểm soát lượng enzyme mới tạo ra."
        },
        {
          "n": 157,
          "q": "Cơ chế ức chế ngược (liên hệ ngược âm tính) trong con đường chuyển hóa hoạt động ra sao?",
          "o": [
            "Sản phẩm cuối tích lũy đủ nhiều sẽ quay lại ức chế enzyme đầu chuỗi, hạn chế tạo sản phẩm thừa",
            "Tiền chất ban đầu khi tăng cao sẽ trực tiếp phân hủy sản phẩm cuối của con đường chuyển hóa này",
            "Sản phẩm cuối quay lại kích thích phiên mã mạnh hơn để tiêu thụ hết lượng cơ chất còn lại",
            "Enzyme ở bước cuối cùng của chuỗi phản ứng sẽ cắt bỏ và làm bất hoạt enzyme ở bước mở đầu"
          ],
          "a": 0,
          "exp": "Ức chế ngược giúp tế bào ngừng ngay phản ứng khi sản phẩm cuối đã dư thừa mà không cần chờ ngừng phiên mã."
        },
        {
          "n": 158,
          "q": "Operon ở vi khuẩn bao gồm những thành phần cấu trúc nào?",
          "o": [
            "Vùng khởi động promoter, vùng vận hành operator và cụm gen cấu trúc điều khiển chung",
            "Chỉ gồm một gen cấu trúc duy nhất gắn liền với phân tử tARN vận chuyển amino acid",
            "Vùng tăng cường enhancer, hộp TATA, các đoạn intron xen kẽ và tín hiệu gắn đuôi poly-A",
            "Tiểu phần ribosome, phân tử mARN trưởng thành cùng các nhân tố khởi đầu dịch mã"
          ],
          "a": 0,
          "exp": "Operon là cụm gen phối hợp ở vi khuẩn giúp bật/tắt đồng thời các gen có liên quan về chức năng."
        },
        {
          "n": 159,
          "q": "Vai trò của gen điều hòa và vùng vận hành (operator) trong mô hình operon là gì?",
          "o": [
            "Gen điều hòa mã hóa protein điều hòa; operator là nơi gắn protein ức chế để chặn phiên mã",
            "Gen điều hòa là nơi RNA polymerase bám vào; operator mã hóa enzyme phân giải cơ chất đường",
            "Gen điều hòa nằm ngay trong tiểu phần ribosome; operator là vùng kết thúc chuỗi phiên mã",
            "Gen điều hòa và vùng vận hành đều là các trình tự mã hóa phân tử ARN vận chuyển đặc hiệu"
          ],
          "a": 0,
          "exp": "Operator hoạt động như công tắc chặn đường RNA polymerase khi có protein ức chế (repressor) bám vào."
        },
        {
          "n": 160,
          "q": "Kiểm soát âm tính (negative control) trong điều hòa operon là gì?",
          "o": [
            "Cơ chế trong đó protein ức chế trực tiếp ngăn cản phiên mã khi gắn vào vùng vận hành",
            "Cơ chế trong đó phức hợp hoạt hóa CAP–cAMP bám trước promoter để tăng tốc phiên mã",
            "Quá trình các enzyme nội bào phân hủy nhanh phân tử mRNA trưởng thành ở tế bào chất",
            "Quá trình gắn nhóm methyl lên trình tự ADN nhằm duy trì trạng thái tắt gen ở tế bào nhân thực"
          ],
          "a": 0,
          "exp": "Cả lac operon và trp operon đều chịu kiểm soát âm tính bởi protein ức chế gắn vào operator."
        },
        {
          "n": 161,
          "q": "Phân biệt chất đồng ức chế (corepressor) và chất cảm ứng (inducer):",
          "o": [
            "Corepressor kích hoạt protein ức chế làm tắt operon; inducer bất hoạt protein ức chế làm bật operon",
            "Corepressor làm giảm ái lực bám của repressor để bật operon; inducer kích hoạt repressor để tắt operon",
            "Cả corepressor và inducer đều gắn trực tiếp vào mARN nhằm đẩy nhanh tốc độ phân hủy bản phiên mã",
            "Corepressor chỉ hoạt động trong hệ thống lac operon; inducer chỉ tham gia điều hòa trong trp operon"
          ],
          "a": 0,
          "exp": "Tryptophan là corepressor (kích hoạt repressor); Allolactose là inducer (bất hoạt repressor)."
        },
        {
          "n": 162,
          "q": "Ba gen cấu trúc lacZ, lacY và lacA trong operon lac của E. coli lần lượt mã hóa cho những enzyme nào?",
          "o": [
            "β-galactosidase (lacZ), permease (lacY) và transacetylase (lacA)",
            "Permease (lacZ), β-galactosidase (lacY) và transacetylase (lacA)",
            "Transacetylase (lacZ), permease (lacY) và β-galactosidase (lacA)",
            "RNA polymerase (lacZ), protein CAP (lacY) và repressor (lacA)"
          ],
          "a": 0,
          "exp": "lacZ phân giải lactose và tạo allolactose; lacY vận chuyển lactose qua màng; lacA mã hóa transacetylase."
        },
        {
          "n": 163,
          "q": "Enzyme β-galactosidase do gen lacZ mã hóa thực hiện hai chức năng gì trong tế bào E. coli?",
          "o": [
            "Phân giải lactose thành glucose, galactose và chuyển một phần lactose thành allolactose",
            "Vận chuyển lactose chủ động qua màng sinh chất đồng thời xúc tác tổng hợp phân tử cAMP",
            "Gắn nhóm methyl lên các nucleotide ADN và cắt nối loại bỏ intron khỏi tiền mARN",
            "Xúc tác sinh tổng hợp amino acid tryptophan đồng thời phân giải nguồn đường glucose"
          ],
          "a": 0,
          "exp": "Allolactose do β-galactosidase tạo ra từ lactose chính là chất cảm ứng làm bất hoạt repressor lacI."
        },
        {
          "n": 164,
          "q": "Trạng thái hoạt động của lac operon khi môi trường không có lactose là gì?",
          "o": [
            "Protein ức chế lacI gắn chặt vào vùng vận hành, cản trở RNA polymerase phiên mã",
            "Operon mở hoàn toàn và RNA polymerase phiên mã mạnh các gen phân giải đường",
            "Phân tử allolactose tích lũy nhiều và bám trực tiếp vào vùng khởi động promoter",
            "Các gen cấu trúc lacZ, lacY, lacA bị enzyme cắt bỏ tạm thời khỏi nhiễm sắc thể vi khuẩn"
          ],
          "a": 0,
          "exp": "Khi thiếu lactose, repressor ở trạng thái hoạt động và khóa chặt operator để tiết kiệm năng lượng."
        },
        {
          "n": 165,
          "q": "Khi môi trường có lactose, cơ chế nào làm bật phiên mã ở lac operon?",
          "o": [
            "Allolactose gắn vào protein ức chế làm đổi cấu hình khiến repressor rời khỏi operator",
            "Lactose trực tiếp phân hủy gen điều hòa lacI nên tế bào không tổng hợp được protein repressor",
            "Lactose gắn trực tiếp lên tiểu phần ribosome để kích hoạt dịch mã ngay các gen lac",
            "Lactose kích hoạt protein ức chế bám chặt hơn vào operator nhằm mở đường cho enzyme"
          ],
          "a": 0,
          "exp": "Allolactose đóng vai trò chất cảm ứng (inducer) bất hoạt repressor, giải phóng đường cho RNA polymerase."
        },
        {
          "n": 166,
          "q": "Vì sao lac operon được gọi là operon cảm ứng, còn trp operon được gọi là operon ức chế?",
          "o": [
            "lac mặc định tắt và bật khi có chất cảm ứng; trp mặc định mở và tắt khi thừa đồng ức chế",
            "lac phục vụ con đường đồng hóa tổng hợp đường; trp phục vụ con đường dị hóa phân giải amino acid",
            "lac chịu kiểm soát âm tính bởi protein ức chế; trp hoàn toàn không chịu sự kiểm soát của repressor",
            "lac chỉ có ở sinh vật nhân thực bậc cao; trp chỉ tồn tại trong bộ gen của vi khuẩn và thực vật"
          ],
          "a": 0,
          "exp": "Cả hai đều có kiểm soát âm tính qua repressor, nhưng trạng thái mặc định và tác động của phân tử tín hiệu ngược nhau."
        },
        {
          "n": 167,
          "q": "Hoạt động của trp operon khi môi trường thiếu tryptophan và khi thừa tryptophan diễn ra như thế nào?",
          "o": [
            "Thiếu tryptophan: repressor bất hoạt, operon mở; thừa tryptophan: repressor hoạt hóa bám operator tắt operon",
            "Thiếu tryptophan: repressor bám chặt operator làm operon đóng; thừa tryptophan: repressor tách ra làm operon mở",
            "Trong mọi điều kiện dinh dưỡng, trp operon luôn phiên mã ổn định ở mức tối đa để tích trữ amino acid",
            "Tryptophan dư thừa gắn vào repressor làm giảm ái lực bám operator, kích thích tổng hợp thêm enzyme"
          ],
          "a": 0,
          "exp": "Tryptophan đóng vai trò corepressor: khi dư thừa sẽ kích hoạt repressor khóa operon nhằm tránh lãng phí."
        },
        {
          "n": 168,
          "q": "So sánh vai trò chuyển hóa của lac operon và trp operon:",
          "o": [
            "lac operon phục vụ dị hóa lactose có sẵn; trp operon phục vụ đồng hóa sinh tổng hợp tryptophan",
            "lac operon thực hiện sinh tổng hợp đường lactose; trp operon thực hiện phân giải tryptophan thừa",
            "Cả lac operon và trp operon đều chỉ mã hóa các enzyme tham gia dị hóa phân giải amino acid",
            "Cả lac operon và trp operon đều phụ trách con đường đồng hóa tổng hợp acid béo dự trữ"
          ],
          "a": 0,
          "exp": "Con đường dị hóa thường dùng operon cảm ứng (có cơ chất mới bật); con đường đồng hóa thường dùng operon ức chế (thừa sản phẩm thì tắt)."
        },
        {
          "n": 169,
          "q": "Cơ chế kiểm soát dương tính của phức hợp CAP – cAMP lên lac operon diễn ra khi nào?",
          "o": [
            "Khi glucose thấp, cAMP tăng hoạt hóa CAP gắn trước promoter giúp RNA polymerase tăng phiên mã",
            "Khi glucose cao, nồng độ cAMP tăng mạnh hoạt hóa CAP gắn vào operator để khóa chặt phiên mã",
            "Khi môi trường không có lactose, phức hợp CAP–cAMP trực tiếp đẩy protein ức chế khỏi operator",
            "CAP là protein ức chế đặc hiệu gắn vào vùng khởi động làm giảm tốc độ trượt của RNA polymerase"
          ],
          "a": 0,
          "exp": "CAP (catabolite activator protein) kích thích phiên mã mạnh khi tế bào thiếu nguồn carbon ưu tiên là glucose."
        },
        {
          "n": 170,
          "q": "Khi nồng độ glucose trong môi trường cao, trạng thái của phức hợp CAP – cAMP và tốc độ phiên mã lac operon (ngay cả khi có lactose) sẽ như thế nào?",
          "o": [
            "Nồng độ cAMP giảm, CAP ít hoạt động nên không hỗ trợ promoter, phiên mã lac operon thấp",
            "Nồng độ cAMP tăng vọt hoạt hóa tối đa CAP làm lac operon phiên mã ở cường độ cực đại",
            "Protein CAP tự biến đổi cấu hình thành chất ức chế gắn trực tiếp vào vùng vận hành",
            "Vi khuẩn ngừng hoàn toàn quá trình dịch mã mọi phân tử mRNA đang có trong tế bào chất"
          ],
          "a": 0,
          "exp": "Vi khuẩn ưu tiên dùng glucose trước; khi có glucose, mức phiên mã lac operon chỉ ở mức cơ bản thấp."
        },
        {
          "n": 171,
          "q": "Trong 4 tình huống điều hòa của lac operon, điều kiện nào cho mức phiên mã CAO nhất?",
          "o": [
            "Có lactose và nồng độ glucose thấp",
            "Có lactose và nồng độ glucose cao",
            "Không có lactose và nồng độ glucose thấp",
            "Không có lactose và nồng độ glucose cao"
          ],
          "a": 0,
          "exp": "Có lactose giúp gỡ repressor (mở khóa), còn glucose thấp kích hoạt CAP–cAMP (tăng tốc tối đa)."
        },
        {
          "n": 172,
          "q": "Điều gì xảy ra với lac operon khi môi trường không có lactose nhưng glucose rất thấp?",
          "o": [
            "Operon vẫn bị tắt vì repressor bám chặt vào operator dù CAP–cAMP hoạt động",
            "Operon phiên mã rất mạnh nhờ phức hợp CAP–cAMP đẩy repressor rời khỏi vùng vận hành",
            "Operon phiên mã ở mức trung bình do RNA polymerase tự vượt qua vị trí gắn repressor",
            "Gen điều hòa lacI tạm ngừng phiên mã để tế bào chuyển sang tiêu thụ nguồn đường khác"
          ],
          "a": 0,
          "exp": "CAP chỉ hỗ trợ RNA polymerase chứ không thể thay thế hay đẩy repressor ra khỏi operator."
        },
        {
          "n": 173,
          "q": "Theo ví dụ biệt hóa tế bào trong slide, tế bào tuyến tụy, tế bào thủy tinh thể phôi và tế bào máu lần lượt biểu hiện nhóm gen đặc trưng nào?",
          "o": [
            "Tuyến tụy: insulin; Thủy tinh thể: crystallin; Tế bào máu: hemoglobin",
            "Tuyến tụy: hemoglobin; Thủy tinh thể: insulin; Tế bào máu: crystallin",
            "Cả ba loại tế bào đều chỉ biểu hiện các gen mã hóa enzyme đường phân",
            "Tuyến tụy: crystallin; Thủy tinh thể: hemoglobin; Tế bào máu: insulin"
          ],
          "a": 0,
          "exp": "Tế bào chuyên hóa bật các gen đặc thù cho chức năng mô, bên cạnh các gen giữ nhà (như enzyme đường phân)."
        },
        {
          "n": 174,
          "q": "Khái niệm \"tế bào gốc\" (stem cell) và quá trình biệt hóa tế bào được giải thích như thế nào trong bài giảng?",
          "o": [
            "Tế bào chưa biệt hóa hoàn toàn; dưới tín hiệu phát triển, các nhóm gen bật/tắt tạo tế bào chuyên hóa",
            "Tế bào đã hoàn tất biệt hóa, mất toàn bộ ADN trong nhân và không còn khả năng phân chia tạo mô mới",
            "Nhóm tế bào nguyên thủy chỉ tồn tại ở vi khuẩn E. coli giúp chúng thích nghi với môi trường dinh dưỡng",
            "Quá trình xóa bỏ nhân và các nhiễm sắc thể không cần thiết để tế bào đạt hình thái chức năng riêng"
          ],
          "a": 0,
          "exp": "Chương trình bật/tắt gen chọn lọc biến tế bào gốc thành các loại tế bào có hình thái và chức năng riêng biệt."
        },
        {
          "n": 175,
          "q": "Ba mức độ điều hòa biểu hiện gen chính ở tế bào nhân thực là gì?",
          "o": [
            "Trước phiên mã (chromatin), phiên mã (promoter, enhancer, TF) và sau phiên mã (RNA, giải mã, protein)",
            "Điều hòa theo mô hình operon cảm ứng, operon ức chế và cơ chế ức chế ngược hoạt tính enzyme đầu chuỗi chính",
            "Ba bước tuần tự trong phản ứng nhân bản ADN gồm biến tính mạch khuôn, gắn mồi và kéo dài chuỗi mới",
            "Ba giai đoạn phân chia vật chất di truyền của sinh vật đa bào gồm nguyên phân, giảm phân và thụ tinh"
          ],
          "a": 0,
          "exp": "Tế bào nhân thực kiểm soát biểu hiện gen nhiều tầng từ đóng gói nhiễm sắc chất đến số phận protein."
        },
        {
          "n": 176,
          "q": "Sự khác biệt giữa dị nhiễm sắc (heterochromatin) và chromatin ở trạng thái mở đối với phiên mã là gì?",
          "o": [
            "Heterochromatin đóng xoắn chặt nên khó phiên mã; chromatin mở lỏng giúp bộ máy phiên mã dễ tiếp cận",
            "Heterochromatin là vùng tháo xoắn mạnh nhất nên luôn duy trì tốc độ tổng hợp phân tử mARN rất cao",
            "Chromatin mở chỉ gồm các phức hợp protein histone tự do mà hoàn toàn không chứa sợi ADN mạch kép",
            "Cả heterochromatin và chromatin mở đều ngăn cản hoàn toàn RNA polymerase tiếp cận trình tự gen đích đó"
          ],
          "a": 0,
          "exp": "Mức độ đóng xoắn chromatin quyết định khả năng tiếp cận của nhân tố phiên mã và RNA polymerase."
        },
        {
          "n": 177,
          "q": "Acetyl hóa histone (gắn nhóm acetyl vào gốc lysine trên đuôi histone) tác động thế nào đến chromatin?",
          "o": [
            "Giảm lực hút giữa histone và ADN, làm chromatin mở lỏng và thuận lợi cho phiên mã",
            "Tăng lực hút tĩnh điện giữa histone và ADN, làm chromatin đóng xoắn chặt và tắt gen",
            "Cắt đứt liên kết phosphodiester làm tách rời hoàn toàn đoạn ADN khỏi lõi nucleosome",
            "Thay thế trực tiếp các gốc base nitơ làm biến đổi trình tự nucleotide trên mạch khuôn"
          ],
          "a": 0,
          "exp": "Nhóm acetyl trung hòa điện tích dương trên đuôi histone, mở lỏng cấu trúc nucleosome để kích hoạt phiên mã."
        },
        {
          "n": 178,
          "q": "Lưu ý khoa học nào về methyl hóa histone và phosphoryl hóa histone được nhấn mạnh trong bài giảng?",
          "o": [
            "Methyl hóa histone có thể hoạt hóa hoặc ức chế tùy vị trí và mức độ; phosphoryl hóa có thể phối hợp tháo xoắn",
            "Mọi phản ứng methyl hóa trên đuôi histone đều luôn dẫn đến đóng xoắn chặt chromatin và tắt gen vĩnh viễn",
            "Mọi phản ứng phosphoryl hóa trên đuôi histone đều làm gãy mạch đôi ADN và kích hoạt quá trình chết tế bào sớm",
            "Protein histone có cấu trúc bền vững tuyệt đối nên không bao giờ trải qua các biến đổi hóa học thuận nghịch"
          ],
          "a": 0,
          "exp": "Hiệu ứng của biến đổi histone phụ thuộc vào vị trí gốc amino acid cụ thể và bối cảnh phân tử."
        },
        {
          "n": 179,
          "q": "Methyl hóa ADN thường gây ra tác động gì và liên quan đến hiện tượng ghi dấu bộ gen (genomic imprinting) ra sao?",
          "o": [
            "Thường giảm phiên mã, duy trì bất hoạt gen lâu dài và tạo khác biệt biểu hiện tùy nguồn gốc cha hay mẹ",
            "Luôn kích thích RNA polymerase bám chặt hơn vào promoter và làm tăng cường phiên mã gấp hàng trăm lần",
            "Là dạng đột biến cấu trúc gây mất đoạn nhiễm sắc thể và làm thay đổi trình tự bộ ba mã hóa trên gen",
            "Chỉ xảy ra chọn lọc trên các phân tử tARN trưởng thành ngoài tế bào chất mà không tác động lên nhân"
          ],
          "a": 0,
          "exp": "Dấu methyl hóa ADN khóa trạng thái bất hoạt gen trong biệt hóa và ghi dấu nguồn gốc bố/mẹ của alen."
        },
        {
          "n": 180,
          "q": "Di truyền biểu sinh (epigenetic inheritance) khác với đột biến gen ở điểm cơ bản nào?",
          "o": [
            "Truyền lại trạng thái điều hòa biểu hiện gen qua phân bào mà không đổi trình tự nucleotide ADN",
            "Trực tiếp làm đảo lộn, thêm hoặc mất các cặp base A, T, G, C trong vùng mã hóa của gen cấu trúc",
            "Chỉ xuất hiện ở các loài vi khuẩn sơ hạch khi chúng trao đổi plasmid kháng kháng sinh với nhau",
            "Hoàn toàn giống đột biến gen về cơ chế biến đổi hóa học trên mạch đơn ADN và hệ quả tiến hóa"
          ],
          "a": 0,
          "exp": "Biến đổi biểu sinh dựa trên các dấu hóa học trên ADN/histone chứ không làm đổi trình tự mã di truyền."
        },
        {
          "n": 181,
          "q": "Cấu trúc một gen nhân thực tiêu biểu theo sơ đồ bài giảng bao gồm những thành phần đáng chú ý nào?",
          "o": [
            "Promoter, yếu tố kiểm soát gần, enhancer, exon, intron, vùng kết thúc và tín hiệu đầu 3′",
            "Chỉ gồm vùng vận hành operator nằm kề promoter và cụm ba gen cấu trúc lacZ, lacY, lacA",
            "Chỉ gồm duy nhất các đoạn exon nối liên tiếp nhau mà không có vùng điều hòa hay intron",
            "Chỉ bao gồm cấu trúc mũ 5′, vùng gắn tiểu phần ribosome và chuỗi poly-A ở tận cùng đầu 3′"
          ],
          "a": 0,
          "exp": "Gen nhân thực có cấu trúc điều hòa phức tạp với nhiều trình tự kiểm soát gần và từ xa."
        },
        {
          "n": 182,
          "q": "Vùng tăng cường (enhancer) và yếu tố kiểm soát gần khác với promoter ở đặc điểm nào?",
          "o": [
            "Yếu tố kiểm soát gần nằm sát promoter; enhancer nằm xa gen hoặc trong intron, gắn activator tăng phiên mã",
            "Enhancer nằm trên tiểu phần lớn của ribosome; promoter là trình tự đặc hiệu nằm trên phân tử tARN",
            "Enhancer trực tiếp mã hóa các chuỗi amino acid thiết yếu giúp kéo dài cấu trúc bậc một của protein",
            "Enhancer là trình tự điều hòa đặc trưng chỉ có ở vi khuẩn sơ hạch để thay thế cho vùng vận hành"
          ],
          "a": 0,
          "exp": "Enhancer giống như công tắc điều khiển từ xa giúp tăng cường hiệu quả phiên mã của gen đích."
        },
        {
          "n": 183,
          "q": "Trình tự 5 bước tương tác giữa chất hoạt hóa (activator), enhancer và promoter để khởi đầu phiên mã ở tế bào nhân thực là gì?",
          "o": [
            "Activator gắn enhancer → ADN uốn vòng đưa enhancer gần promoter → nối protein điều hòa và TF chung → tuyển RNA pol II → tổng hợp RNA",
            "Enhancer tách rời khỏi mạch ADN → di chuyển tự do tới promoter → cắt bỏ toàn bộ intron → gắn mũ 5′ → khởi đầu dịch mã tạo protein mới",
            "RNA polymerase II bám vào enhancer trước → trượt ngược dọc theo sợi ADN về promoter → giải phóng activator → kết thúc phiên mã",
            "Activator phân giải lõi histone tại promoter → chuyển trực tiếp đoạn enhancer thành mARN → xuất nhân → tổng hợp chuỗi polypeptide"
          ],
          "a": 0,
          "exp": "Sự uốn cong tạo vòng của ADN giúp activator trên enhancer tiếp xúc trực tiếp với phức hệ khởi đầu tại promoter."
        },
        {
          "n": 184,
          "q": "Vai trò của nhân tố phiên mã chung (TF chung) và nhân tố phiên mã đặc trưng ở tế bào nhân thực là gì?",
          "o": [
            "TF chung khởi đầu phiên mã nhiều gen; TF đặc trưng quyết định gen nào bật ở từng tế bào chuyên hóa",
            "TF chung thực hiện cắt bỏ đoạn intron; TF đặc trưng xúc tác gắn thêm đuôi poly-A ở đầu 3′ mARN",
            "TF chung chỉ hoạt động ở vi khuẩn sơ hạch; TF đặc trưng chỉ có trong bộ gen của virus nhân thực",
            "Cả TF chung và TF đặc trưng đều có nhiệm vụ gắn dấu ubiquitin và phân hủy protein tại proteasome"
          ],
          "a": 0,
          "exp": "Tổ hợp các nhân tố phiên mã đặc trưng từng mô quyết định tính chuyên hóa biểu hiện gen."
        },
        {
          "n": 185,
          "q": "Ba bước xử lý RNA sơ cấp (pre-mRNA) ở tế bào nhân thực góp phần điều hòa sau phiên mã như thế nào?",
          "o": [
            "Gắn mũ 5′, cắt nối loại intron/nối exon và gắn đuôi poly-A đầu 3′ giúp bảo vệ, xuất nhân và giải mã",
            "Cắt bỏ toàn bộ các đoạn exon mang mã di truyền và chỉ giữ lại các đoạn intron làm khuôn dịch mã",
            "Sử dụng enzyme phiên mã ngược chuyển toàn bộ phân tử pre-mRNA thành đoạn ADN mạch kép bền vững",
            "Gắn thêm các lõi protein histone vào đầu 5′ nhằm đóng gói chặt pre-mRNA trước khi ra tế bào chất"
          ],
          "a": 0,
          "exp": "Chỉ những bản phiên mã được xử lý hoàn chỉnh mới có thể xuất nhân và dịch mã hiệu quả."
        },
        {
          "n": 186,
          "q": "Cắt nối thay thế (alternative RNA splicing, ví dụ ở gen Troponin T) tạo ra kết quả gì?",
          "o": [
            "Từ một tiền mARN sơ cấp tạo nhiều mARN trưởng thành và tổng hợp các dạng protein khác nhau",
            "Loại bỏ hoàn toàn các đoạn exon mã hóa và chỉ giữ lại các đoạn intron để tạo chuỗi polypeptide",
            "Nhân đôi số lượng bản sao của gen cấu trúc trong nhân tế bào trước khi bắt đầu phiên mã",
            "Ngăn cản tiền mARN gắn đuôi poly-A ở đầu 3′ khiến bản phiên mã nhanh chóng bị phân giải"
          ],
          "a": 0,
          "exp": "Ghép nối các tổ hợp exon khác nhau giúp một gen duy nhất tạo ra nhiều biến thể protein."
        },
        {
          "n": 187,
          "q": "Độ bền (thời gian tồn tại) của mRNA trong tế bào chất ảnh hưởng thế nào đến biểu hiện gen?",
          "o": [
            "mRNA tồn tại càng lâu thì dịch mã nhiều lượt tạo nhiều protein; phân hủy nhanh làm giảm lượng protein",
            "mRNA bị enzyme phân hủy càng nhanh thì tốc độ giải mã càng tăng và lượng protein tạo ra càng nhiều",
            "Độ bền của mRNA không ảnh hưởng đến lượng protein vì mỗi mRNA chỉ được ribosome dịch mã một lần",
            "Mọi phân tử mRNA nhân thực sau khi xuất nhân đều tồn tại vĩnh viễn suốt vòng đời của tế bào"
          ],
          "a": 0,
          "exp": "Tuổi thọ mRNA quyết định tổng số chuỗi polypeptide được dịch mã trước khi mRNA bị giáng hóa."
        },
        {
          "n": 188,
          "q": "Tế bào kiểm soát quá trình giải mã của mRNA trưởng thành bằng cách nào?",
          "o": [
            "Protein điều hòa gắn lên trình tự mRNA làm ngăn cản hoặc giảm khả năng ribosome dịch mã",
            "Chuyển đổi toàn bộ các bộ ba mở đầu AUG trên mRNA thành các bộ ba kết thúc dịch mã",
            "Vận chuyển ngược các phân tử mRNA trưởng thành quay trở lại nhân để gắn vào chromatin",
            "Phân hủy toàn bộ các phân tử tARN tự do đang mang amino acid trong vùng tế bào chất"
          ],
          "a": 0,
          "exp": "Dù mRNA đã có mặt ở tế bào chất, protein ức chế dịch mã có thể chặn ribosome khởi đầu giải mã."
        },
        {
          "n": 189,
          "q": "Các hình thức điều hòa sau giải mã ở cấp độ protein trước khi phân hủy gồm những gì?",
          "o": [
            "Cắt bỏ đoạn polypeptide, gắn nhóm hóa học hoạt hóa chức năng và định vị đúng vị trí tế bào",
            "Thực hiện phản ứng phiên mã ngược chuyển chuỗi polypeptide thành trình tự ADN mạch kép",
            "Gắn cấu trúc mũ 5′ và đuôi poly-A vào tận cùng đầu N để bảo vệ chuỗi polypeptide mới tạo",
            "Đưa chuỗi polypeptide mới tổng hợp trở lại nhân để cắt nối loại bỏ intron tại spliceosome"
          ],
          "a": 0,
          "exp": "Polypeptide sau dịch mã cần hoàn thiện hóa học và vận chuyển đúng bào quan để thực hiện chức năng."
        },
        {
          "n": 190,
          "q": "Phức hợp proteasome và phân tử ubiquitin phối hợp với nhau như thế nào?",
          "o": [
            "Ubiquitin đánh dấu protein đích; proteasome nhận diện dấu này và phân giải protein thành peptide",
            "Ubiquitin hỗ trợ gấp cuộn đúng cấu hình không gian; proteasome xúc tác tổng hợp chuỗi polypeptide",
            "Proteasome gắn trực tiếp chuỗi ubiquitin lên sợi ADN mạch kép để khóa chặt quá trình phiên mã",
            "Ubiquitin vận chuyển mRNA trưởng thành qua lỗ màng nhân; proteasome gắn mũ 5′ bảo vệ mRNA"
          ],
          "a": 0,
          "exp": "Hệ thống ubiquitin–proteasome loại bỏ chọn lọc các protein hư hỏng hoặc không còn cần thiết."
        },
        {
          "n": 191,
          "q": "Trình tự chuỗi kiểm soát sau phiên mã đầy đủ ở tế bào nhân thực là gì?",
          "o": [
            "RNA sơ cấp → xử lý/cắt nối → mRNA trưởng thành → độ bền và giải mã → polypeptide → biến đổi/định vị → protein hoạt động hay phân hủy",
            "Chuỗi polypeptide → RNA sơ cấp → mRNA trưởng thành → gắn đuôi poly-A → phiên mã ngược tạo ADN khuôn → lưu trữ trong nhân tế bào",
            "mRNA trưởng thành → cắt nối loại bỏ intron → gắn vào vùng khởi động promoter → hoạt hóa histone → phân hủy tại phức hợp proteasome nhỏ",
            "Gắn dấu ubiquitin → khởi đầu phiên mã → gắn mũ 5′ → tổng hợp tiền mARN → xuất nhân → nhân đôi nhiễm sắc thể trước phân bào"
          ],
          "a": 0,
          "exp": "Thông tin di truyền đi qua nhiều chốt kiểm soát liên hoàn từ RNA sơ cấp đến protein trưởng thành."
        },
        {
          "n": 192,
          "q": "Thuật ngữ \"CAP\" và \"cAMP\" trong điều hòa lac operon lần lượt có ý nghĩa gì?",
          "o": [
            "CAP: protein hoạt hóa phiên mã; cAMP: phân tử tín hiệu gắn CAP, tăng khi glucose thấp",
            "CAP: protein ức chế bám operator; cAMP: chất cảm ứng allolactose làm mở lac operon",
            "CAP: cấu trúc mũ 5′ bảo vệ mARN; cAMP: enzyme trực tiếp phân giải đường lactose",
            "CAP: vùng vận hành của operon; cAMP: vùng khởi động nơi RNA polymerase bám vào"
          ],
          "a": 0,
          "exp": "Phức hợp CAP–cAMP đóng vai trò yếu tố điều hòa dương tính kích thích RNA polymerase bám promoter."
        },
        {
          "n": 193,
          "q": "Sai lệch nghiêm trọng trong cơ chế điều hòa biểu hiện gen ở cơ thể đa bào có thể dẫn đến hậu quả bệnh lý nào được nêu trong bài giảng?",
          "o": [
            "Góp phần gây ra nhiều rối loạn bệnh lý, trong đó có ung thư",
            "Biến đổi trực tiếp tế bào nhân thực của người thành tế bào vi khuẩn",
            "Làm tiêu biến hoàn toàn lớp màng sinh chất bao quanh mọi tế bào mô",
            "Chỉ làm thay đổi sắc tố bề mặt như màu tóc mà không ảnh hưởng cơ quan"
          ],
          "a": 0,
          "exp": "Khi các gen kiểm soát phân bào bị bật/tắt sai lệch, tế bào mất kiểm soát tăng sinh dẫn đến ung thư."
        },
        {
          "n": 194,
          "q": "Tóm tắt sơ đồ khái quát điều hòa biểu hiện gen ở vi khuẩn so với tế bào nhân thực:",
          "o": [
            "Vi khuẩn: chủ yếu phiên mã qua operon (repressor và CAP–cAMP); Nhân thực: nhiều tầng trước, trong và sau phiên mã",
            "Vi khuẩn: chủ yếu điều hòa qua cắt nối thay thế và proteasome; Nhân thực: chủ yếu điều hòa qua mô hình operon",
            "Cả vi khuẩn và tế bào nhân thực đều chỉ sử dụng duy nhất cơ chế ức chế ngược hoạt tính enzyme ở tế bào chất",
            "Vi khuẩn chỉ có kiểm soát âm tính không có kiểm soát dương tính; Nhân thực chỉ điều hòa ở mức cấu trúc chromatin"
          ],
          "a": 0,
          "exp": "Tổ chức bộ gen và màng nhân tạo nên sự khác biệt về tầng bậc điều hòa giữa sơ hạch và chân hạch."
        },
        {
          "n": 195,
          "q": "Thuật ngữ \"Alternative splicing\" và \"Proteasome\" lần lượt chỉ cấu trúc/quá trình nào?",
          "o": [
            "Alternative splicing: cắt nối RNA tạo nhiều mRNA khác nhau; Proteasome: phức hợp phân hủy protein gắn ubiquitin",
            "Alternative splicing: nhân đôi sợi ADN mạch kép trong nhân; Proteasome: phức hợp tổng hợp chuỗi polypeptide hoàn chỉnh",
            "Alternative splicing: biến đổi hóa học trên đuôi histone; Proteasome: phức hợp cắt nối loại bỏ intron khỏi mRNA",
            "Alternative splicing: vận chuyển lactose qua màng tế bào; Proteasome: cụm enzyme tổng hợp amino acid tryptophan"
          ],
          "a": 0,
          "exp": "Đây là hai cơ chế điều hòa hậu phiên mã quan trọng giúp đa dạng hóa sản phẩm protein và kiểm soát tuổi thọ protein."
        },
        {
          "n": 196,
          "q": "Trong điều hòa lac operon, vai trò của lactose và phức hợp CAP–cAMP được phân công như thế nào?",
          "o": [
            "Lactose gỡ sự ức chế bằng cách bất hoạt repressor; CAP–cAMP quyết định mức tăng tốc phiên mã",
            "Lactose trực tiếp hoạt hóa protein CAP; phân tử cAMP gắn vào và làm bất hoạt repressor lacI",
            "Cả lactose và phức hợp CAP–cAMP đều gắn vào vùng kết thúc terminator để kéo dài bản phiên mã mARN",
            "Phức hợp CAP–cAMP chỉ hoạt động khi môi trường vắng mặt lactose nhằm thay thế chất cảm ứng"
          ],
          "a": 0,
          "exp": "Gỡ bỏ repressor là điều kiện cần để mở operon; CAP–cAMP là yếu tố khuếch đại phiên mã khi thiếu glucose."
        },
        {
          "n": 197,
          "q": "Trong nhân tế bào nhân thực, đuôi protein histone nhô ra khỏi cấu trúc nào và có thể chịu những biến đổi hóa học nào?",
          "o": [
            "Nhô ra khỏi nucleosome; chịu acetyl hóa, methyl hóa hoặc phosphoryl hóa làm đổi cấu trúc chromatin",
            "Nhô ra khỏi tiểu phần lớn ribosome; chịu cắt nối thay thế để tạo nhiều biến thể chuỗi polypeptide",
            "Nhô ra khỏi màng nhân ngoài; chịu gắn chuỗi ubiquitin để đưa đi phân hủy tại phức hợp proteasome",
            "Nhô ra khỏi màng trong ty thể; trực tiếp xúc tác quá trình phosphoryl hóa tổng hợp phân tử ATP"
          ],
          "a": 0,
          "exp": "Biến đổi hóa học trên đuôi histone làm thay đổi mức độ đóng xoắn chromatin và khả năng tiếp cận gen."
        },
        {
          "n": 198,
          "q": "Thuật ngữ \"Chromatin\" trong bảng thuật ngữ Chương 10 được định nghĩa ngắn gọn là gì?",
          "o": [
            "Phức hợp giữa phân tử ADN và các protein, trong đó có histone",
            "Đơn vị điều hòa gen ở vi khuẩn gồm vùng promoter và operator",
            "Phân tử tín hiệu nội bào gắn với CAP khi nồng độ glucose thấp",
            "Trình tự ADN điều hòa từ xa nơi các protein hoạt hóa gắn vào"
          ],
          "a": 0,
          "exp": "Mức độ đóng gói của chromatin quyết định khả năng tiếp cận của bộ máy phiên mã ở tế bào nhân thực."
        },
        {
          "n": 199,
          "q": "Thuật ngữ \"Gene expression\" (Biểu hiện gen) trong bảng thuật ngữ Chương 10 là gì?",
          "o": [
            "Quá trình sử dụng thông tin của gen để tạo RNA hoặc protein",
            "Quá trình cắt nối thay thế các đoạn intron trong tiền mARN",
            "Quá trình đánh dấu và phân hủy protein bởi hệ thống ubiquitin",
            "Quá trình tiếp hợp và trao đổi chéo giữa các NST tương đồng"
          ],
          "a": 0,
          "exp": "Biểu hiện gen chuyển hóa thông tin di truyền thành các sản phẩm thực hiện chức năng sinh học trong tế bào."
        },
        {
          "n": 200,
          "q": "Thuật ngữ \"Repressor\" trong bảng thuật ngữ Chương 10 chỉ phân tử nào?",
          "o": [
            "Protein ức chế phiên mã khi gắn vào vùng vận hành operator",
            "Phân tử đường nhỏ làm thay đổi cấu hình để bật lac operon",
            "Enzyme trực tiếp xúc tác phản ứng sinh tổng hợp tryptophan",
            "Nhân tố phiên mã chung hỗ trợ RNA polymerase II ở nhân thực"
          ],
          "a": 0,
          "exp": "Repressor do gen điều hòa mã hóa, đóng vai trò yếu tố kiểm soát âm tính trong operon vi khuẩn."
        }
      ]
    },
    {
      "id": "ck_c11",
      "title": "Chương 11: Kỹ thuật di truyền",
      "short": "Chương 11",
      "questions": [
        {
          "n": 201,
          "q": "Kỹ thuật di truyền và kỹ thuật tái tổ hợp ADN (recombinant DNA technology) được định nghĩa như thế nào?",
          "o": [
            "Thao tác trực tiếp trên ADN để phân lập, cắt, nối, chuyển, nhân bản gen; tái tổ hợp ADN là ghép ADN từ hai nguồn khác nhau",
            "Thao tác chọn giống qua lai hữu tính giữa hai cá thể khác dòng thuần nhằm tích lũy các tổ hợp tính trạng mới qua nhiều thế hệ",
            "Quá trình nhân đôi bán bảo tồn của phân tử ADN diễn ra tự nhiên trong nhân tế bào ở pha S của chu kỳ phân bào nguyên phân",
            "Phương pháp nhuộm băng nhiễm sắc thể bằng thuốc nhuộm đặc hiệu để quan sát hình thái và lập công thức bộ nhiễm sắc thể"
          ],
          "a": 0,
          "exp": "Kỹ thuật tái tổ hợp ADN cho phép cắt, ghép các đoạn ADN từ những nguồn sinh vật khác nhau."
        },
        {
          "n": 202,
          "q": "Tạo dòng gen (gene cloning) là gì và vai trò của vector trong quá trình này là gì?",
          "o": [
            "Tạo nhiều bản sao của một gen mong muốn; vector là phương tiện vận chuyển mang gen vào tế bào chủ để nhân bản",
            "Phân lập và loại bỏ gen đột biến khỏi bộ gen; vector là enzyme cắt giới hạn nhận biết trình tự đặc hiệu trên ADN",
            "Phân tách các đoạn ADN theo kích thước trên gel; vector là chất nhuộm huỳnh quang gắn xen giúp hiện băng dưới tia UV",
            "Tổng hợp chuỗi polypeptide trong ống nghiệm không cần tế bào; vector đóng vai trò làm khung cố định các ribosome"
          ],
          "a": 0,
          "exp": "Tế bào chủ tiếp nhận vector tái tổ hợp và nhân lên tạo nhiều bản sao gen."
        },
        {
          "n": 203,
          "q": "Trình tự sáu bước khái quát của quá trình tạo dòng gen là gì?",
          "o": [
            "Thu nhận gen → Cắt gen và vector → Nối tạo ADN tái tổ hợp → Biến nạp vào tế bào chủ → Chọn lọc → Nuôi cấy nhân bản",
            "Tách chiết ADN khuôn → Biến tính nhiệt → Gắn cặp mồi xuôi ngược → Kéo dài mạch mới → Điện di gel → Soi tia tử ngoại",
            "Đưa vector nguyên vẹn vào tế bào chủ → Cắt mở vòng trong tế bào → Nối đoạn gen bằng helicase → Nuôi cấy → Tinh sạch",
            "Nối trực tiếp gen đích với vector vòng → Cắt đôi ADN tái tổ hợp → Nhuộm chọn lọc → Biến nạp vào vi khuẩn → Nhân bản"
          ],
          "a": 0,
          "exp": "Quy trình chuẩn gồm: Cắt → Nối → Biến nạp vào tế bào → Chọn lọc → Nhân dòng/biểu hiện."
        },
        {
          "n": 204,
          "q": "Các mục đích ứng dụng chính của tạo dòng gen được nêu trong bài giảng gồm những gì?",
          "o": [
            "Nghiên cứu cấu trúc, chức năng, điều hòa gen; sản xuất protein tái tổ hợp; ứng dụng y học, nông nghiệp, công nghiệp và môi trường",
            "Chỉ dùng để nhuộm phân biệt vi khuẩn Gram dương với Gram âm và xác định hình thái khuẩn lạc trên môi trường thạch dinh dưỡng",
            "Chỉ phục vụ việc đối chiếu dấu vân tay cơ học trong hồ sơ hành chính và xác định nhóm máu hệ ABO bằng phản ứng ngưng kết",
            "Làm giảm dần số lượng bộ nhiễm sắc thể của cây trồng đa bội nhằm rút ngắn thời gian sinh trưởng trong điều kiện nhân tạo"
          ],
          "a": 0,
          "exp": "Tạo dòng gen cung cấp cả nguồn vật liệu gen để nghiên cứu lẫn nhà máy sinh học sản xuất protein quy mô lớn."
        },
        {
          "n": 205,
          "q": "Phân biệt giữa \"tạo dòng gen\" và \"biểu hiện gen\":",
          "o": [
            "Tạo dòng gen nhấn mạnh nhân bản đoạn ADN; biểu hiện gen nhấn mạnh tế bào dùng thông tin gen tổng hợp RNA và protein",
            "Tạo dòng gen nhằm trực tiếp tổng hợp chuỗi protein tái tổ hợp; biểu hiện gen chỉ thực hiện sao chép tạo thêm bản sao ADN",
            "Mọi đoạn gen sau khi gắn vào vector và tạo dòng trong tế bào chủ đều tự động phiên mã và dịch mã tạo ra protein hoạt động",
            "Hai khái niệm hoàn toàn đồng nghĩa vì tế bào vi khuẩn luôn đồng thời nhân đôi ADN ngoại lai và tổng hợp protein tương ứng"
          ],
          "a": 0,
          "exp": "Muốn gen tạo dòng biểu hiện thành protein, vector cần có thêm vùng điều hòa phiên mã và giải mã phù hợp."
        },
        {
          "n": 206,
          "q": "Vai trò tự nhiên của enzyme giới hạn (restriction enzyme) ở vi khuẩn là gì?",
          "o": [
            "Nhận biết trình tự đặc hiệu và cắt ADN ngoại lai như ADN thực khuẩn thể để bảo vệ vi khuẩn",
            "Xúc tác tháo xoắn kép giúp vi khuẩn tăng tốc độ nhân đôi nhiễm sắc thể trong phân bào",
            "Hàn gắn các đoạn Okazaki trên mạch ra chậm trong quá trình sao chép ADN của vi khuẩn",
            "Xúc tác trùng hợp các đơn phân đường để tổng hợp lớp vỏ polysaccharide bao quanh màng tế bào"
          ],
          "a": 0,
          "exp": "Enzyme giới hạn cắt đứt ADN virus xâm nhập thành các mảnh nhỏ, ngăn virus nhân lên."
        },
        {
          "n": 207,
          "q": "Vi khuẩn tự bảo vệ ADN của chính mình khỏi bị cắt bởi enzyme giới hạn nội sinh bằng cơ chế nào?",
          "o": [
            "Enzyme methylase gắn nhóm methyl (–CH₃) lên một số base A hoặc C tại vị trí nhận biết trên ADN chủ",
            "Bao bọc toàn bộ nhiễm sắc thể vòng của vi khuẩn bằng lớp màng nhân kép giàu phospholipid bảo vệ",
            "Chuyển đổi tạm thời toàn bộ bộ gen ADN mạch kép thành các phân tử ARN mạch đơn bền vững",
            "Vận chuyển và tiết toàn bộ phân tử enzyme giới hạn ra môi trường ngoài ngay sau khi tổng hợp"
          ],
          "a": 0,
          "exp": "Sự methyl hóa tại trình tự nhận biết ngăn cản enzyme giới hạn nhận diện và cắt ADN của chính vi khuẩn."
        },
        {
          "n": 208,
          "q": "Quy ước danh pháp đặt tên enzyme giới hạn (như EcoRI) được giải thích như thế nào?",
          "o": [
            "E: chữ đầu tên chi; co: hai chữ đầu tên loài; R: chủng vi khuẩn; I: số La Mã chỉ thứ tự phát hiện",
            "E: ký hiệu enzyme cắt; co: khả năng cắt đôi hai mạch; R: tốc độ phản ứng; I: nhiệt độ hoạt động tối ưu",
            "Ghép từ họ tên các nhà khoa học phân lập ra enzyme cùng số thứ tự thí nghiệm trong phòng nghiên cứu",
            "Ký hiệu theo loại đầu cắt tạo thành, thành phần cặp base giàu G–C và số liên kết hydro bị phá vỡ"
          ],
          "a": 0,
          "exp": "Tương tự, TaqI là enzyme giới hạn thứ nhất được phân lập từ vi khuẩn Thermus aquaticus."
        },
        {
          "n": 209,
          "q": "Đặc điểm trình tự nhận biết của enzyme giới hạn và liên kết bị cắt đứt là gì?",
          "o": [
            "Trình tự dài 4–6 cặp base, đối xứng nghịch đảo (palindromic như 5′-GAATTC-3′); cắt liên kết phosphodiester",
            "Trình tự dài khoảng 100 cặp base nằm ở vùng đầu mút nhiễm sắc thể; cắt đứt các liên kết hydro giữa hai mạch",
            "Trình tự không đặc hiệu phân bố rải rác khắp bộ gen; cắt ngẫu nhiên mọi liên kết glycosidic giữa đường và base",
            "Trình tự đặc hiệu chỉ xuất hiện trên mạch đơn ARN trưởng thành; cắt liên kết peptide của protein đi kèm"
          ],
          "a": 0,
          "exp": "Tính đối xứng nghịch đảo giúp enzyme cắt cả hai mạch tại các vị trí đối xứng, tạo đầu bằng hoặc đầu dính."
        },
        {
          "n": 210,
          "q": "Phân biệt đầu bằng (blunt end, ví dụ PvuII) và đầu dính (sticky end, ví dụ HindIII):",
          "o": [
            "Đầu bằng cắt hai mạch cùng vị trí không có đoạn nhô; đầu dính cắt lệch tạo đoạn đơn mạch ngắn nhô ra bổ sung nhau",
            "Đầu bằng cắt lệch tạo đoạn đơn mạch nhô dài; đầu dính cắt thẳng hai mạch kết thúc ngang bằng nhau tại trục đối xứng",
            "Đầu dính được tạo ra bởi enzyme PvuII và không bắt cặp được; đầu bằng do enzyme HindIII tạo ra với hiệu suất nối cao",
            "Đầu bằng có thể tự bắt cặp hydro ổn định giữa hai phân tử; đầu dính không thể hàn gắn lại bằng enzyme DNA ligase"
          ],
          "a": 0,
          "exp": "Đầu dính có đoạn đơn mạch nhô ra bắt cặp bổ sung được với đầu tương thích, giúp DNA ligase nối dễ dàng hơn."
        },
        {
          "n": 211,
          "q": "Vì sao việc ghép nối hai đoạn ADN có \"đầu dính\" (sticky ends) tương thích lại thuận lợi hơn so với \"đầu bằng\" (blunt ends)?",
          "o": [
            "Các đoạn đơn mạch nhô ra tự bắt cặp hydro tạm thời, định vị ổn định để DNA ligase tạo liên kết phosphodiester",
            "Các đầu dính có khả năng tự hình thành trực tiếp liên kết phosphodiester bền vững mà không cần đến enzyme DNA ligase",
            "Các đoạn ADN mang đầu bằng bị mất hoàn toàn nhóm phosphate ở đầu 5′ nên enzyme ligase không nhận diện được",
            "Các đầu dính có thể tự gắn trực tiếp vào vector vòng nguyên vẹn mà không cần cắt trước bằng enzyme giới hạn"
          ],
          "a": 0,
          "exp": "Sự bắt cặp bổ sung giữa các đầu nhô giúp giữ hai đoạn ADN áp sát đúng vị trí cho ligase hoạt động."
        },
        {
          "n": 212,
          "q": "Trong kỹ thuật điện di trên gel, vì sao ADN di chuyển về phía cực dương và đoạn nào đi nhanh hơn?",
          "o": [
            "ADN tích điện âm do nhóm phosphate nên chạy về cực dương; đoạn ADN ngắn đi qua lỗ gel nhanh và xa hơn đoạn dài",
            "ADN tích điện dương do các gốc base nitơ nên chạy về cực âm; đoạn ADN dài có khối lượng lớn đi nhanh hơn đoạn ngắn",
            "ADN trung hòa về điện nên di chuyển theo chiều trọng lực và lực ly tâm; tốc độ không phụ thuộc chiều dài phân tử",
            "ADN tích điện âm chạy về cực dương nhưng đoạn giàu cặp G–C luôn di chuyển nhanh hơn đoạn giàu A–T cùng kích thước"
          ],
          "a": 0,
          "exp": "Khung đường–phosphate mang điện âm kéo ADN về cực dương, còn mạng lưới gel phân tách theo kích thước."
        },
        {
          "n": 213,
          "q": "Năm yếu tố chính ảnh hưởng đến tốc độ di chuyển của ADN trong điện di gel là gì?",
          "o": [
            "Kích thước đoạn ADN, điện thế, thành phần dung dịch đệm, nồng độ gel và nhiệt độ",
            "Áp suất khí quyển, cường độ ánh sáng, độ ẩm môi trường, nồng độ kháng sinh và số lượng ribosome",
            "Tỷ lệ cặp base A/T, độ tuổi tế bào chủ, chiều dài đuôi poly-A, protein histone và cấu trúc mũ 5′",
            "Loại thuốc nhuộm huỳnh quang, độ dài bước sóng tia UV, thời gian soi gel và kích thước giếng nạp"
          ],
          "a": 0,
          "exp": "Kích thước đoạn ADN, hiệu điện thế, dung dịch đệm (pH/ion), nồng độ gel và nhiệt độ quyết định tốc độ điện di."
        },
        {
          "n": 214,
          "q": "Khoảng kích thước ADN phân tách phù hợp của gel Polyacrylamide và gel Agarose theo slide là bao nhiêu?",
          "o": [
            "Polyacrylamide: khoảng 6–1.000 bp (đoạn nhỏ); Agarose: khoảng 70–10.000 bp (đoạn lớn hơn)",
            "Polyacrylamide: khoảng 70–10.000 bp (đoạn lớn); Agarose: khoảng 6–1.000 bp (đoạn nhỏ hơn)",
            "Cả gel Polyacrylamide và gel Agarose đều chỉ phân tách hiệu quả các đoạn ADN ngắn dưới 50 bp",
            "Polyacrylamide tách đoạn trên 100.000 bp; Agarose dùng để phân tách toàn bộ nhiễm sắc thể nguyên vẹn"
          ],
          "a": 0,
          "exp": "Gel polyacrylamide có lỗ nhỏ nên phân giải tốt đoạn ngắn 6–1.000 bp; gel agarose dùng cho đoạn lớn 70–10.000 bp."
        },
        {
          "n": 215,
          "q": "Cách quan sát băng ADN sau điện di và vai trò của thang chuẩn marker (DNA ladder) là gì?",
          "o": [
            "Nhuộm huỳnh quang (ethidium bromide) rồi soi UV thấy băng sáng; đối chiếu với marker đã biết kích thước để ước lượng chiều dài",
            "Quan sát trực tiếp bằng mắt thường dưới ánh sáng trắng; thang chuẩn marker dùng để cắt nhỏ các đoạn ADN trước khi nạp giếng",
            "Quan sát bản gel dưới kính hiển vi điện tử truyền qua; thang chuẩn marker có tác dụng ổn định hiệu điện thế trong bể điện di",
            "Đo độ đục quang học của dung dịch đệm chạy gel; thang chuẩn marker đóng vai trò enzyme ligase giữ cố định các phân tử ADN"
          ],
          "a": 0,
          "exp": "Nếu băng mẫu đi xa hơn băng marker lớn thì đoạn mẫu nhỏ hơn; nếu nằm gần giếng nạp hơn thì đoạn mẫu lớn hơn."
        },
        {
          "n": 216,
          "q": "Khi đọc kết quả điện di, sự khác biệt giữa mẫu chỉ có 1 băng rõ và mẫu có nhiều băng là gì?",
          "o": [
            "Một băng rõ cho thấy mẫu chủ yếu gồm các phân tử ADN cùng kích thước; nhiều băng cho thấy mẫu có nhiều đoạn khác kích thước",
            "Một băng rõ chứng tỏ mẫu chứa toàn ADN mạch đơn; nhiều băng chứng tỏ mẫu đã bị lẫn tạp protein và chuỗi polypeptide",
            "Một băng rõ cho thấy mẫu ADN đã bị phân hủy hoàn toàn; nhiều băng chứng tỏ mẫu ADN ban đầu đạt độ tinh khiết tuyệt đối",
            "Số lượng băng phát sáng quan sát được trên gel điện di luôn tương ứng chính xác với số lượng nhiễm sắc thể trong nhân tế bào"
          ],
          "a": 0,
          "exp": "Mỗi băng phát huỳnh quang tập hợp các phân tử ADN có chiều dài tương đương nhau."
        },
        {
          "n": 217,
          "q": "Bài giảng minh họa phương pháp RAPD (khuếch đại ngẫu nhiên bằng mồi ngắn) để phân tích đa hình di truyền trên quần thể loài nào?",
          "o": [
            "Quần thể Ochichela cincta",
            "Quần thể vi khuẩn E. coli",
            "Dòng thực khuẩn thể lambda",
            "Giống lúa chuyển gen Bt"
          ],
          "a": 0,
          "exp": "Sự khác biệt về vị trí và số lượng băng điện di RAPD phản ánh tính đa hình di truyền của quần thể Ochichela cincta."
        },
        {
          "n": 218,
          "q": "Bốn đặc điểm cần có của một vector chuyển gen hiệu quả theo bài giảng là gì?",
          "o": [
            "Kích thước nhỏ; tự nhân đôi độc lập; có vị trí nhận biết duy nhất với enzyme giới hạn chọn; có dấu chuẩn di truyền",
            "Kích thước rất lớn; không thể tự nhân đôi; có hàng chục điểm cắt của cùng một enzyme; không mang dấu chuẩn chọn lọc",
            "Cấu trúc dạng ARN mạch đơn; phụ thuộc hoàn toàn vào bộ máy sao chép của virus; tự tiêu hủy nhanh sau khi biến nạp",
            "Có khả năng phá hủy nhiễm sắc thể tế bào chủ; không cần điểm khởi đầu sao chép; chỉ nhân bản được trong ống nghiệm"
          ],
          "a": 0,
          "exp": "Vector cần nhỏ gọn, tự sao chép độc lập, mở vòng tại 1 điểm cắt xác định và mang dấu chuẩn chọn lọc."
        },
        {
          "n": 219,
          "q": "Vì sao vector chuyển gen cần có vị trí nhận biết DUY NHẤT đối với enzyme giới hạn được lựa chọn?",
          "o": [
            "Để cắt mở vector tại đúng một vị trí xác định, tránh cắt vector thành nhiều mảnh vụn",
            "Để ngăn không cho enzyme giới hạn nhận diện và cắt mở cấu trúc vòng của phân tử vector",
            "Để phân tử vector tự động phân hủy nhanh chóng sau khi đưa đoạn gen lạ vào tế bào chủ",
            "Để có thể chèn đồng thời hàng trăm đoạn gen khác nhau vào nhiều vị trí rải rác trên vector"
          ],
          "a": 0,
          "exp": "Nếu có nhiều vị trí nhận biết của cùng một enzyme, vector sẽ bị cắt nát thành nhiều đoạn rời rạc."
        },
        {
          "n": 220,
          "q": "Đặc điểm của vector Plasmid và kích thước đoạn ADN ngoại lai tối đa nó có thể mang theo slide là gì?",
          "o": [
            "ADN vòng ngoài NST vi khuẩn, tự nhân đôi, thường mang gen kháng kháng sinh; chuyển được đoạn đến khoảng 10.000 bp",
            "ADN mạch thẳng phân lập từ tế bào người, có tâm động và telomere; mang được đoạn ADN lớn đến khoảng 1,5 triệu bp",
            "Vỏ protein bao bọc hệ gen ARN của virus động vật; mang được các đoạn gen ngoại lai kích thước đến khoảng 20.000 bp",
            "Phân tử ARN vòng nằm trong nhân tế bào thực vật; chỉ có thể mang được các đoạn gen rất ngắn dưới khoảng 100 bp"
          ],
          "a": 0,
          "exp": "Plasmid là vector phổ biến nhất ở vi khuẩn, mang gen kháng kháng sinh giúp chọn lọc tế bào nhận."
        },
        {
          "n": 221,
          "q": "Vector thực khuẩn thể (bacteriophage) được cải biến như thế nào và mang được đoạn ADN kích thước bao nhiêu theo slide?",
          "o": [
            "Loại bỏ một số vùng gen gây sinh tan tế bào chủ rồi thay bằng ADN cần chuyển; mang đoạn đến khoảng 20.000 bp",
            "Bổ sung thêm tâm động, đầu mút telomere và điểm khởi đầu sao chép nấm men; mang đoạn đến khoảng 1,5 triệu bp",
            "Loại bỏ toàn bộ lớp vỏ protein capsid và chỉ dùng cho tế bào thực vật; mang đoạn có kích thước nhỏ hơn 10.000 bp",
            "Gắn thêm gen kháng kháng sinh để ngăn virus xâm nhiễm vào vi khuẩn chủ; mang đoạn kích thước tối đa khoảng 500 bp"
          ],
          "a": 0,
          "exp": "Vector phage có sức chứa gấp đôi plasmid thông thường (khoảng ≤ 20.000 bp)."
        },
        {
          "n": 222,
          "q": "Ba thành phần chức năng của nhiễm sắc thể nhân thực được thiết kế trong vector YAC (Yeast Artificial Chromosome) và sức chứa tối đa của nó là gì?",
          "o": [
            "Điểm khởi đầu sao chép (ori), tâm động và đầu mút (telomeres); mang đoạn ADN rất lớn lên đến khoảng 1,5 triệu bp",
            "Vùng promoter, vùng vận hành operator và gen chỉ thị lacZ; mang đoạn ADN kích thước tối đa khoảng 10.000 bp",
            "Cấu trúc mũ 5′, các đoạn intron không mã hóa và đuôi poly-A; mang đoạn ADN kích thước tối đa khoảng 20.000 bp",
            "Lớp vỏ capsid protein, ống đuôi thực khuẩn thể và sợi gai bám; mang đoạn ADN kích thước tối đa khoảng 50.000 bp"
          ],
          "a": 0,
          "exp": "Nhờ có ori, centromere và telomere, YAC duy trì ổn định các đoạn ADN khổng lồ trong tế bào nấm men."
        },
        {
          "n": 223,
          "q": "Sau khi đưa vector tái tổ hợp vào tế bào vi khuẩn (biến nạp), quần thể tế bào thường gồm ba nhóm nào?",
          "o": [
            "Tế bào không nhận plasmid; tế bào nhận plasmid không tái tổ hợp; tế bào nhận plasmid tái tổ hợp",
            "Nhóm tế bào nhân sơ không có màng nhân; nhóm tế bào nhân thực hoàn chỉnh; nhóm hạt virus tự do",
            "Nhóm tế bào mang bộ nhiễm sắc thể đơn bội; nhóm tế bào lưỡng bội; nhóm tế bào đa bội đột biến",
            "Nhóm tế bào chỉ tổng hợp mARN; nhóm tế bào chỉ tổng hợp tARN; nhóm tế bào chỉ tổng hợp rARN"
          ],
          "a": 0,
          "exp": "Bước chọn lọc và sàng lọc nhằm phân lập riêng nhóm thứ ba (tế bào mang plasmid tái tổ hợp có đoạn chèn)."
        },
        {
          "n": 224,
          "q": "Trong thí nghiệm chọn lọc bằng plasmid mang gen kháng ampicillin và gen kháng tetracycline (có điểm cắt BamHI nằm trong gen kháng tetracycline), kiểu hình của tế bào nhận <b>plasmid tái tổ hợp</b> là gì?",
          "o": [
            "Kháng ampicillin nhưng mất khả năng kháng tetracycline (nhạy tetracycline)",
            "Kháng đồng thời cả hai loại kháng sinh ampicillin và tetracycline",
            "Nhạy cảm và bị tiêu diệt bởi cả hai loại ampicillin và tetracycline",
            "Nhạy cảm với ampicillin nhưng vẫn giữ nguyên khả năng kháng tetracycline"
          ],
          "a": 0,
          "exp": "Đoạn ADN chèn tại BamHI làm bất hoạt gen kháng tetracycline (insertional inactivation), trong khi gen kháng ampicillin vẫn hoạt động."
        },
        {
          "n": 225,
          "q": "Trong thí nghiệm chọn lọc kháng sinh trên, tế bào không nhận plasmid và tế bào nhận plasmid không tái tổ hợp có đặc điểm kháng thuốc lần lượt là gì?",
          "o": [
            "Không nhận plasmid: không kháng thuốc nào; nhận plasmid không tái tổ hợp: kháng cả ampicillin và tetracycline",
            "Không nhận plasmid: kháng cả hai loại thuốc; nhận plasmid không tái tổ hợp: chỉ kháng duy nhất ampicillin",
            "Cả hai nhóm tế bào đều nhạy cảm và chết hoàn toàn khi nuôi cấy trên môi trường thạch chứa ampicillin",
            "Cả hai nhóm tế bào đều kháng tetracycline mạnh nhưng hoàn toàn nhạy cảm trên môi trường có ampicillin"
          ],
          "a": 0,
          "exp": "Kháng ampicillin giúp loại bỏ tế bào chưa nhận plasmid; nhạy tetracycline giúp nhận diện plasmid có đoạn chèn."
        },
        {
          "n": 226,
          "q": "Vì sao kiểu hình kháng ampicillin và nhạy tetracycline chỉ được coi là bước sàng lọc ban đầu?",
          "o": [
            "Không phải mọi tế bào nhạy tetracycline đều chắc chắn mang đúng đoạn gen đích nên cần xác nhận thêm bằng phương pháp phân tử",
            "Kháng sinh ampicillin có thể gây đột biến ngẫu nhiên trên toàn bộ nhiễm sắc thể vi khuẩn chỉ sau một chu kỳ phân bào mới",
            "Các phân tử plasmid tái tổ hợp thường tự động bị phân hủy và biến mất hoàn toàn sau khoảng năm phút nuôi cấy trên thạch",
            "Kháng sinh tetracycline có tác dụng kích thích tế bào vi khuẩn chưa nhận plasmid nhân đôi nhanh hơn hẳn các dòng mang plasmid"
          ],
          "a": 0,
          "exp": "Cần kiểm tra lại (như cắt giới hạn/điện di, PCR hoặc giải trình tự) để khẳng định đúng đoạn gen chèn."
        },
        {
          "n": 227,
          "q": "Kỹ thuật PCR do ai mô tả năm 1985 (đoạt giải Nobel 1993) và sử dụng enzyme chịu nhiệt nào từ vi khuẩn Thermus aquaticus?",
          "o": [
            "Kary Mullis; enzyme Taq polymerase",
            "Watson và Crick; enzyme ADN polymerase I",
            "Hershey và Chase; enzyme giới hạn EcoRI",
            "Meselson và Stahl; enzyme DNA ligase"
          ],
          "a": 0,
          "exp": "Taq polymerase chịu được nhiệt độ cao của bước biến tính nên phản ứng PCR có thể chạy tự động nhiều chu kỳ."
        },
        {
          "n": 228,
          "q": "Sáu thành phần cần thiết của một phản ứng PCR bao gồm những gì?",
          "o": [
            "ADN khuôn, cặp mồi (primer), dNTP, Taq polymerase, dung dịch đệm và máy luân nhiệt",
            "mARN khuôn, tARN vận chuyển, ribosome, amino acid tự do, ARN polymerase và đĩa thạch",
            "Plasmid vòng, enzyme EcoRI, DNA ligase, ethidium bromide, gel agarose và đèn tia UV",
            "ADN khuôn, protein histone, phân tử ubiquitin, phức hợp proteasome, ATP và helicase"
          ],
          "a": 0,
          "exp": "PCR khuếch đại đoạn ADN đặc hiệu in vitro nhờ khuôn, cặp mồi xuôi/ngược, dNTP, Taq polymerase, buffer và máy luân nhiệt."
        },
        {
          "n": 229,
          "q": "Ba giai đoạn trong một chu kỳ phản ứng PCR diễn ra theo đúng trình tự nào?",
          "o": [
            "Biến tính (Denaturation) → Gắn mồi (Annealing) → Kéo dài (Extension)",
            "Gắn mồi (Annealing) → Biến tính (Denaturation) → Kéo dài (Extension)",
            "Biến tính (Denaturation) → Kéo dài (Extension) → Gắn mồi (Annealing)",
            "Kéo dài (Extension) → Gắn mồi (Annealing) → Biến tính (Denaturation)"
          ],
          "a": 0,
          "exp": "Gia nhiệt tách hai mạch (biến tính) → hạ nhiệt cho mồi bắt cặp (gắn mồi) → Taq polymerase tổng hợp 5′→3′ (kéo dài)."
        },
        {
          "n": 230,
          "q": "Diễn biến cụ thể của bước Biến tính (Denaturation) và Gắn mồi (Annealing) trong một chu kỳ PCR là gì?",
          "o": [
            "Biến tính: gia nhiệt phá liên kết hydro tách ADN thành hai mạch đơn; Gắn mồi: hạ nhiệt cho cặp mồi bắt cặp bổ sung vào hai đầu đích",
            "Biến tính: hạ nhiệt độ dung dịch xuống khoảng 4°C để cố định mạch khuôn; Gắn mồi: đun sôi ở 100°C để hoạt hóa đầu 3′-OH của mồi",
            "Biến tính: cắt đứt các liên kết phosphodiester trên khung đường–phosphate; Gắn mồi: dùng enzyme DNA ligase nối cặp mồi vào mạch khuôn",
            "Biến tính: Taq polymerase tổng hợp đồng thời hai mạch ADN bổ sung mới; Gắn mồi: phân hủy toàn bộ cặp mồi dư thừa sau khi khuếch đại"
          ],
          "a": 0,
          "exp": "Tính đặc hiệu của PCR phụ thuộc đáng kể vào trình tự và điều kiện nhiệt độ ở bước gắn mồi."
        },
        {
          "n": 231,
          "q": "Vai trò của cặp mồi (mồi xuôi và mồi ngược) trong phản ứng PCR là gì?",
          "o": [
            "Xác định hai đầu ranh giới vùng đích cần khuếch đại và cung cấp đầu 3′-OH cho Taq polymerase kéo dài",
            "Phá vỡ trực tiếp các liên kết hydro giữa hai mạch bổ sung của ADN khuôn thay cho bước gia nhiệt",
            "Duy trì độ pH ổn định cùng nồng độ ion Mg²⁺ tối ưu cho hoạt tính của enzyme trong dung dịch đệm",
            "Nhận biết và thủy phân các đoạn ADN ngoại lai không mong muốn nằm ngoài vùng trình tự cần nhân bản"
          ],
          "a": 0,
          "exp": "Vì ADN polymerase chỉ kéo dài từ đầu 3′-OH có sẵn nên thiếu cặp mồi phù hợp sẽ không khuếch đại được vùng đích."
        },
        {
          "n": 232,
          "q": "Số bản sao ADN đích lý thuyết tạo thành sau n chu kỳ PCR (thường chạy 20–40 chu kỳ) và thực tế phản ứng diễn ra như thế nào?",
          "o": [
            "Lý thuyết tăng xấp xỉ 2ⁿ lần; thực tế về sau chậm lại do cạn dần nguyên liệu (dNTP, mồi) và giảm hoạt tính enzyme",
            "Lý thuyết tăng tuyến tính theo công thức 2 × n; thực tế tốc độ khuếch đại luôn giữ nguyên không đổi qua mọi chu kỳ",
            "Lý thuyết giảm đi một nửa sau mỗi chu kỳ biến tính nhiệt; thực tế chỉ còn lại vài bản sao nguyên vẹn sau 30 chu kỳ",
            "Lý thuyết tạo tối đa đúng 40 bản sao sau 40 chu kỳ; thực tế số bản sao phụ thuộc duy nhất vào thể tích dung dịch đệm"
          ],
          "a": 0,
          "exp": "Sản phẩm của chu kỳ trước làm khuôn cho chu kỳ sau tạo cấp số nhân 2ⁿ ở giai đoạn đầu."
        },
        {
          "n": 233,
          "q": "Sự khác biệt cơ bản giữa PCR và tạo dòng gen (gene cloning) là gì?",
          "o": [
            "PCR khuếch đại đoạn ADN trong ống phản ứng nhờ chu kỳ nhiệt; tạo dòng gen đưa ADN vào vector và nhân bản trong tế bào sống",
            "PCR bắt buộc sử dụng tế bào vi khuẩn sống để sao chép gen; tạo dòng gen diễn ra hoàn toàn vô bào trong máy luân nhiệt",
            "PCR là kỹ thuật tổng hợp trực tiếp phân tử protein tinh khiết; tạo dòng gen là quy trình tổng hợp các đại phân tử lipid",
            "Hai kỹ thuật hoạt động theo nguyên lý đối lập nhau nên sản phẩm của PCR không bao giờ dùng để gắn vào vector tạo dòng"
          ],
          "a": 0,
          "exp": "PCR khuếch đại vô bào siêu nhanh và thường được dùng để tạo đoạn gen trước khi gắn vào vector tạo dòng."
        },
        {
          "n": 234,
          "q": "Các ứng dụng truyền thống của công nghệ sinh học được nêu trong bài giảng bao gồm những ví dụ nào?",
          "o": [
            "Nấm men sản xuất bia, rượu vang; vi khuẩn sản xuất phô mai, sữa chua, kháng sinh, rượu",
            "Kỹ thuật chuyển nhân tế bào soma để nhân bản vô tính động vật có vú như cừu Dolly",
            "Công nghệ giải trình tự thế hệ mới để đọc toàn bộ ba tỷ cặp base của bộ gen người",
            "Kỹ thuật quang khắc vi mạch sinh học để chế tạo các bộ xử lý và chip bán dẫn"
          ],
          "a": 0,
          "exp": "Công nghệ sinh học truyền thống khai thác vi sinh vật tự nhiên, còn kỹ thuật di truyền mở rộng khả năng bằng chuyển gen."
        },
        {
          "n": 235,
          "q": "Quy trình sản xuất protein tái tổ hợp bằng vi khuẩn hoặc nấm men diễn ra như thế nào?",
          "o": [
            "Gắn gen vào vector biểu hiện → đưa vào vi khuẩn hoặc nấm men → nuôi cấy cho gen biểu hiện → thu nhận và tinh sạch protein",
            "Đun sôi dịch nuôi cấy vi khuẩn ở nhiệt độ cao để phá vỡ màng tế bào và tự động kết hợp các amino acid thành protein đích",
            "Nạp trực tiếp đoạn gen mã hóa cùng hỗn hợp amino acid vào máy luân nhiệt PCR để tổng hợp hàng loạt chuỗi protein",
            "Chạy điện di dung dịch ADN trên bản gel agarose diện tích lớn để chuyển hóa trực tiếp trình tự gen thành protein tinh sạch"
          ],
          "a": 0,
          "exp": "Cần dùng vector biểu hiện có đủ tín hiệu điều hòa để tế bào chủ dịch mã ra lượng lớn protein mong muốn."
        },
        {
          "n": 236,
          "q": "Dược phẩm tái tổ hợp TPA (tissue plasminogen activator) có tác dụng sinh học gì?",
          "o": [
            "Xúc tác chuyển plasminogen thành plasmin, giúp phân giải fibrin làm tan cục máu đông",
            "Kích thích hoạt hóa tiểu cầu và đẩy nhanh quá trình hình thành cục máu đông tại vết thương",
            "Ức chế tổng hợp thành tế bào peptidoglycan nhằm tiêu diệt trực tiếp vi khuẩn gây bệnh lao",
            "Bổ sung tiền chất β-carotene giúp cơ thể người tổng hợp vitamin A phòng ngừa bệnh khô mắt"
          ],
          "a": 0,
          "exp": "Plasmin thủy phân mạng lưới fibrin của cục máu đông, giúp điều trị các bệnh lý tắc mạch."
        },
        {
          "n": 237,
          "q": "Thuật ngữ \"Pharming\" trong kỹ thuật di truyền chỉ ứng dụng nào?",
          "o": [
            "Sử dụng cây trồng hoặc vật nuôi biến đổi di truyền để sản xuất dược phẩm hay protein phục vụ y học",
            "Phương thức canh tác nông nghiệp hữu cơ truyền thống hoàn toàn không sử dụng phân bón hóa học",
            "Kỹ thuật phun chế phẩm thuốc trừ sâu sinh học chiết xuất từ vi khuẩn Bacillus thuringiensis trên đồng ruộng",
            "Quy trình nuôi cấy phân lập các chủng vi khuẩn kháng kháng sinh trên đĩa thạch dinh dưỡng trong phòng thí nghiệm"
          ],
          "a": 0,
          "exp": "Pharming ghép từ \"pharmaceutical\" (dược phẩm) và \"farming\" (nông nghiệp/chăn nuôi)."
        },
        {
          "n": 238,
          "q": "Ba ví dụ cây trồng chuyển gen trong nông nghiệp được nêu trong bài giảng gồm những gì?",
          "o": [
            "Lúa giàu β-carotene, cà chua kháng mặn và đậu nành chuyển gen Bt kháng côn trùng",
            "Ngô phát quang sinh học, khoai tây tổng hợp insulin người và bông vải kháng virus khảm",
            "Lúa mì quang hợp trong bóng tối, táo chịu băng giá và dưa hấu tam bội không hạt",
            "Cà phê loại bỏ hoàn toàn caffeine, chuối chứa vaccine uống và mía tích lũy đường siêu ngọt"
          ],
          "a": 0,
          "exp": "Ba ví dụ minh họa cải thiện dinh dưỡng (β-carotene), chịu bất lợi (kháng mặn) và kháng sâu hại (gen Bt)."
        },
        {
          "n": 239,
          "q": "Nguyên lý ứng dụng kỹ thuật di truyền trong xử lý ô nhiễm môi trường là gì?",
          "o": [
            "Nghiên cứu hoặc cải thiện khả năng chuyển hóa, phân hủy một số chất ô nhiễm của vi sinh vật",
            "Sử dụng trực tiếp các enzyme giới hạn của vi khuẩn để cắt đứt phân tử rác thải nhựa ngoài biển",
            "Phun lượng lớn các loại thuốc kháng sinh tổng hợp xuống vùng đất ô nhiễm để trung hòa hóa chất",
            "Dùng hệ thống máy luân nhiệt PCR công suất lớn để đun nóng và làm sạch trực tiếp nguồn nước thải"
          ],
          "a": 0,
          "exp": "Vi sinh vật biến đổi gen có thể được tối ưu hóa con đường chuyển hóa để xử lý các chất độc hại trong môi trường."
        },
        {
          "n": 240,
          "q": "Nguyên lý và cột mốc lịch sử nổi tiếng của kỹ thuật in dấu ADN (DNA fingerprinting) được nêu trong bài giảng là gì?",
          "o": [
            "Phân tích vùng ADN biến thiên cao từ mẫu tóc, máu để nhận diện cá thể; lần đầu phá hai vụ án năm 1983 và 1986 gần Narborough, Anh",
            "So sánh đường vân tay cơ học dưới kính hiển vi quang học để truy tìm nghi phạm; lần đầu áp dụng thành công trong vụ án năm 1928 tại Mỹ",
            "Đếm chính xác số lượng nhiễm sắc thể trong tế bào hồng cầu để xác định huyết thống; lần đầu áp dụng rộng rãi vào năm 1953 tại Anh",
            "Phân tích thành phần protein huyết tương bằng phương pháp sắc ký lỏng; lần đầu được công nhận trước tòa án hình sự vào năm 1993"
          ],
          "a": 0,
          "exp": "In dấu ADN giúp đối chiếu hồ sơ biến thiên ADN từ mẫu hiện trường (vụ án gần Narborough chứng minh 2 vụ có cùng thủ phạm)."
        },
        {
          "n": 241,
          "q": "Chất nhuộm huỳnh quang thường dùng để quan sát các băng ADN dưới tia tử ngoại (UV) sau khi chạy điện di là gì?",
          "o": [
            "Ethidium bromide",
            "Xanh methylen kiềm",
            "Thuốc nhuộm Feulgen",
            "Kháng sinh ampicillin"
          ],
          "a": 0,
          "exp": "Ethidium bromide gắn xen giữa các base của ADN và phát sáng dưới tia UV giúp hiện rõ vị trí các băng."
        },
        {
          "n": 242,
          "q": "Khi đối chiếu băng ADN mẫu với thang chuẩn marker (DNA ladder) trên cùng một gel điện di, kết quả băng mẫu di chuyển XA hơn một băng marker cho biết điều gì?",
          "o": [
            "Đoạn ADN mẫu có kích thước NHỎ hơn đoạn ADN marker đó",
            "Đoạn ADN mẫu có kích thước LỚN hơn đoạn ADN marker đó",
            "Đoạn ADN mẫu mang điện tích dương nên bị hút về cực âm nhanh hơn",
            "Đoạn ADN mẫu đã bị biến tính hoàn toàn thành protein"
          ],
          "a": 0,
          "exp": "Trong mạng lưới gel, phân tử càng nhỏ thì cản trở càng ít nên di chuyển càng nhanh và càng xa giếng nạp."
        },
        {
          "n": 243,
          "q": "Vì sao gen kháng kháng sinh trên plasmid thường được sử dụng làm dấu chuẩn di truyền (genetic marker)?",
          "o": [
            "Giúp phân biệt tế bào đã nhận plasmid sống được trên môi trường kháng sinh với tế bào chưa nhận bị tiêu diệt",
            "Giúp phân tử plasmid tự động cắt bỏ các đoạn ADN ngoại lai không mong muốn ngay khi vào tế bào vi khuẩn",
            "Giúp làm tăng điện tích âm và đẩy nhanh tốc độ di chuyển của plasmid khi chạy điện di trên gel agarose",
            "Giúp plasmid sáp nhập hoàn toàn vào nhiễm sắc thể chủ và chuyển hóa thành nhiễm sắc thể nhân thực"
          ],
          "a": 0,
          "exp": "Dấu chuẩn kháng kháng sinh cho phép chọn lọc nhanh các dòng tế bào đã tiếp nhận vector."
        },
        {
          "n": 244,
          "q": "Sắp xếp ba loại vector chuyển gen sau đây theo khả năng mang đoạn ADN ngoại lai từ NHỎ nhất đến LỚN nhất:",
          "o": [
            "Plasmid (≤ 10.000 bp) → Thực khuẩn thể (≤ 20.000 bp) → YAC (đến 1,5 triệu bp)",
            "YAC (≤ 10.000 bp) → Thực khuẩn thể (≤ 20.000 bp) → Plasmid (đến 1,5 triệu bp)",
            "Thực khuẩn thể (≤ 10.000 bp) → Plasmid (≤ 20.000 bp) → YAC (đến 1,5 triệu bp)",
            "Plasmid (≤ 20.000 bp) → YAC (≤ 50.000 bp) → Thực khuẩn thể (đến 1,5 triệu bp)"
          ],
          "a": 0,
          "exp": "Tùy kích thước gen cần chuyển mà chọn plasmid (gen nhỏ), phage (gen trung bình) hoặc YAC (đoạn gen rất lớn)."
        },
        {
          "n": 245,
          "q": "Thiết bị tự động thay đổi nhiệt độ qua các bước biến tính, gắn mồi và kéo dài trong phản ứng PCR được gọi là gì?",
          "o": [
            "Máy luân nhiệt (thermocycler)",
            "Máy ly tâm gradient mật độ",
            "Bể điện di ngang dùng gel",
            "Kính hiển vi huỳnh quang UV"
          ],
          "a": 0,
          "exp": "Máy luân nhiệt tự động lặp lại 20–40 chu kỳ nhiệt độ chính xác cho phản ứng PCR."
        },
        {
          "n": 246,
          "q": "Lưu ý khoa học quan trọng khi sử dụng hồ sơ in dấu ADN (DNA fingerprinting) trong điều tra hình sự là gì?",
          "o": [
            "Cần diễn giải đúng quy trình lấy mẫu, bảo quản, phân tích và kết hợp với các chứng cứ điều tra khác",
            "Chỉ cần thu được một sợi tóc bất kỳ tại hiện trường là đủ kết tội ngay mà không cần kiểm tra quy trình",
            "Kỹ thuật in dấu ADN chỉ cho kết quả tin cậy trên vi khuẩn và không thể áp dụng cho mẫu mô người",
            "Hai cá thể hoàn toàn không có quan hệ huyết thống vẫn luôn sở hữu hồ sơ in dấu ADN giống hệt nhau"
          ],
          "a": 0,
          "exp": "Tính chính xác của bằng chứng ADN phụ thuộc chặt chẽ vào quy trình thu giữ, bảo quản mẫu và bối cảnh điều tra tổng thể."
        },
        {
          "n": 247,
          "q": "Trong kỹ thuật tái tổ hợp ADN, sản phẩm tạo thành khi nối đoạn ADN cần chuyển với vector nhờ enzyme DNA ligase được gọi là gì?",
          "o": [
            "ADN tái tổ hợp (recombinant DNA)",
            "Tiền mARN sơ khai (pre-mRNA)",
            "Đoạn mạch chậm Okazaki",
            "Phức hợp cắt nối spliceosome"
          ],
          "a": 0,
          "exp": "ADN tái tổ hợp kết hợp vật liệu di truyền từ hai nguồn khác nhau trên cùng một phân tử vector."
        },
        {
          "n": 248,
          "q": "Enzyme giới hạn cắt liên kết hóa học nào trên phân tử ADN và enzyme nào xúc tác hàn gắn lại liên kết đó?",
          "o": [
            "Cắt và nối lại liên kết phosphodiester trong khung đường–phosphate nhờ DNA ligase",
            "Cắt và nối lại các liên kết hydro giữa hai cặp base bổ sung nhờ enzyme helicase",
            "Cắt các liên kết peptide giữa hai đơn phân và nối lại nhờ enzyme peptidyl transferase",
            "Cắt liên kết ion giữa nhóm phosphate với Mg²⁺ và nối lại nhờ ADN polymerase I"
          ],
          "a": 0,
          "exp": "Enzyme giới hạn thủy phân liên kết phosphodiester trên hai mạch, còn DNA ligase tái lập liên kết này."
        },
        {
          "n": 249,
          "q": "Trong một chu kỳ PCR, bước nào quyết định trực tiếp tính đặc hiệu và ranh giới của vùng ADN đích sẽ được khuếch đại?",
          "o": [
            "Bước gắn mồi (Annealing) khi cặp mồi bắt cặp bổ sung vào hai đầu vùng đích",
            "Bước biến tính (Denaturation) khi gia nhiệt cao tách rời hai mạch ADN khuôn",
            "Bước nhuộm bản gel bằng ethidium bromide để quan sát băng dưới tia tử ngoại",
            "Bước ly tâm tốc độ cao để tách bỏ cặn mảnh vỡ tế bào trước khi nạp phản ứng"
          ],
          "a": 0,
          "exp": "Trình tự của cặp mồi và nhiệt độ gắn mồi quyết định vị trí bám đặc hiệu trên ADN khuôn."
        },
        {
          "n": 250,
          "q": "Trình tự tóm tắt 5 bước nhanh của quy trình công nghệ ADN tái tổ hợp (Mục 10 Chương 11) là gì?",
          "o": [
            "CẮT → NỐI → ĐƯA VÀO TẾ BÀO → CHỌN LỌC → NHÂN DÒNG / BIỂU HIỆN",
            "BIẾN TÍNH → GẮN MỒI → KÉO DÀI → ĐIỆN DI GEL → ĐỌC KẾT QUẢ",
            "PHIÊN MÃ → CẮT NỐI INTRON → GIẢI MÃ → GẤP CUỘN → HOÀN THIỆN",
            "CHỌN LỌC → CẮT GIỚI HẠN → NỐI LIGASE → ĐƯA VÀO TẾ BÀO CHỦ"
          ],
          "a": 0,
          "exp": "Đây là chuỗi thao tác cốt lõi xuyên suốt quy trình tạo dòng và biểu hiện gen tái tổ hợp."
        }
      ]
    }
  ],
  "mockExams": [
    {
      "id": "ck_de_1",
      "num": 1,
      "title": "Đề thi thử số 1",
      "questionCount": 50,
      "items": [
        {
          "n": 236,
          "p": [
            1,
            2,
            0,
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
          "n": 141,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 140,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 144,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 197,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 212,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 143,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 136,
          "p": [
            1,
            2,
            3,
            0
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
          "n": 96,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 111,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 94,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 218,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 122,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 209,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 31,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 142,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 27,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 75,
          "p": [
            3,
            2,
            0,
            1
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
          "n": 7,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 245,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 213,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 164,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 163,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 180,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 61,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 37,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 250,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 39,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 104,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 8,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 226,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 199,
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
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 191,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 248,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 173,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 93,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 220,
          "p": [
            0,
            3,
            1,
            2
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
          "n": 168,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 23,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 153,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 103,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 97,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 165,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 29,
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
            0,
            2,
            3
          ]
        }
      ]
    },
    {
      "id": "ck_de_2",
      "num": 2,
      "title": "Đề thi thử số 2",
      "questionCount": 50,
      "items": [
        {
          "n": 135,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 229,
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
          "n": 48,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 121,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 164,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 231,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 93,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 183,
          "p": [
            1,
            3,
            0,
            2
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
          "n": 113,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 94,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 237,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 243,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 30,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 167,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 161,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 238,
          "p": [
            2,
            1,
            3,
            0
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
          "n": 19,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 153,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 52,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 73,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 53,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 245,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 35,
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
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 158,
          "p": [
            2,
            1,
            0,
            3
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
          "n": 7,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 4,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 235,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 146,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 86,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 234,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 148,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 123,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 74,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 128,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 136,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 227,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 162,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 110,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 79,
          "p": [
            3,
            2,
            0,
            1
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
          "n": 138,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 170,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 159,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 225,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 195,
          "p": [
            3,
            0,
            2,
            1
          ]
        }
      ]
    },
    {
      "id": "ck_de_3",
      "num": 3,
      "title": "Đề thi thử số 3",
      "questionCount": 50,
      "items": [
        {
          "n": 132,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 7,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 108,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 171,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 154,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 189,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 196,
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
            1,
            3,
            0,
            2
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
          "n": 201,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 225,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 50,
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
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 175,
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
            1,
            0,
            2
          ]
        },
        {
          "n": 210,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 119,
          "p": [
            0,
            3,
            2,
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
          "n": 223,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 37,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 167,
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
            1,
            0,
            2,
            3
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
          "n": 130,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 199,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 231,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 239,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 83,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 69,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 180,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 234,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 229,
          "p": [
            3,
            2,
            0,
            1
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
          "n": 214,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 93,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 191,
          "p": [
            3,
            1,
            2,
            0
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
          "n": 89,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 245,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 111,
          "p": [
            1,
            2,
            3,
            0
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
          "n": 109,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 158,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 105,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 133,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 140,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 68,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 139,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 59,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 45,
          "p": [
            0,
            2,
            3,
            1
          ]
        }
      ]
    },
    {
      "id": "ck_de_4",
      "num": 4,
      "title": "Đề thi thử số 4",
      "questionCount": 50,
      "items": [
        {
          "n": 131,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 124,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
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
          "n": 31,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 87,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 244,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 97,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 50,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 170,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 25,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 151,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 215,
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
          "n": 108,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 12,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 207,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 191,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 177,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 216,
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
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 36,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 150,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 89,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 174,
          "p": [
            3,
            2,
            1,
            0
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
          "n": 56,
          "p": [
            3,
            1,
            2,
            0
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
          "n": 247,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 13,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 227,
          "p": [
            0,
            1,
            2,
            3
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
          "n": 206,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 228,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 156,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 113,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 239,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 141,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 158,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 59,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 138,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 129,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 160,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 114,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 91,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 163,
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
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 173,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 82,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 134,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 237,
          "p": [
            0,
            2,
            3,
            1
          ]
        }
      ]
    },
    {
      "id": "ck_de_5",
      "num": 5,
      "title": "Đề thi thử số 5",
      "questionCount": 50,
      "items": [
        {
          "n": 83,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 44,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 100,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 145,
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
            1,
            0,
            3
          ]
        },
        {
          "n": 22,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 228,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 139,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 236,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 112,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 149,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 231,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 5,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 98,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 88,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 180,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 189,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 122,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 104,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 13,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 225,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 82,
          "p": [
            2,
            1,
            0,
            3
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
          "n": 19,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 217,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 3,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 220,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 173,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 216,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 170,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 235,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 215,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 1,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 91,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 147,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 135,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 181,
          "p": [
            2,
            1,
            3,
            0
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
          "n": 193,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 120,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 172,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 78,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 198,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 59,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 45,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 163,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 157,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 234,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 107,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 93,
          "p": [
            1,
            2,
            3,
            0
          ]
        }
      ]
    },
    {
      "id": "ck_de_6",
      "num": 6,
      "title": "Đề thi thử số 6",
      "questionCount": 50,
      "items": [
        {
          "n": 179,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 124,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 87,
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
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 237,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 212,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 209,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 191,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 181,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 90,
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
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 91,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 134,
          "p": [
            1,
            2,
            0,
            3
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
          "n": 82,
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
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 230,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 121,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 104,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 160,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 228,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 235,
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
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 18,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 12,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 10,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 248,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 128,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 13,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 120,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 169,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 35,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 170,
          "p": [
            1,
            3,
            2,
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
          "n": 106,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 201,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 189,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 211,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 137,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 46,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 89,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 192,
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
            2,
            3,
            1
          ]
        },
        {
          "n": 118,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 173,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 155,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 55,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 229,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 96,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 110,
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
      "id": "ck_de_7",
      "num": 7,
      "title": "Đề thi thử số 7",
      "questionCount": 50,
      "items": [
        {
          "n": 244,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 123,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 136,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 249,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 86,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 112,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 232,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 167,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 218,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 141,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 182,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 114,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 219,
          "p": [
            1,
            2,
            3,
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
          "n": 171,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 111,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 195,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 238,
          "p": [
            2,
            0,
            1,
            3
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
          "n": 80,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 154,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 118,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 162,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 159,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 147,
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
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 33,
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
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 129,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 96,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 57,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 48,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 172,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 49,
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
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 56,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 243,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 217,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 97,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 239,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 26,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 166,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 250,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 137,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 165,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 30,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 99,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 59,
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
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 7,
          "p": [
            3,
            0,
            1,
            2
          ]
        }
      ]
    },
    {
      "id": "ck_de_8",
      "num": 8,
      "title": "Đề thi thử số 8",
      "questionCount": 50,
      "items": [
        {
          "n": 96,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 95,
          "p": [
            2,
            1,
            0,
            3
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
          "n": 145,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 192,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 67,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 117,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 186,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 86,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 31,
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
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 242,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 160,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 197,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 144,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 140,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 34,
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
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 21,
          "p": [
            0,
            1,
            3,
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
          "n": 193,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 174,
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
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 123,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 147,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 198,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 119,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 89,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 234,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 43,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 38,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 112,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 28,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 116,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 82,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 248,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 220,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 212,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 70,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 205,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 45,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 91,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 203,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 195,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 223,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 216,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 211,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 139,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 165,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 167,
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
      "id": "ck_de_9",
      "num": 9,
      "title": "Đề thi thử số 9",
      "questionCount": 50,
      "items": [
        {
          "n": 149,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 232,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 169,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 155,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 208,
          "p": [
            2,
            3,
            1,
            0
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
          "n": 10,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 201,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 106,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 129,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 190,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 114,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 233,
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
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 42,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 130,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 192,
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
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 239,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 226,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 182,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 146,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 85,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 165,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 12,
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
          "n": 199,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 132,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 100,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 244,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 94,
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
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 36,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 188,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 203,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 205,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 17,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 143,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 92,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 52,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 230,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 50,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 177,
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
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 113,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 101,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 84,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 152,
          "p": [
            1,
            3,
            2,
            0
          ]
        }
      ]
    },
    {
      "id": "ck_de_10",
      "num": 10,
      "title": "Đề thi thử số 10",
      "questionCount": 50,
      "items": [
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
          "n": 17,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 158,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 95,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 173,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 134,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 63,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 8,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 214,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 162,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 87,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 125,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 210,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 248,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 190,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 177,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 110,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 2,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 166,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 113,
          "p": [
            1,
            0,
            2,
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
          "n": 42,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 147,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 69,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 249,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 153,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 102,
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
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 71,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 241,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 6,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 59,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 222,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 74,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 234,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 246,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 34,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 150,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 201,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 90,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 217,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 133,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 136,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 170,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 156,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 161,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 122,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 37,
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
            3,
            0,
            2
          ]
        }
      ]
    },
    {
      "id": "ck_de_11",
      "num": 11,
      "title": "Đề thi thử số 11",
      "questionCount": 50,
      "items": [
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
          "n": 121,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 114,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 164,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 197,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 210,
          "p": [
            3,
            2,
            0,
            1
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
          "n": 30,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 243,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 224,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 139,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 155,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 237,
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
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 198,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 106,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 202,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 57,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 201,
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
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 5,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 235,
          "p": [
            2,
            0,
            3,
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
          "n": 84,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 233,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 128,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 117,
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
            1,
            0,
            3
          ]
        },
        {
          "n": 144,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 102,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 120,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 14,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 194,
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
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 83,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 124,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 200,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 199,
          "p": [
            1,
            0,
            2,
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
          "n": 96,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 156,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 12,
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
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 58,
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
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 153,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 230,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 217,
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
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 159,
          "p": [
            1,
            3,
            2,
            0
          ]
        }
      ]
    },
    {
      "id": "ck_de_12",
      "num": 12,
      "title": "Đề thi thử số 12",
      "questionCount": 50,
      "items": [
        {
          "n": 84,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 50,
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
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 127,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 146,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 43,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 31,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 247,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 13,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 166,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 171,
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
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 145,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 219,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 93,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 229,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 96,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 91,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 194,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 198,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 1,
          "p": [
            1,
            0,
            2,
            3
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
          "n": 98,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 135,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 206,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 19,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 228,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 111,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 163,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 42,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 177,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 61,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 239,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 210,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 176,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 208,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 87,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 133,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 149,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 17,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 100,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 241,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 165,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 112,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 150,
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
          "n": 161,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 180,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 136,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 216,
          "p": [
            1,
            2,
            0,
            3
          ]
        }
      ]
    },
    {
      "id": "ck_de_13",
      "num": 13,
      "title": "Đề thi thử số 13",
      "questionCount": 50,
      "items": [
        {
          "n": 171,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 230,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 106,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 149,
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
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 187,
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
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 148,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 150,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 147,
          "p": [
            1,
            2,
            3,
            0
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
          "n": 120,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 204,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 151,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 244,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 214,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 225,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 248,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 152,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 84,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 219,
          "p": [
            1,
            0,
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
          "n": 113,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 1,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 168,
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
            0,
            1,
            2
          ]
        },
        {
          "n": 192,
          "p": [
            3,
            2,
            1,
            0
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
          "n": 81,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 160,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 129,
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
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 87,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 166,
          "p": [
            1,
            2,
            0,
            3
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
          "n": 142,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 163,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 44,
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
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 175,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 235,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 213,
          "p": [
            0,
            1,
            3,
            2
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
          "n": 24,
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
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 242,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 79,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 9,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 92,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 128,
          "p": [
            0,
            1,
            3,
            2
          ]
        }
      ]
    },
    {
      "id": "ck_de_14",
      "num": 14,
      "title": "Đề thi thử số 14",
      "questionCount": 50,
      "items": [
        {
          "n": 30,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 130,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 95,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 169,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 121,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 70,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 222,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 37,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 73,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 150,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 249,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 245,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 12,
          "p": [
            2,
            0,
            3,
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
          "n": 96,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 194,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 232,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 176,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 31,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 125,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 225,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 207,
          "p": [
            3,
            2,
            1,
            0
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
          "n": 53,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 141,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 157,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 199,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 92,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 75,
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
            1,
            3,
            0
          ]
        },
        {
          "n": 185,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 196,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 28,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 170,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 210,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 247,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 110,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 62,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 7,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 123,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 178,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 116,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 173,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 88,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 148,
          "p": [
            2,
            0,
            1,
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
          "n": 220,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 214,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 146,
          "p": [
            3,
            1,
            0,
            2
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
        }
      ]
    },
    {
      "id": "ck_de_15",
      "num": 15,
      "title": "Đề thi thử số 15",
      "questionCount": 50,
      "items": [
        {
          "n": 109,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 63,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 66,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 203,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 29,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 163,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 20,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 132,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 55,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 126,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 151,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 28,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 178,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 154,
          "p": [
            0,
            1,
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
          "n": 103,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 78,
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
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 14,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 233,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 98,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 146,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 52,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 65,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 181,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 241,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 53,
          "p": [
            1,
            0,
            3,
            2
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
          "n": 218,
          "p": [
            0,
            3,
            1,
            2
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
          "n": 5,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 242,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 214,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 229,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 38,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 184,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 213,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 194,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 249,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 22,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 129,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 155,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 228,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 137,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 77,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 195,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 107,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 135,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 191,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 144,
          "p": [
            3,
            1,
            2,
            0
          ]
        }
      ]
    },
    {
      "id": "ck_de_16",
      "num": 16,
      "title": "Đề thi thử số 16",
      "questionCount": 50,
      "items": [
        {
          "n": 203,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 188,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 90,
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
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 223,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 118,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 180,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 149,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 201,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 248,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 185,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 195,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 77,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 58,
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
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 100,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 210,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 14,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 244,
          "p": [
            3,
            1,
            0,
            2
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
          "n": 238,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 152,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 154,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 104,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 131,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 208,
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
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 32,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 206,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 101,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 2,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 81,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 189,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 31,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 186,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 69,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 215,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 171,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 48,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 125,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 27,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 110,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 21,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 79,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 8,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 137,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 114,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 144,
          "p": [
            0,
            2,
            1,
            3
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
          "n": 200,
          "p": [
            0,
            2,
            3,
            1
          ]
        }
      ]
    },
    {
      "id": "ck_de_17",
      "num": 17,
      "title": "Đề thi thử số 17",
      "questionCount": 50,
      "items": [
        {
          "n": 114,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 151,
          "p": [
            0,
            2,
            1,
            3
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
          "n": 199,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 64,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 245,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 142,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 7,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 212,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 217,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 160,
          "p": [
            1,
            3,
            0,
            2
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
          "n": 16,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 93,
          "p": [
            2,
            3,
            0,
            1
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
          "n": 53,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 224,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 179,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 129,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 250,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 42,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 34,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 19,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 144,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 69,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 85,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 135,
          "p": [
            2,
            1,
            3,
            0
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
          "n": 246,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 68,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 98,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 182,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 158,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 189,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 119,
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
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 6,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 74,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 171,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 132,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 115,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 228,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 153,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 105,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 242,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 203,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 9,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 214,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 120,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 192,
          "p": [
            2,
            3,
            0,
            1
          ]
        }
      ]
    },
    {
      "id": "ck_de_18",
      "num": 18,
      "title": "Đề thi thử số 18",
      "questionCount": 50,
      "items": [
        {
          "n": 115,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 111,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 195,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 124,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 213,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 88,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 237,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 185,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 172,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 190,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 86,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 64,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 120,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 46,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 203,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 1,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 128,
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
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 82,
          "p": [
            1,
            2,
            3,
            0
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
          "n": 178,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 159,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 197,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 209,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 2,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 20,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 242,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 4,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 216,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 151,
          "p": [
            1,
            3,
            2,
            0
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
          "n": 42,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 223,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 14,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 53,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 130,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 116,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 221,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 192,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 145,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 146,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 233,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 80,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 94,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 91,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 202,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 26,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 168,
          "p": [
            2,
            1,
            3,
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
          "n": 113,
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
      "id": "ck_de_19",
      "num": 19,
      "title": "Đề thi thử số 19",
      "questionCount": 50,
      "items": [
        {
          "n": 235,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 197,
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
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 199,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 114,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 92,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 100,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 193,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 112,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 166,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 61,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 115,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 78,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 118,
          "p": [
            0,
            1,
            2,
            3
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
          "n": 217,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 39,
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
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 198,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 81,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 152,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 122,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 245,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 249,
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
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 110,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 72,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 202,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 147,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 184,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 25,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 48,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 181,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 21,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 215,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 214,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 134,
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
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 224,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 136,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 91,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 94,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 163,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 201,
          "p": [
            1,
            0,
            2,
            3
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
          "n": 74,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 144,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 31,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 153,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 248,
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
      "id": "ck_de_20",
      "num": 20,
      "title": "Đề thi thử số 20",
      "questionCount": 50,
      "items": [
        {
          "n": 90,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 21,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 82,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 212,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 184,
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
            0,
            3
          ]
        },
        {
          "n": 243,
          "p": [
            1,
            2,
            3,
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
          "n": 170,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 179,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 132,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 74,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 45,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 92,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 105,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 34,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 111,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 250,
          "p": [
            1,
            3,
            0,
            2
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
          "n": 145,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 169,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 114,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 124,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 150,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 196,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 72,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 110,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 100,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 37,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 198,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 221,
          "p": [
            3,
            0,
            1,
            2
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
          "n": 158,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 13,
          "p": [
            3,
            1,
            0,
            2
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
          "n": 241,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 141,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 116,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 2,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 231,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 185,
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
            3,
            1,
            2
          ]
        },
        {
          "n": 86,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 227,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 208,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 213,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 183,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 71,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 174,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 234,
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
      "id": "ck_de_21",
      "num": 21,
      "title": "Đề thi thử số 21",
      "questionCount": 50,
      "items": [
        {
          "n": 141,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 169,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 244,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 104,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 15,
          "p": [
            2,
            1,
            3,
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
          "n": 243,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 200,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 130,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 154,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 93,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 157,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 159,
          "p": [
            2,
            1,
            3,
            0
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
          "n": 228,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 88,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 198,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 139,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 133,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 233,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 97,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 37,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 91,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 85,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 109,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 224,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 59,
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
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 61,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 29,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 147,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 192,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 21,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 210,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 33,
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
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 239,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 118,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 123,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 189,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 82,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 174,
          "p": [
            3,
            1,
            2,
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
          "n": 207,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 218,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 214,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 136,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 152,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 90,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 13,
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
      "id": "ck_de_22",
      "num": 22,
      "title": "Đề thi thử số 22",
      "questionCount": 50,
      "items": [
        {
          "n": 39,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 106,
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
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 200,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 226,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 47,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 203,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 166,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 121,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 116,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 111,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 176,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 41,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 195,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 219,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 214,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 43,
          "p": [
            1,
            2,
            3,
            0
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
          "n": 204,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 101,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 163,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 14,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 83,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 133,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 216,
          "p": [
            3,
            0,
            2,
            1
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
          "n": 150,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 175,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 169,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 190,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 129,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 179,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 26,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 109,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 60,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 187,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 244,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 94,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 100,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 66,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 27,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 239,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 55,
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
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 16,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 87,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 212,
          "p": [
            2,
            3,
            1,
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
          "n": 230,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 139,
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
      "id": "ck_de_23",
      "num": 23,
      "title": "Đề thi thử số 23",
      "questionCount": 50,
      "items": [
        {
          "n": 201,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 133,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 222,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 104,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 53,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 248,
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
            3,
            0,
            1
          ]
        },
        {
          "n": 47,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 80,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 108,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 173,
          "p": [
            0,
            1,
            3,
            2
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
          "n": 112,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 147,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 73,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 3,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 109,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 235,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 198,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 180,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 188,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 165,
          "p": [
            0,
            2,
            3,
            1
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
          "n": 159,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 32,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 227,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 250,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 114,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 8,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 92,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 118,
          "p": [
            1,
            2,
            3,
            0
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
          "n": 115,
          "p": [
            3,
            2,
            0,
            1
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
          "n": 160,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 231,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 98,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 30,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 111,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 189,
          "p": [
            1,
            2,
            0,
            3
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
          "n": 230,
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
            3,
            1,
            2
          ]
        },
        {
          "n": 168,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 213,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 66,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 243,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 7,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 191,
          "p": [
            3,
            2,
            0,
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
        }
      ]
    },
    {
      "id": "ck_de_24",
      "num": 24,
      "title": "Đề thi thử số 24",
      "questionCount": 50,
      "items": [
        {
          "n": 53,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 234,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 88,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 22,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 86,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 173,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 133,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 216,
          "p": [
            3,
            0,
            1,
            2
          ]
        },
        {
          "n": 163,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 171,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 150,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 116,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 169,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 250,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 208,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 90,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 55,
          "p": [
            0,
            3,
            1,
            2
          ]
        },
        {
          "n": 168,
          "p": [
            2,
            3,
            0,
            1
          ]
        },
        {
          "n": 7,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 46,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 186,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 69,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 89,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 202,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 149,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 126,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 230,
          "p": [
            0,
            1,
            2,
            3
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
          "n": 196,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 221,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 24,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 136,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 21,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 57,
          "p": [
            1,
            2,
            0,
            3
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
          "n": 134,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 215,
          "p": [
            0,
            1,
            3,
            2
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
          "n": 112,
          "p": [
            1,
            0,
            3,
            2
          ]
        },
        {
          "n": 45,
          "p": [
            2,
            0,
            1,
            3
          ]
        },
        {
          "n": 1,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 190,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 241,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 130,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 162,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 137,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 5,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 182,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 237,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 26,
          "p": [
            2,
            3,
            0,
            1
          ]
        }
      ]
    },
    {
      "id": "ck_de_25",
      "num": 25,
      "title": "Đề thi thử số 25",
      "questionCount": 50,
      "items": [
        {
          "n": 177,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 217,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 18,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 153,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 70,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 111,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 172,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 136,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 212,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 170,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 209,
          "p": [
            2,
            3,
            1,
            0
          ]
        },
        {
          "n": 182,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 142,
          "p": [
            0,
            2,
            3,
            1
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
          "n": 118,
          "p": [
            1,
            3,
            0,
            2
          ]
        },
        {
          "n": 223,
          "p": [
            0,
            1,
            2,
            3
          ]
        },
        {
          "n": 138,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 167,
          "p": [
            2,
            1,
            0,
            3
          ]
        },
        {
          "n": 180,
          "p": [
            1,
            2,
            3,
            0
          ]
        },
        {
          "n": 119,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 37,
          "p": [
            1,
            3,
            2,
            0
          ]
        },
        {
          "n": 155,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 53,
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
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 244,
          "p": [
            3,
            1,
            2,
            0
          ]
        },
        {
          "n": 5,
          "p": [
            3,
            2,
            1,
            0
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
          "n": 221,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 76,
          "p": [
            0,
            2,
            1,
            3
          ]
        },
        {
          "n": 50,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 140,
          "p": [
            3,
            2,
            1,
            0
          ]
        },
        {
          "n": 145,
          "p": [
            3,
            0,
            2,
            1
          ]
        },
        {
          "n": 61,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 208,
          "p": [
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 54,
          "p": [
            0,
            3,
            2,
            1
          ]
        },
        {
          "n": 225,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 43,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 246,
          "p": [
            3,
            2,
            0,
            1
          ]
        },
        {
          "n": 93,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 122,
          "p": [
            0,
            1,
            3,
            2
          ]
        },
        {
          "n": 59,
          "p": [
            0,
            2,
            3,
            1
          ]
        },
        {
          "n": 100,
          "p": [
            1,
            0,
            2,
            3
          ]
        },
        {
          "n": 166,
          "p": [
            2,
            1,
            3,
            0
          ]
        },
        {
          "n": 63,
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
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 187,
          "p": [
            3,
            1,
            0,
            2
          ]
        },
        {
          "n": 33,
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
            1,
            2,
            0,
            3
          ]
        },
        {
          "n": 247,
          "p": [
            2,
            0,
            3,
            1
          ]
        },
        {
          "n": 121,
          "p": [
            2,
            0,
            3,
            1
          ]
        }
      ]
    }
  ]
};

  if (!window.COURSES_DATA) window.COURSES_DATA = [];
  window.COURSES_DATA.push(COURSE_CUOI_KY);
  window.SUBJECTS_DATA = window.COURSES_DATA;
})();
