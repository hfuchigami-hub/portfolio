import { Reveal } from "@/components/motion/Reveal";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/lib/siteConfig";
import { Bot, Cog, MessageCircle, LineChart } from "lucide-react";

const icons = [Bot, Cog, MessageCircle, LineChart] as const;

export function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-24 border-b border-border py-20 sm:py-24"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Services"
            title="提供サービス"
            id="services-heading"
            description="お客様のフェーズに合わせて、構築から運用・改善まで伴走します。"
          />
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => {
            const Icon = icons[i] ?? Bot;
            return (
              <Reveal key={s.title}>
                <Card className="flex h-full flex-col">
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <Icon className="h-5 w-5" aria-hidden />
                  </div>
                  <h3 className="text-xl font-bold text-foreground sm:text-2xl">
                    {s.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {s.description}
                  </p>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
