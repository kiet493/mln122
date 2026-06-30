import { PageHero } from "@/components/common/page-hero";
import { ReflectionJournal } from "@/components/reflection/reflection-journal";
import { ReflectionPrompts } from "@/components/reflection/reflection-prompts";

export default function ReflectionPage() {
  return (
    <>
      <PageHero
        eyebrow="Suy ngẫm"
        title="Ghi chép cá nhân & suy ngẫm"
        description="Không gian riêng để bạn ghi lại cảm nhận, câu hỏi và những liên hệ bạn rút ra khi học MLN122."
      />
      <section className="container grid gap-6 py-10 lg:grid-cols-[1fr_320px]">
        <ReflectionJournal />
        <ReflectionPrompts />
      </section>
    </>
  );
}
