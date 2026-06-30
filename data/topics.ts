import type { Topic, TopicKey } from "@/types";

export const TOPICS: Topic[] = [
  {
    key: "ha-tang",
    label: "Hạ tầng & Kiến trúc thượng tầng",
    short: "Cơ sở hạ tầng",
    description:
      "Quan hệ biện chứng giữa cơ sở hạ tầng kinh tế và kiến trúc thượng tầng trong xã hội.",
  },
  {
    key: "gia-tri",
    label: "Lý thuyết Giá trị",
    short: "Giá trị",
    description:
      "Hàng hoá, lao động, giá trị trao đổi - cốt lõi tư tưởng kinh tế của Mác.",
  },
  {
    key: "tien-te",
    label: "Tiền tệ & Lưu thông",
    short: "Tiền tệ",
    description:
      "Chức năng của tiền, quy luật lưu thông tiền tệ, lạm phát theo quan điểm Mác - Lênin.",
  },
  {
    key: "tu-ban",
    label: "Tư bản & Tích luỹ",
    short: "Tư bản",
    description:
      "Tư bản bất biến - khả biến, tỷ suất giá trị thặng dư, tích tụ và tập trung tư bản.",
  },
  {
    key: "canh-tranh",
    label: "Cạnh tranh & Độc quyền",
    short: "Cạnh tranh",
    description:
      "Cạnh tranh tự do, hình thành độc quyền, tư bản tài chính trong giai đoạn đế quốc.",
  },
  {
    key: "tu-buyen",
    label: "Tư bản nhà nước",
    short: "Tư bản nhà nước",
    description:
      "Vai trò can thiệp của nhà nước, tư bản nhà nước ở Việt Nam và thế giới.",
  },
  {
    key: "xa-hoi",
    label: "Thời kỳ quá độ & CNXH",
    short: "Quá độ lên CNXH",
    description:
      "Tính tất yếu, nội dung và đặc trưng của thời kỳ quá độ lên chủ nghĩa xã hội.",
  },
  {
    key: "cong-san",
    label: "Cộng sản chủ nghĩa",
    short: "Cộng sản",
    description:
      "Hình dung về xã hội cộng sản - xoá bỏ bóc lột, phát triển tự do toàn diện.",
  },
];

export function getTopic(key: TopicKey): Topic | undefined {
  return TOPICS.find((t) => t.key === key);
}
