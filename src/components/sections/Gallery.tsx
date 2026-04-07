import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { galleryItems } from "@/lib/siteConfig";

export function Gallery() {
  return (
    <section
      id="gallery"
      className="scroll-mt-24 border-b border-border bg-surface/20 py-20 sm:py-24"
      aria-labelledby="gallery-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Works"
            title="制作実績（デモ）"
            id="gallery-heading"
            description="構成イメージのサムネイルです。詳細はお問い合わせください。"
          />
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2">
          {galleryItems.map((item) => (
            <Reveal key={item.title}>
              <article className="group overflow-hidden rounded-xl border border-border bg-surface/60 shadow-card transition hover:border-accent/30">
                <div className="relative aspect-[16/10] overflow-hidden bg-background">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    unoptimized
                    className="object-cover transition duration-300 group-hover:scale-[1.02]"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-foreground sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{item.subtitle}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
