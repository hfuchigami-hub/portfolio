export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background py-10">
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
        <p className="text-base font-bold tracking-tight text-foreground sm:text-lg">
          H.Fuchigami{" "}
          <span className="text-accent">AIWorks</span>
          <span className="text-accent">.</span>
        </p>
        <p className="mx-auto mt-3 max-w-2xl text-xs leading-relaxed text-muted">
          掲載の事例・お客さまの声の一部はイメージです。効果は業務内容・データ品質により異なります。
        </p>
        <p className="mt-6 text-xs text-muted">
          © {new Date().getFullYear()} H.Fuchigami AIWorks. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
