"use client";

import { useMemo, useState } from "react";
import { FolderGit2, Gamepad2, Globe } from "lucide-react";
import { PROFILE, type ProjectCategory } from "@/data/profile";
import { RevealSection } from "@/components/RevealSection";

const CATEGORIES: ProjectCategory[] = ["Tümü", "Web", "Oyun"];

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("Tümü");
  const [selectedTech, setSelectedTech] = useState<string | null>(null);

  const allTechnologies = useMemo(() => {
    const seen = new Set<string>();
    for (const project of PROFILE.projects) {
      for (const tech of project.technologies) {
        seen.add(tech);
      }
    }
    return Array.from(seen);
  }, []);

  const filteredProjects = useMemo(() => {
    return PROFILE.projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "Tümü" || project.category === selectedCategory;
      const matchesTech =
        !selectedTech || project.technologies.includes(selectedTech);
      return matchesCategory && matchesTech;
    });
  }, [selectedCategory, selectedTech]);

  return (
    <RevealSection
      id="projeler"
      className="surface-card rounded-3xl p-6 sm:p-10"
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono-tech mb-1 text-xs uppercase tracking-wider text-[var(--accent)]">
            04 / Projeler
          </p>
          <h2 className="font-heading text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            Seçili Projeler
          </h2>
        </div>
        <span className="font-mono-tech rounded-full border border-[var(--border)] bg-[var(--surface-strong)] px-3 py-1 text-xs text-[var(--text-secondary)]">
          {filteredProjects.length} / {PROFILE.projects.length} proje
        </span>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-col gap-3">
        <div
          role="group"
          aria-label="Kategori filtresi"
          className="flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setSelectedCategory(category);
                  setSelectedTech(null);
                }}
                className={`rounded-xl border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]"
                    : "border-[var(--border)] bg-[var(--surface-strong)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div
          role="group"
          aria-label="Teknoloji filtresi"
          className="flex flex-wrap items-center gap-1.5"
        >
          <span className="font-mono-tech mr-1 text-xs text-[var(--text-muted)]">
            Teknoloji:
          </span>
          {allTechnologies.map((tech) => {
            const active = selectedTech === tech;
            return (
              <button
                key={tech}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  setSelectedTech((prev) => (prev === tech ? null : tech))
                }
                className={`font-mono-tech rounded-lg border px-2.5 py-1 text-xs transition-colors ${
                  active
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-strong)]"
                    : "border-[var(--border)] bg-transparent text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                {tech}
              </button>
            );
          })}
          {(selectedCategory !== "Tümü" || selectedTech) && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("Tümü");
                setSelectedTech(null);
              }}
              className="font-mono-tech ml-1 text-xs text-[var(--accent)] underline-offset-4 hover:underline"
            >
              Sıfırla
            </button>
          )}
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="surface-subcard rounded-2xl p-6 text-center">
          <p className="text-sm text-[var(--text-secondary)]">
            Seçili kategori ve teknoloji kombinasyonuna uyan proje bulunamadı.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="surface-subcard flex flex-col justify-between rounded-2xl p-5 sm:p-6"
            >
              <div>
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                    {project.category === "Web" ? (
                      <Globe className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <Gamepad2 className="h-5 w-5" aria-hidden="true" />
                    )}
                  </div>
                  <span className="font-mono-tech rounded-full border border-[var(--border)] px-2.5 py-0.5 text-xs text-[var(--text-secondary)]">
                    {project.category}
                  </span>
                </div>

                <h3 className="font-heading mb-4 text-xl font-bold text-[var(--text-primary)]">
                  {project.title}
                </h3>

                <dl className="space-y-3 text-sm">
                  <div>
                    <dt className="font-mono-tech text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
                      Problem
                    </dt>
                    <dd className="mt-0.5 text-[var(--text-secondary)]">
                      {project.problem}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono-tech text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
                      Çözüm
                    </dt>
                    <dd className="mt-0.5 text-[var(--text-secondary)]">
                      {project.solution}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono-tech text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
                      Sonuç
                    </dt>
                    <dd className="mt-0.5 text-[var(--text-secondary)]">
                      {project.result}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-5 border-t border-[var(--border)] pt-4">
                <div className="mb-2 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-2 py-0.5 text-xs text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                {project.note && (
                  <p className="font-mono-tech flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                    <FolderGit2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{project.note}</span>
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </RevealSection>
  );
}
