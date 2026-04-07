"use client";

import { site } from "@/lib/siteConfig";
import { type FormEvent, useCallback, useState } from "react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = useCallback(
    (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const lines = [
        `お名前: ${name}`,
        `メール: ${email}`,
        company ? `会社名: ${company}` : null,
        "",
        "【お問い合わせ内容】",
        message,
      ].filter(Boolean);
      const body = encodeURIComponent(lines.join("\n"));
      const subject = encodeURIComponent(
        `【Webフォーム】お問い合わせ（${name || "無記名"}様）`,
      );
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    },
    [name, email, company, message],
  );

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-xl border border-border bg-surface/60 p-6 sm:p-8"
      noValidate
    >
      <div>
        <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-foreground">
          お名前 <span className="text-accent">*</span>
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
          placeholder="山田 太郎"
        />
      </div>
      <div>
        <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-foreground">
          メールアドレス <span className="text-accent">*</span>
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
          placeholder="you@example.com"
        />
      </div>
      <div>
        <label htmlFor="contact-company" className="mb-1.5 block text-sm font-medium text-foreground">
          会社名・屋号（任意）
        </label>
        <input
          id="contact-company"
          name="company"
          type="text"
          autoComplete="organization"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
        />
      </div>
      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-foreground">
          お問い合わせ内容 <span className="text-accent">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full resize-y rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
          placeholder="ご相談内容をご記入ください"
        />
      </div>
      <p className="text-xs text-muted">
        送信ボタンを押すと、お使いのメールアプリが開きます。
        本番運用では Server Actions や Resend 等への差し替えも可能です。
      </p>
      <button
        type="submit"
        className="w-full rounded-xl bg-accent py-3 text-sm font-semibold text-background shadow-lg shadow-cyan-500/15 transition hover:bg-accent/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-auto sm:px-8"
      >
        メールで送信する
      </button>
    </form>
  );
}
