import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { stats } from "@/lib/siteConfig";

export function Stats() {
  return (
    <section
      id="stats"
      className="scroll-mt-24 border-b border-border bg-surface/30 py-20 sm:py-24"
      aria-labelledby="stats-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Results"
            title="数字で見る実績"
            id="stats-heading"
            description="支援の規模感の目安です。詳細はヒアリングのうえご説明します。"
          />
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => (
            <Reveal key={item.label}>
              <div className="rounded-xl border border-border bg-surface p-6 text-center shadow-sm">
                <p className="text-3xl font-semibold tabular-nums text-accent sm:text-4xl">
                  {item.value}
                  <span className="text-lg font-medium text-muted sm:text-xl">
                    {item.suffix}
                  </span>
                </p>
                <p className="mt-2 text-sm text-muted">{item.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
