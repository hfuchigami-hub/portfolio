import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section
      className="relative overflow-hidden border-b border-border bg-grid"
      aria-labelledby="hero-heading"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-background" />
      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:py-32">
        <Reveal className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-1.5 text-xs font-medium text-accent sm:text-sm">
            <Sparkles className="h-4 w-4" aria-hidden />
            零細・中小企業・個人事業主向け
          </div>
          <h1
            id="hero-heading"
            className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            <span className="block">AIで、あなたのビジネスを</span>
            <span className="block text-accent">次のステージへ</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
            AIエージェント構築・業務自動化・チャットボット・コンサルティング。
            <br />
            最先端のAI技術で、あなたのビジネス課題を解決します。
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <Button
              href="#contact"
              variant="cta"
              className="w-full min-w-[200px] sm:w-auto"
            >
              無料相談する
            </Button>
            <Button
              href="#services"
              variant="secondary"
              className="w-full min-w-[200px] sm:w-auto"
            >
              サービスを見る
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
