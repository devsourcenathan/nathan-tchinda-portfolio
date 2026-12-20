import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowDown, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Bot, Check, Cloud, Code2,
  Compass, Copy, Download, Eye, Globe2, Layers3, LayoutTemplate, Mail, MessageCircle, Server,
  Smartphone, Workflow
} from "lucide-react";
import { profile, projects, services, skills, type Language } from "../data";
import type { Translation } from "../translations";
import { projectPath } from "../router";
import { buildMailtoUrl, sendContactMessage, type ContactPayload } from "../lib/contact";

const PROJECTS_PER_PAGE = 3;

const icons = {
  code: Code2,
  layers: Layers3,
  bot: Bot,
  workflow: Workflow,
  smartphone: Smartphone,
  cloud: Cloud,
  layout: LayoutTemplate,
  server: Server,
  compass: Compass
};

interface HomePageProps {
  language: Language;
  t: Translation;
}

export function HomePage({ language, t }: HomePageProps) {
  const [formState, setFormState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [formError, setFormError] = useState(false);
  const [mailtoHref, setMailtoHref] = useState("");
  const [copied, setCopied] = useState<"email" | "phone" | null>(null);
  const [page, setPage] = useState(1);
  const projectListRef = useRef<HTMLDivElement>(null);

  const totalPages = Math.ceil(projects.length / PROJECTS_PER_PAGE);
  const pageStart = (page - 1) * PROJECTS_PER_PAGE;
  const pageEnd = pageStart + PROJECTS_PER_PAGE;
  const shownCount = Math.min(PROJECTS_PER_PAGE, projects.length - pageStart);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(null), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  function changePage(next: number) {
    if (next < 1 || next > totalPages || next === page) return;
    setPage(next);
    window.requestAnimationFrame(() => {
      const list = projectListRef.current;
      if (!list) return;
      const top = list.getBoundingClientRect().top + window.scrollY - 100;
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  async function copyValue(field: "email" | "phone", value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(field);
    } catch {
      // clipboard may be blocked by the browser
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(false);
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload: ContactPayload = {
      name: String(data.get("name") || "").trim(),
      email: String(data.get("email") || "").trim(),
      subject: String(data.get("subject") || "").trim(),
      message: String(data.get("message") || "").trim(),
      website: String(data.get("website") || "").trim()
    };

    if (!payload.name || !payload.subject || !payload.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      setFormError(true);
      return;
    }

    setMailtoHref(buildMailtoUrl(payload));
    setFormState("sending");
    try {
      await sendContactMessage(payload);
      setFormState("success");
      form.reset();
    } catch {
      setFormState("error");
    }
  }

  return (
    <>
      <section className="hero-section container-shell" aria-labelledby="hero-title">
        <div className="hero-orbit orbit-one" aria-hidden="true" />
        <div className="hero-orbit orbit-two" aria-hidden="true" />
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="eyebrow hero-eyebrow">{t.hero.eyebrow}</div>
            <h1 id="hero-title" className="hero-title">
              {t.hero.titleA}<br />
              {t.hero.titleB}<br />
              <span className="text-acid">{t.hero.titleC}</span><br />
              {t.hero.titleD}
            </h1>
            <p className="hero-intro">{t.hero.intro}</p>
            <div className="hero-cta">
              <a href="#contact" className="button-primary">{t.hero.cta}<ArrowUpRight size={17} /></a>
              <a href={profile.cv} className="button-secondary" download>
                <Download size={16} />{t.hero.cv}
              </a>
              <a href="#work" className="text-link">{t.hero.work}<ArrowDown size={14} /></a>
            </div>
            <div className="hero-contact" aria-label={t.contact.direct}>
              <a href={`mailto:${profile.email}`}><Mail size={15} />{profile.email}</a>
              <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} />{profile.phoneDisplay}</a>
            </div>
          </div>

          <div className="hero-portrait">
            <figure className="hero-frame">
              <picture>
                <source
                  type="image/webp"
                  srcSet="/profil-640.webp 640w, /profil-1000.webp 1000w"
                  sizes="(max-width: 480px) 82vw, (max-width: 980px) 74vw, 340px"
                />
                <img
                  className="hero-photo"
                  src="/profil.jpg"
                  alt={t.hero.photoAlt}
                  width={1000}
                  height={1000}
                  loading="eager"
                  {...({ fetchpriority: "high" } as Record<string, string>)}
                />
              </picture>
              <span className="hero-frame-overlay" aria-hidden="true" />
              <span className="hero-frame-top" aria-hidden="true"><span>PROFILE / 001</span><span>NT—26</span></span>
              <span className="hero-frame-bottom" aria-hidden="true"><span>FULLSTACK<br />DEVELOPER</span><span>CM · WORLDWIDE</span></span>
            </figure>
            <span className="hero-float hero-float-top"><span className="status-dot" />{t.hero.photoBadge}</span>
            <span className="hero-float hero-float-bottom">{t.hero.photoExp}</span>
          </div>
        </div>

        <div className="hero-bottom">
          <span className="mono-label">01 / 04</span>
          <span className="availability"><span className="status-dot" />{t.hero.availability}</span>
          <span className="mono-label hidden sm:block">NATHAN TCHINDA © {new Date().getFullYear()}</span>
        </div>
      </section>

      <div className="ticker-wrap" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((item) => <span key={item}>{t.ticker}<span className="ticker-star">✳</span>{t.ticker}<span className="ticker-star">✳</span></span>)}
        </div>
      </div>

      <section id="work" className="section-space container-shell scroll-mt-24 cv-section" aria-labelledby="work-title">
        <div className="section-heading">
          <div>
            <div className="eyebrow">{t.work.eyebrow}</div>
            <h2 id="work-title" className="section-title">{t.work.title}<br /><span className="text-acid">{t.work.titleAccent}</span></h2>
          </div>
          <p className="section-intro">{t.work.intro}</p>
        </div>

        <div className="project-list" ref={projectListRef}>
          {projects.map((project, index) => {
            const number = String(index + 1).padStart(2, "0");
            const total = String(projects.length).padStart(2, "0");
            const href = projectPath(language, project.id);
            const visible = index >= pageStart && index < pageEnd;
            return (
              <article key={project.id} className="project-row" hidden={!visible}>
                <a
                  href={href}
                  className={`project-art project-art-button bg-gradient-to-br ${project.accent}`}
                >
                  <img
                    className="project-cover"
                    src={project.cover}
                    srcSet={`${project.coverSmall} 480w, ${project.coverMedium} 720w, ${project.cover} 960w`}
                    sizes="(max-width: 800px) 100vw, 560px"
                    width={960}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    alt={`${project.name} — ${project.type[language]} — ${t.preview.capture}`}
                  />
                  <span className="project-index" aria-hidden="true">{number} / {total}</span>
                  <div className="project-art-caption">
                    <span>{project.type[language]}</span>
                    <span className="preview-pill" aria-hidden="true"><Eye size={13} />{t.work.viewShort}</span>
                  </div>
                </a>
                <div className="project-info">
                  <div className="flex items-center justify-between gap-4">
                    <span className="mono-label">{number} — {language === "fr" ? "PROJET À LA UNE" : "FEATURED PROJECT"}</span>
                    <span className="project-arrow" aria-hidden="true"><ArrowUpRight size={19} /></span>
                  </div>
                  <h3>{project.name}</h3>
                  <p>{project.description[language]}</p>
                  <div className="tag-row">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                  <a href={href} className="text-link mt-8 project-open">
                    {t.work.view} — {project.name}<Eye size={15} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {totalPages > 1 && (
          <nav className="pagination" aria-label={t.work.pagination}>
            <p className="pagination-info" aria-live="polite">
              <span className="mono-label">{t.work.pageLabel} {page} {t.work.of} {totalPages}</span>
              <span className="pagination-count">{shownCount} {t.work.pageStatus} · {projects.length} {t.work.totalLabel}</span>
            </p>
            <div className="pagination-controls">
              <button
                type="button"
                className="pagination-arrow"
                onClick={() => changePage(page - 1)}
                disabled={page === 1}
                aria-label={t.work.pagePrev}
              >
                <ArrowLeft size={17} />
              </button>
              <div className="pagination-numbers">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNumber) => {
                  const label = String(pageNumber).padStart(2, "0");
                  return (
                    <button
                      key={pageNumber}
                      type="button"
                      className={pageNumber === page ? "pagination-num active" : "pagination-num"}
                      onClick={() => changePage(pageNumber)}
                      aria-label={`${t.work.goToPage} ${label}`}
                      aria-current={pageNumber === page ? "page" : undefined}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                className="pagination-arrow"
                onClick={() => changePage(page + 1)}
                disabled={page === totalPages}
                aria-label={t.work.pageNext}
              >
                <ArrowRight size={17} />
              </button>
            </div>
          </nav>
        )}

        <div className="project-cta">
          <span>{t.work.all}</span>
          <a href="#contact" aria-label={t.nav.contact}><ArrowUpRight size={22} /></a>
        </div>
      </section>

      <section id="services" className="section-space section-muted scroll-mt-24 cv-section" aria-labelledby="services-title">
        <div className="container-shell">
          <div className="section-heading">
            <div>
              <div className="eyebrow">{t.services.eyebrow}</div>
              <h2 id="services-title" className="section-title">{t.services.title}<br /><span className="text-acid">{t.services.accent}</span></h2>
            </div>
            <p className="section-intro">{t.services.intro}</p>
          </div>
          <div className="services-grid">
            {services.map((service) => {
              const Icon = icons[service.icon];
              return (
                <article key={service.number} className="service-card">
                  <div className="service-card-top">
                    <span className="mono-label">{service.number}</span>
                    <span className="service-icon" aria-hidden="true"><Icon size={18} /></span>
                  </div>
                  <h3>{service.title[language]}</h3>
                  <p>{service.description[language]}</p>
                  <ul>{service.items.map(item => <li key={item.en}><span aria-hidden="true" />{item[language]}</li>)}</ul>
                </article>
              );
            })}
          </div>
          <a href="#contact" className="text-link mt-9">{t.services.more}<ArrowUpRight size={15} /></a>
        </div>
      </section>

      <section className="section-space container-shell cv-section" aria-labelledby="process-title">
        <div className="section-heading">
          <div>
            <div className="eyebrow">{t.process.eyebrow}</div>
            <h2 id="process-title" className="section-title">{t.process.title}<br /><span className="text-acid">{t.process.accent}</span></h2>
          </div>
          <div className="process-mark" aria-hidden="true"><span>NT</span><ArrowDownRight /></div>
        </div>
        <div className="process-grid">
          {t.process.steps.map(([number, title, description]) => (
            <div className="process-step" key={number}>
              <span className="mono-label">{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="section-space section-muted scroll-mt-24 cv-section" aria-labelledby="about-title">
        <div className="container-shell about-grid">
          <div className="about-visual">
            <div className="about-frame">
              <img
                className="about-photo"
                src="/profil-640.webp"
                alt={t.about.photoAlt}
                width={640}
                height={640}
                loading="lazy"
                decoding="async"
              />
              <div className="about-frame-overlay" />
              <div className="about-frame-top" aria-hidden="true"><span>PROFILE / 001</span><span>NT—26</span></div>
              <div className="about-frame-bottom" aria-hidden="true"><span>BUILDING THE<br />DIGITAL FUTURE</span><span>WORLDWIDE</span></div>
            </div>
            <div className="about-stamp" aria-hidden="true"><span>THINK</span><span>BUILD</span><span>SHIP</span></div>
          </div>
          <div className="about-copy">
            <div className="eyebrow">{t.about.eyebrow}</div>
            <h2 id="about-title" className="section-title">{t.about.title}<br /><span className="text-acid">{t.about.accent}</span></h2>
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
            <div className="location-line"><Globe2 size={17} />{t.about.location}</div>
            <div className="about-actions">
              <a href={profile.cv} className="button-secondary" download>
                <Download size={16} />{t.hero.cv}
              </a>
              <a href="#stack" className="text-link">{t.stack.eyebrow}<ArrowDown size={14} /></a>
            </div>
          </div>
        </div>
      </section>

      <section id="stack" className="section-space container-shell scroll-mt-24 cv-section" aria-labelledby="stack-title">
        <div className="section-heading">
          <div>
            <div className="eyebrow">{t.stack.eyebrow}</div>
            <h2 id="stack-title" className="section-title">{t.stack.title}<br /><span className="text-acid">{t.stack.accent}</span></h2>
          </div>
          <p className="section-intro">{t.stack.intro}</p>
        </div>
        <div className="skills-grid">
          {skills.map((group, index) => {
            const Icon = icons[group.icon];
            return (
              <article key={group.label.en} className="skill-card">
                <div className="skill-card-head">
                  <span className="skill-icon" aria-hidden="true"><Icon size={18} /></span>
                  <span className="mono-label">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3>{group.label[language]}</h3>
                <p>{group.summary[language]}</p>
                <ul className="skill-tags" aria-label={group.label[language]}>
                  {group.values.map(value => <li key={value}>{value}</li>)}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      <section id="faq" className="section-space section-muted scroll-mt-24 cv-section" aria-labelledby="faq-title">
        <div className="container-shell faq-grid">
          <div>
            <div className="eyebrow">{t.faq.eyebrow}</div>
            <h2 id="faq-title" className="section-title">{t.faq.title}<br /><span className="text-acid">{t.faq.accent}</span></h2>
          </div>
          <div className="faq-list">
            {t.faq.items.map(([question, answer]) => (
              <details key={question} className="faq-item">
                <summary>{question}<span aria-hidden="true">+</span></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section-space container-shell scroll-mt-24 cv-section" aria-labelledby="contact-title">
        <div className="contact-top">
          <div>
            <div className="eyebrow">{t.contact.eyebrow}</div>
            <h2 id="contact-title" className="contact-title">{t.contact.title}<br /><span className="text-acid">{t.contact.accent}</span></h2>
            <p className="max-w-[430px] text-muted leading-8">{t.contact.intro}</p>
            <div className="contact-direct">
              <div className="contact-direct-item">
                <a href={`mailto:${profile.email}`}>
                  <span className="contact-direct-icon"><Mail size={17} /></span>
                  <span><small>{t.contact.email}</small><strong>{profile.email}</strong></span>
                  <ArrowUpRight size={16} />
                </a>
                <button
                  type="button"
                  className="contact-copy"
                  onClick={() => copyValue("email", profile.email)}
                  aria-label={`${t.contact.copy} ${profile.email}`}
                  title={copied === "email" ? t.contact.copied : t.contact.copy}
                >
                  {copied === "email" ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>
              <div className="contact-direct-item">
                <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer">
                  <span className="contact-direct-icon"><MessageCircle size={18} /></span>
                  <span><small>{t.contact.whatsapp}</small><strong>{profile.phoneDisplay}</strong></span>
                  <ArrowUpRight size={16} />
                </a>
                <button
                  type="button"
                  className="contact-copy"
                  onClick={() => copyValue("phone", profile.phoneDisplay)}
                  aria-label={`${t.contact.copy} ${profile.phoneDisplay}`}
                  title={copied === "phone" ? t.contact.copied : t.contact.copy}
                >
                  {copied === "phone" ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>
            </div>
            <a href={profile.cv} className="contact-cv" download>
              <span className="contact-direct-icon"><Download size={17} /></span>
              <span><small>PDF</small><strong>{t.contact.cv}</strong></span>
              <ArrowUpRight size={16} />
            </a>
          </div>
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <label className="contact-honeypot" aria-hidden="true" tabIndex={-1}>
              Leave this field empty
              <input name="website" type="text" tabIndex={-1} autoComplete="off" />
            </label>
            <label>{t.contact.name}<input name="name" type="text" autoComplete="name" placeholder="John Doe" required /></label>
            <label>{t.contact.emailLabel}<input name="email" type="email" autoComplete="email" placeholder="john@company.com" required /></label>
            <label>{t.contact.subject}<input name="subject" type="text" placeholder={language === "fr" ? "Site web, application, automatisation..." : "Website, application, automation..."} required /></label>
            <label>{t.contact.message}<textarea name="message" rows={4} placeholder={language === "fr" ? "Quelques détails sur votre besoin..." : "A few details about your needs..."} required /></label>
            <div aria-live="polite">
              {formError && <p className="form-feedback error">{t.contact.required}</p>}
              {formState === "success" && <p className="form-feedback success"><Check size={16} />{t.contact.success}</p>}
              {formState === "error" && <p className="form-feedback error">{t.contact.error}</p>}
            </div>
            {formState === "error" && mailtoHref && (
              <a className="form-mailto" href={mailtoHref}><Mail size={14} />{t.contact.mailtoFallback}</a>
            )}
            <button className="button-primary w-full justify-center" type="submit" disabled={formState === "sending"}>
              {formState === "sending" ? t.contact.sending : t.contact.send}<ArrowUpRight size={17} />
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
