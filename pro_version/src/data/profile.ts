export type ProjectCategory = "Tümü" | "Web" | "Oyun";

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  highlights: string[];
}

export interface EducationItem {
  institution: string;
  program: string;
  period: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "Tümü">;
  problem: string;
  solution: string;
  technologies: string[];
  result: string;
  note?: string;
}

export const PROFILE = {
  name: "Serhat Yiğit",
  initials: "SY.",
  title: "Bilgisayar Mühendisi Adayı",
  subtitle: "Ondokuz Mayıs Üniversitesi · Bilgisayar Mühendisliği (3. Sınıf)",
  location: "Samsun, Türkiye",
  email: "serhatyigit727@gmail.com",
  githubUrl: "https://github.com/serhat2555-prog",
  githubHandle: "@serhat2555-prog",
  linkedinUrl: "https://www.linkedin.com/in/serhat-yi%C4%9Fit-55ab20338",
  linkedinHandle: "/in/serhat-yiğit-55ab20338",
  focusAreas: [
    "Web Geliştirme (React, JavaScript)",
    "Gömülü Sistemler (TEKNOFEST İDA)",
    "Sistem & Donanım Altyapısı",
  ],
  summary:
    "Ondokuz Mayıs Üniversitesi Bilgisayar Mühendisliği 3. sınıf öğrencisiyim. Web geliştirme (React, JavaScript), gömülü sistemler ve teknik altyapı alanlarında pratik tecrübeye sahibim. TEKNOFEST İDA yazılım ekibindeki ve üniversite bünyesindeki donanım/teknik servis görevlerim sayesinde hem teorik hem uygulamalı uzmanlık kazandım. Zorunlu yaz stajım kapsamında kurumunuza değer katmayı hedefliyorum.",
  education: {
    institution: "Ondokuz Mayıs Üniversitesi",
    program: "Bilgisayar Mühendisliği Lisans Programı (3. Sınıf Öğrencisi)",
    period: "2022 - Halen",
  } satisfies EducationItem,
  language: {
    name: "İngilizce",
    level: "B1 (Devam Ediyor)",
    detail: "A1 & A2 Eğitimleri Tamamlandı",
  },
  experiences: [
    {
      role: "Gömülü Yazılım Birimi Üyesi",
      organization: "19 Tech TEKNOFEST Takımı (İnsansız Deniz Aracı - İDA)",
      period: "Devam Ediyor",
      highlights: [
        "Otonom İDA projesinde mikrodenetleyici programlama ve sensör veri işleme süreçleri.",
        "Gömülü sistemler yazılım mimarisi ve takım içi teknik koordinasyon.",
      ],
    },
    {
      role: "Teknik Servis & Sistem Laboratuvar Sorumlusu",
      organization: "Ondokuz Mayıs Üniversitesi",
      period: "2 Dönem",
      highlights: [
        "Sunucu (Server) bakımı, anakart seviyesinde fiziki müdahaleler ve donanım tamiri.",
        "Bilgisayar laboratuvarlarının sıfırdan kurulumu, Linux/Windows imaj yönetimi ve ağ yapılandırmaları.",
        "Projeksiyon ve çevre birimlerinin arıza tespiti ve bakımı.",
      ],
    },
    {
      role: "Bilişim ve Teknoloji Eğitmeni",
      organization: "Mahallebaşı Gençlik Merkezi",
      period: "Saha Deneyimi",
      highlights: [
        "Öğrencilere temel bilgisayar mimarisi, Windows kullanımı ve Microsoft Office programları üzerine uygulamalı eğitimler verilmesi.",
      ],
    },
  ] satisfies ExperienceItem[],
  technicalSkills: [
    {
      title: "Web & Arayüz",
      items: ["React", "JavaScript", "Bootstrap", "HTML5/CSS3"],
    },
    {
      title: "Gömülü & Programlama Dilleri",
      items: ["Gömülü Sistemler", "C / C++", "Python", "Ruby"],
    },
    {
      title: "Sistem, Altyapı & Oyun",
      items: ["Linux / Windows", "Sunucu & Donanım", "Godot Engine"],
    },
  ] satisfies SkillGroup[],
  coreCompetencies: [
    "Problem Çözme & Analiz",
    "Takım Çalışması & İletişim",
    "Donanım Arıza Tespiti",
    "Teknik Eğitmenlik",
  ],
  projects: [
    {
      id: "semt-kutuphanesi-web-portali",
      title: "Semt Kütüphanesi Web Portalı",
      category: "Web",
      problem:
        "Mahallebaşı Semt Kütüphanesi için kaynak ve duyuru takibinin tek noktadan, farklı cihazlarda kolayca yapılabilmesi.",
      solution:
        "React, JavaScript ve Bootstrap kullanılarak kaynak ve duyuru takibini kolaylaştıran duyarlı (responsive) web platformu tasarlandı.",
      technologies: ["React", "JavaScript", "Bootstrap"],
      result:
        "Mahallebaşı Semt Kütüphanesi için duyarlı web platformu tasarımı geliştirildi.",
      note: "Kaynak kod / canlı bağlantı CV'de belirtilmedi (DOLDURULACAK).",
    },
    {
      id: "2d-arcade-oyun-projesi",
      title: "2D Arcade Oyun Projesi",
      category: "Oyun",
      problem:
        "Gerçek zamanlı çarpışma, yerçekimi fiziği ve skor takibini içeren Flappy Bird tarzı 2D arcade oyun mekaniğinin geliştirilmesi.",
      solution:
        "Godot Engine ve GDScript ile fizik motoru entegrasyonu ve skor mekanizmaları tasarlanıp uygulandı.",
      technologies: ["Godot Engine", "GDScript"],
      result:
        "Fizik motoru entegrasyonu ve skor mekanizmalarına sahip 2D oyun tasarımı oluşturuldu.",
      note: "Kaynak kod / oynanabilir bağlantı CV'de belirtilmedi (DOLDURULACAK).",
    },
  ] satisfies ProjectItem[],
} as const;

export const NAV_ITEMS = [
  { href: "#hakkimda", label: "Hakkımda" },
  { href: "#deneyim", label: "Deneyim" },
  { href: "#yetenekler", label: "Yetenekler" },
  { href: "#projeler", label: "Projeler" },
  { href: "#iletisim", label: "İletişim" },
] as const;
