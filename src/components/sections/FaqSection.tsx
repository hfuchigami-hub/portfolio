import { Reveal } from "@/components/motion/Reveal";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FaqSection() {
  return (
    <section
      id="faq"
      className="scroll-mt-24 border-b border-border py-20 sm:py-24"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="FAQ"
            title="よくある質問"
            id="faq-heading"
            description="その他のご質問はお問い合わせフォームからお気軽にどうぞ。"
          />
        </Reveal>
        <Reveal>
          <FaqAccordion />
        </Reveal>
      </div>
    </section>
  );
}
