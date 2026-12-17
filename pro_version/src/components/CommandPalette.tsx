"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Briefcase,
  Check,
  Code2,
  Copy,
  FolderGit2,
  Mail,
  Search,
  SunMoon,
  User,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { PROFILE } from "@/data/profile";
import { toggleTheme } from "@/lib/theme";

interface CommandItem {
  id: string;
  label: string;
  hint: string;
  icon: "user" | "briefcase" | "code" | "projects" | "mail" | "copy" | "github" | "linkedin" | "theme";
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (next: boolean) => void;
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const commands = useMemo<CommandItem[]>(() => {
    const jump = (selector: string) => {
      document.querySelector(selector)?.scrollIntoView({ behavior: "smooth" });
    };

    return [
      {
        id: "go-hakkimda",
        label: "Hakkımda bölümüne git",
        hint: "Bölüm",
        icon: "user",
        run: () => jump("#hakkimda"),
      },
      {
        id: "go-deneyim",
        label: "Deneyim ve Eğitim'e git",
        hint: "Bölüm",
        icon: "briefcase",
        run: () => jump("#deneyim"),
      },
      {
        id: "go-yetenekler",
        label: "Yetenekler'e git",
        hint: "Bölüm",
        icon: "code",
        run: () => jump("#yetenekler"),
      },
      {
        id: "go-projeler",
        label: "Projeler'e git",
        hint: "Bölüm",
        icon: "projects",
        run: () => jump("#projeler"),
      },
      {
        id: "go-iletisim",
        label: "İletişim'e git",
        hint: "Bölüm",
        icon: "mail",
        run: () => jump("#iletisim"),
      },
      {
        id: "copy-email",
        label: "E-posta adresini kopyala",
        hint: PROFILE.email,
        icon: "copy",
        run: () => {
          void navigator.clipboard?.writeText(PROFILE.email);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1800);
        },
      },
      {
        id: "open-github",
        label: "GitHub profilini aç",
        hint: PROFILE.githubHandle,
        icon: "github",
        run: () => window.open(PROFILE.githubUrl, "_blank", "noopener,noreferrer"),
      },
      {
        id: "open-linkedin",
        label: "LinkedIn profilini aç",
        hint: "Harici bağlantı",
        icon: "linkedin",
        run: () =>
          window.open(PROFILE.linkedinUrl, "_blank", "noopener,noreferrer"),
      },
      {
        id: "toggle-theme",
        label: "Temayı değiştir",
        hint: "Açık / Koyu",
        icon: "theme",
        run: () => {
          toggleTheme();
        },
      },
    ];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("tr-TR");
    if (!q) return commands;
    return commands.filter(
      (cmd) =>
        cmd.label.toLocaleLowerCase("tr-TR").includes(q) ||
        cmd.hint.toLocaleLowerCase("tr-TR").includes(q)
    );
  }, [commands, query]);

  const safeIndex = filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", onGlobalKey);
    return () => window.removeEventListener("keydown", onGlobalKey);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
      return () => window.clearTimeout(timer);
    }
    previousFocusRef.current?.focus?.();
  }, [open]);

  const closePalette = () => {
    setQuery("");
    setActiveIndex(0);
    onOpenChange(false);
  };

  const execute = (item: CommandItem | undefined) => {
    if (!item) return;
    item.run();
    closePalette();
  };

  const renderIcon = (icon: CommandItem["icon"]) => {
    const cls = "h-4 w-4 shrink-0 text-[var(--accent)]";
    switch (icon) {
      case "user":
        return <User className={cls} aria-hidden="true" />;
      case "briefcase":
        return <Briefcase className={cls} aria-hidden="true" />;
      case "code":
        return <Code2 className={cls} aria-hidden="true" />;
      case "projects":
        return <FolderGit2 className={cls} aria-hidden="true" />;
      case "mail":
        return <Mail className={cls} aria-hidden="true" />;
      case "copy":
        return copied ? (
          <Check className={cls} aria-hidden="true" />
        ) : (
          <Copy className={cls} aria-hidden="true" />
        );
      case "github":
        return <GithubIcon className={cls} />;
      case "linkedin":
        return <LinkedinIcon className={cls} />;
      case "theme":
        return <SunMoon className={cls} aria-hidden="true" />;
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center bg-black/60 px-4 pt-[14vh] backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) closePalette();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Komut Paleti"
        className="surface-card w-full max-w-lg overflow-hidden rounded-2xl"
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.preventDefault();
            closePalette();
          } else if (e.key === "ArrowDown" && filtered.length > 0) {
            e.preventDefault();
            setActiveIndex((prev) => Math.min(prev + 1, filtered.length - 1));
          } else if (e.key === "ArrowUp" && filtered.length > 0) {
            e.preventDefault();
            setActiveIndex((prev) => Math.max(prev - 1, 0));
          } else if (e.key === "Enter" && filtered.length > 0) {
            e.preventDefault();
            execute(filtered[safeIndex]);
          }
        }}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Bölüm, tema veya bağlantı ara..."
            aria-label="Komut ara"
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={closePalette}
            className="font-mono-tech rounded border border-[var(--border)] px-2 py-0.5 text-[11px] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            ESC
          </button>
        </div>

        {filtered.length === 0 ? (
          <p className="font-mono-tech px-4 py-8 text-center text-xs text-[var(--text-muted)]">
            Eşleşen komut bulunamadı.
          </p>
        ) : (
          <ul role="listbox" aria-label="Komut listesi" className="max-h-72 overflow-y-auto p-2">
            {filtered.map((cmd, idx) => {
              const isActive = idx === safeIndex;
              return (
                <li key={cmd.id} role="option" aria-selected={isActive}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => execute(cmd)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                      isActive
                        ? "bg-[var(--accent-soft)] text-[var(--text-primary)]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--accent-soft)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {renderIcon(cmd.icon)}
                    <span className="truncate font-medium">{cmd.label}</span>
                    <span className="font-mono-tech ml-auto shrink-0 text-[11px] text-[var(--text-muted)]">
                      {cmd.hint}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
