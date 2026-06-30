import type { HistoryEntry } from "@/types";

export const HISTORY_TIMELINE: HistoryEntry[] = [
  {
    id: "1848",
    year: "1848",
    title: "Tuyên ngôn Đảng Cộng sản",
    excerpt:
      "Marx và Engels công bố Tuyên ngôn, đặt nền móng cho kinh tế chính trị Mác xít và phong trào công nhân quốc tế.",
    category: "theory",
    content: `## Tuyên ngôn Đảng Cộng sản (1848)

**Tác giả:** Karl Marx và Friedrich Engels

**Hoàn cảnh ra đời:**
- Viết năm 1847-1848, công bố tháng 2/1848
- Được ủy quyền bởi Liên đoàn Cộng sản
- In tại London, phát hành rộng rãi trên toàn châu Âu

**Nội dung cốt lõi:**
- **Phân tích giai cấp:** Xã hội chia thành hai giai cấp đối kháng - giai cấp thống trị (tư sản) và giai cấp bị trị (vô sản)
- **Lý thuyết vật chất:** "Vật chất quyết định ý thức, tồn tại xã hội quyết định ý thức xã hội"
- **Phê phán chủ nghĩa tư bản:** Phân tích sự bóc lột qua giá trị thặng dư
- **Cách mạng vô sản:** Giai cấp công nhân phải tự giải phóng mình

**Ảnh hưởng:**
- Được dịch ra hơn 200 ngôn ngữ
- Trở thành "sách giáo khoa" của phong trào cộng sản quốc tế
- Gây ảnh hưởng sâu rộng đến các cuộc cách mạng thế kỷ 19-20`,
    relatedIds: ["1867", "1917"],
  },
  {
    id: "1867",
    year: "1867",
    title: "Tư bản - Tập I",
    excerpt:
      "Tác phẩm kiệt xuất trình bày lý thuyết giá trị thặng dư và phân tích cấu tạo tư bản trong sản xuất công nghiệp.",
    category: "theory",
    content: `## Das Kapital - Tư bản (1867)

**Tác giả:** Karl Marx

**Cấu trúc tác phẩm:**
- **Tập I:** Sản xuất ra giá trị thặng dư (hoàn thành 1867)
- **Tập II:** Tuần hoàn của tư bản (biên soạn sau khi mất)
- **Tập III:** Hình thái chung của giá trị thặng dư (biên soạn sau khi mất)

**Nội dung trọng tâm Tập I:**

### 1. Lý thuyết giá trị
- Giá trị hàng hóa = giá trị vật chất (do lao động xã hội cần thiết) + giá trị trao đổi
- Thời gian lao động xã hội cần thiết quyết định giá trị

### 2. Lý thuyết giá trị thặng dư
- **Công thức:** Tư bản → Hàng hóa → Tư bản nhiều hơn**
- **m = v × m'** (giá trị thặng dư = tư bản khả biến × tỷ suất giá trị thặng dư)
- **Hai phương pháp:** Tuyệt đối và tương đối

### 3. Phân tích tích lũy tư bản
- Tái sản xuất mở rộng
- Xu hướng tích lũy tư bản
- "Sự nghèo đói tích lũy"

**Ý nghĩa:** Đặt nền móng khoa học cho kinh tế chính trị Mác-Lênin`,
    relatedIds: ["1848", "1917"],
  },
  {
    id: "1884",
    year: "1884",
    title: "Gia đình, Chế độ Công sản nguyên thuỷ",
    excerpt:
      "Engels tái xuất bản, làm rõ quan hệ sở hữu và sự phát triển lịch sử các hình thái kinh tế - xã hội.",
    category: "theory",
    content: `## Gia đình, Chế độ Công sản nguyên thuỷ (1884)

**Tác giả:** Friedrich Engels

**Mục đích:** Giải đáp vấn đề lịch sử qua lăng kính duy vật biện chứng

**Nội dung chính:**

### 1. Nguồn gốc gia đình
- Gia đình thú tính → Gia đình món đoàn → Gia đình phụ hệ → Gia đình nguyên tử (hiện đại)
- Quan hệ sản xuất quyết định hình thái gia đình

### 2. Phê phán chủ nghĩa phụ hệ
- Phụ hệ là sản phẩm của chế độ tư sản
- Phụ nữ bị áp bức trong xã hội tư bản

### 3. Các hình thái kinh tế - xã hội
1. **Cộng sản nguyên thủy:** Sở hữu chung, phân phối theo nhu cầu
2. **Chế độ chiếm hữu nô lệ:** Sở hữu nô lệ, bóc lột trực tiếp
3. **Phong kiến:** Sở hữu ruộng đất, địa tô
4. **Tư bản chủ nghĩa:** Sở hữu tư bản, bóc lột qua giá trị thặng dư
5. **Xã hội XHCN:** Sở hữu toàn dân

**Liên hệ thực tiễn:** Phân tích quan hệ nam nữ trong xã hội Việt Nam`,
    relatedIds: ["1848", "1867"],
  },
  {
    id: "1917",
    year: "1917",
    title: "Cách mạng Tháng Mười Nga",
    excerpt:
      "Lần đầu tiên chuyển từ lý luận Mác thành thực tiễn xây dựng nhà nước XHCN.",
    category: "revolution",
    content: `## Cách mạng Tháng Mười Nga (1917)

**Thời gian:** 25 tháng 10 (lịch Nga) / 7 tháng 11 (lịch Gregorian) năm 1917

**Bối cảnh:**
- Chiến tranh thế giới thứ nhất (1914-1918)
- Khủng hoảng kinh tế, đói kém
- Chế độ Nga hoàng sụp đổ (Cách mạng tháng 2/1917)

**Diễn biến:**
- **Đảng Bolshevik** (sau đổi là Đảng Cộng sản) lãnh đạo
- **V.I. Lenin** trở về từ lưu vong
- Chiếm cung điện Mùa đông - lật đổ chính phủ lâm thời

**Ý nghĩa lịch sử:**
- Nhà nước XHCN đầu tiên trên thế giới
- Thực nghiệm lý thuyết Mác về cách mạng vô sản
- Mở ra kỷ nguyên "XHCN hiện thực"

**Hệ quả:**
- Thành lập Quốc tế Cộng sản (Comintern)
- Ảnh hưởng đến cách mạng ở châu Á, châu Phi
- Cuộc Chiến tranh Lạnh (1947-1991)`,
    relatedIds: ["1848", "1867", "1942-1953"],
  },
  {
    id: "1942-1953",
    year: "1942-1953",
    title: "Hồ Chí Minh với Kinh tế chính trị Mác - Lênin",
    excerpt:
      "Hồ Chủ tịch yêu cầu cán bộ Đảng học tập lý luận Mác - Lênin để vận dụng vào cách mạng Việt Nam.",
    category: "vietnam",
    content: `## Hồ Chí Minh và Kinh tế chính trị Mác-Lênin (1942-1953)

**Bối cảnh:** Hồ Chí Minh vừa hoạt động cách mạng, vừa nghiên cứu lý luận

### Hành trình học tập của Hồ Chí Minh:

**1919-1923: Nghiên cứu tại Pháp**
- Tiếp xúc với các nhà yêu nước Pháp
- Tìm hiểu CNXH khoa học
- Viết báo "Le Paria" (Người cùng khổ)

**1923-1940: Tại Liên Xô**
- Học tại Trường Đảng Stalin
- Nghiên cứu sâu kinh tế chính trị
- Trở thành cán bộ quốc tế cộng sản

**1942-1953: Vận dụng tại Việt Nam**
- Kết hợp CNXH với thực tiễn Việt Nam
- Chủ trương "Dĩ bất biến, ứng vạn biến"

### Tư tưởng kinh tế của Hồ Chí Minh:

1. **Về đoàn kết dân tộc:** Kết hợp đấu tranh dân tộc với đấu tranh giai cấp
2. **Về kinh tế:** "Công tư đều lợi", hợp tác xã
3. **Về nông nghiệp:** Cải cách ruộng đất (1953)
4. **Về công nghiệp:** Phát triển theo kế hoạch

**Di sản:** Tư tưởng Hồ Chí Minh là sự vận dụng sáng tạo KTCTML vào Việt Nam`,
    relatedIds: ["1917", "1986"],
  },
  {
    id: "1986",
    year: "1986",
    title: "Đại hội VI - Đổi mới",
    excerpt:
      "Việt Nam khởi xướng đường lối đổi mới, công nhận kinh tế thị trường nhiều thành phần trong định hướng XHCN.",
    category: "vietnam",
    content: `## Đại hội VI - Đổi mới (1986)

**Thời gian:** 15-18/12/1986

**Bối cảnh:**
- Khủng hoảng kinh tế-xã hội (1975-1985)
- "Xếp hàng 3 tiếng, mua đường 1 tiếng"
- Liên Xô và Đông Âu bắt đầu khủng hoảng
- Đảng nhận thấy cần thay đổi

### Nghị quyết Đổi mới:

**1. Về kinh tế:**
- Xóa bỏ cơ chế tập trung quan liêo bao cấp
- Công nhận kinh tế nhiều thành phần
- Phát triển kinh tế hàng hóa, thị trường
- Mở cửa thu hút đầu tư nước ngoài

**2. Về xã hội:**
- Coi trọng đời sống nhân dân
- Cải thiện phúc lợi xã hội

**3. Về đối ngoại:**
- Đa phương hóa, đa dạng hóa
- Hội nhập quốc tế

### Ý nghĩa:
- Chuyển đổi mô hình kinh tế
- Bước ngoặt lịch sử
- "Đổi mới là tất yếu"

**Đánh giá:** Đổi mới không thay đổi mục tiêu XHCN mà thay đổi con đường đến XHCN`,
    relatedIds: ["1942-1953", "2001", "2023"],
  },
  {
    id: "2001",
    year: "2001",
    title: "Kinh tế thị trường định hướng XHCN",
    excerpt:
      "Đại hội IX khẳng định mô hình kinh tế thị trường định hướng XHCN qua tổng kết 15 năm đổi mới.",
    category: "vietnam",
    content: `## Đại hội IX - Kinh tế thị trường định hướng XHCN (2001)

**Thời gian:** 22-28/4/2001

**Thành tựu 15 năm đổi mới (1986-2001):**
- GDP tăng bình quân 7-8%/năm
- Xuất khẩu tăng mạnh
- Đời sống nhân dân cải thiện
- Hội nhập quốc tế sâu rộng

### Nội dung Đại hội IX:

**1. Khái niệm "Kinh tế thị trường định hướng XHCN":**
- Cơ chế thị trường điều tiết hoạt động kinh tế
- Nhà nước quản lý bằng pháp luật, chiến lược, quy hoạch
- Định hướng XHCN thể hiện qua:
  - Mục tiêu phát triển
  - Cơ chế phân phối
  - Vai trò lãnh đạo của Đảng

**2. Thành phần kinh tế:**
- Kinh tế nhà nước (chiếm yếu tố chủ đạo)
- Kinh tế tập thể
- Kinh tế tư nhân
- Kinh tế có vốn đầu tư nước ngoài

**3. Mở rộng dân chủ:**
- Dân biết, dân bàn, dân làm, dân kiểm tra, dân thụ hưởng

**Ý nghĩa:** Đại hội IX hoàn thiện lý luận về KTTT định hướng XHCN`,
    relatedIds: ["1986", "2021", "2024"],
  },
  {
    id: "2021",
    year: "2021",
    title: "Chiến lược phát triển kinh tế - xã hội 2021-2030",
    excerpt:
      "Đại hội XIII đặt mục tiêu đến năm 2045 trở thành nước phát triển thu nhập trung bình cao theo định hướng XHCN.",
    category: "vietnam",
    content: `## Đại hội XIII - Chiến lược 2021-2030 (2021)

**Thời gian:** 25/1 - 1/2/2021

**Bối cảnh:**
- Đại dịch COVID-19 (2020-2022)
- Cạnh tranh Mỹ-Trung
- Cách mạng công nghiệp 4.0

### Mục tiêu tổng quát:
- Đến 2025: Cơ bản trở thành nước công nghiệp theo hướng hiện đại
- Đến 2030: Kỷ niệm 100 năm thành lập Đảng - trở thành nước đang phát triển, có thu nhập trung bình cao
- Đến 2045: 100 năm thành lập nước - trở thành nước phát triển thu nhập cao

### 6 Nghị quyết chuyên đề:
1. **Xây dựng Đảng:** Chống tham nhũng, rèn luyện đạo đức
2. **Hội nhập:** Đối ngoại độc lập, tự chủ, đa phương hóa
3. **Kinh tế:** Phát triển kinh tế số, kinh tế xanh
4. **Xã hội:** An sinh, công bằng, văn hóa
5. **Khoa học:** Đổi mới sáng tạo, cách mạng 4.0
6. **Quốc phòng:** Bảo vệ Tổ quốc, giữ vững hòa bình

### KTCTML trong thời kỳ mới:
- Kinh tế thị trường định hướng XHCN
- Nhà nước pháp quyền XHCN của nhân dân
- Đảng lãnh đạo xã hội bằng pháp luật

**Liên hệ bài học:** Từ 1848 đến 2021 - con đường đến XHCN của Việt Nam`,
    relatedIds: ["1986", "2001", "2023"],
  },
  {
    id: "2023",
    year: "2023",
    title: "Phát triển kinh tế số và thương mại điện tử",
    excerpt:
      "Việt Nam tăng trưởng kinh tế số mạnh mẽ, thương mại điện tử đạt 25 tỷ USD, đẩy mạnh chuyển đổi số quốc gia.",
    category: "vietnam",
    content: `## Kinh tế số Việt Nam 2023

**Bối cảnh:**
- Cách mạng công nghiệp 4.0 đang diễn ra mạnh mẽ
- Việt Nam là một trong những nước có tốc độ số hóa nhanh nhất ASEAN
- Nghị quyết Đảng về chuyển đổi số được triển khai

### Thành tựu 2023:

**1. Kinh tế số:**
- Quy mô kinh tế số đạt ~50 tỷ USD
- Đóng góp khoảng 10% GDP
- Top 3 nước có tốc độ tăng trưởng kinh tế số nhanh nhất ASEAN

**2. Thương mại điện tử:**
- Thị trường TMĐT đạt 25 tỷ USD
- Tăng trưởng 25%/năm
- Shopee, Lazada, TikTok Shop phát triển mạnh

**3. Chuyển đổi số doanh nghiệp:**
- 70% doanh nghiệp sử dụng công nghệ số
- Thanh toán điện tử phổ biến
- Chính phủ số, doanh nghiệp số

### Ý nghĩa KTCTML:
- Kinh tế số phù hợp với KTTT định hướng XHCN
- Nhà nước quản lý, điều tiết nền tảng số
- Phát triển các thành phần kinh tế trong môi trường số

**Liên hệ:** Phù hợp với xu thế CNTB hiện đại, kết hợp quản lý nhà nước`,
    relatedIds: ["2021", "2024"],
  },
  {
    id: "2024",
    year: "2024",
    title: "CPTPP và EVFTA - Hội nhập kinh tế quốc tế",
    excerpt:
      "Việt Nam tận dụng hiệu quả các FTA, kim ngạch xuất khẩu đạt kỷ lục 400 tỷ USD, thể hiện mô hình KTTT định hướng XHCN trong hội nhập.",
    category: "vietnam",
    content: `## Hội nhập kinh tế quốc tế 2024

**Thành tựu xuất khẩu:**
- Kim ngạch xuất khẩu đạt ~400 tỷ USD
- Xuất siêu lần đầu tiên trong lịch sử
- Cán cân thương mại tích cực

### Các FTA tiêu biểu:

**1. CPTPP (2019):**
- Thị trường 500 triệu dân
- Cắt giảm thuế quan, mở cửa thị trường
- Yêu cầu tiêu chuẩn lao động, môi trường cao

**2. EVFTA (2020):**
- FTA với EU - thị trường 27 nước
- Thuế quan giảm 65-100%
- Thúc đẩy xuất khẩu nông sản, thủy sản

**3. RCEP (2022):**
- Thị trường ASEAN + Trung Quốc, Nhật, Hàn, Úc, New Zealand
- chuỗi cung ứng khu vực

### Bài học KTCTML:
- Hội nhập nhưng giữ định hướng XHCN
- Tận dụng hợp tác quốc tế phát triển
- Nhà nước quản lý đầu tư nước ngoài
- Bảo vệ doanh nghiệp nội địa

**Ý nghĩa:** Thực chứng mô hình KTTT định hướng XHCN có thể hội nhập thành công`,
    relatedIds: ["2021", "2023", "2025"],
  },
  {
    id: "2025",
    year: "2025",
    title: "Hoàn thiện thể chế kinh tế thị trường định hướng XHCN",
    excerpt:
      "Quốc hội ban hành nhiều luật quan trọng, hoàn thiện khung pháp lý cho KTTT định hướng XHCN, đặc biệt về quản lý tài sản số, kinh tế chia sẻ.",
    category: "vietnam",
    content: `## Hoàn thiện thể chế kinh tế 2025

**Bối cảnh:**
- Chào mừng 80 năm Quốc khánh (2/9/1945 - 2/9/2025)
- Đẩy mạnh xây dựng pháp luật kinh tế
- Thích ứng với kinh tế số, kinh tế xanh

### Các Luật quan trọng:

**1. Luật Đất đai sửa đổi (2024):**
- Quyền sử dụng đất, quyền thuê
- Thị trường hóa đất đai
- Bảo vệ quyền lợi nông dân

**2. Luật Công nghiệp trọng điểm:**
- Phát triển công nghiệp bán dẫn
- Điện tử, AI, chế tạo cao cấp
- Giảm phụ thuộc vào Trung Quốc

**3. Quản lý kinh tế số:**
- Tiền kỹ thuật số ngân hàng trung ương (CBDC)
- Quản lý nền tảng số
- Thuế digital economy

### Ý nghĩa KTCTML:
- Hoàn thiện quan hệ sản xuất phù hợp lực lượng sản xuất
- Mở rộng dân chủ kinh tế
- Kiểm soát bất bình đẳng
- Bảo vệ môi trường

**Liên hệ:** Từ lý thuyết Mác về quan hệ sản xuất đến thực tiễn Việt Nam`,
    relatedIds: ["2021", "2024"],
  },
  {
    id: "2026",
    year: "2026",
    title: "Phát triển kinh tế xanh và bền vững",
    excerpt:
      "Việt Nam cam kết Net Zero 2050, phát triển năng lượng tái tạo, xây dựng nền kinh tế tuần hoàn, thể hiện KTCTML trong bối cảnh biến đổi khí hậu toàn cầu.",
    category: "vietnam",
    content: `## Kinh tế xanh Việt Nam 2026

**Cam kết quốc tế:**
- Net Zero vào năm 2050 (COP26, 2021)
- Nhiên liệu hóa thạch giảm dần
- Tăng trưởng xanh, phát triển bền vững

### Chuyển đổi năng lượng:

**1. Năng lượng tái tạo:**
- Điện mặt trời, điện gió phát triển mạnh
- Công suất điện tái tạo tăng 30%/năm
- Mục tiêu 50% điện từ nguồn tái tạo đến 2030

**2. Giảm phát thải:**
- Khu vực công nghiệp giảm 20% carbon
- Giao thông xanh, điện khí hóa
- Nông nghiệp hữu cơ, carbon thấp

### Kinh tế tuần hoàn:

**1. Nguyên tắc:**
- Giảm thiểu, tái sử dụng, tái chế
- Không rác thải, không phế phẩm
- Thiết kế sản phẩm xanh

**2. Chính sách:**
- Thuế carbon
- Trái phiếu xanh
- Đầu tư công cho hạ tầng xanh

### Ý nghĩa KTCTML:

**1. Lý luận:**
- Phát triển lực lượng sản xuất bền vững
- Quan hệ sản xuất phù hợp
- Chủ nghĩa Mác về hài hòa con người - tự nhiên

**2. Thực tiễn:**
- Sản xuất xanh, tiết kiệm năng lượng
- Giải quyết ô nhiễm, bảo vệ môi trường
- Nâng cao đời sống nhân dân

**Bài học:** KTCTML không chỉ phát triển kinh tế mà còn bảo vệ môi trường, thể hiện tầm nhìn toàn diện của chủ nghĩa Mác về con người và tự nhiên.`,
    relatedIds: ["2021", "2025"],
  },
];

// Category metadata
export const CATEGORY_CONFIG = {
  theory: {
    label: "Lý thuyết",
    color: "bg-blue-500",
    icon: "📚",
  },
  revolution: {
    label: "Cách mạng",
    color: "bg-red-500",
    icon: "⚔️",
  },
  vietnam: {
    label: "Việt Nam",
    color: "bg-green-500",
    icon: "🇻🇳",
  },
  economics: {
    label: "Kinh tế",
    color: "bg-amber-500",
    icon: "💰",
  },
};

// Alias for backward compatibility
export const HISTORY = HISTORY_TIMELINE;
