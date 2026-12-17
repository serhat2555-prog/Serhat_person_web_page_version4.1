"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink, Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { PROFILE } from "@/data/profile";
import { RevealSection } from "@/components/RevealSection";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <RevealSection
      id="iletisim"
      className="surface-card rounded-3xl p-6 sm:p-10"
    >
      <p className="font-mono-tech mb-1 text-xs uppercase tracking-wider text-[var(--accent)]">
        05 / İletişim
      </p>
      <h2 className="font-heading mb-3 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
        İletişime Geçin
      </h2>
      <p className="mb-6 max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
        Zorunlu yaz stajı, yazılım geliştirme veya gömülü sistemler üzerine
        işbirlikleri için e-posta veya bağlantılar üzerinden ulaşabilirsiniz.
      </p>

      <div className="mb-6 flex flex-wrap gap-3">
        <a
          href={`mailto:${PROFILE.email}`}
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-slate-950 transition-opacity hover:opacity-90"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          E-posta Gönder
        </a>
        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-strong)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              E-posta Kopyalandı
            </>
          ) : (
            <>
              <Copy className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              {PROFILE.email}
            </>
          )}
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="surface-subcard group flex items-center gap-3.5 rounded-2xl p-4 transition-colors hover:border-[var(--border-strong)]"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
            <GithubIcon className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <span className="font-mono-tech block text-xs text-[var(--text-muted)]">
              GitHub
            </span>
            <span className="block truncate text-sm font-medium text-[var(--text-primary)]">
              {PROFILE.githubHandle}
            </span>
          </div>
          <ExternalLink
            className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent)]"
            aria-hidden="true"
          />
        </a>

        <a
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="surface-subcard group flex items-center gap-3.5 rounded-2xl p-4 transition-colors hover:border-[var(--border-strong)]"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
            <LinkedinIcon className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <span className="font-mono-tech block text-xs text-[var(--text-muted)]">
              LinkedIn
            </span>
            <span className="block truncate text-sm font-medium text-[var(--text-primary)]">
              {PROFILE.linkedinHandle}
            </span>
          </div>
          <ExternalLink
            className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent)]"
            aria-hidden="true"
          />
        </a>

        <div className="surface-subcard flex items-center gap-3.5 rounded-2xl p-4 sm:col-span-2 lg:col-span-1">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
            <MapPin className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <span className="font-mono-tech block text-xs text-[var(--text-muted)]">
              Konum
            </span>
            <span className="block truncate text-sm font-medium text-[var(--text-primary)]">
              {PROFILE.location}
            </span>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
