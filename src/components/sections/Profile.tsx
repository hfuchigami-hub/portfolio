import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/lib/siteConfig";

export function Profile() {
  return (
    <section
      id="profile"
      className="scroll-mt-24 border-b border-border bg-surface/20 py-20 sm:py-24"
      aria-labelledby="profile-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Profile"
            title="プロフィール"
            id="profile-heading"
          />
        </Reveal>
        <Reveal>
          <div className="mx-auto max-w-3xl rounded-xl border border-border bg-surface/60 p-8 shadow-card sm:p-10">
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
              <div
                className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/30 to-accent/5 text-2xl font-bold text-accent ring-1 ring-border"
                aria-hidden
              >
                渕
              </div>
              <div className="text-center sm:text-left">
                <h3 className="text-2xl font-bold text-foreground sm:text-3xl">
                  {profile.name}
                </h3>
                <p className="mt-1 text-sm text-accent">{profile.role}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {profile.bio}
                </p>
              </div>
            </div>
            <blockquote className="mt-8 border-l-2 border-accent pl-4 text-sm italic leading-relaxed text-foreground/90">
              {profile.motto}
            </blockquote>
            <div className="mt-8">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                スキル・技術スタック
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {profile.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg border border-border bg-background/60 px-3 py-1 text-xs font-medium text-foreground"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-8 text-sm leading-relaxed text-muted">
              {profile.belief}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
