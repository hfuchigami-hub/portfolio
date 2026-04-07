import { Reveal } from "@/components/motion/Reveal";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/siteConfig";
import { Quote } from "lucide-react";

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="scroll-mt-24 border-b border-border py-20 sm:py-24"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Voices"
            title="お客さまの声（イメージ）"
            id="testimonials-heading"
            description="架空のご感想例です。導入後の定性的な変化のイメージとしてご覧ください。"
          />
        </Reveal>
        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <Reveal key={t.name}>
              <Card className="relative flex h-full flex-col">
                <Quote
                  className="absolute right-5 top-5 h-8 w-8 text-accent/20"
                  aria-hidden
                />
                <div className="mb-4 flex items-center gap-3">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/15 text-sm font-semibold text-accent"
                    aria-hidden
                  >
                    {t.initial}
                  </div>
                  <div>
                    <p className="text-lg font-bold text-foreground">{t.name}</p>
                    <p className="text-xs text-muted">{t.role}</p>
                  </div>
                </div>
                <p className="flex-1 text-sm leading-relaxed text-muted">
                  「{t.quote}」
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
