import type { CaseStudy } from "@/types";

export const CASES: CaseStudy[] = [
  {
    id: "case-1",
    title: "Giá xăng dầu và giá trị lao động khu vực",
    context:
      "Giá xăng trong nước biến động theo giá thế giới, song Chính phủ vẫn dùng quỹ bình ổn để điều tiết.",
    question:
      "Hãy phân tích sự biến động giá xăng dầu theo lý thuyết giá trị và quy luật giá trị trong kinh tế thị trường hiện nay.",
    hint:
      "Liên hệ khái niệm giá cả - giá trị, tác động của cung cầu, vai trò quản lý vĩ mô của nhà nước.",
    topics: ["gia-tri", "ha-tang"],
    difficulty: "intermediate",
  },
  {
    id: "case-2",
    title: "Đầu tư công và vai trò hạ tầng ở Việt Nam",
    context:
      "Các dự án cao tốc Bắc - Nam được đầu tư từ ngân sách nhà nước và vốn vay ODA.",
    question:
      "Phân tích mối quan hệ biện chứng giữa cơ sở hạ tầng và sự phát triển kiến trúc thượng tầng.",
    hint:
      "Dùng khái niệm hạ tầng kinh tế - hạ tầng xã hội, kiến trúc thượng tầng tương ứng.",
    topics: ["ha-tang"],
    difficulty: "beginner",
  },
  {
    id: "case-3",
    title: "Siêu ứng dụng fintech và tỷ suất giá trị thặng dư",
    context:
      "Một công ty fintech có 200 nhân viên, doanh thu 2000 tỷ đồng, chi phí nguyên vật liệu 400 tỷ.",
    question:
      "Hãy tính tỷ suất giá trị thặng dư và phân tích cấu tạu tư bản của doanh nghiệp này.",
    hint:
      "Phân biệt tư bản khả biến (v) và tư bản bất biến (c); m' = s/v.",
    topics: ["tu-ban"],
    difficulty: "advanced",
  },
  {
    id: "case-4",
    title: "Mua bán & sáp nhập ngân hàng - độc quyền nhóm",
    context:
      "Trong 5 năm, 4 ngân hàng lớn nhất Việt Nam sở hữu hơn 60% thị phần cho vay.",
    question:
      "Quá trình tập trung và tích tụ tư bản dẫn đến sự ra đời của độc quyền như thế nào?",
    hint: "Cạnh tranh tự do - độc quyền, tư bản tài chính ngân hàng công nghiệp.",
    topics: ["canh-tranh", "tu-buyen"],
    difficulty: "advanced",
  },
  {
    id: "case-5",
    title: "Lạm phát ở Việt Nam sau đại dịch",
    context:
      "CPI 2023 tăng 3.25% so với 2022 - mức cao nhất 8 năm. Ngân hàng Nhà nước tăng lãi suất điều hành.",
    question:
      "Lý thuyết Mác - Lênin giải thích hiện tượng lạm phát này như thế nào?",
    hint:
      "Quy luật lưu thông tiền tệ, lượng tiền cần thiết cho lưu thông, vai trò của Ngân hàng TW.",
    topics: ["tien-te"],
    difficulty: "intermediate",
  },
  {
    id: "case-6",
    title: "Đổi mới ở Việt Nam và thời kỳ quá độ",
    context:
      "Từ Đại hội VI (1986) Việt Nam thực hiện đường lối đổi mới, công nhận nhiều thành phần kinh tế.",
    question:
      "Tính tất yếu khách quan của thời kỳ quá độ lên CNXH được thể hiện ra sao?",
    hint:
      "CNXH là giai đoạn quá độ từ CNTB lên CSCN; kinh tế nhiều thành phần.",
    topics: ["xa-hoi"],
    difficulty: "beginner",
  },
];
