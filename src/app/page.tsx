import Image from "next/image";
import { preload } from "react-dom";
import {
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  CodeXml,
  FileText,
  Fingerprint,
  Globe,
  GraduationCap,
  Mail,
  NotebookPen,
  Quote,
} from "lucide-react";

import { JapanGallery } from "@/components/japan-gallery";
import { HeroArt, InkBackdrop, MottoLine, MottoScroll } from "@/components/sangetsuki";
import { SiteHeader } from "@/components/site-header";
import { blogPosts } from "@/data/blog";
import {
  experience,
  getPublications,
  intro,
  interests,
  news,
  phdOpportunities,
  profile,
  profileLinks,
  projects,
} from "@/data/site";

function SectionHeading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="section-heading">
      <p className="section-kicker">{kicker}</p>
      <h2 className="section-title">{title}</h2>
    </div>
  );
}

function LinkIcon({ name }: { name: string }) {
  const icons = {
    mail: Mail,
    file: FileText,
    github: CodeXml,
    scholar: GraduationCap,
    openreview: BookOpen,
    orcid: Fingerprint,
  };

  if (name === "x") return <span className="link-letter" aria-hidden="true">X</span>;
  if (name === "linkedin") return <span className="link-letter" aria-hidden="true">in</span>;

  const Icon = icons[name as keyof typeof icons] ?? FileText;
  return <Icon size={17} strokeWidth={1.6} aria-hidden="true" />;
}

function getVenueTone(label: string) {
  const normalized = label.toLowerCase();
  for (const venue of ["iclr", "icml", "cvpr", "acl", "kdd", "arxiv"]) {
    if (normalized.includes(venue)) return venue;
  }
  return "default";
}

function AuthorList({ authors }: { authors: string }) {
  const parts = authors.split(profile.name);
  return parts.map((part, index) => (
    <span key={`${part}-${index}`}>
      {part}
      {index < parts.length - 1 ? <strong>{profile.name}</strong> : null}
    </span>
  ));
}

export default function Home() {
  const publications = getPublications();
  const activeLinks = profileLinks.filter((item) => item.active && item.href);
  const contactLinks = activeLinks.filter((item) => ["mail", "file"].includes(item.icon));
  const socialLinks = activeLinks.filter((item) => !["mail", "file"].includes(item.icon));
  const email = contactLinks.find((item) => item.icon === "mail");
  const latestPost = blogPosts[0];
  preload("/fonts/sangetsu-mincho-800.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });

  return (
    <div className="site-page">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <SiteHeader onHome />

      <InkBackdrop />

      <main id="main-content" className="home-main">
        <section id="top" className="hero" aria-label="Profile">
          <HeroArt />
          <div className="hero-inner">
            <div className="hero-profile">
              <div className="portrait-shell">
                <Image
                  src="/avatar-main.jpg"
                  alt={`Portrait of ${profile.name}`}
                  fill
                  priority
                  sizes="(max-width: 899px) 112px, 196px"
                  className="object-cover object-center"
                />
              </div>
              <div className="profile-block">
                <h1 className="profile-name">{profile.name}</h1>
                <p className="profile-role">{profile.role}</p>
                <p className="profile-affiliation">{profile.affiliation}</p>
                <p className="profile-line">{profile.line}</p>
              </div>
              <div className="hero-links">
                <div className="contact-links">
                  {contactLinks.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      className={`contact-link ${item.icon === "file" ? "contact-link--cv" : ""}`}
                      target={item.icon === "file" ? "_blank" : undefined}
                      rel={item.icon === "file" ? "noreferrer" : undefined}
                      title={item.icon === "file" ? "Open curriculum vitae (PDF)" : undefined}
                    >
                      <LinkIcon name={item.icon} />
                      <span>{item.label}</span>
                      {item.icon === "file" ? <ArrowUpRight size={14} aria-hidden="true" /> : null}
                    </a>
                  ))}
                </div>
                {profile.cvNote || profile.cvNoteZh ? (
                  <p className="cv-note">
                    {profile.cvNote ? <span>{profile.cvNote}</span> : null}
                    {profile.cvNoteZh ? <span lang="zh">{profile.cvNoteZh}</span> : null}
                  </p>
                ) : null}
                <ul className="social-links" aria-label="Profiles">
                  {socialLinks.map((item) => (
                    <li key={item.label}>
                      <a href={item.href} className="icon-link" target="_blank" rel="noreferrer">
                        <span className="icon-shell"><LinkIcon name={item.icon} /></span>
                        <span>{item.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <MottoScroll />
          </div>
        </section>

        <div className="site-shell home-shell">
          <div className="content-column">
            <section id="about" className="content-section">
              <div className="phd-notice" aria-labelledby="phd-heading">
                <p id="phd-heading" className="phd-heading">Fall 2027 · PhD Opportunities</p>
                <p>{phdOpportunities}</p>
                {email ? (
                  <a href={email.href} className="phd-contact">
                    <Mail size={15} aria-hidden="true" /> Get in touch <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                ) : null}
              </div>
              {latestPost ? (
                <a href={`/blog/${latestPost.slug}/`} className="blog-feature">
                  <span className="blog-feature-icon"><NotebookPen size={20} strokeWidth={1.6} aria-hidden="true" /></span>
                  <span className="blog-feature-body">
                    <span className="blog-feature-kicker">Blog · A simple note on VLA interpretability</span>
                    <span className="blog-feature-title">{latestPost.title.en}</span>
                    <span className="blog-feature-meta">{latestPost.date} · {latestPost.readingTime.en} · English / 中文</span>
                  </span>
                  <span className="blog-feature-cta">Read <ArrowUpRight size={14} aria-hidden="true" /></span>
                </a>
              ) : null}
              <SectionHeading kicker="About" title="Research Profile" />
              <p className="intro-copy">{intro}</p>
              <ul className="interest-list" aria-label="Research interests">
                {interests.map((item) => <li key={item} className="interest-item">{item}</li>)}
              </ul>
            </section>

            <section id="news" className="content-section">
              <SectionHeading kicker="News" title="Recent Updates" />
              <div className="list-block">
                {news.map((item) => (
                  <article key={`${item.date}-${item.text}`} className="list-row">
                    <p className="list-date">{item.date}</p>
                    <p className="list-text">{item.text}</p>
                  </article>
                ))}
              </div>
            </section>

            <section id="projects" className="content-section">
              <SectionHeading kicker="Open Source" title="Projects" />
              {projects.map((project) => (
                <article key={project.title} className="project">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    width={1200}
                    height={630}
                    className="project-image"
                  />
                  <div className="project-body">
                    <h3 className="project-title">{project.title}</h3>
                    <p className="list-text">{project.description}</p>
                    <div className="project-links">
                      <a href={project.website} className="project-link project-link--primary" target="_blank" rel="noreferrer">
                        <Globe size={15} aria-hidden="true" /> Project Website <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                      <a href={project.github} className="project-link" target="_blank" rel="noreferrer">
                        <CodeXml size={16} aria-hidden="true" /> GitHub <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </section>

            <section id="publications" className="content-section">
              <SectionHeading kicker="Research" title="Publications & Manuscripts" />
              <div className="publication-stack">
                {publications.map((item) => {
                  const venue = item.meta || (item.links.some((link) => link.label.toLowerCase().includes("arxiv")) ? "arXiv" : "");
                  return (
                    <article key={item.title} className="publication-card">
                      <div className="publication-cover">
                        {item.image ? (
                          <Image
                            src={item.image}
                            alt={`${item.title} overview`}
                            fill
                            sizes="(max-width: 599px) 160px, 144px"
                            className={item.imageFit === "contain" ? "object-contain p-2" : "object-cover object-center"}
                          />
                        ) : (
                          <div className="publication-fallback"><span className="publication-wordmark">{item.imageLabel}</span></div>
                        )}
                      </div>
                      <div className="publication-body">
                        <h3 className="publication-title">{item.title}</h3>
                        {item.authors ? <p className="publication-authors"><AuthorList authors={item.authors} /></p> : null}
                        {item.note ? <p className="publication-note">{item.note}</p> : null}
                        <div className="publication-links">
                          {venue ? <span className={`publication-venue publication-venue--${getVenueTone(venue)}`}>{venue}</span> : null}
                          {item.links.map((link) => (
                            <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="publication-link">
                              {link.label}<ArrowUpRight size={12} aria-hidden="true" />
                            </a>
                          ))}
                          {item.citation && (
                            <a className="publication-citation" href={item.citation.href} target="_blank" rel="noreferrer">
                              <Quote size={13} fill="currentColor" aria-hidden="true" />
                              <span>{item.citation.label}</span>
                              <ArrowUpRight size={13} aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            <section id="experience" className="content-section">
              <SectionHeading kicker="Background" title="Experience & Education" />
              <div className="list-block">
                {experience.map((item) => (
                  <article key={`${item.date}-${item.title}`} className="list-row experience-row">
                    <p className="list-date">{item.date}</p>
                    <div>
                      <h3 className="experience-title">{item.title}</h3>
                      <p className="list-text">{item.text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
            <JapanGallery />
          </div>
          <footer className="site-footer site-footer--motto">
            <MottoLine />
            <a href="#top" className="back-to-top" title="Back to top" aria-label="Back to top"><ArrowUp size={18} aria-hidden="true" /></a>
          </footer>
        </div>
      </main>
    </div>
  );
}
