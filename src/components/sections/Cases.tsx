import { Reveal } from "@/components/motion/Reveal";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { caseStudies } from "@/lib/siteConfig";
import { Building2, Target, TrendingUp } from "lucide-react";

export function Cases() {
  return (
    <section
      id="cases"
      className="scroll-mt-24 border-b border-border py-20 sm:py-24"
      aria-labelledby="cases-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Case studies"
            title="導入事例（イメージ）"
            id="cases-heading"
            description="業種・課題・成果の一例です。実際の提案は貴社の状況に合わせて設計します。"
          />
        </Reveal>
        <div className="grid gap-8 lg:grid-cols-3">
          {caseStudies.map((c) => (
            <Reveal key={c.industry}>
              <Card className="flex h-full flex-col">
                <div className="mb-4 flex items-center gap-2 text-sm font-medium text-accent">
                  <Building2 className="h-4 w-4" aria-hidden />
                  {c.industry}
                </div>
                <div className="space-y-4 text-sm leading-relaxed">
                  <div>
                    <p className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted">
                      <Target className="h-3.5 w-3.5" aria-hidden />
                      課題
                    </p>
                    <p className="text-foreground/95">{c.challenge}</p>
                  </div>
                  <div>
                    <p className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted">
                      <TrendingUp className="h-3.5 w-3.5" aria-hidden />
                      成果
                    </p>
                    <p className="text-foreground/95">{c.outcome}</p>
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
