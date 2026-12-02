// ============================================================================
// MÔN HỌC: SINH HỌC ĐẠI CƯƠNG A1 (CUỐI KỲ) — 250 CÂU HỎI & 25 ĐỀ THI THỬ
// Tự động nối vào window.COURSES_DATA để hiển thị toàn hệ thống (Sidebar, Trang chủ, Live)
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
            "Protein và carbohydrate",
            "ADN và phospholipid"
          ],
          "a": 0,
          "exp": "NST gồm chủ yếu ADN và protein, giúp đóng gói, bảo vệ và phân phối vật chất di truyền."
        },
        {
          "n": 2,
          "q": "Chức năng chính của NST trong tế bào là gì?",
          "o": [
            "Tổng hợp ATP",
            "Tổ chức, đóng gói, bảo vệ và phân phối vật chất di truyền khi phân bào",
            "Vận chuyển chất qua màng",
            "Phân giải protein dư thừa"
          ],
          "a": 1,
          "exp": "NST giúp đóng gói gọn phân tử ADN dài và phân chia đồng đều cho các tế bào con."
        },
        {
          "n": 3,
          "q": "Đặc điểm của NST chính ở đa số sinh vật nhân sơ là gì?",
          "o": [
            "Nhiều NST thẳng trong nhân",
            "Một phân tử ADN dạng vòng nằm trong vùng nhân, không có màng nhân",
            "ADN mạch đơn gắn histone",
            "Nằm bên trong ty thể"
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
            "ADN trần không gắn protein",
            "Phức hợp ADN và protein ở trạng thái ít co đặc trong nhân tế bào chưa phân chia",
            "Các sợi vi ống của thoi phân bào",
            "Vùng tâm động của NST"
          ],
          "a": 1,
          "exp": "Ở kỳ trung gian, ADN kết hợp protein tạo sợi chromatin mảnh; khi phân bào mới co đặc thành NST."
        },
        {
          "n": 6,
          "q": "Hai đơn vị cấu trúc giống hệt nhau của một NST đã nhân đôi, gắn nhau tại tâm động được gọi là gì?",
          "o": [
            "Hai NST tương đồng",
            "Hai chromatid chị em",
            "Hai plasmid",
            "Hai nucleosome"
          ],
          "a": 1,
          "exp": "Sau khi nhân đôi ADN, NST kép gồm hai chromatid chị em dính nhau ở vùng tâm động."
        },
        {
          "n": 7,
          "q": "Vai trò của vùng tâm động (centromere) trên NST là gì?",
          "o": [
            "Khởi đầu phiên mã",
            "Giữ hai chromatid chị em liên kết và tạo kinetochore gắn thoi phân bào",
            "Tổng hợp rARN",
            "Bảo vệ đầu mút NST"
          ],
          "a": 1,
          "exp": "Tâm động gắn kết hai chromatid chị em và là nơi lắp ráp kinetochore bám vào vi ống thoi phân bào."
        },
        {
          "n": 8,
          "q": "Trình tự đúng của quá trình phân đôi (binary fission) ở vi khuẩn E. coli là gì?",
          "o": [
            "Tách tế bào → Sao chép ADN → Kéo dài tế bào",
            "Tăng trưởng và sao chép ADN → Phân bố bản sao khi tế bào kéo dài → Tạo vách ngăn → Tách thành 2 tế bào con",
            "Hình thành thoi phân bào → Phân rã màng nhân → Phân đôi",
            "Tiếp hợp NST → Trao đổi chéo → Phân chia"
          ],
          "a": 1,
          "exp": "Vi khuẩn nhân đôi ADN vòng, kéo dài tế bào để tách hai bản sao rồi tạo vách ngăn ở giữa."
        },
        {
          "n": 9,
          "q": "Nhận định nào đúng về quá trình phân đôi ở vi khuẩn?",
          "o": [
            "Là một dạng nguyên phân điển hình",
            "Là sinh sản hữu tính tạo giao tử",
            "Không phải nguyên phân nhưng vẫn sao chép và phân phối đều ADN cho 2 tế bào con",
            "Tạo ra 4 tế bào con đơn bội"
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
            "Đầu 5′ và đầu 3′",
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
            "Bò và Chuột nhà",
            "Chó (Canis familiaris) và Gà (Gallus domesticus)",
            "Ruồi giấm và Ruồi nhà",
            "Lúa gạo và Lúa mì"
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
            "Số NST càng nhiều thì sinh vật càng tiến hóa",
            "Số lượng NST không phản ánh trực tiếp mức độ tiến hóa hay độ phức tạp của loài",
            "Động vật luôn có số NST nhiều hơn thực vật",
            "Các loài khác nhau không bao giờ trùng số lượng NST"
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
            "Tạo lõi octamer của nucleosome",
            "Đảm nhiệm nhiều chức năng cấu trúc, điều hòa, tổ chức chromatin và tham gia các quá trình liên quan ADN",
            "Thay thế hoàn toàn ADN ở kỳ giữa",
            "Vận chuyển amino acid tới ribosome"
          ],
          "a": 1,
          "exp": "Protein phi histone rất đa dạng về chủng loại và vai trò điều hòa/tổ chức hoạt động của ADN."
        },
        {
          "n": 26,
          "q": "Vì sao protein histone có thể liên kết chặt chẽ với phân tử ADN?",
          "o": [
            "Histone tích điện âm, ADN tích điện dương",
            "Histone giàu amino acid tích điện dương, hút tĩnh điện với ADN tích điện âm",
            "Cả hai đều không mang điện",
            "Histone nối cộng hóa trị với các base A, T"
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
            "8 phân tử histone H1",
            "6 phân tử (2 H1, 2 H2A, 2 H2B)"
          ],
          "a": 1,
          "exp": "Lõi octamer của nucleosome gồm 8 phân tử histone: 2 H2A, 2 H2B, 2 H3 và 2 H4."
        },
        {
          "n": 28,
          "q": "Histone H1 nằm ở vị trí nào trong cấu trúc chromatin?",
          "o": [
            "Bên trong lõi octamer",
            "Gắn ở vùng ADN nối giữa các nucleosome, giúp ổn định cấu trúc bậc cao",
            "Gắn ở đầu mút telomere",
            "Gắn vào ribosome"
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
            "Là giai đoạn tế bào nghỉ ngơi hoàn toàn",
            "Tế bào hoạt động mạnh mẽ để tăng trưởng, tổng hợp RNA/protein và nhân đôi ADN",
            "NST co đặc cực đại rõ nhất",
            "Màng nhân biến mất hoàn toàn"
          ],
          "a": 1,
          "exp": "Kỳ trung gian không phải kỳ nghỉ; tế bào thực hiện mọi hoạt động sinh tổng hợp và nhân đôi ADN."
        },
        {
          "n": 33,
          "q": "Sự kiện trọng tâm diễn ra tại pha S của kỳ trung gian là gì?",
          "o": [
            "Phân chia tế bào chất",
            "Nhân đôi ADN, chuyển NST từ 1 chromatid sang 2 chromatid chị em",
            "Hình thành đĩa tế bào",
            "Tiếp hợp NST tương đồng"
          ],
          "a": 1,
          "exp": "Pha S (Synthesis) tổng hợp bản sao ADN mới, tạo nên các NST kép gồm 2 chromatid chị em."
        },
        {
          "n": 34,
          "q": "Trong nguyên phân, sự kiện nào diễn ra ở kỳ trước (prophase)?",
          "o": [
            "Chromatin co đặc thành NST kép, thoi phân bào hình thành, trung thể về hai cực",
            "Chromatid chị em tách nhau về hai cực",
            "Màng nhân tái lập quanh hai bộ NST",
            "NST xếp một hàng trên mặt phẳng xích đạo"
          ],
          "a": 0,
          "exp": "Kỳ trước bắt đầu đóng xoắn NST, hình thành thoi vô sắc và tiến tới phân rã màng nhân."
        },
        {
          "n": 35,
          "q": "Đặc điểm của NST tại kỳ giữa (metaphase) của nguyên phân là gì?",
          "o": [
            "Tháo xoắn thành sợi mảnh",
            "Co đặc cực đại và xếp trên mặt phẳng xích đạo, kinetochore gắn vi ống từ hai cực",
            "Nhân đôi ADN lần thứ hai",
            "Di chuyển về hai cực tế bào"
          ],
          "a": 1,
          "exp": "Tại kỳ giữa, các NST kép tập trung ở mặt phẳng xích đạo và gắn vào thoi phân bào từ hai phía."
        },
        {
          "n": 36,
          "q": "Sự kiện nào xảy ra ở kỳ sau (anaphase) của nguyên phân?",
          "o": [
            "NST tương đồng phân ly về hai cực",
            "Các chromatid chị em tách tại tâm động thành NST đơn độc lập và di chuyển về hai cực",
            "Màng nhân hình thành trở lại",
            "Trao đổi chéo giữa các chromatid"
          ],
          "a": 1,
          "exp": "Tâm động tách đôi giúp các chromatid chị em phân ly đồng đều về hai cực tế bào."
        },
        {
          "n": 37,
          "q": "Diễn biến chính của kỳ cuối (telophase) trong nguyên phân là gì?",
          "o": [
            "NST tới hai cực và dần tháo xoắn, màng nhân hình thành lại, thoi phân bào tháo dỡ",
            "Trung thể nhân đôi",
            "NST xếp trên mặt phẳng xích đạo",
            "Chromatin bắt đầu đóng xoắn"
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
            "Hai thuật ngữ hoàn toàn đồng nghĩa",
            "Cytokinesis chỉ xảy ra ở vi khuẩn"
          ],
          "a": 1,
          "exp": "Mitosis chia đều vật chất di truyền cho hai nhân con; cytokinesis chia tế bào thành hai tế bào con."
        },
        {
          "n": 39,
          "q": "Cơ chế phân chia tế bào chất (cytokinesis) ở tế bào động vật diễn ra như thế nào?",
          "o": [
            "Tạo đĩa tế bào từ trung tâm ra ngoài",
            "Vòng co rút actin–myosin hình thành rãnh phân cắt thắt sâu dần chia đôi tế bào",
            "Màng nhân tự kéo dài cắt đôi tế bào",
            "Tạo vách cellulose ở mặt phẳng xích đạo"
          ],
          "a": 1,
          "exp": "Tế bào động vật không có vách cứng nên vòng actin–myosin co thắt tạo rãnh phân cắt từ ngoài vào."
        },
        {
          "n": 40,
          "q": "Cơ chế phân chia tế bào chất ở tế bào thực vật diễn ra bằng cách nào?",
          "o": [
            "Vòng co rút actin–myosin",
            "Các túi màng tập hợp ở trung tâm tạo đĩa tế bào (cell plate), phát triển ra ngoài tạo vách ngăn mới",
            "Thắt eo màng sinh chất từ hai bên",
            "Không phân chia tế bào chất"
          ],
          "a": 1,
          "exp": "Do có vách cellulose cứng, tế bào thực vật tạo đĩa tế bào từ giữa lan dần ra vách ngoài."
        },
        {
          "n": 41,
          "q": "Bản chất của giảm phân (meiosis) là gì?",
          "o": [
            "Hai lần nhân đôi ADN và hai lần phân chia",
            "Một lần nhân đôi ADN và hai lần phân chia liên tiếp, giảm số NST từ 2n xuống n",
            "Một lần nhân đôi ADN và một lần phân chia giữ nguyên 2n",
            "Phân chia không cần nhân đôi ADN"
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
            "4 NST tương đồng đơn",
            "Hai NST tương đồng đã nhân đôi, tổng cộng 4 chromatid",
            "4 chromatid chị em của cùng một NST",
            "4 tâm động gắn liền nhau"
          ],
          "a": 1,
          "exp": "Tứ tử (bivalent/tetrad) hình thành khi cặp NST tương đồng kép tiếp hợp, gồm 4 chromatid."
        },
        {
          "n": 44,
          "q": "Trao đổi chéo (crossing-over) trong giảm phân I diễn ra như thế nào?",
          "o": [
            "Giữa hai chromatid chị em",
            "Giữa các chromatid không chị em của cặp NST tương đồng (nhấn mạnh ở Pachytene, lộ rõ chiasma ở Diplotene), tạo tổ hợp gen mới",
            "Ở kỳ sau II",
            "Giữa hai NST không tương đồng"
          ],
          "a": 1,
          "exp": "Trao đổi đoạn giữa chromatid không chị em tạo tái tổ hợp alen mới, biểu hiện qua các điểm chiasma."
        },
        {
          "n": 45,
          "q": "Điểm khác biệt cốt lõi của kỳ sau I so với kỳ sau nguyên phân là gì?",
          "o": [
            "Kỳ sau I phân ly các NST tương đồng về hai cực, chromatid chị em vẫn gắn nhau tại tâm động",
            "Kỳ sau I tách đôi tâm động của từng NST",
            "Kỳ sau I có sự nhân đôi ADN",
            "Kỳ sau I không có thoi phân bào"
          ],
          "a": 0,
          "exp": "Giảm phân I là phân chia giảm nhiễm nên phân ly cặp NST tương đồng, giữ nguyên liên kết chromatid chị em."
        },
        {
          "n": 46,
          "q": "Giai đoạn nghỉ ngắn giữa giảm phân I và giảm phân II (interkinesis) có đặc điểm gì?",
          "o": [
            "ADN nhân đôi lần thứ hai",
            "Không xảy ra nhân đôi ADN",
            "Diễn ra tiếp hợp và trao đổi chéo",
            "Tế bào trở lại trạng thái lưỡng bội 2n"
          ],
          "a": 1,
          "exp": "Không có pha S nhân đôi ADN trong interkinesis; tế bào đơn bội n bước thẳng vào giảm phân II."
        },
        {
          "n": 47,
          "q": "Kết quả điển hình của giảm phân từ một tế bào mẹ lưỡng bội (2n) là gì?",
          "o": [
            "2 tế bào con lưỡng bội (2n)",
            "4 tế bào con đơn bội (n) có tổ hợp di truyền đa dạng",
            "4 tế bào con lưỡng bội (2n) giống hệt mẹ",
            "2 tế bào con đơn bội (n)"
          ],
          "a": 1,
          "exp": "Qua hai lần phân bào (giảm nhiễm và đồng nhiễm), 1 tế bào 2n tạo 4 tế bào n."
        },
        {
          "n": 48,
          "q": "Đặc điểm chu kỳ sống của thực vật bậc thấp (ví dụ một số loài tảo trong slide) là gì?",
          "o": [
            "Giai đoạn lưỡng bội chiếm ưu thế",
            "Giai đoạn đơn bội chiếm ưu thế; hợp tử lưỡng bội giảm phân tạo bào tử đơn bội",
            "Không có giai đoạn đơn bội",
            "Giảm phân tạo trực tiếp tinh trùng và trứng"
          ],
          "a": 1,
          "exp": "Ở kiểu chu kỳ này, cơ thể trưởng thành đơn bội tạo giao tử bằng nguyên phân; hợp tử 2n giảm phân ngay."
        },
        {
          "n": 49,
          "q": "Sự luân phiên thế hệ ở thực vật trung gian (rêu, dương xỉ) và thực vật bậc cao diễn ra như thế nào?",
          "o": [
            "Thể bào tử lưỡng bội giảm phân tạo bào tử đơn bội; bào tử nguyên phân thành thể giao tử đơn bội (ở thực vật bậc cao thể bào tử chiếm ưu thế, thể giao tử thu nhỏ)",
            "Thể giao tử lưỡng bội giảm phân tạo bào tử",
            "Chỉ có thế hệ thể giao tử tồn tại độc lập",
            "Hợp tử phát triển trực tiếp thành thể giao tử"
          ],
          "a": 0,
          "exp": "Ở thực vật có luân phiên thế hệ, giảm phân tạo bào tử đơn bội chứ không tạo trực tiếp giao tử."
        },
        {
          "n": 50,
          "q": "So sánh sự sinh tinh (spermatogenesis) và sinh trứng (oogenesis) ở động vật:",
          "o": [
            "Sinh tinh chia tế bào chất đồng đều tạo 4 tinh trùng đơn bội; sinh trứng chia tế bào chất không đều tạo 1 tế bào trứng lớn và các thể cực nhỏ",
            "Cả hai đều tạo 4 giao tử có kích thước bằng nhau",
            "Sinh trứng không trải qua giảm phân",
            "Sinh tinh tạo 1 tinh trùng lớn và 3 thể cực"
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
            "Bằng hai lần tế bào soma",
            "Bằng một nửa lượng ở tế bào soma để khi thụ tinh khôi phục số lượng",
            "Bằng không",
            "Bằng nhau ở mọi loại tế bào"
          ],
          "a": 1,
          "exp": "Giao tử mang một nửa vật liệu di truyền của tế bào soma để hợp tử khôi phục bộ lưỡng bội 2n."
        },
        {
          "n": 52,
          "q": "Vì sao vật liệu di truyền vừa cần tính ổn định vừa cần khả năng biến đổi (đột biến)?",
          "o": [
            "Ổn định để truyền đạt chính xác thông tin qua các thế hệ; biến đổi để tạo nguồn biến dị di truyền",
            "Ổn định để ngăn cản sao chép; biến đổi để phá hủy tế bào",
            "Để chuyển hóa thành protein nhanh hơn",
            "Để tăng kích thước nhân tế bào"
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
            "Escherichia coli",
            "Streptococcus pneumoniae (phế cầu khuẩn)",
            "Thermus aquaticus",
            "Bacillus thuringiensis"
          ],
          "a": 1,
          "exp": "Griffith sử dụng hai chủng S (khuẩn lạc trơn, có vỏ polysaccharide) và R (nhăn, không vỏ) của phế cầu khuẩn."
        },
        {
          "n": 55,
          "q": "Trong thí nghiệm của Griffith (1928), vì sao tiêm chủng S đã bị giết bằng nhiệt vào chuột thì chuột vẫn sống, nhưng trộn S chết với R sống thì chuột chết?",
          "o": [
            "Vi khuẩn S tự hồi sinh nhờ nhiệt độ cơ thể chuột",
            "Một yếu tố di truyền từ tế bào S chết đã biến nạp một số vi khuẩn R sống thành chủng S có vỏ gây bệnh",
            "Chủng R tự đột biến thành virus",
            "Nhiệt độ làm vi khuẩn R tiết độc tố"
          ],
          "a": 1,
          "exp": "Hiện tượng biến nạp (transformation) xảy ra khi R tiếp nhận vật liệu di truyền từ S chết và tổng hợp được vỏ gây bệnh."
        },
        {
          "n": 56,
          "q": "Thí nghiệm của Avery, MacLeod và McCarty (1944) đã chứng minh điều gì?",
          "o": [
            "Protein là tác nhân biến nạp",
            "ADN là tác nhân chịu trách nhiệm cho hiện tượng biến nạp (vì xử lý enzyme phá hủy ADN làm mất hoạt tính biến nạp)",
            "ARN là vật liệu di truyền của mọi vi khuẩn",
            "Vỏ polysaccharide tự nhân đôi được"
          ],
          "a": 1,
          "exp": "Khi phá hủy protein hoặc ARN của dịch chiết chủng S thì biến nạp vẫn xảy ra; chỉ phá hủy ADN mới làm mất biến nạp."
        },
        {
          "n": 57,
          "q": "Trong thí nghiệm Hershey–Chase (1952) trên thực khuẩn thể T2, đồng vị phóng xạ ³²P và ³⁵S được dùng để đánh dấu thành phần nào?",
          "o": [
            "³²P đánh dấu ADN; ³⁵S đánh dấu vỏ protein",
            "³²P đánh dấu vỏ protein; ³⁵S đánh dấu ADN",
            "Cả hai đều đánh dấu vỏ protein",
            "Cả hai đều đánh dấu màng vi khuẩn"
          ],
          "a": 0,
          "exp": "ADN chứa phospho (không lưu huỳnh), còn protein chứa lưu huỳnh ở một số amino acid (không phospho)."
        },
        {
          "n": 58,
          "q": "Kết quả ly tâm trong thí nghiệm Hershey–Chase (1952) khẳng định kết luận gì?",
          "o": [
            "Vỏ protein (³⁵S) đi vào tế bào vi khuẩn",
            "ADN phage (³²P) đi vào tế bào vi khuẩn (ở phần cặn) để truyền thông tin tạo phage mới, còn vỏ protein ở lại bên ngoài",
            "Cả vỏ protein và ADN đều đi vào tế bào",
            "Phage không xâm nhiễm được E. coli"
          ],
          "a": 1,
          "exp": "Tín hiệu ³²P tập trung ở phần cặn tế bào vi khuẩn chứng tỏ ADN chính là vật chất di truyền của phage."
        },
        {
          "n": 59,
          "q": "Điểm khác biệt về hệ thống thí nghiệm giữa nhóm Avery–MacLeod–McCarty (1944) và Hershey–Chase (1952) là gì?",
          "o": [
            "Avery chứng minh ADN là tác nhân biến nạp trong hệ vi khuẩn; Hershey–Chase chứng minh ADN là vật liệu di truyền ở hệ thực khuẩn thể (virus)",
            "Avery dùng virus T2; Hershey–Chase dùng chuột",
            "Avery nghiên cứu protein; Hershey–Chase nghiên cứu ARN",
            "Cả hai đều dùng tinh thể nhiễu xạ tia X"
          ],
          "a": 0,
          "exp": "Hai thí nghiệm bổ sung bằng chứng độc lập trên hai hệ đối tượng khác nhau (vi khuẩn và phage)."
        },
        {
          "n": 60,
          "q": "Đơn phân nucleotide của ADN gồm ba thành phần nào?",
          "o": [
            "Nhóm phosphate, đường deoxyribose và một base nitơ (A, T, G hoặc C)",
            "Nhóm phosphate, đường ribose và base (A, U, G, C)",
            "Đường glucose, acid béo và base nitơ",
            "Nhóm amin, nhóm carboxyl và gốc R"
          ],
          "a": 0,
          "exp": "Nucleotide ADN gồm phosphate, đường pentose deoxyribose và 1 trong 4 base A, T, G, C."
        },
        {
          "n": 61,
          "q": "Đường deoxyribose trong ADN khác với đường ribose trong ARN ở điểm nào?",
          "o": [
            "Có 6 nguyên tử carbon",
            "Thiếu một nguyên tử oxy ở vị trí carbon số 2′",
            "Có thêm nhóm phosphate ở vị trí 3′",
            "Không liên kết được với base nitơ"
          ],
          "a": 1,
          "exp": "Deoxyribose là đường 5 carbon bị mất oxy ở vị trí 2′ so với ribose."
        },
        {
          "n": 62,
          "q": "Phân biệt giữa nucleoside và nucleotide:",
          "o": [
            "Nucleoside = đường + base; Nucleotide = nucleoside + phosphate",
            "Nucleoside = phosphate + base; Nucleotide = đường + base",
            "Nucleoside chỉ có ở ADN; nucleotide chỉ có ở ARN",
            "Hai khái niệm hoàn toàn giống nhau"
          ],
          "a": 0,
          "exp": "Gắn thêm nhóm phosphate vào nucleoside sẽ tạo thành nucleotide (dNTP là nguyên liệu tổng hợp ADN)."
        },
        {
          "n": 63,
          "q": "Các nucleotide tự do được sử dụng làm nguyên liệu trực tiếp trong tổng hợp ADN tồn tại ở dạng nào?",
          "o": [
            "Triphosphate (dATP, dTTP, dGTP, dCTP)",
            "Monophosphate (dAMP, dTMP, dGMP, dCMP)",
            "Ribonucleoside (ATP, UTP, GTP, CTP)",
            "Base nitơ tự do"
          ],
          "a": 0,
          "exp": "Các deoxyribonucleoside triphosphate (dNTP) cung cấp cả đơn phân và năng lượng qua liên kết cao năng phosphate."
        },
        {
          "n": 64,
          "q": "Các nucleotide trên một mạch đơn ADN liên kết với nhau bằng liên kết nào?",
          "o": [
            "Liên kết hydro",
            "Liên kết phosphodiester giữa nhóm 3′-OH của nucleotide trước và phosphate 5′ của nucleotide kế tiếp",
            "Liên kết peptide",
            "Liên kết ion"
          ],
          "a": 1,
          "exp": "Liên kết phosphodiester nối đầu 3′-OH với nhóm 5′-phosphate tạo nên khung đường–phosphate bền vững."
        },
        {
          "n": 65,
          "q": "Tính phân cực hai đầu của một mạch polynucleotide ADN được xác định như thế nào?",
          "o": [
            "Đầu 5′ thường có nhóm phosphate tự do và đầu 3′ có nhóm –OH tự do",
            "Đầu 5′ có nhóm –OH và đầu 3′ có base nitơ",
            "Hai đầu hoàn toàn đối xứng giống nhau",
            "Đầu N và đầu C"
          ],
          "a": 0,
          "exp": "Chiều mạch ADN quy ước theo khung đường–phosphate từ đầu 5′-phosphate đến đầu 3′-OH."
        },
        {
          "n": 66,
          "q": "Trong cấu trúc xoắn kép ADN, khung đường–phosphate và các base nitơ được bố trí ở vị trí nào?",
          "o": [
            "Khung đường–phosphate tạo phần bên ngoài mạch; các base nitơ hướng vào phía trong",
            "Các base nitơ quay ra ngoài; khung đường–phosphate nằm ở lõi trong",
            "Xen kẽ ngẫu nhiên trong và ngoài",
            "Chỉ có khung đường–phosphate mà không có base"
          ],
          "a": 0,
          "exp": "Khung đường–phosphate tích điện âm ưa nước quay ra ngoài, còn các base kỵ nước bắt cặp ở bên trong."
        },
        {
          "n": 67,
          "q": "Watson và Crick (1953) xây dựng mô hình xoắn kép ADN dựa trên những nguồn dữ liệu khoa học quan trọng nào?",
          "o": [
            "Quy tắc hóa học Chargaff và dữ liệu nhiễu xạ tia X (trong đó có đóng góp quan trọng của Rosalind Franklin)",
            "Thí nghiệm chuột của Griffith",
            "Giải trình tự toàn bộ bộ gen người",
            "Kính hiển vi điện tử quét"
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
            "A = G và T = C",
            "A = T, G = C và tổng (A + G) = tổng (T + C)",
            "A + T = G + C ở mọi loài",
            "A + C = G + U"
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
            "Cả hai cặp đều có 2 liên kết hydro",
            "Cả hai cặp đều có 3 liên kết hydro"
          ],
          "a": 0,
          "exp": "Cặp A–T nối bằng 2 liên kết hydro, cặp G–C bền vững hơn nhờ 3 liên kết hydro."
        },
        {
          "n": 71,
          "q": "Các thông số chuẩn của mô hình xoắn kép ADN dạng B (Watson & Crick, 1953) là gì?",
          "o": [
            "Đường kính 2 nm; khoảng cách hai cặp base 0,34 nm; một vòng xoắn dài 3,4 nm (~10 cặp base)",
            "Đường kính 3,4 nm; khoảng cách hai cặp base 2 nm; một vòng xoắn dài 0,34 nm",
            "Đường kính 2 nm; một vòng xoắn dài 20 nm",
            "Xoắn trái và hai mạch chạy cùng chiều"
          ],
          "a": 0,
          "exp": "ADN B xoắn phải, đối song song, đường kính ~2 nm, mỗi cặp base cách nhau 0,34 nm, 10 cặp base/vòng = 3,4 nm."
        },
        {
          "n": 72,
          "q": "Vai trò của rãnh lớn (major groove) và rãnh nhỏ (minor groove) trên phân tử ADN xoắn kép là gì?",
          "o": [
            "Là nơi protein điều hòa và enzyme nhận diện trình tự đặc hiệu để tương tác với ADN",
            "Là nơi gắn ribosome trực tiếp",
            "Là vị trí đứt gãy tự nhiên của ADN",
            "Chỉ xuất hiện ở ARN mạch đơn"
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
            "Cảm ứng, ức chế và điều hòa dương tính",
            "Đơn bội, lưỡng bội và đa bội",
            "Mở đầu, kéo dài và kết thúc"
          ],
          "a": 0,
          "exp": "Ba giả thuyết từng đặt ra là sao chép bảo tồn, bán bảo tồn và phân tán."
        },
        {
          "n": 75,
          "q": "Trong thí nghiệm Meselson–Stahl (1958), kết quả ly tâm sau 1 vòng và 2 vòng sao chép khi chuyển vi khuẩn từ môi trường ¹⁵N sang ¹⁴N là gì?",
          "o": [
            "Vòng 1: chỉ có mật độ trung gian; Vòng 2: xuất hiện cả mật độ nhẹ và trung gian",
            "Vòng 1: có 2 băng nặng và nhẹ; Vòng 2: chỉ có băng nhẹ",
            "Vòng 1 và vòng 2 đều chỉ có 1 băng trung gian duy nhất",
            "Vòng 1: chỉ có băng nặng"
          ],
          "a": 0,
          "exp": "Băng trung gian ở vòng 1 loại mô hình bảo tồn; sự xuất hiện băng nhẹ và trung gian ở vòng 2 chứng minh bán bảo tồn."
        },
        {
          "n": 76,
          "q": "So sánh điểm khởi đầu sao chép (origin of replication) ở tế bào nhân thực và vi khuẩn điển hình:",
          "o": [
            "Một NST nhân thực có nhiều điểm khởi đầu sao chép; chromosome vi khuẩn điển hình thường có một điểm khởi đầu chính",
            "Vi khuẩn có nhiều điểm khởi đầu hơn nhân thực",
            "Sao chép từ điểm khởi đầu chỉ tiến theo một hướng duy nhất",
            "Tế bào nhân thực không có bóng sao chép"
          ],
          "a": 0,
          "exp": "Từ mỗi điểm khởi đầu, sao chép thường mở rộng theo hai hướng tạo hai chạc sao chép (replication fork)."
        },
        {
          "n": 77,
          "q": "Enzyme nào làm giảm sức căng xoắn phía trước chạc sao chép khi ADN bị tháo xoắn?",
          "o": [
            "Helicase",
            "Topoisomerase",
            "Primase",
            "ADN ligase"
          ],
          "a": 1,
          "exp": "Topoisomerase cắt, xoay và nối lại mạch ADN để giải tỏa lực căng siêu xoắn."
        },
        {
          "n": 78,
          "q": "Vai trò của enzyme Helicase và protein SSB trong sao chép ADN lần lượt là gì?",
          "o": [
            "Helicase tách hai mạch bằng cách phá liên kết hydro; SSB ổn định mạch đơn, ngăn tái bắt cặp",
            "Helicase nối đoạn Okazaki; SSB tổng hợp đoạn mồi",
            "Helicase tổng hợp mạch mới; SSB cắt mồi RNA",
            "Helicase methyl hóa ADN; SSB giảm sức căng xoắn"
          ],
          "a": 0,
          "exp": "Helicase mở khóa chuỗi xoắn kép, còn protein gắn mạch đơn (SSB) giữ hai mạch khuôn tách rời."
        },
        {
          "n": 79,
          "q": "Vì sao sao chép ADN cần có enzyme Primase tổng hợp đoạn mồi RNA?",
          "o": [
            "Vì ADN polymerase không thể tự khởi đầu từ đầu trống mà cần một đầu 3′-OH có sẵn để gắn nucleotide",
            "Vì đoạn mồi RNA cung cấp năng lượng ATP",
            "Vì đoạn mồi RNA giúp tách hai mạch ADN",
            "Vì mạch khuôn không có base nitơ"
          ],
          "a": 0,
          "exp": "Primase tạo đoạn mồi RNA ngắn cung cấp nhóm 3′-OH tự do cho ADN polymerase kéo dài."
        },
        {
          "n": 80,
          "q": "Chiều tổng hợp mạch ADN mới của enzyme ADN polymerase là chiều nào?",
          "o": [
            "Luôn tổng hợp theo chiều 5′ → 3′ (gắn nucleotide vào đầu 3′-OH)",
            "Luôn tổng hợp theo chiều 3′ → 5′",
            "Tổng hợp đồng thời cả hai chiều 5′→3′ và 3′→5′",
            "Không có chiều cố định"
          ],
          "a": 0,
          "exp": "ADN polymerase đọc mạch khuôn 3′→5′ và kéo dài mạch mới theo chiều 5′→3′."
        },
        {
          "n": 81,
          "q": "Nguồn năng lượng trực tiếp để gắn nucleotide mới vào mạch ADN đang kéo dài đến từ đâu?",
          "o": [
            "Giải phóng nhóm pyrophosphate từ chính các phân tử nguyên liệu dNTP",
            "Thủy phân protein histone",
            "Phá vỡ liên kết hydro của mạch khuôn",
            "Năng lượng ánh sáng"
          ],
          "a": 0,
          "exp": "Các nguyên liệu dNTP mang 3 nhóm phosphate; việc cắt giải phóng pyrophosphate cung cấp năng lượng tạo liên kết phosphodiester."
        },
        {
          "n": 82,
          "q": "Phân biệt mạch sớm (leading strand) và mạch muộn (lagging strand) tại một chạc sao chép:",
          "o": [
            "Mạch sớm tổng hợp liên tục cùng hướng tiến chạc sao chép; mạch muộn tổng hợp gián đoạn ngược hướng thành các đoạn Okazaki",
            "Mạch sớm cần nhiều mồi RNA; mạch muộn chỉ cần 1 mồi",
            "Mạch sớm tổng hợp 3′→5′; mạch muộn tổng hợp 5′→3′",
            "Cả hai mạch đều tổng hợp gián đoạn"
          ],
          "a": 0,
          "exp": "Do hai mạch khuôn đối song song và polymerase chỉ chạy 5′→3′, một mạch kéo dài liên tục còn mạch kia phải tạo từng đoạn Okazaki."
        },
        {
          "n": 83,
          "q": "Ở vi khuẩn E. coli, enzyme nào loại bỏ mồi RNA thay bằng ADN và enzyme nào nối liền các đoạn ADN?",
          "o": [
            "ADN polymerase I loại bỏ mồi thay bằng ADN; ADN ligase nối các đoạn ADN thành mạch liên tục",
            "ADN polymerase III loại bỏ mồi; Helicase nối mạch",
            "Primase loại bỏ mồi; Topoisomerase nối mạch",
            "ADN ligase loại bỏ mồi; ADN polymerase I nối mạch"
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
            "Yếu tố RF"
          ],
          "a": 0,
          "exp": "Trong E. coli, protein Tus bám vùng kết thúc sao chép và chặn hoạt động tháo xoắn của helicase."
        },
        {
          "n": 85,
          "q": "Trong cơ chế sửa sai bắt cặp (mismatch repair) ở E. coli, hệ thống phân biệt mạch cũ với mạch mới bằng cách nào?",
          "o": [
            "Mạch cũ được Dam methylase methyl hóa adenine tại trình tự GATC, còn mạch mới chưa được methyl hóa",
            "Mạch mới có gắn đuôi poly-A",
            "Mạch cũ ngắn hơn mạch mới",
            "Mạch mới chứa base uracil"
          ],
          "a": 0,
          "exp": "Dấu methyl hóa GATC trên mạch khuôn cũ giúp enzyme nhận diện mạch mới tổng hợp để cắt bỏ vị trí bắt cặp sai."
        },
        {
          "n": 86,
          "q": "Trong sửa chữa cắt bỏ base (BER), enzyme nào nhận diện base hư hỏng (do khử amin, alkyl hóa) và cắt tạo vị trí AP?",
          "o": [
            "ADN glycosylase",
            "Helicase",
            "Photolyase",
            "Primase"
          ],
          "a": 0,
          "exp": "ADN glycosylase cắt liên kết giữa base biến đổi và đường, tạo vị trí khuyết base (AP site)."
        },
        {
          "n": 87,
          "q": "Sau khi ADN glycosylase tạo vị trí AP trong cơ chế BER, các enzyme nào tiếp tục hoàn thiện sửa chữa?",
          "o": [
            "AP endonuclease xử lý vị trí AP → ADN polymerase điền nucleotide đúng → ADN ligase nối mạch",
            "UvrA, UvrB, UvrC cắt bỏ toàn bộ gen",
            "Photolyase dùng ánh sáng nối trực tiếp",
            "ARN polymerase phiên mã lại"
          ],
          "a": 0,
          "exp": "AP endonuclease mở khung đường–phosphate tại vị trí AP để polymerase điền nucleotide mới và ligase nối kín."
        },
        {
          "n": 88,
          "q": "Tia cực tím (UV) thường gây ra dạng tổn thương đặc trưng nào làm biến dạng cấu trúc ADN?",
          "o": [
            "Dimer pyrimidine (ví dụ dimer thymine)",
            "Mất toàn bộ tâm động",
            "Chuyển đổi ADN thành ARN",
            "Đứt gãy liên kết peptide"
          ],
          "a": 0,
          "exp": "Tia UV làm hai base pyrimidine liền kề (thường là T–T) liên kết cộng hóa trị tạo dimer làm biến dạng xoắn kép."
        },
        {
          "n": 89,
          "q": "Trong cơ chế sửa chữa cắt bỏ nucleotide (NER) ở E. coli, những protein nào nhận diện và cắt bỏ đoạn tổn thương?",
          "o": [
            "UvrA, UvrB và UvrC (sau đó ADN polymerase I và ligase hoàn thiện)",
            "Dam methylase và Tus",
            "IF, EF và RF",
            "lacI và CAP"
          ],
          "a": 0,
          "exp": "Phức hợp UvrA, UvrB, UvrC nhận diện vùng ADN biến dạng do dimer UV và cắt bỏ đoạn nucleotide hỏng."
        },
        {
          "n": 90,
          "q": "Các protein RAD (ví dụ RAD3, RAD10) được đề cập trong bài giảng tham gia con đường sửa chữa ADN ở sinh vật nào?",
          "o": [
            "Nấm men",
            "Vi khuẩn E. coli",
            "Thực khuẩn thể T2",
            "Phế cầu khuẩn"
          ],
          "a": 0,
          "exp": "Ở nấm men, nhóm protein RAD (như RAD3, RAD10) tham gia con đường sửa chữa cắt bỏ nucleotide tương ứng."
        },
        {
          "n": 91,
          "q": "Cơ chế quang phục hồi (photoreactivation) sửa chữa dimer pyrimidine nhờ hoạt động của enzyme nào?",
          "o": [
            "Photolyase (sử dụng năng lượng ánh sáng đảo ngược tổn thương)",
            "ADN ligase",
            "Topoisomerase",
            "ARN polymerase"
          ],
          "a": 0,
          "exp": "Ở một số sinh vật, enzyme photolyase hấp thụ năng lượng ánh sáng để cắt trực tiếp liên kết dimer pyrimidine."
        },
        {
          "n": 92,
          "q": "Khái niệm \"AP site\" trong sửa chữa ADN có nghĩa là gì?",
          "o": [
            "Vị trí trên ADN bị mất base nitơ (khuyết purine hoặc pyrimidine)",
            "Vị trí khởi đầu sao chép",
            "Vị trí gắn promoter",
            "Vị trí kết thúc phiên mã"
          ],
          "a": 0,
          "exp": "AP site (apurinic/apyrimidinic site) là vị trí khung đường–phosphate bị mất base nitơ do tổn thương hoặc hoạt động của glycosylase."
        },
        {
          "n": 93,
          "q": "Thuật ngữ \"Antiparallel\" dùng để chỉ đặc điểm gì của phân tử ADN mạch kép?",
          "o": [
            "Hai mạch polynucleotide chạy ngược chiều nhau (một mạch 5′→3′, mạch kia 3′→5′)",
            "Hai mạch xoắn trái ngược chiều kim đồng hồ",
            "Hai mạch có trình tự nucleotide giống hệt nhau",
            "Hai mạch tách rời hoàn toàn khi nhân đôi"
          ],
          "a": 0,
          "exp": "Hai mạch của ADN xoắn kép có tính đối song song (antiparallel) để các cặp base bắt cặp đúng hình học."
        },
        {
          "n": 94,
          "q": "Khái niệm \"Replication fork\" (chạc sao chép) mô tả cấu trúc nào?",
          "o": [
            "Vùng ADN đang mở xoắn tạo hình chữ Y và được sao chép tích cực",
            "Điểm kết thúc phiên mã",
            "Phức hợp cắt nối intron",
            "Vùng tâm động gắn thoi phân bào"
          ],
          "a": 0,
          "exp": "Tại điểm khởi đầu sao chép, ADN mở tạo bóng sao chép với hai chạc sao chép tiến theo hai hướng ngược nhau."
        },
        {
          "n": 95,
          "q": "Các đoạn Okazaki được tạo thành ở đâu trong quá trình sao chép ADN?",
          "o": [
            "Trên mạch muộn (lagging strand) do tổng hợp gián đoạn ngược chiều mở chạc",
            "Trên mạch sớm (leading strand)",
            "Trên phân tử mARN trưởng thành",
            "Ở vùng promoter của operon"
          ],
          "a": 0,
          "exp": "Mỗi đoạn Okazaki đều cần một đoạn mồi RNA riêng để khởi đầu tổng hợp theo chiều 5′→3′."
        },
        {
          "n": 96,
          "q": "Cấu tạo của đoạn mồi (primer) trong sao chép ADN tự nhiên ở tế bào là gì?",
          "o": [
            "Đoạn ARN ngắn do primase tổng hợp, cung cấp đầu 3′-OH tự do",
            "Đoạn protein ngắn gắn ở đầu 5′",
            "Phân tử ATP tự do",
            "Một đoạn histone H1"
          ],
          "a": 0,
          "exp": "Mồi ARN sau khi hoàn thành nhiệm vụ sẽ được ADN polymerase I cắt bỏ và thay bằng ADN."
        },
        {
          "n": 97,
          "q": "Hệ thống sửa chữa ADN đóng vai trò sinh học quan trọng nào đối với tế bào?",
          "o": [
            "Hạn chế phát sinh đột biến và duy trì tính ổn định của bộ gen",
            "Tăng tốc độ phân chia tế bào chất",
            "Chuyển đổi ADN thành protein",
            "Loại bỏ toàn bộ intron"
          ],
          "a": 0,
          "exp": "Nhờ các cơ chế sửa sai bắt cặp, BER, NER, tỷ lệ sai sót di truyền được giữ ở mức rất thấp."
        },
        {
          "n": 98,
          "q": "Khái niệm \"Biến nạp\" (Transformation) được định nghĩa chính xác như thế nào?",
          "o": [
            "Tế bào tiếp nhận vật liệu di truyền từ môi trường và làm thay đổi kiểu di truyền của tế bào nhận",
            "Sự trao đổi chéo giữa hai NST tương đồng",
            "Sự phân chia nhân trong nguyên phân",
            "Quá trình gắn amino acid vào tARN"
          ],
          "a": 0,
          "exp": "Biến nạp lần đầu được Griffith phát hiện năm 1928 ở phế cầu khuẩn và được ứng dụng rộng rãi trong kỹ thuật di truyền."
        },
        {
          "n": 99,
          "q": "Đóng góp của enzym ADN ligase trong cả sao chép ADN và sửa chữa ADN là gì?",
          "o": [
            "Xúc tác hình thành liên kết phosphodiester để nối liền các đoạn ADN thành mạch liên tục",
            "Phá vỡ liên kết hydro tách hai mạch ADN",
            "Cắt bỏ các base thymine bị dimer hóa",
            "Methyl hóa trình tự GATC"
          ],
          "a": 0,
          "exp": "Ligase luôn thực hiện bước hàn gắn cuối cùng trên khung xương đường–phosphate."
        },
        {
          "n": 100,
          "q": "Nhận định nào sau đây đúng khi tổng kết quá trình sao chép ADN?",
          "o": [
            "ADN polymerase tự bắt đầu tổng hợp không cần mồi",
            "Sao chép ADN diễn ra theo cơ chế bán bảo tồn; mạch mới luôn tổng hợp 5′→3′ và cần đoạn mồi có đầu 3′-OH",
            "Mạch sớm và mạch muộn đều tổng hợp liên tục",
            "Chỉ có tế bào nhân thực mới cần enzyme ligase"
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
            "Tổng hợp ARN dựa trên một mạch ADN khuôn; sản phẩm ban đầu ở chân hạch là tiền mARN",
            "Tổng hợp protein từ mARN; sản phẩm là chuỗi polypeptide",
            "Nhân đôi ADN; sản phẩm là hai phân tử ADN con",
            "Tổng hợp ADN từ khuôn ARN; sản phẩm là cADN"
          ],
          "a": 0,
          "exp": "Phiên mã dùng một mạch khuôn ADN để tổng hợp ARN; ở tế bào chân hạch tạo ra tiền mARN (pre-mRNA)."
        },
        {
          "n": 102,
          "q": "Giải mã (translation) là quá trình gì?",
          "o": [
            "Ribosome đọc thông tin trên mARN và phối hợp với tARN để nối các amino acid thành chuỗi polypeptide",
            "ARN polymerase đọc ADN khuôn tạo ARN",
            "Cắt bỏ intron và nối exon trong nhân",
            "Gắn mũ 5′ và đuôi poly-A"
          ],
          "a": 0,
          "exp": "Giải mã chuyển đổi trình tự mã bộ ba trên mARN thành trình tự amino acid của chuỗi polypeptide."
        },
        {
          "n": 103,
          "q": "Theo bảng tổng hợp trong bài giảng, đầu vào và nơi diễn ra chủ yếu của quá trình giải mã là gì?",
          "o": [
            "Đầu vào: mARN, aminoacyl-tARN, ribosome; Nơi diễn ra: ribosome trong tế bào chất",
            "Đầu vào: ADN khuôn và dNTP; Nơi diễn ra: trong nhân tế bào",
            "Đầu vào: ATP, GTP, CTP, UTP; Nơi diễn ra: vùng nhân vi khuẩn",
            "Đầu vào: spliceosome và snRNP; Nơi diễn ra: màng nhân"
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
            "Làm thay đổi ARN hoặc protein, từ đó ảnh hưởng hoạt động tế bào và đặc điểm cơ thể",
            "Không bao giờ ảnh hưởng đến cấu trúc protein",
            "Làm thay đổi trực tiếp khung đường–phosphate của ribosome",
            "Biến đổi tARN thành ADN"
          ],
          "a": 0,
          "exp": "Vì thông tin truyền từ ADN sang ARN và protein nên biến đổi ở gen có thể làm thay đổi sản phẩm protein."
        },
        {
          "n": 106,
          "q": "Sự khác biệt cơ bản về không gian và thời gian giữa phiên mã và giải mã ở tế bào sơ hạch so với chân hạch là gì?",
          "o": [
            "Ở sơ hạch, mARN có thể được giải mã ngay khi đang phiên mã; ở chân hạch, hai quá trình tách biệt bởi màng nhân nên tiền mARN phải xử lý trước khi ra tế bào chất",
            "Ở sơ hạch, phiên mã trong nhân còn giải mã ở tế bào chất",
            "Ở chân hạch, ribosome đi vào nhân để giải mã trực tiếp",
            "Cả hai đều phải cắt bỏ intron trước khi giải mã"
          ],
          "a": 0,
          "exp": "Tế bào sơ hạch không có màng nhân ngăn ADN với ribosome, còn tế bào chân hạch có màng nhân phân tách hai quá trình."
        },
        {
          "n": 107,
          "q": "Theo bảng so sánh sơ hạch và chân hạch ở Chương 9, quá trình xử lý tiền mARN (gắn mũ 5′, đuôi poly-A, cắt nối intron–exon) diễn ra ở đâu?",
          "o": [
            "Ở tế bào chân hạch (trong nhân trước khi mARN đi qua màng nhân)",
            "Ở tế bào sơ hạch",
            "Ở cả hai loại tế bào ngay trên ribosome",
            "Chỉ diễn ra khi tế bào đang nguyên phân"
          ],
          "a": 0,
          "exp": "Tế bào sơ hạch không có kiểu xử lý tiền mARN điển hình như ở tế bào chân hạch."
        },
        {
          "n": 108,
          "q": "Nguyên liệu và chiều tổng hợp của quá trình phiên mã là gì?",
          "o": [
            "Nguyên liệu ATP, GTP, CTP, UTP; ARN polymerase đọc mạch khuôn 3′ → 5′ và tổng hợp ARN theo chiều 5′ → 3′",
            "Nguyên liệu dATP, dGTP, dCTP, dTTP; tổng hợp ARN 3′ → 5′",
            "Nguyên liệu 20 amino acid; đọc khuôn 5′ → 3′",
            "Nguyên liệu ATP, GTP, CTP, TTP; tổng hợp ARN 5′ → 3′"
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
            "A bắt cặp G; T bắt cặp C",
            "A bắt cặp C; G bắt cặp U"
          ],
          "a": 0,
          "exp": "Phân tử ARN sử dụng Uracil (U) thay cho Thymine (T) để bắt cặp bổ sung với Adenine (A) trên mạch khuôn ADN."
        },
        {
          "n": 110,
          "q": "Khái niệm \"Transcription unit\" (đơn vị phiên mã) dùng để chỉ đoạn ADN nào?",
          "o": [
            "Đoạn ADN được phiên mã thành một phân tử ARN (nằm giữa promoter và terminator)",
            "Toàn bộ bộ gen của sinh vật",
            "Một bộ ba mã hóa trên mARN",
            "Đoạn intron bị cắt bỏ"
          ],
          "a": 0,
          "exp": "Đơn vị phiên mã là vùng trình tự ADN được ARN polymerase đọc để tạo ra một bản sao ARN."
        },
        {
          "n": 111,
          "q": "Vai trò của Promoter (vùng khởi động) và Terminator (vùng kết thúc) trên ADN là gì?",
          "o": [
            "Promoter là nơi ARN polymerase nhận biết gắn vào khởi đầu; Terminator mang tín hiệu kết thúc phiên mã",
            "Promoter là tín hiệu kết thúc; Terminator là nơi mở đầu",
            "Promoter mã hóa amino acid mở đầu; Terminator gắn đuôi poly-A",
            "Cả hai đều là các đoạn intron bị cắt bỏ"
          ],
          "a": 0,
          "exp": "Promoter định vị điểm bắt đầu và mạch khuôn cho ARN polymerase, còn terminator báo hiệu kết thúc."
        },
        {
          "n": 112,
          "q": "Ba sự kiện chính trong giai đoạn mở đầu phiên mã (Initiation) diễn ra theo trình tự nào?",
          "o": [
            "ARN polymerase nhận biết và gắn promoter → ADN tháo xoắn cục bộ tách hai mạch → Các nucleotide ARN đầu tiên bắt cặp bổ sung và nối lại",
            "ADN tháo xoắn toàn bộ → ARN polymerase gắn terminator → Cắt bỏ intron",
            "Tiểu đơn vị nhỏ ribosome gắn promoter → Gắn mũ 5′ → Kéo dài ARN",
            "ARN polymerase cắt liên kết phosphodiester → Gắn đuôi poly-A"
          ],
          "a": 0,
          "exp": "Mở đầu phiên mã bắt đầu bằng việc gắn vào promoter, mở xoắn cục bộ và nối các ribonucleotide đầu tiên."
        },
        {
          "n": 113,
          "q": "Ở tế bào chân hạch, giai đoạn mở đầu phiên mã (Initiation) có đặc điểm nào nổi bật?",
          "o": [
            "Các yếu tố phiên mã (transcription factors) nhận biết promoter (như hộp TATA) và cùng ARN polymerase tạo phức hệ khởi đầu phiên mã",
            "ARN polymerase tự gắn trực tiếp vào vùng kết thúc",
            "Cần đoạn mồi RNA do primase tạo ra",
            "Diễn ra trên bề mặt lưới nội chất"
          ],
          "a": 0,
          "exp": "Tế bào chân hạch cần các transcription factors gắn vào hộp TATA trên promoter để tuyển mộ ARN polymerase."
        },
        {
          "n": 114,
          "q": "Theo số liệu trong slide bài giảng, trong giai đoạn kéo dài phiên mã ở tế bào chân hạch, ARN polymerase tháo xoắn khoảng bao nhiêu cặp base và đạt tốc độ bao nhiêu?",
          "o": [
            "Tháo xoắn 10–20 cặp base; tốc độ khoảng 40 nucleotide/giây",
            "Tháo xoắn 100–200 cặp base; tốc độ 1000 nucleotide/giây",
            "Tháo xoắn toàn bộ NST; tốc độ 5 nucleotide/giây",
            "Tháo xoắn 2 cặp base; tốc độ 500 nucleotide/giây"
          ],
          "a": 0,
          "exp": "Slide nêu enzyme mở xoắn cục bộ 10–20 bp, tốc độ phiên mã ~40 nt/giây và nhiều ARN polymerase có thể phiên mã đồng thời một gen."
        },
        {
          "n": 115,
          "q": "Trong giai đoạn kéo dài phiên mã, trạng thái của chuỗi xoắn kép ADN ở phía sau enzyme ARN polymerase là gì?",
          "o": [
            "Hai mạch ADN bắt cặp bổ sung và đóng xoắn trở lại",
            "Hai mạch ADN tách rời vĩnh viễn",
            "Mạch khuôn bị phân hủy hoàn toàn",
            "Mạch ARN mới gắn chặt vĩnh viễn vào ADN"
          ],
          "a": 0,
          "exp": "Khi ARN polymerase trượt qua, chuỗi ARN tách ra và hai mạch ADN phía sau enzyme tái bắt cặp đóng xoắn lại."
        },
        {
          "n": 116,
          "q": "Vì sao một gen có thể được nhiều phân tử ARN polymerase phiên mã đồng thời?",
          "o": [
            "Khi ARN polymerase trước di chuyển ra khỏi promoter, enzyme tiếp theo có thể bám vào khởi đầu ngay, giúp tạo nhanh nhiều bản sao ARN",
            "Vì mỗi gen có hàng trăm promoter khác nhau",
            "Vì ARN polymerase hoạt động ở cả hai mạch khuôn cùng lúc",
            "Vì không cần giai đoạn kết thúc phiên mã"
          ],
          "a": 0,
          "exp": "Nhiều ARN polymerase nối tiếp nhau trên cùng một đơn vị phiên mã giúp tăng nhanh lượng bản phiên mã."
        },
        {
          "n": 117,
          "q": "Giai đoạn kết thúc phiên mã (Termination) ở tế bào chân hạch khác với vi khuẩn ở điểm nào?",
          "o": [
            "Ở chân hạch, ARN polymerase có thể tiếp tục phiên mã sau khi phần tiền mARN tương ứng đã tách khỏi bản phiên mã đang kéo dài",
            "Ở vi khuẩn tạo ra tiền mARN, còn ở chân hạch tạo mARN trưởng thành ngay lập tức",
            "Ở chân hạch không bao giờ kết thúc phiên mã",
            "Vi khuẩn cần spliceosome để kết thúc phiên mã"
          ],
          "a": 0,
          "exp": "Ở vi khuẩn enzyme dừng khi hết terminator; ở chân hạch sản phẩm thu được là tiền mARN cần qua xử lý."
        },
        {
          "n": 118,
          "q": "Vì sao tiền mARN ở tế bào chân hạch cần được xử lý trước khi ra tế bào chất?",
          "o": [
            "Để trở thành mARN chức năng, ổn định hơn, được vận chuyển qua màng nhân và được ribosome nhận biết",
            "Để biến đổi thành ADN mạch kép",
            "Để gắn thêm histone đóng xoắn",
            "Để loại bỏ toàn bộ vùng mã hóa protein"
          ],
          "a": 0,
          "exp": "Xử lý sau phiên mã bảo vệ hai đầu mARN khỏi phân hủy, nối liền vùng mã hóa và hỗ trợ xuất nhân."
        },
        {
          "n": 119,
          "q": "Biến đổi ở đầu 5′ của tiền mARN trong nhân tế bào chân hạch là gì và có vai trò gì?",
          "o": [
            "Gắn mũ 7-methylguanosine (mũ 5′) giúp bảo vệ mARN, hỗ trợ vận chuyển và giúp ribosome nhận biết đầu mARN",
            "Gắn đuôi poly-A giúp nhân đôi mARN",
            "Cắt bỏ 50 nucleotide đầu tiên",
            "Gắn phân tử tARN khởi đầu"
          ],
          "a": 0,
          "exp": "Mũ 5′ là cấu trúc 7-methylguanosine bảo vệ đầu 5′ và là tín hiệu để ribosome bám vào."
        },
        {
          "n": 120,
          "q": "Biến đổi ở đầu 3′ của tiền mARN là gì?",
          "o": [
            "Thêm khoảng 100–200 adenine tạo đuôi poly-A giúp tăng độ ổn định, hạn chế phân hủy và hỗ trợ vận chuyển",
            "Gắn mũ 7-methylguanosine",
            "Gắn 100–200 uracil",
            "Nối vòng với đầu 5′"
          ],
          "a": 0,
          "exp": "Đuôi poly-A ở đầu 3′ kéo dài tuổi thọ của mARN trong tế bào chất và hỗ trợ xuất nhân."
        },
        {
          "n": 121,
          "q": "Mũ 5′ và đuôi poly-A có tham gia mã hóa trực tiếp các amino acid trong chuỗi polypeptide không?",
          "o": [
            "Không mã hóa amino acid, nhưng giúp bảo vệ hai đầu và giúp mARN tồn tại, được sử dụng hiệu quả",
            "Có, mũ 5′ mã hóa Methionine",
            "Có, đuôi poly-A mã hóa chuỗi poly-Lysine",
            "Chỉ đuôi poly-A mã hóa amino acid"
          ],
          "a": 0,
          "exp": "Mũ 5′ và đuôi poly-A là các vùng không dịch mã ở hai đầu tận cùng giúp ổn định và điều hòa hoạt động mARN."
        },
        {
          "n": 122,
          "q": "Phân biệt Intron và Exon trong quá trình cắt nối ARN (RNA splicing):",
          "o": [
            "Intron là đoạn không mã hóa bị cắt bỏ; Exon là đoạn được giữ lại và nối với nhau tạo mARN trưởng thành",
            "Intron được giữ lại; Exon bị cắt bỏ",
            "Cả hai đều bị cắt bỏ hoàn toàn",
            "Intron nằm trên tARN; Exon nằm trên rARN"
          ],
          "a": 0,
          "exp": "Tiền mARN gồm xen kẽ exon–intron–exon; sau khi cắt bỏ intron, các exon nối lại tạo khung đọc liên tục."
        },
        {
          "n": 123,
          "q": "Phức hợp phân tử nào thực hiện quá trình cắt bỏ intron và nối exon, và vai trò của snRNA bên trong phức hợp đó là gì?",
          "o": [
            "Spliceosome (gồm protein và các snRNP); thành phần snRNA trong snRNP giúp nhận biết vị trí cắt nối",
            "Ribosome; rARN cắt bỏ exon",
            "Proteasome; ubiquitin nhận biết intron",
            "ARN polymerase; hộp TATA cắt nối"
          ],
          "a": 0,
          "exp": "snRNA bắt cặp bổ sung với các trình tự ranh giới intron–exon để định vị chính xác điểm cắt nối."
        },
        {
          "n": 124,
          "q": "Cấu trúc hoàn chỉnh của một phân tử mARN trưởng thành ở tế bào chân hạch trước khi đi qua màng nhân ra tế bào chất gồm những gì?",
          "o": [
            "Có mũ 5′, đuôi poly-A và các exon đã được nối liền mạch",
            "Chỉ gồm các đoạn intron nối với nhau",
            "Có mũ 5′ nhưng chưa cắt bỏ intron",
            "Còn gắn chặt với enzyme ARN polymerase"
          ],
          "a": 0,
          "exp": "Chỉ khi hoàn tất gắn mũ 5′, gắn đuôi poly-A và cắt nối exon, mARN trưởng thành mới được xuất nhân."
        },
        {
          "n": 125,
          "q": "Đặc điểm \"không gối lên nhau\" của mã di truyền có nghĩa là gì?",
          "o": [
            "Các codon được đọc liên tiếp từng bộ ba theo chiều 5′→3′, mỗi nucleotide chỉ thuộc một codon trong khung đọc đang xét",
            "Một nucleotide dùng chung cho 3 codon liền kề",
            "Giữa hai codon luôn có khoảng trống 1 nucleotide",
            "Các codon được đọc ngẫu nhiên"
          ],
          "a": 0,
          "exp": "Ribosome đọc liên tục từng nhóm 3 nucleotide kế tiếp nhau mà không chồng lấn lên nhau."
        },
        {
          "n": 126,
          "q": "Tính \"suy thoái\" của mã di truyền được giải thích như thế nào?",
          "o": [
            "Có 64 codon (61 mã hóa amino acid, 3 kết thúc) nên nhiều codon khác nhau có thể cùng mã hóa một amino acid",
            "Một codon có thể mã hóa nhiều amino acid khác nhau",
            "Mã di truyền bị mất dần theo tuổi tác",
            "Chỉ có 20 codon hoạt động"
          ],
          "a": 0,
          "exp": "61 codon quy định ~20 loại amino acid nên một amino acid thường có nhiều codon đồng nghĩa."
        },
        {
          "n": 127,
          "q": "Tính \"đặc hiệu\" và \"phổ biến\" của mã di truyền có ý nghĩa gì?",
          "o": [
            "Đặc hiệu: một codon xác định một amino acid hoặc tín hiệu kết thúc nhất định; Phổ biến: gần như dùng chung ở mọi sinh vật",
            "Đặc hiệu: mỗi loài dùng một bảng mã riêng biệt hoàn toàn",
            "Phổ biến: tất cả 64 codon đều mã hóa methionine",
            "Đặc hiệu: một codon quy định 3 amino acid"
          ],
          "a": 0,
          "exp": "Mã di truyền có tính chuẩn xác cao (không mập mờ) và thống nhất ở hầu hết sinh giới."
        },
        {
          "n": 128,
          "q": "Codon mở đầu và ba codon kết thúc trên mARN lần lượt là gì?",
          "o": [
            "Mở đầu: AUG (mã hóa Methionine); Kết thúc: UAA, UAG, UGA (không mã hóa amino acid)",
            "Mở đầu: UAA; Kết thúc: AUG, UAG, UGA",
            "Mở đầu: GUG; Kết thúc: AAA, UUU, GGG",
            "Mở đầu: AUG; Kết thúc: UAC, UAU, UGC"
          ],
          "a": 0,
          "exp": "AUG khởi đầu dịch mã và quy định Met; UAA, UAG, UGA là tín hiệu dừng giải mã."
        },
        {
          "n": 129,
          "q": "Đặc điểm cấu trúc của phân tử tARN theo bài giảng là gì?",
          "o": [
            "Mạch đơn khoảng 80 nucleotide, tự bắt cặp tạo cấu trúc bậc hai dạng lá chẻ ba (cloverleaf) và cấu trúc bậc ba không gian",
            "Mạch kép dài 8000 cặp base",
            "Cấu tạo từ protein và lipid",
            "Dạng vòng khép kín giống plasmid"
          ],
          "a": 0,
          "exp": "tARN là ARN mạch đơn ngắn (~80 nt) gấp cuộn thành dạng lá chẻ ba nhờ bắt cặp nội phân tử."
        },
        {
          "n": 130,
          "q": "Hai vùng chức năng quan trọng nhất trên một phân tử tARN là gì?",
          "o": [
            "Một đầu gắn amino acid tương ứng và một vùng mang anticodon bắt cặp bổ sung với codon trên mARN",
            "Mũ 5′ và đuôi poly-A",
            "Vùng promoter và vùng terminator",
            "Tiểu đơn vị lớn và tiểu đơn vị nhỏ"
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
            "ARN polymerase",
            "DNA ligase"
          ],
          "a": 0,
          "exp": "Aminoacyl-tRNA synthetase xúc tác nạp đúng loại amino acid vào tARN đặc hiệu tạo aminoacyl-tARN."
        },
        {
          "n": 132,
          "q": "Hiện tượng tính linh động (wobble) trong giải mã là gì?",
          "o": [
            "Sự bắt cặp ít nghiêm ngặt hơn ở nucleotide thứ ba của codon, giúp một số tARN nhận biết nhiều codon cùng mã hóa một amino acid",
            "Ribosome trượt ngẫu nhiên 1 hoặc 2 nucleotide",
            "Base thứ nhất của codon bắt cặp tự do",
            "Gắn sai amino acid vào tARN"
          ],
          "a": 0,
          "exp": "Tính linh động (wobble) ở vị trí base thứ 3 của codon giúp giảm số loại tARN cần thiết trong tế bào."
        },
        {
          "n": 133,
          "q": "Thành phần cấu tạo và chức năng chung của ribosome là gì?",
          "o": [
            "Gồm tiểu đơn vị lớn và nhỏ (đều chứa protein và rARN); định vị mARN, tARN và xúc tác hình thành liên kết peptide",
            "Chỉ gồm protein; xúc tác phiên mã ADN",
            "Gồm ADN và histone; đóng gói nhiễm sắc thể",
            "Chỉ gồm rARN; cắt bỏ intron"
          ],
          "a": 0,
          "exp": "Ribosome là nhà máy tổng hợp protein của tế bào."
        },
        {
          "n": 134,
          "q": "Thứ tự sắp xếp và chức năng của ba vị trí A, P, E trên ribosome (theo chiều E–P–A) là gì?",
          "o": [
            "A (Aminoacyl): nhận tARN mới; P (Peptidyl): giữ tARN mang chuỗi polypeptide; E (Exit): lối ra của tARN đã nhả chuỗi",
            "A: lối ra; P: nhận tARN mới; E: giữ chuỗi polypeptide",
            "E: nhận tARN khởi đầu; P: gắn RF; A: giữ mARN",
            "Cả ba vị trí đều chỉ gắn với mARN"
          ],
          "a": 0,
          "exp": "Mẹo nhớ: A nhận tARN mới, P giữ chuỗi peptide, E là lối ra (sắp xếp theo thứ tự E–P–A)."
        },
        {
          "n": 135,
          "q": "Vai trò của các yếu tố IF, EF và RF trong giải mã lần lượt là gì?",
          "o": [
            "IF: hỗ trợ mở đầu; EF: hỗ trợ kéo dài/chuyển vị; RF: nhận biết codon kết thúc và giải phóng polypeptide",
            "IF: kết thúc; EF: mở đầu; RF: kéo dài",
            "IF: gắn amino acid; EF: cắt intron; RF: nối exon",
            "Cả ba đều là các codon trên mARN"
          ],
          "a": 0,
          "exp": "IF (Initiation factors), EF (Elongation factors) và RF (Release factors) điều khiển ba giai đoạn giải mã."
        },
        {
          "n": 136,
          "q": "Trong giai đoạn mở đầu giải mã (Initiation), tARN khởi đầu mang Methionine nằm ở vị trí nào khi phức hệ mở đầu hoàn chỉnh?",
          "o": [
            "Vị trí P (để trống vị trí A sẵn sàng nhận aminoacyl-tARN tiếp theo)",
            "Vị trí A",
            "Vị trí E",
            "Bên ngoài tiểu đơn vị nhỏ"
          ],
          "a": 0,
          "exp": "Tiểu đơn vị nhỏ định vị AUG, tARN khởi đầu mang Met gắn vào, tiểu đơn vị lớn kết hợp đưa tARN khởi đầu vào vị trí P."
        },
        {
          "n": 137,
          "q": "Ba sự kiện lặp lại trong một chu kỳ kéo dài giải mã (Elongation) theo đúng trình tự là gì?",
          "o": [
            "Nhận dạng codon (vị trí A) → Hình thành liên kết peptide (peptidyl transferase) → Chuyển vị (ribosome dịch chuyển 1 codon theo chiều 5′→3′)",
            "Chuyển vị → Hình thành liên kết peptide → Nhận dạng codon",
            "Nhận dạng codon → Thủy phân polypeptide → Tách tiểu đơn vị",
            "Hình thành liên kết peptide → Chuyển vị → Gắn yếu tố RF"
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
            "ARN polymerase",
            "Topoisomerase"
          ],
          "a": 0,
          "exp": "Peptidyl transferase của ribosome xúc tác nối chuỗi polypeptide từ vị trí P sang amino acid ở vị trí A."
        },
        {
          "n": 139,
          "q": "Trong bước chuyển vị (translocation) của giai đoạn kéo dài giải mã, các tARN di chuyển như thế nào?",
          "o": [
            "tARN mang chuỗi chuyển từ A sang P; tARN đã sử dụng chuyển từ P sang E rồi rời khỏi ribosome; vị trí A trống",
            "tARN chuyển từ E sang P và từ P sang A",
            "Cả hai tARN cùng rời khỏi vị trí A",
            "Ribosome trượt ngược từ 3′ về 5′"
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
            "Yếu tố phóng thích (RF) gắn vào vị trí A, thúc đẩy thủy phân liên kết giải phóng chuỗi polypeptide và làm phức hệ ribosome tách rời",
            "Một tARN mang amino acid kết thúc đi vào vị trí A",
            "Ribosome đọc tiếp qua đuôi poly-A",
            "Chuỗi polypeptide quay ngược vào vị trí E"
          ],
          "a": 0,
          "exp": "Codon kết thúc không mã hóa amino acid; RF nhận diện nó để thủy phân tách chuỗi polypeptide khỏi tARN ở P."
        },
        {
          "n": 142,
          "q": "Sau khi giải phóng chuỗi polypeptide ở giai đoạn kết thúc giải mã, số phận của hai tiểu đơn vị ribosome và các thành phần liên quan là gì?",
          "o": [
            "Tách rời nhau ra và có thể được tái sử dụng cho chu trình giải mã tiếp theo",
            "Bị phân hủy hoàn toàn bởi proteasome",
            "Chui vào trong nhân tế bào",
            "Gắn chặt vĩnh viễn vào đuôi poly-A"
          ],
          "a": 0,
          "exp": "Phức hệ giải mã tháo rời để các tiểu đơn vị ribosome tái sử dụng nhiều lần."
        },
        {
          "n": 143,
          "q": "Polyribosome (polysome) là gì và có ý nghĩa gì đối với tế bào?",
          "o": [
            "Nhiều ribosome cùng gắn và giải mã đồng thời một mARN, giúp tế bào tạo nhanh nhiều chuỗi polypeptide giống nhau",
            "Nhiều phân tử mARN gắn vào một ribosome duy nhất",
            "Tổ hợp các enzyme cắt nối intron",
            "Một chuỗi polypeptide gồm nhiều tiểu đơn vị"
          ],
          "a": 0,
          "exp": "Polysome giúp tăng mạnh hiệu suất tổng hợp protein từ cùng một khuôn mARN."
        },
        {
          "n": 144,
          "q": "Vì sao chuỗi polypeptide vừa tổng hợp xong chưa chắc đã là protein có chức năng hoàn chỉnh?",
          "o": [
            "Vì có thể cần cắt bỏ amino acid mở đầu/đoạn peptide, biến đổi hóa học, gấp cuộn cấu trúc không gian và vận chuyển đến đúng vị trí",
            "Vì chưa được nối các liên kết peptide",
            "Vì vẫn còn gắn với mạch khuôn ADN",
            "Vì cần gắn thêm mũ 5′"
          ],
          "a": 0,
          "exp": "Biến đổi sau giải mã giúp chuỗi polypeptide gấp cuộn đúng cấu hình không gian 3D và định vị đúng nơi hoạt động."
        },
        {
          "n": 145,
          "q": "Theo bảng so sánh phiên mã và giải mã (Mục 6 Chương 9), nguyên liệu trực tiếp và chiều của hai quá trình là gì?",
          "o": [
            "Phiên mã: ATP, GTP, CTP, UTP (tổng hợp ARN 5′→3′); Giải mã: amino acid và aminoacyl-tARN (đọc mARN 5′→3′, kéo dài từ đầu amino)",
            "Phiên mã: dNTP (3′→5′); Giải mã: ATP, GTP (3′→5′)",
            "Cả hai đều dùng dNTP",
            "Phiên mã không có chiều xác định"
          ],
          "a": 0,
          "exp": "Cả tổng hợp ARN mới và chiều trượt đọc mARN của ribosome đều theo hướng 5′ → 3′."
        },
        {
          "n": 146,
          "q": "Sơ đồ tổng hợp đầy đủ 8 bước của quá trình sinh tổng hợp protein ở tế bào chân hạch bắt đầu và kết thúc như thế nào?",
          "o": [
            "ADN chứa gen → Phiên mã tạo tiền mARN → Xử lý tiền mARN → Xuất nhân → Mở đầu, kéo dài, kết thúc giải mã → Biến đổi, gấp cuộn và vận chuyển tạo protein chức năng",
            "mARN → Phiên mã tạo ADN → Giải mã tạo polypeptide",
            "Ribosome gắn ADN → Tổng hợp protein → Cắt nối intron",
            "Protein → ARN → ADN"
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
            "Cả hai đều nằm trên ADN",
            "Cả hai đều nằm trên rARN"
          ],
          "a": 0,
          "exp": "Codon là bộ ba mã hóa trên mARN, còn anticodon là bộ ba đối mã trên tARN bắt cặp bổ sung với codon."
        },
        {
          "n": 148,
          "q": "Trình tự sự kiện phiên mã đúng ở sinh vật sơ hạch (theo bài tập sắp xếp trong slide) là gì?",
          "o": [
            "ARN polymerase bám promoter → nhận tín hiệu khởi đầu → ADN mở xoắn → nucleotide bổ sung gắn và ARN kéo dài → đến vùng kết thúc → ARN và ARN polymerase rời khuôn",
            "ADN mở xoắn → ARN polymerase gắn terminator → kéo dài ARN 3′→5′",
            "Tiểu đơn vị nhỏ ribosome bám promoter → tổng hợp ARN → kết thúc tại AUG",
            "Cắt intron → nối exon → rời mạch khuôn"
          ],
          "a": 0,
          "exp": "Phiên mã sơ hạch bắt đầu tại promoter, mở xoắn cục bộ, kéo dài 5′→3′ và dừng tại vùng kết thúc."
        },
        {
          "n": 149,
          "q": "Trình tự logic của một chu trình giải mã hoàn chỉnh (theo bài tập sắp xếp trong slide) là gì?",
          "o": [
            "Tiểu đơn vị nhỏ gắn mARN → nhận AUG và tARN khởi đầu mang Met → tiểu đơn vị lớn kết hợp → tARN kế tiếp bắt cặp, tạo liên kết peptide, ribosome chuyển vị từng codon → gặp codon kết thúc, giải phóng polypeptide và tách rời",
            "Tiểu đơn vị lớn gắn mARN → gặp codon kết thúc → gắn tARN khởi đầu",
            "Ribosome gắn promoter → phiên mã mARN → giải phóng protein",
            "tARN rời vị trí E → gắn vào vị trí A → nhận dạng AUG"
          ],
          "a": 0,
          "exp": "Chu trình giải mã diễn ra qua 3 giai đoạn nối tiếp: Mở đầu → Kéo dài (lặp lại nhiều chu kỳ) → Kết thúc."
        },
        {
          "n": 150,
          "q": "Mục 10.3 cuối bài giảng Chương 9 lưu ý điều gì về câu hỏi sắp xếp sự kiện tự nhân đôi ADN ở cuối slide?",
          "o": [
            "Tự nhân đôi ADN tạo ADN mới (thuộc nội dung chương trước), không phải một giai đoạn của sinh tổng hợp protein (phiên mã tạo ARN, giải mã tạo polypeptide)",
            "Tự nhân đôi ADN là bước mở đầu của quá trình giải mã",
            "Tự nhân đôi ADN diễn ra tại ribosome",
            "Tự nhân đôi ADN và phiên mã là cùng một quá trình"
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
            "Quá trình thông tin di truyền trong gen được sử dụng để tạo ra sản phẩm có chức năng (thường là RNA hoặc protein)",
            "Quá trình nhân đôi ADN trước phân bào",
            "Quá trình đóng xoắn chromatin thành NST",
            "Quá trình phân chia tế bào chất"
          ],
          "a": 0,
          "exp": "Với gen mã hóa protein, biểu hiện gen gồm phiên mã tạo RNA và giải mã tạo chuỗi polypeptide."
        },
        {
          "n": 152,
          "q": "Điều hòa biểu hiện gen là gì?",
          "o": [
            "Kiểm soát gen nào được biểu hiện, vào thời điểm nào, ở loại tế bào nào và với mức độ mạnh hay yếu",
            "Quá trình nhân đôi toàn bộ nhiễm sắc thể",
            "Quá trình sửa chữa các đột biến điểm trên ADN",
            "Quá trình phân chia tế bào chất"
          ],
          "a": 0,
          "exp": "Tế bào chỉ \"bật\" những gen cần thiết phù hợp với nhu cầu sinh lý và giai đoạn phát triển."
        },
        {
          "n": 153,
          "q": "Vì sao tế bào cần điều hòa sự biểu hiện của gen?",
          "o": [
            "Thích nghi môi trường, tiết kiệm năng lượng/nguyên liệu, đảm bảo phát triển/biệt hóa ở sinh vật đa bào và duy trì hoạt động bình thường (tránh bệnh như ung thư)",
            "Để loại bỏ vĩnh viễn các gen thừa khỏi nhân tế bào",
            "Để làm giảm số lượng nhiễm sắc thể qua các thế hệ",
            "Chỉ nhằm mục đích chống lại virus"
          ],
          "a": 0,
          "exp": "Điều hòa gen giúp tiết kiệm nguồn lực ở vi khuẩn và điều khiển biệt hóa tế bào ở sinh vật đa bào."
        },
        {
          "n": 154,
          "q": "Các tế bào chuyên hóa khác nhau trong một cơ thể đa bào (như tế bào thần kinh, cơ tim, tuyến tụy) có đặc điểm di truyền gì?",
          "o": [
            "Mang cùng một bộ thông tin di truyền (ADN) nhưng bật hoặc tắt các nhóm gen khác nhau",
            "Mỗi loại tế bào chỉ giữ lại duy nhất các gen mà nó sử dụng",
            "Sử dụng các bảng mã di truyền khác nhau",
            "Không có gen chuyển hóa cơ bản"
          ],
          "a": 0,
          "exp": "Sự khác biệt về cấu trúc và chức năng giữa các mô chủ yếu do chương trình bật/tắt gen khác nhau."
        },
        {
          "n": 155,
          "q": "Ở vi khuẩn (tế bào sơ hạch), điều hòa biểu hiện gen diễn ra như thế nào là chủ yếu?",
          "o": [
            "Diễn ra nhanh và chủ yếu ở mức phiên mã",
            "Chủ yếu ở mức đóng xoắn chromatin và cắt nối intron",
            "Chỉ diễn ra sau khi protein đã tổng hợp xong",
            "Không có sự điều hòa biểu hiện gen"
          ],
          "a": 0,
          "exp": "Vi khuẩn thích nghi nhanh với biến động dinh dưỡng bằng cách bật/tắt phiên mã các gen mã hóa enzyme."
        },
        {
          "n": 156,
          "q": "Phân biệt hai cách kiểm soát con đường chuyển hóa ở vi khuẩn: điều hòa hoạt động enzyme (ức chế ngược) và điều hòa sản xuất enzyme:",
          "o": [
            "Ức chế ngược tác động lên hoạt tính enzyme đã có; điều hòa sản xuất enzyme tác động lên mức phiên mã gen tạo ra enzyme",
            "Ức chế ngược làm tăng phiên mã gen; điều hòa sản xuất enzyme phá hủy ribosome",
            "Hai cơ chế này tác động ở cùng một cấp độ phân tử",
            "Ức chế ngược chỉ có ở tế bào nhân thực"
          ],
          "a": 0,
          "exp": "Ức chế ngược điều chỉnh nhanh enzyme hiện có, còn điều hòa gen kiểm soát lượng enzyme mới tạo ra."
        },
        {
          "n": 157,
          "q": "Cơ chế ức chế ngược (liên hệ ngược âm tính) trong con đường chuyển hóa hoạt động ra sao?",
          "o": [
            "Sản phẩm cuối của con đường chuyển hóa tích lũy đủ nhiều sẽ quay lại ức chế enzyme ở giai đoạn đầu, hạn chế tạo thêm sản phẩm dư thừa",
            "Tiền chất ban đầu phá hủy sản phẩm cuối",
            "Sản phẩm cuối kích thích phiên mã mạnh hơn",
            "Enzyme cuối chuỗi phân giải enzyme đầu chuỗi"
          ],
          "a": 0,
          "exp": "Ức chế ngược giúp tế bào ngừng ngay phản ứng khi sản phẩm cuối đã dư thừa mà không cần chờ ngừng phiên mã."
        },
        {
          "n": 158,
          "q": "Operon ở vi khuẩn bao gồm những thành phần cấu trúc nào?",
          "o": [
            "Vùng khởi động (promoter), vùng vận hành (operator) và một hay nhiều gen cấu trúc được điều khiển chung",
            "Chỉ gồm một gen cấu trúc và một phân tử tARN",
            "Enhancer, hộp TATA, intron và đuôi poly-A",
            "Ribosome, mARN và các yếu tố giải mã"
          ],
          "a": 0,
          "exp": "Operon là cụm gen phối hợp ở vi khuẩn giúp bật/tắt đồng thời các gen có liên quan về chức năng."
        },
        {
          "n": 159,
          "q": "Vai trò của gen điều hòa và vùng vận hành (operator) trong mô hình operon là gì?",
          "o": [
            "Gen điều hòa mã hóa protein điều hòa (có thể nằm ngoài operon); Operator là vị trí gắn của protein ức chế để chặn phiên mã",
            "Gen điều hòa là nơi RNA polymerase gắn; Operator mã hóa enzyme phân giải đường",
            "Gen điều hòa nằm bên trong ribosome; Operator là vùng kết thúc",
            "Cả hai đều là các đoạn ARN vận chuyển"
          ],
          "a": 0,
          "exp": "Operator hoạt động như công tắc chặn đường RNA polymerase khi có protein ức chế (repressor) bám vào."
        },
        {
          "n": 160,
          "q": "Kiểm soát âm tính (negative control) trong điều hòa operon là gì?",
          "o": [
            "Hình thức điều hòa trong đó protein ức chế (repressor) trực tiếp ngăn cản phiên mã khi gắn vào vùng vận hành (operator)",
            "Hình thức điều hòa nhờ protein hoạt hóa CAP tăng tốc phiên mã",
            "Quá trình phân hủy mRNA ở tế bào chất",
            "Sự methyl hóa ADN làm tắt gen nhân thực"
          ],
          "a": 0,
          "exp": "Cả lac operon và trp operon đều chịu kiểm soát âm tính bởi protein ức chế gắn vào operator."
        },
        {
          "n": 161,
          "q": "Phân biệt chất đồng ức chế (corepressor) và chất cảm ứng (inducer):",
          "o": [
            "Corepressor kết hợp làm protein ức chế hoạt động (tắt operon); Inducer làm giảm khả năng gắn operator của protein ức chế (bật operon)",
            "Corepressor bật operon; Inducer tắt operon",
            "Cả hai đều trực tiếp phân giải mARN",
            "Corepressor dùng cho lac operon; Inducer dùng cho trp operon"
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
            "RNA polymerase, CAP và repressor"
          ],
          "a": 0,
          "exp": "lacZ phân giải lactose và tạo allolactose; lacY vận chuyển lactose qua màng; lacA mã hóa transacetylase."
        },
        {
          "n": 163,
          "q": "Enzyme β-galactosidase do gen lacZ mã hóa thực hiện hai chức năng gì trong tế bào E. coli?",
          "o": [
            "Phân giải lactose thành glucose và galactose; đồng thời chuyển hóa một phần lactose thành đồng phân allolactose",
            "Vận chuyển lactose qua màng và tổng hợp cAMP",
            "Gắn nhóm methyl vào ADN và cắt intron",
            "Tổng hợp tryptophan và phân giải glucose"
          ],
          "a": 0,
          "exp": "Allolactose do β-galactosidase tạo ra từ lactose chính là chất cảm ứng làm bất hoạt repressor lacI."
        },
        {
          "n": 164,
          "q": "Trạng thái hoạt động của lac operon khi môi trường không có lactose là gì?",
          "o": [
            "Protein ức chế do lacI tạo ra gắn vào operator, cản trở RNA polymerase phiên mã (operon đóng)",
            "Operon mở và phiên mã mạnh",
            "Allolactose gắn vào promoter",
            "Gen lacZ bị cắt bỏ khỏi nhiễm sắc thể"
          ],
          "a": 0,
          "exp": "Khi thiếu lactose, repressor ở trạng thái hoạt động và khóa chặt operator để tiết kiệm năng lượng."
        },
        {
          "n": 165,
          "q": "Khi môi trường có lactose, cơ chế nào làm bật phiên mã ở lac operon?",
          "o": [
            "Một phần lactose chuyển thành allolactose, gắn vào protein ức chế làm đổi cấu hình khiến repressor rời khỏi operator",
            "Lactose phá hủy gen điều hòa lacI",
            "Lactose gắn trực tiếp vào ribosome",
            "Lactose kích hoạt protein ức chế bám chặt hơn vào operator"
          ],
          "a": 0,
          "exp": "Allolactose đóng vai trò chất cảm ứng (inducer) bất hoạt repressor, giải phóng đường cho RNA polymerase."
        },
        {
          "n": 166,
          "q": "Vì sao lac operon được gọi là operon cảm ứng, còn trp operon được gọi là operon ức chế?",
          "o": [
            "lac mặc định tắt và được bật bởi chất cảm ứng (allolactose); trp mặc định mở để tổng hợp tryptophan và bị tắt khi tryptophan dư thừa làm chất đồng ức chế",
            "lac phục vụ đồng hóa; trp phục vụ dị hóa",
            "lac điều hòa âm tính; trp không chịu sự kiểm soát của repressor",
            "lac chỉ có ở người; trp chỉ có ở thực vật"
          ],
          "a": 0,
          "exp": "Cả hai đều có kiểm soát âm tính qua repressor, nhưng trạng thái mặc định và tác động của phân tử tín hiệu ngược nhau."
        },
        {
          "n": 167,
          "q": "Hoạt động của trp operon khi môi trường thiếu tryptophan và khi thừa tryptophan diễn ra như thế nào?",
          "o": [
            "Thiếu tryptophan: repressor bất hoạt, operon mở để tổng hợp tryptophan; Thừa tryptophan: tryptophan gắn hoạt hóa repressor bám operator làm tắt operon",
            "Thiếu tryptophan: operon đóng; Thừa tryptophan: operon mở",
            "Trong mọi điều kiện, trp operon luôn phiên mã ở mức không đổi",
            "Tryptophan làm repressor mất khả năng gắn operator"
          ],
          "a": 0,
          "exp": "Tryptophan đóng vai trò corepressor: khi dư thừa sẽ kích hoạt repressor khóa operon nhằm tránh lãng phí."
        },
        {
          "n": 168,
          "q": "So sánh vai trò chuyển hóa của lac operon và trp operon:",
          "o": [
            "lac operon phục vụ dị hóa/sử dụng lactose có sẵn; trp operon phục vụ đồng hóa/sinh tổng hợp tryptophan khi thiếu",
            "lac operon tổng hợp lactose; trp operon phân giải tryptophan",
            "Cả hai đều chỉ phân giải amino acid",
            "Cả hai đều tổng hợp acid béo"
          ],
          "a": 0,
          "exp": "Con đường dị hóa thường dùng operon cảm ứng (có cơ chất mới bật); con đường đồng hóa thường dùng operon ức chế (thừa sản phẩm thì tắt)."
        },
        {
          "n": 169,
          "q": "Cơ chế kiểm soát dương tính của phức hợp CAP – cAMP lên lac operon diễn ra khi nào?",
          "o": [
            "Khi glucose thấp, nồng độ cAMP tăng và hoạt hóa CAP; phức hợp CAP–cAMP gắn phía trước promoter giúp RNA polymerase bám ổn định và tăng tốc phiên mã",
            "Khi glucose cao, cAMP tăng mạnh và khóa operator",
            "Khi không có lactose, CAP đẩy repressor ra khỏi operator",
            "CAP là protein ức chế làm giảm tốc độ phiên mã"
          ],
          "a": 0,
          "exp": "CAP (catabolite activator protein) kích thích phiên mã mạnh khi tế bào thiếu nguồn carbon ưu tiên là glucose."
        },
        {
          "n": 170,
          "q": "Khi nồng độ glucose trong môi trường cao, trạng thái của phức hợp CAP – cAMP và tốc độ phiên mã lac operon (ngay cả khi có lactose) sẽ như thế nào?",
          "o": [
            "Nồng độ cAMP giảm, CAP ít hoạt động nên không hỗ trợ promoter hiệu quả, mức phiên mã lac operon thấp",
            "Nồng độ cAMP tăng vọt làm lac operon phiên mã cực đại",
            "CAP tự biến thành protein ức chế gắn vào operator",
            "Vi khuẩn ngừng hoàn toàn quá trình giải mã"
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
            "Operon vẫn bị tắt vì repressor vẫn bám chặt vào operator dù CAP–cAMP hoạt động",
            "Operon phiên mã rất mạnh",
            "Operon phiên mã ở mức trung bình",
            "Gen lacI ngừng phiên mã"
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
            "Cả ba loại tế bào đều chỉ biểu hiện gen enzyme đường phân",
            "Tế bào máu biểu hiện gen insulin"
          ],
          "a": 0,
          "exp": "Tế bào chuyên hóa bật các gen đặc thù cho chức năng mô, bên cạnh các gen giữ nhà (như enzyme đường phân)."
        },
        {
          "n": 174,
          "q": "Khái niệm \"tế bào gốc\" (stem cell) và quá trình biệt hóa tế bào được giải thích như thế nào trong bài giảng?",
          "o": [
            "Tế bào gốc là tế bào chưa biệt hóa hoàn toàn; dưới các tín hiệu phát triển khác nhau, những nhóm gen khác nhau được bật/tắt tạo ra tế bào chuyên hóa",
            "Tế bào gốc là tế bào đã chết không còn ADN",
            "Tế bào gốc chỉ tồn tại ở vi khuẩn E. coli",
            "Biệt hóa là quá trình xóa bỏ nhân tế bào"
          ],
          "a": 0,
          "exp": "Chương trình bật/tắt gen chọn lọc biến tế bào gốc thành các loại tế bào có hình thái và chức năng riêng biệt."
        },
        {
          "n": 175,
          "q": "Ba mức độ điều hòa biểu hiện gen chính ở tế bào nhân thực là gì?",
          "o": [
            "Trước phiên mã (cấu trúc chromatin), Phiên mã (promoter, enhancer, TF) và Sau phiên mã (xử lý RNA, độ bền mRNA, giải mã, protein)",
            "Operon cảm ứng, operon ức chế và ức chế ngược",
            "Biến tính, gắn mồi và kéo dài",
            "Nguyên phân, giảm phân và thụ tinh"
          ],
          "a": 0,
          "exp": "Tế bào nhân thực kiểm soát biểu hiện gen nhiều tầng từ đóng gói nhiễm sắc chất đến số phận protein."
        },
        {
          "n": 176,
          "q": "Sự khác biệt giữa dị nhiễm sắc (heterochromatin) và chromatin ở trạng thái mở đối với phiên mã là gì?",
          "o": [
            "Heterochromatin đóng xoắn chặt nên gen thường khó phiên mã; chromatin mở lỏng giúp bộ máy phiên mã dễ tiếp cận ADN",
            "Heterochromatin là vùng phiên mã mạnh nhất",
            "Chromatin mở không chứa ADN",
            "Cả hai đều ngăn cản hoàn toàn phiên mã"
          ],
          "a": 0,
          "exp": "Mức độ đóng xoắn chromatin quyết định khả năng tiếp cận của nhân tố phiên mã và RNA polymerase."
        },
        {
          "n": 177,
          "q": "Acetyl hóa histone (gắn nhóm acetyl vào gốc lysine trên đuôi histone) tác động thế nào đến chromatin?",
          "o": [
            "Giảm tương tác hút giữa histone tích điện dương và ADN tích điện âm, làm chromatin lỏng hơn và thuận lợi cho phiên mã",
            "Làm chromatin đóng xoắn chặt hơn và tắt gen",
            "Cắt đứt phân tử ADN khỏi nucleosome",
            "Biến đổi trình tự nucleotide"
          ],
          "a": 0,
          "exp": "Nhóm acetyl trung hòa điện tích dương trên đuôi histone, mở lỏng cấu trúc nucleosome để kích hoạt phiên mã."
        },
        {
          "n": 178,
          "q": "Lưu ý khoa học nào về methyl hóa histone và phosphoryl hóa histone được nhấn mạnh trong bài giảng?",
          "o": [
            "Tác động của methyl hóa histone phụ thuộc vị trí amino acid và mức độ methyl hóa (có thể hoạt hóa hoặc ức chế gen); phosphoryl hóa phối hợp biến đổi khác có thể góp phần tháo xoắn chromatin",
            "Mọi methyl hóa histone đều làm tắt gen vĩnh viễn",
            "Mọi phosphoryl hóa histone đều phá hủy ADN",
            "Histone không bao giờ bị biến đổi hóa học"
          ],
          "a": 0,
          "exp": "Hiệu ứng của biến đổi histone phụ thuộc vào vị trí gốc amino acid cụ thể và bối cảnh phân tử."
        },
        {
          "n": 179,
          "q": "Methyl hóa ADN thường gây ra tác động gì và liên quan đến hiện tượng ghi dấu bộ gen (genomic imprinting) ra sao?",
          "o": [
            "Thường làm giảm phiên mã, duy trì bất hoạt gen lâu dài và tạo sự biểu hiện gen khác nhau tùy nguồn gốc từ cha hay mẹ (genomic imprinting)",
            "Luôn kích thích phiên mã mạnh gấp 100 lần",
            "Là đột biến làm mất đoạn NST",
            "Chỉ xảy ra trên phân tử tARN"
          ],
          "a": 0,
          "exp": "Dấu methyl hóa ADN khóa trạng thái bất hoạt gen trong biệt hóa và ghi dấu nguồn gốc bố/mẹ của alen."
        },
        {
          "n": 180,
          "q": "Di truyền biểu sinh (epigenetic inheritance) khác với đột biến gen ở điểm cơ bản nào?",
          "o": [
            "Di truyền biểu sinh truyền lại trạng thái điều hòa/biểu hiện gen qua phân bào mà không làm thay đổi trình tự nucleotide của ADN",
            "Di truyền biểu sinh làm đảo lộn trình tự các base A, T, G, C",
            "Di truyền biểu sinh chỉ xảy ra ở vi khuẩn",
            "Hai khái niệm hoàn toàn giống nhau"
          ],
          "a": 0,
          "exp": "Biến đổi biểu sinh dựa trên các dấu hóa học trên ADN/histone chứ không làm đổi trình tự mã di truyền."
        },
        {
          "n": 181,
          "q": "Cấu trúc một gen nhân thực tiêu biểu theo sơ đồ bài giảng bao gồm những thành phần đáng chú ý nào?",
          "o": [
            "Promoter, yếu tố kiểm soát gần, vùng tăng cường (enhancer), exon, intron, vùng kết thúc và tín hiệu xử lý đầu 3′",
            "Chỉ có operator và 3 gen lacZ, lacY, lacA",
            "Chỉ có duy nhất vùng mã hóa exon",
            "Mũ 5′ và ribosome"
          ],
          "a": 0,
          "exp": "Gen nhân thực có cấu trúc điều hòa phức tạp với nhiều trình tự kiểm soát gần và từ xa."
        },
        {
          "n": 182,
          "q": "Vùng tăng cường (enhancer) và yếu tố kiểm soát gần khác với promoter ở đặc điểm nào?",
          "o": [
            "Yếu tố kiểm soát gần nằm sát promoter; enhancer là vùng điều hòa từ xa (có thể cách gen rất xa hoặc nằm trong intron), gắn protein hoạt hóa làm tăng mạnh phiên mã",
            "Enhancer nằm trên ribosome; promoter nằm trên tARN",
            "Enhancer trực tiếp mã hóa amino acid",
            "Enhancer chỉ có ở vi khuẩn"
          ],
          "a": 0,
          "exp": "Enhancer giống như công tắc điều khiển từ xa giúp tăng cường hiệu quả phiên mã của gen đích."
        },
        {
          "n": 183,
          "q": "Trình tự 5 bước tương tác giữa chất hoạt hóa (activator), enhancer và promoter để khởi đầu phiên mã ở tế bào nhân thực là gì?",
          "o": [
            "Activator gắn enhancer → ADN uốn cong tạo vòng đưa enhancer đến gần promoter → kết nối protein điều hòa và TF chung → tuyển mộ/ổn định RNA polymerase II tại promoter → hình thành phức hệ khởi đầu và tổng hợp RNA",
            "Enhancer tự tách rời khỏi ADN → bơi đến promoter → cắt bỏ intron",
            "RNA polymerase II gắn enhancer trước → trượt ngược về promoter",
            "Activator phân giải histone → biến thành mARN"
          ],
          "a": 0,
          "exp": "Sự uốn cong tạo vòng của ADN giúp activator trên enhancer tiếp xúc trực tiếp với phức hệ khởi đầu tại promoter."
        },
        {
          "n": 184,
          "q": "Vai trò của nhân tố phiên mã chung (TF chung) và nhân tố phiên mã đặc trưng ở tế bào nhân thực là gì?",
          "o": [
            "TF chung tham gia khởi đầu phiên mã nhiều gen mã hóa protein; TF đặc trưng giúp quyết định gen nào được biểu hiện ở từng loại tế bào chuyên hóa",
            "TF chung cắt bỏ intron; TF đặc trưng gắn đuôi poly-A",
            "TF chung chỉ có ở vi khuẩn; TF đặc trưng chỉ có ở virus",
            "Cả hai đều phân hủy protein tại proteasome"
          ],
          "a": 0,
          "exp": "Tổ hợp các nhân tố phiên mã đặc trưng từng mô quyết định tính chuyên hóa biểu hiện gen."
        },
        {
          "n": 185,
          "q": "Ba bước xử lý RNA sơ cấp (pre-mRNA) ở tế bào nhân thực góp phần điều hòa sau phiên mã như thế nào?",
          "o": [
            "Gắn mũ 5′ (bảo vệ, xuất nhân, khởi đầu giải mã), cắt nối loại intron/nối exon, và gắn đuôi poly-A đầu 3′ (tăng ổn định, hỗ trợ vận chuyển và giải mã)",
            "Cắt bỏ toàn bộ exon và giữ lại intron",
            "Chuyển đổi pre-mRNA thành ADN mạch kép",
            "Gắn thêm histone vào đầu 5′"
          ],
          "a": 0,
          "exp": "Chỉ những bản phiên mã được xử lý hoàn chỉnh mới có thể xuất nhân và dịch mã hiệu quả."
        },
        {
          "n": 186,
          "q": "Cắt nối thay thế (alternative RNA splicing, ví dụ ở gen Troponin T) tạo ra kết quả gì?",
          "o": [
            "Từ cùng một tiền mARN sơ cấp có thể tạo ra nhiều mARN trưởng thành khác nhau và tổng hợp nên các dạng protein khác nhau",
            "Loại bỏ toàn bộ các exon và chỉ giữ lại intron",
            "Nhân đôi số lượng gen trong nhân",
            "Ngăn cản tiền mARN gắn đuôi poly-A"
          ],
          "a": 0,
          "exp": "Ghép nối các tổ hợp exon khác nhau giúp một gen duy nhất tạo ra nhiều biến thể protein."
        },
        {
          "n": 187,
          "q": "Độ bền (thời gian tồn tại) của mRNA trong tế bào chất ảnh hưởng thế nào đến biểu hiện gen?",
          "o": [
            "mRNA tồn tại càng lâu thì được giải mã nhiều lượt, tạo ra lượng protein càng nhiều; phân hủy nhanh làm giảm lượng protein",
            "mRNA bị phân hủy càng nhanh thì protein tạo ra càng nhiều",
            "Độ bền mRNA không ảnh hưởng đến lượng protein",
            "Mọi mRNA nhân thực đều tồn tại vĩnh viễn"
          ],
          "a": 0,
          "exp": "Tuổi thọ mRNA quyết định tổng số chuỗi polypeptide được dịch mã trước khi mRNA bị giáng hóa."
        },
        {
          "n": 188,
          "q": "Tế bào kiểm soát quá trình giải mã của mRNA trưởng thành bằng cách nào?",
          "o": [
            "Protein điều hòa gắn vào trình tự trên mRNA để ngăn cản hoặc làm giảm khả năng ribosome sử dụng mRNA",
            "Chuyển toàn bộ codon mở đầu thành codon kết thúc",
            "Đưa mRNA quay lại nhân tế bào",
            "Phá hủy toàn bộ tARN trong tế bào chất"
          ],
          "a": 0,
          "exp": "Dù mRNA đã có mặt ở tế bào chất, protein ức chế dịch mã có thể chặn ribosome khởi đầu giải mã."
        },
        {
          "n": 189,
          "q": "Các hình thức điều hòa sau giải mã ở cấp độ protein trước khi phân hủy gồm những gì?",
          "o": [
            "Cắt bỏ một số đoạn polypeptide, gắn thêm các nhóm hóa học để hoạt hóa chức năng và định vị protein đến đúng vị trí trong tế bào",
            "Phiên mã ngược protein thành ADN",
            "Gắn mũ 5′ và đuôi poly-A vào đầu N của protein",
            "Đưa protein vào cắt nối tại spliceosome"
          ],
          "a": 0,
          "exp": "Polypeptide sau dịch mã cần hoàn thiện hóa học và vận chuyển đúng bào quan để thực hiện chức năng."
        },
        {
          "n": 190,
          "q": "Phức hợp proteasome và phân tử ubiquitin phối hợp với nhau như thế nào?",
          "o": [
            "Ubiquitin gắn đánh dấu protein đích; proteasome nhận diện dấu ubiquitin và phân giải protein thành các đoạn peptide (ubiquitin và proteasome được tái sử dụng)",
            "Ubiquitin giúp gấp cuộn protein; proteasome tổng hợp chuỗi polypeptide",
            "Proteasome gắn ubiquitin lên ADN để tắt gen",
            "Ubiquitin vận chuyển mRNA qua màng nhân"
          ],
          "a": 0,
          "exp": "Hệ thống ubiquitin–proteasome loại bỏ chọn lọc các protein hư hỏng hoặc không còn cần thiết."
        },
        {
          "n": 191,
          "q": "Trình tự chuỗi kiểm soát sau phiên mã đầy đủ ở tế bào nhân thực là gì?",
          "o": [
            "RNA sơ cấp → xử lý/cắt nối → mRNA trưởng thành → điều hòa độ bền và giải mã → polypeptide → biến đổi/định vị → protein chức năng hoặc bị phân hủy",
            "Polypeptide → RNA sơ cấp → mRNA trưởng thành → ADN khuôn",
            "mRNA trưởng thành → cắt nối intron → gắn promoter → phân hủy",
            "Ubiquitin hóa → phiên mã → gắn mũ 5′"
          ],
          "a": 0,
          "exp": "Thông tin di truyền đi qua nhiều chốt kiểm soát liên hoàn từ RNA sơ cấp đến protein trưởng thành."
        },
        {
          "n": 192,
          "q": "Thuật ngữ \"CAP\" và \"cAMP\" trong điều hòa lac operon lần lượt có ý nghĩa gì?",
          "o": [
            "CAP: protein hoạt hóa phiên mã; cAMP: phân tử tín hiệu gắn CAP, tăng lên khi glucose thấp",
            "CAP: protein ức chế; cAMP: chất cảm ứng allolactose",
            "CAP: mũ 5′ của mARN; cAMP: enzyme phân giải lactose",
            "CAP: vùng vận hành; cAMP: vùng khởi động"
          ],
          "a": 0,
          "exp": "Phức hợp CAP–cAMP đóng vai trò yếu tố điều hòa dương tính kích thích RNA polymerase bám promoter."
        },
        {
          "n": 193,
          "q": "Sai lệch nghiêm trọng trong cơ chế điều hòa biểu hiện gen ở cơ thể đa bào có thể dẫn đến hậu quả bệnh lý nào được nêu trong bài giảng?",
          "o": [
            "Góp phần gây bệnh, trong đó có ung thư",
            "Biến tế bào người thành tế bào vi khuẩn",
            "Làm mất hoàn toàn màng sinh chất",
            "Chỉ làm thay đổi màu tóc"
          ],
          "a": 0,
          "exp": "Khi các gen kiểm soát phân bào bị bật/tắt sai lệch, tế bào mất kiểm soát tăng sinh dẫn đến ung thư."
        },
        {
          "n": 194,
          "q": "Tóm tắt sơ đồ khái quát điều hòa biểu hiện gen ở vi khuẩn so với tế bào nhân thực:",
          "o": [
            "Vi khuẩn: chủ yếu điều hòa phiên mã qua operon (kiểm soát âm tính repressor và dương tính CAP–cAMP); Nhân thực: điều hòa nhiều tầng (trước phiên mã, phiên mã, sau phiên mã)",
            "Vi khuẩn: điều hòa qua cắt nối thay thế; Nhân thực: điều hòa qua operon",
            "Cả hai đều chỉ điều hòa bằng ức chế ngược",
            "Vi khuẩn không có kiểm soát dương tính"
          ],
          "a": 0,
          "exp": "Tổ chức bộ gen và màng nhân tạo nên sự khác biệt về tầng bậc điều hòa giữa sơ hạch và chân hạch."
        },
        {
          "n": 195,
          "q": "Thuật ngữ \"Alternative splicing\" và \"Proteasome\" lần lượt chỉ cấu trúc/quá trình nào?",
          "o": [
            "Alternative splicing: cắt nối RNA theo nhiều cách tạo các mRNA khác nhau; Proteasome: phức hợp phân hủy protein được đánh dấu ubiquitin",
            "Alternative splicing: nhân đôi ADN; Proteasome: tổng hợp protein",
            "Alternative splicing: biến đổi histone; Proteasome: cắt nối intron",
            "Alternative splicing: vận chuyển lactose; Proteasome: tổng hợp tryptophan"
          ],
          "a": 0,
          "exp": "Đây là hai cơ chế điều hòa hậu phiên mã quan trọng giúp đa dạng hóa sản phẩm protein và kiểm soát tuổi thọ protein."
        },
        {
          "n": 196,
          "q": "Trong điều hòa lac operon, vai trò của lactose và phức hợp CAP–cAMP được phân công như thế nào?",
          "o": [
            "Lactose quyết định việc gỡ sự ức chế (bất hoạt repressor); CAP–cAMP quyết định mức độ kích hoạt tốc độ phiên mã",
            "Lactose kích hoạt CAP; cAMP bất hoạt repressor",
            "Cả hai đều gắn vào vùng kết thúc terminator",
            "CAP–cAMP chỉ hoạt động khi không có lactose"
          ],
          "a": 0,
          "exp": "Gỡ bỏ repressor là điều kiện cần để mở operon; CAP–cAMP là yếu tố khuếch đại phiên mã khi thiếu glucose."
        },
        {
          "n": 197,
          "q": "Trong nhân tế bào nhân thực, đuôi protein histone nhô ra khỏi cấu trúc nào và có thể chịu những biến đổi hóa học nào?",
          "o": [
            "Nhô ra khỏi nucleosome; có thể chịu acetyl hóa, methyl hóa hoặc phosphoryl hóa làm thay đổi cấu trúc chromatin",
            "Nhô ra khỏi ribosome; chịu cắt nối thay thế",
            "Nhô ra khỏi màng nhân; gắn ubiquitin",
            "Nhô ra khỏi ty thể; tổng hợp ATP"
          ],
          "a": 0,
          "exp": "Biến đổi hóa học trên đuôi histone làm thay đổi mức độ đóng xoắn chromatin và khả năng tiếp cận gen."
        },
        {
          "n": 198,
          "q": "Thuật ngữ \"Chromatin\" trong bảng thuật ngữ Chương 10 được định nghĩa ngắn gọn là gì?",
          "o": [
            "Phức hợp ADN và protein, trong đó có histone",
            "Đơn vị điều hòa gồm promoter và operator",
            "Phân tử tín hiệu gắn với CAP",
            "Vùng ADN điều hòa từ xa gắn activator"
          ],
          "a": 0,
          "exp": "Mức độ đóng gói của chromatin quyết định khả năng tiếp cận của bộ máy phiên mã ở tế bào nhân thực."
        },
        {
          "n": 199,
          "q": "Thuật ngữ \"Gene expression\" (Biểu hiện gen) trong bảng thuật ngữ Chương 10 là gì?",
          "o": [
            "Quá trình sử dụng thông tin của gen để tạo RNA hoặc protein",
            "Quá trình cắt nối thay thế các đoạn intron",
            "Quá trình phân hủy protein bởi ubiquitin",
            "Sự tiếp hợp các NST tương đồng"
          ],
          "a": 0,
          "exp": "Biểu hiện gen chuyển hóa thông tin di truyền thành các sản phẩm thực hiện chức năng sinh học trong tế bào."
        },
        {
          "n": 200,
          "q": "Thuật ngữ \"Repressor\" trong bảng thuật ngữ Chương 10 chỉ phân tử nào?",
          "o": [
            "Protein ức chế phiên mã khi gắn vào operator",
            "Phân tử nhỏ giúp bật operon lac",
            "Enzyme xúc tác tổng hợp tryptophan",
            "Nhân tố phiên mã chung ở nhân thực"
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
            "Kỹ thuật di truyền là thao tác trực tiếp trên vật chất di truyền (ADN) để phân lập, cắt, nối, chuyển, nhân bản gen; tái tổ hợp ADN là tổ hợp ADN từ hai nguồn/loài khác nhau tạo ADN tái tổ hợp",
            "Là quá trình lai hữu tính tự nhiên giữa hai cá thể cùng loài",
            "Là quá trình nhân đôi ADN trong tế bào bình thường",
            "Là phương pháp nhuộm quan sát nhiễm sắc thể"
          ],
          "a": 0,
          "exp": "Kỹ thuật tái tổ hợp ADN cho phép cắt, ghép các đoạn ADN từ những nguồn sinh vật khác nhau."
        },
        {
          "n": 202,
          "q": "Tạo dòng gen (gene cloning) là gì và vai trò của vector trong quá trình này là gì?",
          "o": [
            "Tạo dòng gen là tạo nhiều bản sao của một gen/đoạn ADN mong muốn; vector đóng vai trò \"phương tiện vận chuyển\" mang gen vào tế bào chủ để nhân bản",
            "Tạo dòng gen là loại bỏ gen khỏi tế bào; vector là enzyme cắt ADN",
            "Tạo dòng gen là điện di trên gel; vector là thuốc nhuộm huỳnh quang",
            "Tạo dòng gen là tổng hợp protein không cần tế bào"
          ],
          "a": 0,
          "exp": "Tế bào chủ tiếp nhận vector tái tổ hợp và nhân lên tạo nhiều bản sao gen."
        },
        {
          "n": 203,
          "q": "Trình tự sáu bước khái quát của quá trình tạo dòng gen là gì?",
          "o": [
            "Thu nhận gen → Cắt gen và vector bằng enzyme giới hạn → Nối tạo ADN tái tổ hợp (DNA ligase) → Đưa vào tế bào chủ (biến nạp) → Chọn lọc tế bào nhận vector tái tổ hợp → Nuôi cấy nhân bản/biểu hiện",
            "Biến tính nhiệt → Gắn mồi → Kéo dài → Điện di → Chọn lọc",
            "Đưa vector vào tế bào → Cắt ADN trong tế bào → Nối bằng helicase",
            "Nối gen với vector → Cắt đôi ADN tái tổ hợp → Nuôi cấy"
          ],
          "a": 0,
          "exp": "Quy trình chuẩn gồm: Cắt → Nối → Biến nạp vào tế bào → Chọn lọc → Nhân dòng/biểu hiện."
        },
        {
          "n": 204,
          "q": "Các mục đích ứng dụng chính của tạo dòng gen được nêu trong bài giảng gồm những gì?",
          "o": [
            "Nghiên cứu cấu trúc/chức năng/điều hòa gen; sản xuất protein tái tổ hợp số lượng lớn; ứng dụng trong y học, nông nghiệp, công nghiệp sinh học và xử lý ô nhiễm môi trường",
            "Chỉ dùng để nhuộm màu vi khuẩn",
            "Chỉ dùng để phân tích dấu vân tay",
            "Làm giảm số lượng NST của cây trồng"
          ],
          "a": 0,
          "exp": "Tạo dòng gen cung cấp cả nguồn vật liệu gen để nghiên cứu lẫn nhà máy sinh học sản xuất protein quy mô lớn."
        },
        {
          "n": 205,
          "q": "Phân biệt giữa \"tạo dòng gen\" và \"biểu hiện gen\":",
          "o": [
            "Tạo dòng gen nhấn mạnh việc nhân bản đoạn ADN; biểu hiện gen nhấn mạnh việc tế bào dùng thông tin gen để tổng hợp RNA/protein (gen tạo dòng không nhất thiết luôn biểu hiện thành protein)",
            "Tạo dòng gen tạo ra protein; biểu hiện gen chỉ tạo ra ADN",
            "Mọi gen được tạo dòng đều tự động tạo ra protein",
            "Hai khái niệm hoàn toàn đồng nghĩa"
          ],
          "a": 0,
          "exp": "Muốn gen tạo dòng biểu hiện thành protein, vector cần có thêm vùng điều hòa phiên mã và giải mã phù hợp."
        },
        {
          "n": 206,
          "q": "Vai trò tự nhiên của enzyme giới hạn (restriction enzyme) ở vi khuẩn là gì?",
          "o": [
            "Nhận biết trình tự đặc hiệu và cắt ADN ngoại lai (như ADN thực khuẩn thể) để bảo vệ vi khuẩn",
            "Giúp vi khuẩn nhân đôi ADN nhanh hơn",
            "Nối các đoạn Okazaki trong sao chép",
            "Tổng hợp vỏ polysaccharide"
          ],
          "a": 0,
          "exp": "Enzyme giới hạn cắt đứt ADN virus xâm nhập thành các mảnh nhỏ, ngăn virus nhân lên."
        },
        {
          "n": 207,
          "q": "Vi khuẩn tự bảo vệ ADN của chính mình khỏi bị cắt bởi enzyme giới hạn nội sinh bằng cơ chế nào?",
          "o": [
            "Enzyme methylase gắn nhóm methyl (–CH₃) lên một số base A hoặc C tại vị trí nhận biết trên ADN chủ",
            "Bao bọc ADN bằng màng nhân kép",
            "Chuyển toàn bộ ADN thành ARN",
            "Tiết hết enzyme giới hạn ra ngoài tế bào"
          ],
          "a": 0,
          "exp": "Sự methyl hóa tại trình tự nhận biết ngăn cản enzyme giới hạn nhận diện và cắt ADN của chính vi khuẩn."
        },
        {
          "n": 208,
          "q": "Quy ước danh pháp đặt tên enzyme giới hạn (như EcoRI) được giải thích như thế nào?",
          "o": [
            "E: chữ đầu tên chi (Escherichia); co: hai chữ đầu tên loài (coli); R: chủng vi khuẩn (RY13); I: số La Mã chỉ thứ tự phát hiện enzyme đầu tiên",
            "E: enzyme; co: cắt đôi; R: phản ứng; I: nhiệt độ 100°C",
            "Tên của nhà khoa học phát minh",
            "Số lượng liên kết hydro bị cắt"
          ],
          "a": 0,
          "exp": "Tương tự, TaqI là enzyme giới hạn thứ nhất được phân lập từ vi khuẩn Thermus aquaticus."
        },
        {
          "n": 209,
          "q": "Đặc điểm trình tự nhận biết của enzyme giới hạn và liên kết bị cắt đứt là gì?",
          "o": [
            "Trình tự thường dài 4–6 cặp base, đối xứng nghịch đảo (palindromic, đọc 5′→3′ hai mạch giống nhau, như 5′-GAATTC-3′ của EcoRI); cắt liên kết phosphodiester trong khung đường–phosphate",
            "Trình tự dài 100 cặp base; cắt liên kết hydro",
            "Trình tự không đặc hiệu; cắt ngẫu nhiên mọi vị trí",
            "Chỉ cắt mạch đơn ARN"
          ],
          "a": 0,
          "exp": "Tính đối xứng nghịch đảo giúp enzyme cắt cả hai mạch tại các vị trí đối xứng, tạo đầu bằng hoặc đầu dính."
        },
        {
          "n": 210,
          "q": "Phân biệt đầu bằng (blunt end, ví dụ PvuII) và đầu dính (sticky end, ví dụ HindIII):",
          "o": [
            "Đầu bằng cắt hai mạch cùng vị trí (không có đoạn nhô); đầu dính cắt lệch vị trí tạo đoạn đơn mạch ngắn nhô ra bổ sung nhau",
            "Đầu bằng có đoạn nhô dài; đầu dính kết thúc ngang nhau",
            "Đầu dính do PvuII tạo ra; đầu bằng do HindIII tạo ra",
            "Đầu dính không thể nối lại bằng DNA ligase"
          ],
          "a": 0,
          "exp": "Đầu dính có đoạn đơn mạch nhô ra bắt cặp bổ sung được với đầu tương thích, giúp DNA ligase nối dễ dàng hơn."
        },
        {
          "n": 211,
          "q": "Vì sao việc ghép nối hai đoạn ADN có \"đầu dính\" (sticky ends) tương thích lại thuận lợi hơn so với \"đầu bằng\" (blunt ends)?",
          "o": [
            "Các đoạn đơn mạch nhô ra bổ sung có thể tự bắt cặp hydro tạm thời với nhau, định vị ổn định để DNA ligase xúc tác tạo liên kết phosphodiester",
            "Đầu dính tự hình thành liên kết phosphodiester mà không cần DNA ligase",
            "Đầu bằng không có nhóm phosphate ở đầu 5′",
            "Đầu dính không cần cắt bằng enzyme giới hạn"
          ],
          "a": 0,
          "exp": "Sự bắt cặp bổ sung giữa các đầu nhô giúp giữ hai đoạn ADN áp sát đúng vị trí cho ligase hoạt động."
        },
        {
          "n": 212,
          "q": "Trong kỹ thuật điện di trên gel, vì sao ADN di chuyển về phía cực dương và đoạn nào đi nhanh hơn?",
          "o": [
            "ADN tích điện âm (do nhóm phosphate) nên chạy về cực dương; đoạn ADN ngắn đi qua lỗ gel nhanh và xa hơn đoạn dài",
            "ADN tích điện dương nên chạy về cực âm; đoạn dài đi nhanh hơn",
            "ADN trung hòa điện nên di chuyển nhờ lực ly tâm",
            "Đoạn ADN giàu G–C luôn chạy nhanh nhất"
          ],
          "a": 0,
          "exp": "Khung đường–phosphate mang điện âm kéo ADN về cực dương, còn mạng lưới gel phân tách theo kích thước."
        },
        {
          "n": 213,
          "q": "Năm yếu tố chính ảnh hưởng đến tốc độ di chuyển của ADN trong điện di gel là gì?",
          "o": [
            "Kích thước đoạn ADN, điện thế, thành phần dung dịch đệm, nồng độ gel và nhiệt độ",
            "Áp suất khí quyển, ánh sáng, độ ẩm, kháng sinh và ribosome",
            "Tỷ lệ A/T, tuổi tế bào, độ dài đuôi poly-A, histone và mũ 5′",
            "Chỉ phụ thuộc vào loại thuốc nhuộm"
          ],
          "a": 0,
          "exp": "Kích thước đoạn ADN, hiệu điện thế, dung dịch đệm (pH/ion), nồng độ gel và nhiệt độ quyết định tốc độ điện di."
        },
        {
          "n": 214,
          "q": "Khoảng kích thước ADN phân tách phù hợp của gel Polyacrylamide và gel Agarose theo slide là bao nhiêu?",
          "o": [
            "Polyacrylamide: khoảng 6–1.000 bp (phân giải cao đoạn nhỏ); Agarose: khoảng 70–10.000 bp (đoạn lớn hơn)",
            "Polyacrylamide: 70–10.000 bp; Agarose: 6–1.000 bp",
            "Cả hai chỉ tách được đoạn dưới 50 bp",
            "Agarose tách toàn bộ NST nguyên vẹn"
          ],
          "a": 0,
          "exp": "Gel polyacrylamide có lỗ nhỏ nên phân giải tốt đoạn ngắn 6–1.000 bp; gel agarose dùng cho đoạn lớn 70–10.000 bp."
        },
        {
          "n": 215,
          "q": "Cách quan sát băng ADN sau điện di và vai trò của thang chuẩn marker (DNA ladder) là gì?",
          "o": [
            "Nhuộm chất phát huỳnh quang (ethidium bromide) và soi tia UV để thấy băng sáng; đối chiếu vị trí băng mẫu với marker đã biết kích thước để ước lượng chiều dài",
            "Nhìn trực tiếp dưới ánh sáng trắng; marker dùng để cắt nhỏ ADN",
            "Soi kính hiển vi điện tử; marker làm tăng điện thế",
            "Đo độ đục dung dịch; marker là enzyme ligase"
          ],
          "a": 0,
          "exp": "Nếu băng mẫu đi xa hơn băng marker lớn thì đoạn mẫu nhỏ hơn; nếu nằm gần giếng nạp hơn thì đoạn mẫu lớn hơn."
        },
        {
          "n": 216,
          "q": "Khi đọc kết quả điện di, sự khác biệt giữa mẫu chỉ có 1 băng rõ và mẫu có nhiều băng là gì?",
          "o": [
            "Một băng rõ cho thấy mẫu chứa chủ yếu một nhóm phân tử ADN cùng kích thước; nhiều băng cho thấy mẫu có nhiều đoạn ADN khác kích thước (như sản phẩm cắt hoặc khuếch đại nhiều vùng)",
            "Một băng là ADN mạch đơn; nhiều băng là protein",
            "Một băng là mẫu bị hỏng; nhiều băng là mẫu tinh khiết",
            "Số lượng băng luôn bằng số lượng nhiễm sắc thể"
          ],
          "a": 0,
          "exp": "Mỗi băng phát huỳnh quang tập hợp các phân tử ADN có chiều dài tương đương nhau."
        },
        {
          "n": 217,
          "q": "Bài giảng minh họa phương pháp RAPD (khuếch đại ngẫu nhiên bằng mồi ngắn) để phân tích đa hình di truyền trên quần thể loài nào?",
          "o": [
            "Quần thể Ochichela cincta",
            "Vi khuẩn E. coli",
            "Thực khuẩn thể T2",
            "Lúa chuyển gen"
          ],
          "a": 0,
          "exp": "Sự khác biệt về vị trí và số lượng băng điện di RAPD phản ánh tính đa hình di truyền của quần thể Ochichela cincta."
        },
        {
          "n": 218,
          "q": "Bốn đặc điểm cần có của một vector chuyển gen hiệu quả theo bài giảng là gì?",
          "o": [
            "Kích thước tương đối nhỏ; tự nhân đôi độc lập (có điểm khởi đầu sao chép); có vị trí nhận biết duy nhất với enzyme giới hạn lựa chọn; có dấu chuẩn di truyền (genetic marker)",
            "Kích thước khổng lồ; không tự nhân đôi; có hàng chục vị trí cắt của cùng 1 enzyme; không có dấu chuẩn",
            "Dạng ARN mạch đơn; tự tiêu hủy sau 1 giờ",
            "Phá hủy NST tế bào chủ"
          ],
          "a": 0,
          "exp": "Vector cần nhỏ gọn, tự sao chép độc lập, mở vòng tại 1 điểm cắt xác định và mang dấu chuẩn chọn lọc."
        },
        {
          "n": 219,
          "q": "Vì sao vector chuyển gen cần có vị trí nhận biết DUY NHẤT đối với enzyme giới hạn được lựa chọn?",
          "o": [
            "Để cắt mở vector tại đúng một vị trí xác định, tránh cắt vector thành nhiều mảnh vụn",
            "Để enzyme giới hạn không cắt được vector",
            "Để vector tự phân hủy trong tế bào chủ",
            "Để gắn được hàng trăm gen cùng lúc"
          ],
          "a": 0,
          "exp": "Nếu có nhiều vị trí nhận biết của cùng một enzyme, vector sẽ bị cắt nát thành nhiều đoạn rời rạc."
        },
        {
          "n": 220,
          "q": "Đặc điểm của vector Plasmid và kích thước đoạn ADN ngoại lai tối đa nó có thể mang theo slide là gì?",
          "o": [
            "ADN vòng nằm ngoài NST vi khuẩn, tự nhân đôi, thường mang gen kháng kháng sinh làm dấu chuẩn; chuyển được gen kích thước đến khoảng 10.000 bp",
            "ADN thẳng của người; mang đoạn đến 1,5 triệu bp",
            "Vỏ protein của virus; mang đoạn đến 20.000 bp",
            "Chỉ mang được đoạn dưới 100 bp"
          ],
          "a": 0,
          "exp": "Plasmid là vector phổ biến nhất ở vi khuẩn, mang gen kháng kháng sinh giúp chọn lọc tế bào nhận."
        },
        {
          "n": 221,
          "q": "Vector thực khuẩn thể (bacteriophage) được cải biến như thế nào và mang được đoạn ADN kích thước bao nhiêu theo slide?",
          "o": [
            "Loại bỏ một số vùng gen liên quan gây sinh tan tế bào chủ và thay bằng ADN cần chuyển; mang đoạn đến khoảng 20.000 bp",
            "Gắn thêm tâm động và telomere; mang đoạn đến 1,5 triệu bp",
            "Chỉ dùng cho tế bào thực vật; mang đoạn ≤ 10.000 bp",
            "Không thể xâm nhiễm vi khuẩn"
          ],
          "a": 0,
          "exp": "Vector phage có sức chứa gấp đôi plasmid thông thường (khoảng ≤ 20.000 bp)."
        },
        {
          "n": 222,
          "q": "Ba thành phần chức năng của nhiễm sắc thể nhân thực được thiết kế trong vector YAC (Yeast Artificial Chromosome) và sức chứa tối đa của nó là gì?",
          "o": [
            "Điểm khởi đầu sao chép (ori), tâm động (centromere) và đầu mút (telomeres); mang đoạn ADN rất lớn lên đến khoảng 1,5 triệu bp",
            "Promoter, operator và gen lacZ; mang đoạn ≤ 10.000 bp",
            "Mũ 5′, intron và đuôi poly-A; mang đoạn ≤ 20.000 bp",
            "Vỏ capsid, đuôi phage và sợi lông; mang đoạn ≤ 50.000 bp"
          ],
          "a": 0,
          "exp": "Nhờ có ori, centromere và telomere, YAC duy trì ổn định các đoạn ADN khổng lồ trong tế bào nấm men."
        },
        {
          "n": 223,
          "q": "Sau khi đưa vector tái tổ hợp vào tế bào vi khuẩn (biến nạp), quần thể tế bào thường gồm ba nhóm nào?",
          "o": [
            "Tế bào không nhận plasmid; tế bào nhận plasmid không tái tổ hợp (không có đoạn chèn); tế bào nhận plasmid tái tổ hợp",
            "Tế bào nhân sơ; tế bào nhân thực; virus",
            "Tế bào đơn bội; tế bào lưỡng bội; tế bào tam bội",
            "Tế bào mang mARN; tế bào mang tARN; tế bào mang rARN"
          ],
          "a": 0,
          "exp": "Bước chọn lọc và sàng lọc nhằm phân lập riêng nhóm thứ ba (tế bào mang plasmid tái tổ hợp có đoạn chèn)."
        },
        {
          "n": 224,
          "q": "Trong thí nghiệm chọn lọc bằng plasmid mang gen kháng ampicillin và gen kháng tetracycline (có điểm cắt BamHI nằm trong gen kháng tetracycline), kiểu hình của tế bào nhận <b>plasmid tái tổ hợp</b> là gì?",
          "o": [
            "Kháng ampicillin nhưng mất khả năng kháng tetracycline (nhạy cảm với tetracycline)",
            "Kháng cả ampicillin và tetracycline",
            "Nhạy cảm với cả hai loại kháng sinh",
            "Nhạy cảm với ampicillin nhưng kháng tetracycline"
          ],
          "a": 0,
          "exp": "Đoạn ADN chèn tại BamHI làm bất hoạt gen kháng tetracycline (insertional inactivation), trong khi gen kháng ampicillin vẫn hoạt động."
        },
        {
          "n": 225,
          "q": "Trong thí nghiệm chọn lọc kháng sinh trên, tế bào không nhận plasmid và tế bào nhận plasmid không tái tổ hợp có đặc điểm kháng thuốc lần lượt là gì?",
          "o": [
            "Không nhận plasmid: không kháng thuốc nào; Nhận plasmid không tái tổ hợp: kháng cả ampicillin và tetracycline",
            "Không nhận plasmid: kháng cả hai thuốc; Nhận plasmid không tái tổ hợp: chỉ kháng ampicillin",
            "Cả hai nhóm đều chết trên môi trường có ampicillin",
            "Cả hai nhóm đều kháng tetracycline nhưng nhạy ampicillin"
          ],
          "a": 0,
          "exp": "Kháng ampicillin giúp loại bỏ tế bào chưa nhận plasmid; nhạy tetracycline giúp nhận diện plasmid có đoạn chèn."
        },
        {
          "n": 226,
          "q": "Vì sao kiểu hình kháng ampicillin và nhạy tetracycline chỉ được coi là bước sàng lọc ban đầu?",
          "o": [
            "Vì không phải mọi tế bào nhạy tetracycline đều chắc chắn mang đúng đoạn ADN mong muốn nên cần xác nhận cấu trúc đoạn chèn bằng phương pháp phân tử phù hợp",
            "Vì kháng sinh ampicillin làm đột biến toàn bộ bộ gen vi khuẩn",
            "Vì plasmid tự biến mất sau 5 phút",
            "Vì tetracycline kích thích vi khuẩn nhân đôi nhanh hơn"
          ],
          "a": 0,
          "exp": "Cần kiểm tra lại (như cắt giới hạn/điện di, PCR hoặc giải trình tự) để khẳng định đúng đoạn gen chèn."
        },
        {
          "n": 227,
          "q": "Kỹ thuật PCR do ai mô tả năm 1985 (đoạt giải Nobel 1993) và sử dụng enzyme chịu nhiệt nào từ vi khuẩn Thermus aquaticus?",
          "o": [
            "Kary Mullis; enzyme Taq polymerase",
            "Watson & Crick; enzyme ADN polymerase I",
            "Hershey & Chase; enzyme EcoRI",
            "Meselson & Stahl; enzyme DNA ligase"
          ],
          "a": 0,
          "exp": "Taq polymerase chịu được nhiệt độ cao của bước biến tính nên phản ứng PCR có thể chạy tự động nhiều chu kỳ."
        },
        {
          "n": 228,
          "q": "Sáu thành phần cần thiết của một phản ứng PCR bao gồm những gì?",
          "o": [
            "ADN khuôn, cặp mồi (primer), dNTP, Taq polymerase, dung dịch đệm (buffer) và máy luân nhiệt (thermocycler)",
            "mARN khuôn, tARN, ribosome, amino acid, ARN polymerase và đĩa thạch",
            "Plasmid, EcoRI, ligase, ethidium bromide, agarose và tia UV",
            "ADN khuôn, histone, ubiquitin, proteasome, ATP và helicase"
          ],
          "a": 0,
          "exp": "PCR khuếch đại đoạn ADN đặc hiệu in vitro nhờ khuôn, cặp mồi xuôi/ngược, dNTP, Taq polymerase, buffer và máy luân nhiệt."
        },
        {
          "n": 229,
          "q": "Ba giai đoạn trong một chu kỳ phản ứng PCR diễn ra theo đúng trình tự nào?",
          "o": [
            "Biến tính (Denaturation) → Gắn mồi (Annealing) → Kéo dài (Extension)",
            "Gắn mồi → Biến tính → Kéo dài",
            "Biến tính → Kéo dài → Gắn mồi",
            "Kéo dài → Gắn mồi → Biến tính"
          ],
          "a": 0,
          "exp": "Gia nhiệt tách hai mạch (biến tính) → hạ nhiệt cho mồi bắt cặp (gắn mồi) → Taq polymerase tổng hợp 5′→3′ (kéo dài)."
        },
        {
          "n": 230,
          "q": "Diễn biến cụ thể của bước Biến tính (Denaturation) và Gắn mồi (Annealing) trong một chu kỳ PCR là gì?",
          "o": [
            "Biến tính: gia nhiệt phá vỡ liên kết hydro tách ADN kép thành hai mạch đơn; Gắn mồi: hạ nhiệt độ cho cặp mồi bắt cặp bổ sung đặc hiệu vào hai đầu vùng đích",
            "Biến tính: hạ nhiệt độ xuống 4°C; Gắn mồi: đun sôi ở 100°C",
            "Biến tính: cắt liên kết phosphodiester; Gắn mồi: nối bằng DNA ligase",
            "Biến tính: tổng hợp mạch mới; Gắn mồi: phân hủy mồi"
          ],
          "a": 0,
          "exp": "Tính đặc hiệu của PCR phụ thuộc đáng kể vào trình tự và điều kiện nhiệt độ ở bước gắn mồi."
        },
        {
          "n": 231,
          "q": "Vai trò của cặp mồi (mồi xuôi và mồi ngược) trong phản ứng PCR là gì?",
          "o": [
            "Xác định hai đầu ranh giới của vùng đích cần khuếch đại và cung cấp đầu 3′-OH cho Taq polymerase kéo dài",
            "Phá vỡ liên kết hydro giữa hai mạch ADN",
            "Duy trì độ pH của dung dịch đệm",
            "Phân giải các đoạn ADN không mong muốn"
          ],
          "a": 0,
          "exp": "Vì ADN polymerase chỉ kéo dài từ đầu 3′-OH có sẵn nên thiếu cặp mồi phù hợp sẽ không khuếch đại được vùng đích."
        },
        {
          "n": 232,
          "q": "Số bản sao ADN đích lý thuyết tạo thành sau n chu kỳ PCR (thường chạy 20–40 chu kỳ) và thực tế phản ứng diễn ra như thế nào?",
          "o": [
            "Lý thuyết tăng xấp xỉ 2ⁿ lần số khuôn ban đầu; thực tế về sau tốc độ tăng chậm lại do cạn dần nguyên liệu (dNTP, mồi) và giảm hoạt tính enzyme",
            "Tăng tuyến tính theo công thức 2 × n mãi mãi",
            "Giảm một nửa sau mỗi chu kỳ",
            "Chỉ tạo tối đa 40 bản sao sau 40 chu kỳ"
          ],
          "a": 0,
          "exp": "Sản phẩm của chu kỳ trước làm khuôn cho chu kỳ sau tạo cấp số nhân 2ⁿ ở giai đoạn đầu."
        },
        {
          "n": 233,
          "q": "Sự khác biệt cơ bản giữa PCR và tạo dòng gen (gene cloning) là gì?",
          "o": [
            "PCR khuếch đại đoạn ADN trong ống phản ứng nhờ chu kỳ nhiệt; tạo dòng gen đưa ADN vào vector và nhân bản bên trong tế bào sống",
            "PCR chỉ dùng tế bào vi khuẩn; tạo dòng gen chạy trong máy luân nhiệt",
            "PCR tạo ra protein; tạo dòng gen tạo ra lipid",
            "Hai kỹ thuật không bao giờ hỗ trợ nhau"
          ],
          "a": 0,
          "exp": "PCR khuếch đại vô bào siêu nhanh và thường được dùng để tạo đoạn gen trước khi gắn vào vector tạo dòng."
        },
        {
          "n": 234,
          "q": "Các ứng dụng truyền thống của công nghệ sinh học được nêu trong bài giảng bao gồm những ví dụ nào?",
          "o": [
            "Nấm men sản xuất bia, rượu vang; vi khuẩn sản xuất phô mai, sữa chua, kháng sinh, rượu",
            "Nhân bản vô tính cừu Dolly",
            "Giải trình tự toàn bộ bộ gen người",
            "Sản xuất chip bán dẫn"
          ],
          "a": 0,
          "exp": "Công nghệ sinh học truyền thống khai thác vi sinh vật tự nhiên, còn kỹ thuật di truyền mở rộng khả năng bằng chuyển gen."
        },
        {
          "n": 235,
          "q": "Quy trình sản xuất protein tái tổ hợp bằng vi khuẩn hoặc nấm men diễn ra như thế nào?",
          "o": [
            "Gắn gen mã hóa protein vào vector biểu hiện → đưa vào vi khuẩn hoặc nấm men → nuôi cấy cho gen biểu hiện tổng hợp protein → thu nhận và tinh sạch protein",
            "Đun sôi vi khuẩn để tự tạo ra protein",
            "Chiết xuất protein trực tiếp từ máy luân nhiệt PCR",
            "Điện di gel agarose để sản xuất hàng tấn protein"
          ],
          "a": 0,
          "exp": "Cần dùng vector biểu hiện có đủ tín hiệu điều hòa để tế bào chủ dịch mã ra lượng lớn protein mong muốn."
        },
        {
          "n": 236,
          "q": "Dược phẩm tái tổ hợp TPA (tissue plasminogen activator) có tác dụng sinh học gì?",
          "o": [
            "Xúc tác chuyển plasminogen thành plasmin, giúp phân giải fibrin để làm tan cục máu đông (tiêu fibrin)",
            "Kích thích đông máu nhanh tại vết thương",
            "Tiêu diệt trực tiếp vi khuẩn lao",
            "Bổ sung tiền chất vitamin A"
          ],
          "a": 0,
          "exp": "Plasmin thủy phân mạng lưới fibrin của cục máu đông, giúp điều trị các bệnh lý tắc mạch."
        },
        {
          "n": 237,
          "q": "Thuật ngữ \"Pharming\" trong kỹ thuật di truyền chỉ ứng dụng nào?",
          "o": [
            "Sử dụng cây trồng hoặc vật nuôi biến đổi di truyền để sản xuất các hợp chất dược phẩm hoặc protein phục vụ y học",
            "Canh tác hữu cơ không dùng phân bón",
            "Sử dụng thuốc trừ sâu sinh học Bt",
            "Nuôi cấy vi khuẩn trên đĩa thạch"
          ],
          "a": 0,
          "exp": "Pharming ghép từ \"pharmaceutical\" (dược phẩm) và \"farming\" (nông nghiệp/chăn nuôi)."
        },
        {
          "n": 238,
          "q": "Ba ví dụ cây trồng chuyển gen trong nông nghiệp được nêu trong bài giảng gồm những gì?",
          "o": [
            "Lúa giàu β-carotene (tăng tiền chất vitamin A), cà chua kháng mặn và đậu nành chuyển gen Bt (từ Bacillus thuringiensis kháng côn trùng)",
            "Ngô phát sáng, khoai tây tổng hợp insulin và bông kháng virus",
            "Lúa mì không cần ánh sáng, táo chịu băng giá và dưa hấu không hạt",
            "Cà phê không caffeine, chuối vaccine và mía siêu ngọt"
          ],
          "a": 0,
          "exp": "Ba ví dụ minh họa cải thiện dinh dưỡng (β-carotene), chịu bất lợi (kháng mặn) và kháng sâu hại (gen Bt)."
        },
        {
          "n": 239,
          "q": "Nguyên lý ứng dụng kỹ thuật di truyền trong xử lý ô nhiễm môi trường là gì?",
          "o": [
            "Nghiên cứu hoặc cải thiện khả năng chuyển hóa, phân hủy một số chất ô nhiễm của vi sinh vật",
            "Dùng enzyme giới hạn cắt đứt rác thải nhựa ngoài biển",
            "Phun thuốc kháng sinh xuống đất ô nhiễm",
            "Dùng máy luân nhiệt PCR làm sạch nước thải"
          ],
          "a": 0,
          "exp": "Vi sinh vật biến đổi gen có thể được tối ưu hóa con đường chuyển hóa để xử lý các chất độc hại trong môi trường."
        },
        {
          "n": 240,
          "q": "Nguyên lý và cột mốc lịch sử nổi tiếng của kỹ thuật in dấu ADN (DNA fingerprinting) được nêu trong bài giảng là gì?",
          "o": [
            "Phân tích các vùng ADN biến thiên cao giữa các cá thể từ mẫu tóc, máu... để nhận diện cá thể/huyết thống; lần đầu áp dụng phá hai vụ án năm 1983 và 1986 tại khu vực gần Narborough, Anh",
            "So sánh dấu vân tay bằng kính lúp; lần đầu áp dụng năm 1928",
            "Đếm số lượng NST trong tế bào máu; áp dụng năm 1953",
            "Phân tích protein sữa chua; áp dụng năm 1993"
          ],
          "a": 0,
          "exp": "In dấu ADN giúp đối chiếu hồ sơ biến thiên ADN từ mẫu hiện trường (vụ án gần Narborough chứng minh 2 vụ có cùng thủ phạm)."
        },
        {
          "n": 241,
          "q": "Chất nhuộm huỳnh quang thường dùng để quan sát các băng ADN dưới tia tử ngoại (UV) sau khi chạy điện di là gì?",
          "o": [
            "Ethidium bromide (cần tuân thủ an toàn phòng thí nghiệm vì có nguy cơ gây hại)",
            "Xanh methylen",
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
            "Đoạn ADN mẫu có kích thước LỚN hơn đoạn marker đó",
            "Đoạn ADN mẫu mang điện tích dương",
            "Mẫu ADN đã bị biến thành protein"
          ],
          "a": 0,
          "exp": "Trong mạng lưới gel, phân tử càng nhỏ thì cản trở càng ít nên di chuyển càng nhanh và càng xa giếng nạp."
        },
        {
          "n": 243,
          "q": "Vì sao gen kháng kháng sinh trên plasmid thường được sử dụng làm dấu chuẩn di truyền (genetic marker)?",
          "o": [
            "Giúp phân biệt tế bào vi khuẩn đã nhận plasmid (sống được trên môi trường chứa kháng sinh) với tế bào chưa nhận plasmid (bị tiêu diệt)",
            "Giúp plasmid tự cắt bỏ các đoạn ADN lạ",
            "Giúp tăng tốc độ chạy điện di của plasmid",
            "Giúp plasmid biến thành nhiễm sắc thể nhân thực"
          ],
          "a": 0,
          "exp": "Dấu chuẩn kháng kháng sinh cho phép chọn lọc nhanh các dòng tế bào đã tiếp nhận vector."
        },
        {
          "n": 244,
          "q": "Sắp xếp ba loại vector chuyển gen sau đây theo khả năng mang đoạn ADN ngoại lai từ NHỎ nhất đến LỚN nhất:",
          "o": [
            "Plasmid (≤ 10.000 bp) → Thực khuẩn thể (≤ 20.000 bp) → YAC (đến 1,5 triệu bp)",
            "YAC → Thực khuẩn thể → Plasmid",
            "Thực khuẩn thể → Plasmid → YAC",
            "Plasmid → YAC → Thực khuẩn thể"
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
            "Bể điện di ngang",
            "Kính hiển vi huỳnh quang"
          ],
          "a": 0,
          "exp": "Máy luân nhiệt tự động lặp lại 20–40 chu kỳ nhiệt độ chính xác cho phản ứng PCR."
        },
        {
          "n": 246,
          "q": "Lưu ý khoa học quan trọng khi sử dụng hồ sơ in dấu ADN (DNA fingerprinting) trong điều tra hình sự là gì?",
          "o": [
            "Hồ sơ ADN là bằng chứng khoa học cần được diễn giải đúng quy trình lấy mẫu, bảo quản, phân tích và kết hợp với các chứng cứ điều tra khác",
            "Chỉ cần có một mẫu tóc bất kỳ là kết tội ngay mà không cần kiểm tra quy trình bảo quản",
            "Kỹ thuật in dấu ADN chỉ áp dụng được cho vi khuẩn",
            "Hai người hoàn toàn không có quan hệ huyết thống luôn có hồ sơ ADN giống hệt nhau"
          ],
          "a": 0,
          "exp": "Tính chính xác của bằng chứng ADN phụ thuộc chặt chẽ vào quy trình thu giữ, bảo quản mẫu và bối cảnh điều tra tổng thể."
        },
        {
          "n": 247,
          "q": "Trong kỹ thuật tái tổ hợp ADN, sản phẩm tạo thành khi nối đoạn ADN cần chuyển với vector nhờ enzyme DNA ligase được gọi là gì?",
          "o": [
            "ADN tái tổ hợp (recombinant DNA)",
            "Tiền mARN (pre-mRNA)",
            "Đoạn Okazaki",
            "Phức hợp spliceosome"
          ],
          "a": 0,
          "exp": "ADN tái tổ hợp kết hợp vật liệu di truyền từ hai nguồn khác nhau trên cùng một phân tử vector."
        },
        {
          "n": 248,
          "q": "Enzyme giới hạn cắt liên kết hóa học nào trên phân tử ADN và enzyme nào xúc tác hàn gắn lại liên kết đó?",
          "o": [
            "Cắt và nối lại liên kết phosphodiester trong khung đường–phosphate (nối nhờ DNA ligase)",
            "Cắt và nối liên kết hydro giữa các cặp base",
            "Cắt liên kết peptide; nối bằng peptidyl transferase",
            "Cắt liên kết ion; nối bằng helicase"
          ],
          "a": 0,
          "exp": "Enzyme giới hạn thủy phân liên kết phosphodiester trên hai mạch, còn DNA ligase tái lập liên kết này."
        },
        {
          "n": 249,
          "q": "Trong một chu kỳ PCR, bước nào quyết định trực tiếp tính đặc hiệu và ranh giới của vùng ADN đích sẽ được khuếch đại?",
          "o": [
            "Bước gắn mồi (Annealing – khi cặp mồi xuôi và mồi ngược bắt cặp bổ sung vào hai đầu vùng đích)",
            "Bước biến tính (Denaturation)",
            "Bước nhuộm gel ethidium bromide",
            "Bước ly tâm tách cặn"
          ],
          "a": 0,
          "exp": "Trình tự của cặp mồi và nhiệt độ gắn mồi quyết định vị trí bám đặc hiệu trên ADN khuôn."
        },
        {
          "n": 250,
          "q": "Trình tự tóm tắt 5 bước nhanh của quy trình công nghệ ADN tái tổ hợp (Mục 10 Chương 11) là gì?",
          "o": [
            "CẮT → NỐI → ĐƯA VÀO TẾ BÀO → CHỌN LỌC → NHÂN DÒNG / BIỂU HIỆN",
            "BIẾN TÍNH → GẮN MỒI → KÉO DÀI → ĐIỆN DI",
            "PHIÊN MÃ → CẮT NỐI → GIẢI MÃ → GẤP CUỘN",
            "CHỌN LỌC → CẮT → NỐI → ĐƯA VÀO TẾ BÀO"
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
