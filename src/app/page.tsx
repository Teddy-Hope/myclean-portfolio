import Image from "next/image";
import Link from "next/link";

/* ============================================================
   EDITABLE CONTENT — update these values to personalize your site
   ============================================================ */

const SITE = {
  name: "Tewodros Woretaw",
  tagline: "Cybersecurity & Software Development Student",
  heroDescription:
    "Building secure applications and hunting vulnerabilities — where clean code meets defensive security.",
  profileImage: "/profile.png",
  ctaText: "Explore My Work",
  ctaHref: "#projects",
};

const ABOUT = {
  heading: "About Me",
  paragraphs: [
    "I'm a student passionate about the intersection of software engineering and cybersecurity. I believe every line of code is a potential attack surface — and I write with that mindset from day one.",
    "My focus spans secure coding practices, hands-on vulnerability assessment, and structured incident response. Whether I'm building a full-stack app or running recon with Nmap, I'm driven by understanding how systems work — and how they break.",
  ],
};

const SKILLS = {
  heading: "Skills",
  categories: [
    {
      title: "Software Development",
      icon: "{ }",
      items: ["html,css","javascript","React", "C++", "java", "Python Flask"],
    },
    {
      title: "Cybersecurity",
      icon: "⬡",
      items: ["incident response","Nmap", "Metasploit", "sqlmap", "Network Security"],
    },
  ],
};

const PROJECTS = [
  {
    title: "Secure P2P System",
    description:
      "Peer-to-peer money exchange platform with end-to-end encryption, secure key exchange, and hardened message routing for confidential data transfer.",
    tags: ["P2P", "Encryption", "Cybersecurity"],
    image:
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Campus Complaint Reporter AI",
    description:
      "Full-stack AI application that lets students submit campus complaints, classify issues automatically, and route them to the right departments.",
    tags: ["AI", "Full-Stack", "Next.js"],
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "EthioCyber Checker Bot",
    description:
      "check file malicius or not , check link,scan application before installed, and delivers actionable security reports.",
    tags: ["Bot Automation", "Security Audit", "Python"],
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
  },
];

const PAGE_BACKGROUND =
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80";

const CONTACT = {
  heading: "Contact",
  subtext: "Open to collaborations, internships, and security research opportunities.",
  links: [
    { label: "GitHub", href: "https://github.com/Teddy-Hope/", icon: "github" },
    { label: "LinkedIn", href: "#", icon: "linkedin" },
    { label: "Email", href: "mailto:your.email@example.com", icon: "email" },
  ],
};

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

/* ============================================================ */

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function EmailIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
      />
    </svg>
  );
}

function ContactIcon({ icon, className }: { icon: string; className?: string }) {
  switch (icon) {
    case "github":
      return <GitHubIcon className={className} />;
    case "linkedin":
      return <LinkedInIcon className={className} />;
    case "email":
      return <EmailIcon className={className} />;
    default:
      return null;
  }
}

function SectionHeading({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <div id={id} className="mb-10 scroll-mt-24">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-emerald-400/80">
        {"// "}
        {typeof children === "string" ? children.toLowerCase().replace(/\s/g, "_") : "section"}
      </p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">{children}</h2>
      <div className="mt-3 h-px w-16 bg-gradient-to-r from-emerald-400 to-cyan-400" />
    </div>
  );
}

export default function Home() {
  return (
    <div className="relative min-h-screen bg-slate-900 text-slate-300">
      {/* Subtle high-tech background image */}
      <div
        className="pointer-events-none fixed inset-0 bg-cover bg-center bg-no-repeat opacity-[0.12]"
        style={{ backgroundImage: `url(${PAGE_BACKGROUND})` }}
        aria-hidden="true"
      />
      {/* Matrix grid background */}
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(16,185,129,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(16,185,129,0.5) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div className="pointer-events-none fixed inset-0 bg-gradient-to-b from-emerald-950/20 via-slate-900/40 to-cyan-950/20" />
      <div className="pointer-events-none fixed inset-0 bg-slate-900/70" />

      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-emerald-500/10 bg-slate-900/80 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="#" className="font-mono text-sm font-semibold text-emerald-400">
            <span className="text-cyan-400">&gt;</span> TW
          </Link>
          <ul className="hidden items-center gap-8 sm:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="font-mono text-xs uppercase tracking-widest text-slate-400 transition-colors hover:text-emerald-400"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="relative mx-auto max-w-6xl px-6">
        {/* ── Hero ── */}
        <section className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center py-20 lg:flex-row lg:gap-16">
          <div className="flex-1 text-center lg:text-left">
            <p className="font-mono text-xs uppercase tracking-[0.4em] text-cyan-400/90">
              initializing portfolio...
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {SITE.name}
            </h1>
            <p className="mt-3 font-mono text-lg text-emerald-400">{SITE.tagline}</p>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400">
              {SITE.heroDescription}
            </p>
            <Link
              href={SITE.ctaHref}
              className="mt-8 inline-flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-8 py-3 font-mono text-sm font-semibold uppercase tracking-wider text-emerald-400 transition-all hover:border-emerald-400 hover:bg-emerald-500/20 hover:shadow-[0_0_24px_rgba(16,185,129,0.25)]"
            >
              {SITE.ctaText}
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="relative mt-12 lg:mt-0">
            <div className="absolute -inset-4 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 blur-xl" />
            <div className="relative overflow-hidden rounded-2xl border border-emerald-500/30 bg-slate-800/50 p-1 shadow-[0_0_40px_rgba(6,182,212,0.1)]">
              <Image
                src={SITE.profileImage}
                alt={`${SITE.name} profile photo`}
                width={320}
                height={320}
                className="rounded-xl object-cover"
                priority
              />
            </div>
            <div className="absolute -bottom-3 -right-3 rounded-md border border-cyan-500/30 bg-slate-800 px-3 py-1 font-mono text-[10px] text-cyan-400">
              status: online
            </div>
          </div>
        </section>

        {/* ── About ── */}
        <section className="py-24">
          <SectionHeading id="about">{ABOUT.heading}</SectionHeading>
          <div className="rounded-2xl border border-slate-700/50 bg-slate-800/30 p-8 backdrop-blur-sm sm:p-10">
            <div className="grid gap-6 lg:grid-cols-2">
              {ABOUT.paragraphs.map((paragraph, i) => (
                <p key={i} className="leading-relaxed text-slate-400">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {["Secure Coding", "Vulnerability Assessment", "Incident Response"].map((pill) => (
                <span
                  key={pill}
                  className="rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-1.5 font-mono text-xs text-emerald-400"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── Skills ── */}
        <section className="py-24">
          <SectionHeading id="skills">{SKILLS.heading}</SectionHeading>
          <div className="grid gap-6 md:grid-cols-2">
            {SKILLS.categories.map((category) => (
              <div
                key={category.title}
                className="group rounded-2xl border border-slate-700/50 bg-slate-800/30 p-8 transition-colors hover:border-emerald-500/30"
              >
                <div className="mb-6 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 font-mono text-cyan-400">
                    {category.icon}
                  </span>
                  <h3 className="text-lg font-semibold text-white">{category.title}</h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-slate-600/50 bg-slate-900/60 px-3 py-1.5 font-mono text-sm text-slate-300 transition-colors group-hover:border-emerald-500/20 group-hover:text-emerald-300"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ── Projects ── */}
        <section className="py-24">
          <SectionHeading id="projects">Projects</SectionHeading>
          <div className="grid gap-8 lg:grid-cols-3">
            {PROJECTS.map((project, index) => (
              <article
                key={project.title}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-700/50 bg-slate-800/30 transition-all hover:border-emerald-500/30 hover:shadow-[0_0_30px_rgba(16,185,129,0.08)]"
              >
                <div className="relative aspect-video overflow-hidden bg-slate-800">
                  <Image
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                  <span className="absolute left-4 top-4 rounded-md border border-emerald-500/30 bg-slate-900/80 px-2 py-0.5 font-mono text-[10px] text-emerald-400">
                    proj_{String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-cyan-500/20 bg-cyan-500/5 px-2 py-0.5 font-mono text-[11px] text-cyan-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ── Contact ── */}
        <section className="py-24 pb-32">
          <SectionHeading id="contact">{CONTACT.heading}</SectionHeading>
          <div className="rounded-2xl border border-slate-700/50 bg-slate-800/30 p-8 text-center sm:p-12">
            <p className="mx-auto max-w-lg text-slate-400">{CONTACT.subtext}</p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              {CONTACT.links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="group inline-flex items-center gap-3 rounded-xl border border-slate-600/50 bg-slate-900/50 px-6 py-4 transition-all hover:border-emerald-500/40 hover:shadow-[0_0_20px_rgba(16,185,129,0.1)]"
                >
                  <ContactIcon
                    icon={link.icon}
                    className="h-5 w-5 text-slate-400 transition-colors group-hover:text-emerald-400"
                  />
                  <span className="font-mono text-sm text-slate-300 group-hover:text-white">
                    {link.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative border-t border-emerald-500/10 py-6 text-center">
        <p className="font-mono text-xs text-slate-500">
          <span className="text-emerald-500/60">&copy;</span> {new Date().getFullYear()}{" "}
          {SITE.name}
          <span className="mx-2 text-slate-700">|</span>
          <span className="text-cyan-500/60">built with Next.js &amp; Tailwind</span>
        </p>
      </footer>
    </div>
  );
}
