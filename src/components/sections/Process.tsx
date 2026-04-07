import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/lib/siteConfig";

export function Process() {
  return (
    <section
      id="process"
      className="scroll-mt-24 border-b border-border bg-surface/30 py-20 sm:py-24"
      aria-labelledby="process-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Flow"
            title="導入の流れ"
            id="process-heading"
            description="まずは無料ヒアリングから。小さく試して、効果を見ながら広げます。"
          />
        </Reveal>
        {/* Desktop: horizontal */}
        <Reveal className="hidden lg:block">
          <ol className="relative grid grid-cols-4 gap-4">
            <div
              className="absolute left-0 right-0 top-7 h-px bg-border"
              aria-hidden
            />
            {processSteps.map((step) => (
              <li key={step.step} className="relative flex flex-col items-center text-center">
                <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 border-accent bg-background text-lg font-semibold text-accent">
                  {step.step}
                </span>
                <h3 className="mt-4 text-base font-bold text-foreground sm:text-lg">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
        {/* Mobile / tablet: vertical */}
        <Reveal className="lg:hidden">
          <ol className="list-none space-y-6 border-l border-border pl-6">
            {processSteps.map((step) => (
              <li
                key={step.step}
                className="relative max-sm:pl-2"
              >
                <span
                  className="absolute -left-[23px] top-[0.125rem] flex h-6 w-6 items-center justify-center rounded-full border border-accent bg-background text-[11px] font-bold leading-none text-accent sm:-left-[27px] sm:top-0 sm:h-7 sm:w-7 sm:border-2 sm:text-xs md:-left-[31px] md:h-8 md:w-8 md:text-sm md:font-semibold"
                >
                  {step.step}
                </span>
                <h3 className="text-base font-bold text-foreground sm:text-lg">
                  {step.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
