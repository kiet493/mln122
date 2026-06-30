import type { QuizQuestion, FlashcardData } from "@/types";

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // Chapter 1: Kinh tế chính trị Mác - Lênin
  {
    id: "q1-1",
    chapter: "kinh-te-chinh-tri-mac-lenin",
    question: "Đối tượng nghiên cứu của Kinh tế chính trị Mác - Lênin là gì?",
    options: [
      "Các quy luật kinh tế của sản xuất và trao đổi hàng hoá",
      "Chính trị và luật pháp quốc tế",
      "Văn hóa và xã hội các nước",
      "Quân sự và ngoại giao",
    ],
    correctIndex: 0,
    explanation: "Kinh tế chính trị Mác - Lênin nghiên cứu các quy luật kinh tế của sản xuất và trao đổi hàng hoá, mối quan hệ giữa người với người trong sản xuất - phân phối.",
  },
  {
    id: "q1-2",
    chapter: "kinh-te-chinh-tri-mac-lenin",
    question: "Hai thuộc tính của hàng hoá là gì?",
    options: [
      "Giá trị sử dụng và giá trị trao đổi",
      "Giá trị và giá cả",
      "Cung và cầu",
      "Tiền tệ và tín dụng",
    ],
    correctIndex: 0,
    explanation: "Mọi hàng hoá đều có hai thuộc tính: giá trị sử dụng (công dụng) và giá trị trao đổi (khả năng đổi lấy hàng hoá khác).",
  },
  {
    id: "q1-3",
    chapter: "kinh-te-chinh-tri-mac-lenin",
    question: "Phương pháp luận của Kinh tế chính trị Mác - Lênin dựa trên cơ sở nào?",
    options: [
      "Phép biện chứng duy vật và chủ nghĩa duy vật lịch sử",
      "Phép biện chứng duy tâm",
      "Chủ nghĩa kinh nghiệm",
      "Chủ nghĩa hành vi",
    ],
    correctIndex: 0,
    explanation: "Phương pháp luận sử dụng phép biện chứng duy vật và chủ nghĩa duy vật lịch sử để nhận thức các hiện tượng kinh tế.",
  },

  // Chapter 2: Hàng hoá, tiền tệ và thị trường
  {
    id: "q2-1",
    chapter: "hang-hoa-thi-truong",
    question: "Giá trị của hàng hoá được quyết định bởi yếu tố nào?",
    options: [
      "Lao động xã hội cần thiết hao phí để sản xuất ra nó",
      "Giá thị trường",
      "Cung và cầu tại thời điểm bán",
      "Chi phí vận chuyển",
    ],
    correctIndex: 0,
    explanation: "Giá trị hàng hoá là lao động xã hội cần thiết hao phí để sản xuất ra hàng hoá đó, được đo bằng thời gian lao động xã hội cần thiết.",
  },
  {
    id: "q2-2",
    chapter: "hang-hoa-thi-truong",
    question: "Tiền tệ có những chức năng cơ bản nào?",
    options: [
      "Thước đo giá trị, phương tiện lưu thông, phương tiện thanh toán, cất trữ, tiền tệ thế giới",
      "Chỉ là phương tiện thanh toán",
      "Chỉ là thước đo giá trị",
      "Chỉ là phương tiện lưu thông",
    ],
    correctIndex: 0,
    explanation: "Tiền tệ có 5 chức năng: thước đo giá trị, phương tiện lưu thông, phương tiện thanh toán, phương tiện cất trữ, tiền tệ thế giới.",
  },
  {
    id: "q2-3",
    chapter: "hang-hoa-thi-truong",
    question: "Quy luật giá trị yêu cầu điều gì?",
    options: [
      "Giá cả phải phản ánh giá trị, điều tiết sản xuất và trao đổi",
      "Giá cả luôn cao hơn giá trị",
      "Nhà nước kiểm soát hoàn toàn giá cả",
      "Không có giới hạn về giá cả",
    ],
    correctIndex: 0,
    explanation: "Quy luật giá trị điều tiết sản xuất và trao đổi hàng hoá thông qua hao phí lao động xã hội cần thiết, khiến giá cả xoay quanh giá trị.",
  },

  // Chapter 3: Tư bản và giá trị thặng dư
  {
    id: "q3-1",
    chapter: "tu-ban-va-tu-ban-tai-chinh",
    question: "Giá trị thặng dư (s) là gì?",
    options: [
      "Phần giá trị mới dôi ra ngoài giá trị sức lao động",
      "Tổng giá trị tư liệu sản xuất",
      "Lợi nhuận từ bán hàng",
      "Thu nhập của công nhân",
    ],
    correctIndex: 0,
    explanation: "Giá trị thặng dư là phần giá trị mới dôi ra ngoài giá trị sức lao động, được nhà tư bản chiếm đoạt - đây là nguồn gốc lợi nhuận của tư bản.",
  },
  {
    id: "q3-2",
    chapter: "tu-ban-va-tu-ban-tai-chinh",
    question: "Tư bản bất biến (c) là gì?",
    options: [
      "Giá trị tư liệu sản xuất được chuyển vào sản phẩm nhưng không thay đổi về lượng",
      "Tiền lương công nhân",
      "Lợi nhuận của doanh nghiệp",
      "Vốn lưu động",
    ],
    correctIndex: 0,
    explanation: "Tư bản bất biến (c) bao gồm giá trị tư liệu sản xuất (máy móc, nhà xưởng, nguyên vật liệu) - được chuyển vào sản phẩm nhưng không tạo ra giá trị mới.",
  },
  {
    id: "q3-3",
    chapter: "tu-ban-va-tu-ban-tai-chinh",
    question: "Tỷ suất giá trị thặng dư được tính như thế nào?",
    options: [
      "m' = s/v (giá trị thặng dư / tư bản khả biến)",
      "m' = c/v (tư bản bất biến / tư bản khả biến)",
      "m' = s/(c+v) (tổng tư bản)",
      "m' = v/s (ngược lại)",
    ],
    correctIndex: 0,
    explanation: "Tỷ suất giá trị thặng dư (m') = s/v, trong đó s là giá trị thặng dư, v là tư bản khả biến (giá trị sức lao động).",
  },

  // Chapter 4: Kinh tế thị trường định hướng XHCN
  {
    id: "q4-1",
    chapter: "kinh-te-thi-truong-dinh-huong-xhcn",
    question: "Kinh tế thị trường định hướng XHCN ở Việt Nam có đặc điểm gì?",
    options: [
      "Phát triển vì mục tiêu dân giàu, nước mạnh, dân chủ, công bằng, văn minh",
      "Phát triển không có sự quản lý của nhà nước",
      "Mô hình tư bản chủ nghĩa thuần túy",
      "Kinh tế kế hoạch hoàn toàn nhà nước",
    ],
    correctIndex: 0,
    explanation: "Định hướng XHCN nghĩa là phát triển kinh tế thị trường phải vì mục tiêu dân giàu, nước mạnh, dân chủ, công bằng, văn minh.",
  },
  {
    id: "q4-2",
    chapter: "kinh-te-thi-truong-dinh-huong-xhcn",
    question: "Kinh tế nhiều thành phần ở Việt Nam bao gồm những thành phần nào?",
    options: [
      "Nhà nước, tập thể, tư nhân, có vốn đầu tư nước ngoài",
      "Chỉ có kinh tế nhà nước",
      "Chỉ có kinh tế tư nhân",
      "Chỉ có doanh nghiệp FDI",
    ],
    correctIndex: 0,
    explanation: "Kinh tế nhiều thành phần gồm: kinh tế nhà nước (giữ vai trò chủ đạo), kinh tế tập thể, kinh tế tư nhân, và kinh tế có vốn đầu tư nước ngoài.",
  },
  {
    id: "q4-3",
    chapter: "kinh-te-thi-truong-dinh-huong-xhcn",
    question: "Công cụ quản lý vĩ mô của nhà nước bao gồm những gì?",
    options: [
      "Kế hoạch, chính sách tài chính - tiền tệ, thuế, đầu tư công",
      "Chỉ có quân sự",
      "Chỉ có ngoại giao",
      "Chỉ có pháp luật hình sự",
    ],
    correctIndex: 0,
    explanation: "Nhà nước quản lý vĩ mô bằng: kế hoạch, chính sách tài chính - tiền tệ, chính sách thuế, và đầu tư công.",
  },

  // Chapter 5: Thời kỳ quá độ
  {
    id: "q5-1",
    chapter: "cong-hua-xhcn-va-thoi-ky-qua-do",
    question: "Thời kỳ quá độ lên CNXH là gì?",
    options: [
      "Giai đoạn xoá bỏ chế độ cũ và xây dựng xã hội mới",
      "Giai đoạn quay lại chủ nghĩa phong kiến",
      "Giai đoạn chuyển sang tư bản chủ nghĩa",
      "Giai đoạn không thay đổi gì",
    ],
    correctIndex: 0,
    explanation: "Thời kỳ quá độ là giai đoạn cách mạng xã hội chủ nghĩa xoá bỏ chế độ cũ và xây dựng xã hội mới (CNXH).",
  },
  {
    id: "q5-2",
    chapter: "cong-hua-xhcn-va-thoi-ky-qua-do",
    question: "Tính tất yếu của thời kỳ quá độ xuất phát từ đâu?",
    options: [
      "Mâu thuẫn nội tại của CNTB và yêu cầu lực lượng sản xuất phát triển",
      "Sự can thiệp của nước ngoài",
      "Thiên tai và dịch bệnh",
      "Quyết định chính trị đơn thuần",
    ],
    correctIndex: 0,
    explanation: "Tính tất yếu khách quan do mâu thuẫn nội tại của CNTB và yêu cầu của lực lượng sản xuất phát triển vượt qua quan hệ sản xuất tư bản chủ nghĩa.",
  },
  {
    id: "q5-3",
    chapter: "cong-hua-xhcn-va-thoi-ky-qua-do",
    question: "Xã hội cộng sản (CSCN) có đặc điểm gì theo lý thuyết Mác - Lênin?",
    options: [
      "Không còn giai cấp, không còn nhà nước, lao động tự nguyện",
      "Còn giai cấp và nhà nước",
      "Không có lao động",
    ],
    correctIndex: 0,
    explanation: "Theo lý thuyết, xã hội CSCN: không còn giai cấp, không còn nhà nước, lao động trở thành nhu cầu tự nhiên, phát triển tự do toàn diện.",
  },
  {
    id: "q6-1",
    chapter: "bieu-hien-gia-tri",
    question: "Biểu hiện nào cho thấy quy luật giá trị tác động trong nền kinh tế?",
    options: [
      "Giá cả xoay quanh giá trị, điều tiết sản xuất",
      "Nhà nước ấn định giá cố định cho mọi hàng hóa",
      "Giá cả hoàn toàn phụ thuộc vào cung cầu",
    ],
    correctIndex: 0,
    explanation: "Quy luật giá trị biểu hiện qua giá cả xoay quanh giá trị (có thể cao hơn hoặc thấp hơn tùy cung cầu), và điều tiết sản xuất - phân phối.",
  },
  {
    id: "q6-2",
    chapter: "bieu-hien-gia-tri",
    question: "Hai thuộc tính của giá trị thặng dư là gì?",
    options: [
      "Tỷ suất và khối lượng giá trị thặng dư",
      "Tư bản cố định và tư bản lưu động",
      "Lợi nhuận và định mức lợi nhuận",
    ],
    correctIndex: 0,
    explanation: "Giá trị thặng dư có hai biểu hiện: tỷ suất giá trị thặng dư (m' = s/v) và khối lượng giá trị thặng dư (M = s × n).",
  },
  {
    id: "q6-3",
    chapter: "bieu-hien-gia-tri",
    question: "Phương pháp sản xuất giá trị thặng dư tương đối được thực hiện bằng cách nào?",
    options: [
      "Rút ngắn thời gian lao động tất yếu, kéo dài thời gian lao động thặng dư",
      "Tăng cường bóc lột bằng cách kéo dài ngày lao động",
      "Giảm tiền lương công nhân xuống mức tối thiểu",
    ],
    correctIndex: 0,
    explanation: "Giá trị thặng dư tương đối: rút ngắn thời gian lao động tất yếu (thời gian cần để tái sản xuất sức lao động) bằng cách tăng năng suất lao động, từ đó kéo dài thời gian lao động thặng dư.",
  },
];

export const FLASHCARDS: FlashcardData[] = [
  // Chapter 1
  {
    id: "f1-1",
    chapter: "kinh-te-chinh-tri-mac-lenin",
    front: "Sản xuất hàng hoá là gì?",
    back: "Kiểu tổ chức kinh tế mà sản phẩm được sản xuất ra để trao đổi mua bán trên thị trường.",
    difficulty: "easy",
    reviewCount: 0,
  },
  {
    id: "f1-2",
    chapter: "kinh-te-chinh-tri-mac-lenin",
    front: "Quan hệ sản xuất bao gồm những gì?",
    back: "Quan hệ giữa người với người trong quá trình sản xuất: quan hệ sở hữu, tổ chức sản xuất, và phân phối.",
    difficulty: "medium",
    reviewCount: 0,
  },
  {
    id: "f1-3",
    chapter: "kinh-te-chinh-tri-mac-lenin",
    front: "Lực lượng sản xuất là gì?",
    back: "Sự kết hợp giữa người lao động, tư liệu sản xuất và tri thức khoa học - công nghệ.",
    difficulty: "easy",
    reviewCount: 0,
  },

  // Chapter 2
  {
    id: "f2-1",
    chapter: "hang-hoa-thi-truong",
    front: "Giá trị hàng hoá là gì?",
    back: "Lao động xã hội cần thiết hao phí để sản xuất ra hàng hoá đó.",
    difficulty: "easy",
    reviewCount: 0,
  },
  {
    id: "f2-2",
    chapter: "hang-hoa-thi-truong",
    front: "Tiền tệ là gì?",
    back: "Hàng hoá đặc biệt đóng vai trò vật ngang giá chung cho mọi hàng hoá.",
    difficulty: "easy",
    reviewCount: 0,
  },
  {
    id: "f2-3",
    chapter: "hang-hoa-thi-truong",
    front: "Quy luật giá trị là gì?",
    back: "Quy luật điều tiết sản xuất - trao đổi hàng hoá thông qua hao phí lao động xã hội cần thiết.",
    difficulty: "medium",
    reviewCount: 0,
  },

  // Chapter 3
  {
    id: "f3-1",
    chapter: "tu-ban-va-tu-ban-tai-chinh",
    front: "Giá trị thặng dư (s) là gì?",
    back: "Phần giá trị mới dôi ra ngoài giá trị sức lao động; nguồn gốc lợi nhuận tư bản.",
    difficulty: "hard",
    reviewCount: 0,
  },
  {
    id: "f3-2",
    chapter: "tu-ban-va-tu-ban-tai-chinh",
    front: "Tư bản bất biến (c) là gì?",
    back: "Giá trị tư liệu sản xuất được chuyển vào sản phẩm nhưng không thay đổi về lượng.",
    difficulty: "hard",
    reviewCount: 0,
  },
  {
    id: "f3-3",
    chapter: "tu-ban-va-tu-ban-tai-chinh",
    front: "Tư bản khả biến (v) là gì?",
    back: "Giá trị sức lao động; trong quá trình sản xuất tạo ra giá trị mới lớn hơn bản thân nó.",
    difficulty: "hard",
    reviewCount: 0,
  },
  {
    id: "f3-4",
    chapter: "tu-ban-va-tu-ban-tai-chinh",
    front: "Tư bản tài chính là gì?",
    back: "Sự kết hợp giữa tư bản ngân hàng và tư bản công nghiệp dưới sự thống trị của nhóm tài phiệt.",
    difficulty: "hard",
    reviewCount: 0,
  },

  // Chapter 4
  {
    id: "f4-1",
    chapter: "kinh-te-thi-truong-dinh-huong-xhcn",
    front: "Định hướng XHCN nghĩa là gì?",
    back: "Sự phát triển kinh tế thị trường phải vì mục tiêu dân giàu, nước mạnh, dân chủ, công bằng, văn minh.",
    difficulty: "medium",
    reviewCount: 0,
  },
  {
    id: "f4-2",
    chapter: "kinh-te-thi-truong-dinh-huong-xhcn",
    front: "Kinh tế nhiều thành phần bao gồm những gì?",
    back: "Nhà nước, tập thể, tư nhân, có vốn đầu tư nước ngoài cùng phát triển dưới sự quản lý của nhà nước.",
    difficulty: "medium",
    reviewCount: 0,
  },

  // Chapter 5
  {
    id: "f5-1",
    chapter: "cong-hua-xhcn-va-thoi-ky-qua-do",
    front: "Thời kỳ quá độ là gì?",
    back: "Giai đoạn cách mạng xã hội chủ nghĩa xoá bỏ chế độ cũ và xây dựng xã hội mới.",
    difficulty: "easy",
    reviewCount: 0,
  },
  {
    id: "f5-2",
    chapter: "cong-hua-xhcn-va-thoi-ky-qua-do",
    front: "CNXH là gì?",
    back: "Giai đoạn đầu của hình thái kinh tế - xã hội cộng sản, hay còn gọi là chủ nghĩa xã hội.",
    difficulty: "easy",
    reviewCount: 0,
  },
];

export function getFlashcardsByChapter(chapter: string): FlashcardData[] {
  return FLASHCARDS.filter((f) => f.chapter === chapter);
}

export function getQuizzesByChapter(chapter: string): QuizQuestion[] {
  return QUIZ_QUESTIONS.filter((q) => q.chapter === chapter);
}

export function getRandomQuizzes(count: number, chapter?: string): QuizQuestion[] {
  let pool = chapter ? QUIZ_QUESTIONS.filter((q) => q.chapter === chapter) : QUIZ_QUESTIONS;
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}
