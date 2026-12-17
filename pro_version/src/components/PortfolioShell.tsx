"use client";

import { useState } from "react";
import {
  Briefcase,
  Cpu,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { PROFILE } from "@/data/profile";
import { CommandPalette } from "@/components/CommandPalette";
import { ContactSection } from "@/components/ContactSection";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { RevealSection } from "@/components/RevealSection";

export function PortfolioShell() {
  const [paletteOpen, setPaletteOpen] = useState(false);

  return (
    <div id="ust" className="relative min-h-screen">
      <Navbar onOpenPalette={() => setPaletteOpen(true)} />
      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />

      <main
        id="icerik"
        className="mx-auto flex max-w-5xl flex-col gap-10 px-4 pt-24 pb-16 sm:gap-12 sm:px-6 sm:pt-28"
      >
        {/* Hero */}
        <section className="surface-card relative overflow-hidden rounded-3xl px-5 py-10 sm:px-10 sm:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 h-56 w-56 rounded-full bg-[var(--accent-soft)] blur-3xl"
          />

          <div className="relative max-w-3xl">
            <div className="font-mono-tech mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-strong)] px-3.5 py-1.5 text-xs text-[var(--accent)]">
              <Cpu className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{PROFILE.title}</span>
              <span className="text-[var(--text-muted)]">·</span>
              <span className="inline-flex items-center gap-1 text-[var(--text-secondary)]">
                <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                {PROFILE.location}
              </span>
            </div>

            <h1 className="font-heading text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-6xl">
              {PROFILE.name}
            </h1>

            <p className="mt-3 text-base font-medium text-[var(--text-secondary)] sm:text-xl">
              {PROFILE.subtitle}
            </p>

            <ul className="mt-5 flex flex-wrap gap-2">
              {PROFILE.focusAreas.map((area) => (
                <li
                  key={area}
                  className="font-mono-tech rounded-lg border border-[var(--border)] bg-[var(--surface-strong)] px-2.5 py-1 text-xs text-[var(--text-secondary)]"
                >
                  {area}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-slate-950 transition-opacity hover:opacity-90"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                İletişime Geç
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-strong)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
              >
                <GithubIcon className="h-4 w-4 text-[var(--accent)]" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-strong)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
              >
                <LinkedinIcon className="h-4 w-4 text-[var(--accent)]" />
                LinkedIn
              </a>
            </div>
          </div>
        </section>

        {/* Hakkımda */}
        <RevealSection
          id="hakkimda"
          className="surface-card rounded-3xl p-6 sm:p-10"
        >
          <p className="font-mono-tech mb-1 text-xs uppercase tracking-wider text-[var(--accent)]">
            01 / Profil Özeti
          </p>
          <h2 className="font-heading mb-4 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            Hakkımda
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {PROFILE.summary}
          </p>
        </RevealSection>

        {/* Deneyim ve Eğitim */}
        <RevealSection
          id="deneyim"
          className="surface-card rounded-3xl p-6 sm:p-10"
        >
          <p className="font-mono-tech mb-1 text-xs uppercase tracking-wider text-[var(--accent)]">
            02 / Geçmiş
          </p>
          <h2 className="font-heading mb-6 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            Deneyim ve Eğitim
          </h2>

          <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
            <div>
              <h3 className="font-mono-tech mb-4 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
                <Briefcase className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                Deneyim ve Faaliyetler
              </h3>

              <div className="space-y-4 border-l-2 border-[var(--border)] pl-5">
                {PROFILE.experiences.map((exp) => (
                  <article
                    key={`${exp.role}-${exp.organization}`}
                    className="surface-subcard relative rounded-2xl p-5"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute top-6 -left-[27px] h-3 w-3 rounded-full border-2 border-[var(--accent)] bg-[var(--bg)]"
                    />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-heading text-base font-bold text-[var(--text-primary)] sm:text-lg">
                        {exp.role}
                      </h4>
                      <span className="font-mono-tech rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-xs text-[var(--accent)]">
                        {exp.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                      {exp.organization}
                    </p>
                    <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm text-[var(--text-secondary)]">
                      {exp.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="font-mono-tech mb-4 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
                  <GraduationCap className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  Eğitim
                </h3>
                <div className="surface-subcard rounded-2xl p-5">
                  <span className="font-mono-tech inline-block rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-xs text-[var(--accent)]">
                    {PROFILE.education.period}
                  </span>
                  <h4 className="font-heading mt-3 text-base font-bold text-[var(--text-primary)]">
                    {PROFILE.education.institution}
                  </h4>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {PROFILE.education.program}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="font-mono-tech mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
                  <Languages className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  Yabancı Dil
                </h3>
                <div className="surface-subcard rounded-2xl p-5">
                  <p className="font-heading text-base font-bold text-[var(--text-primary)]">
                    {PROFILE.language.name} — {PROFILE.language.level}
                  </p>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {PROFILE.language.detail}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </RevealSection>

        {/* Yetenekler */}
        <RevealSection
          id="yetenekler"
          className="surface-card rounded-3xl p-6 sm:p-10"
        >
          <p className="font-mono-tech mb-1 text-xs uppercase tracking-wider text-[var(--accent)]">
            03 / Yetkinlikler
          </p>
          <h2 className="font-heading mb-6 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            Yetenekler
          </h2>

          <div className="grid gap-4 md:grid-cols-3">
            {PROFILE.technicalSkills.map((group) => (
              <div
                key={group.title}
                className="surface-subcard rounded-2xl p-5"
              >
                <h3 className="font-mono-tech mb-3 text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono-tech rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs text-[var(--text-primary)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="surface-subcard mt-4 rounded-2xl p-5">
            <h3 className="font-mono-tech mb-3 text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
              Mühendislik ve Saha Yetkinlikleri
            </h3>
            <ul className="grid gap-2 text-sm text-[var(--text-secondary)] sm:grid-cols-2">
              {PROFILE.coreCompetencies.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </RevealSection>

        {/* Projeler */}
        <ProjectsSection />

        {/* İletişim */}
        <ContactSection />
      </main>

      <footer className="border-t border-[var(--border)] px-4 py-8 text-center">
        <p className="font-mono-tech text-xs text-[var(--text-muted)]">
          © 2026 {PROFILE.name} · {PROFILE.location}
        </p>
      </footer>
    </div>
  );
}
