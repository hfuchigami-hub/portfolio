import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/lib/siteConfig";
import { ContactForm } from "@/components/sections/ContactForm";
import { Linkedin, Mail } from "lucide-react";

export function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 py-20 sm:py-24"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="お問い合わせ"
            id="contact-heading"
            description="ご相談・お見積りは無料です。お気軽にご連絡ください。"
          />
        </Reveal>
        <div className="mx-auto grid max-w-4xl gap-10 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="space-y-6 rounded-xl border border-border bg-surface/40 p-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                  メール
                </p>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden />
                  {site.email}
                </a>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                  SNS
                </p>
                <ul className="mt-3 flex flex-wrap gap-3">
                  <li>
                    <a
                      href={site.social.x}
                      className="inline-flex items-center gap-2 rounded-lg border border-border bg-background/50 px-3 py-2 text-sm text-foreground transition hover:border-accent/40"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      X（Twitter）
                    </a>
                  </li>
                  <li>
                    <a
                      href={site.social.linkedin}
                      className="inline-flex items-center gap-2 rounded-lg border border-border bg-background/50 px-3 py-2 text-sm text-foreground transition hover:border-accent/40"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Linkedin className="h-4 w-4" aria-hidden />
                      LinkedIn
                    </a>
                  </li>
                </ul>
                <p className="mt-2 text-xs text-muted">
                  ※ SNSのURLは{" "}
                  <code className="rounded bg-background px-1 py-0.5 text-[10px]">
                    siteConfig
                  </code>{" "}
                  から差し替えてください。
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-3">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
