import { useEffect, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowDownRight, ArrowUpRight, Check, Code2, Copy, Eye,
  Globe2, Layers3, Mail, MessageCircle, Zap
} from "lucide-react";
import { profile, projects, services, skills, type Language } from "../data";
import type { Translation } from "../translations";
import { ProjectMock } from "../components/ProjectMock";
import { projectPath } from "../router";
import { buildMailtoUrl, sendContactMessage, type ContactPayload } from "../lib/contact";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }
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

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(null), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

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
      message: String(data.get("message") || "").trim()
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
      <section className="hero-section container-shell">
        <div className="hero-orbit orbit-one" />
        <div className="hero-orbit orbit-two" />
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="relative z-10 max-w-[940px]">
          <h1 className="hero-title">
            {t.hero.titleA}<br />
            {t.hero.titleB}<br />
            <span className="text-acid">{t.hero.titleC}</span><br />
            {t.hero.titleD}
          </h1>
          <div className="mt-9 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-[470px] text-base leading-8 text-muted sm:text-lg">{t.hero.intro}</p>
            <div className="flex shrink-0 flex-col items-start gap-4">
              <a href="#contact" className="button-primary">{t.hero.cta}<ArrowUpRight size={17} /></a>
              <a href="#work" className="text-link">{t.hero.work}<ArrowDown size={14} /></a>
            </div>
          </div>
          <div className="hero-contact" aria-label={t.contact.direct}>
            <a href={`mailto:${profile.email}`}><Mail size={15} />{profile.email}</a>
            <a href={profile.whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={16} />{profile.phoneDisplay}</a>
          </div>
        </motion.div>
        <div className="hero-bottom">
          <span className="mono-label">01 / 04</span>
          <span className="availability"><span className="status-dot" />{t.hero.availability}</span>
          <span className="mono-label hidden sm:block">NATHAN TCHINDA © {new Date().getFullYear()}</span>
        </div>
      </section>

      <div className="ticker-wrap">
        <div className="ticker-track">
          {[0, 1].map((item) => <span key={item}>{t.ticker}<span className="ticker-star">✳</span>{t.ticker}<span className="ticker-star">✳</span></span>)}
        </div>
      </div>

      <section id="work" className="section-space container-shell scroll-mt-24">
        <div className="section-heading">
          <div>
            <div className="eyebrow">{t.work.eyebrow}</div>
            <h2 className="section-title">{t.work.title}<br /><span className="text-acid">{t.work.titleAccent}</span></h2>
          </div>
          <p className="section-intro">{t.work.intro}</p>
        </div>
        <div className="project-list">
          {projects.map((project, index) => {
            const number = String(index + 1).padStart(2, "0");
            const total = String(projects.length).padStart(2, "0");
            const href = projectPath(language, project.id);
            return (
              <motion.article key={project.id} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} variants={fadeUp} className="project-row">
                <a
                  href={href}
                  className={`project-art project-art-button bg-gradient-to-br ${project.accent}`}
                  aria-label={`${t.work.view} — ${project.name}`}
                >
                  <span className="project-index">{number} / {total}</span>
                  <ProjectMock project={project} language={language} />
                  <div className="project-art-caption">
                    <span>{project.type[language]}</span>
                    <span className="preview-pill"><Eye size={13} />{t.work.previewShort}</span>
                  </div>
                </a>
                <div className="project-info">
                  <div className="flex items-center justify-between gap-4">
                    <span className="mono-label">{number} — {language === "fr" ? "PROJET À LA UNE" : "FEATURED PROJECT"}</span>
                    <span className="project-arrow"><ArrowUpRight size={19} /></span>
                  </div>
                  <h3>{project.name}</h3>
                  <p>{project.description[language]}</p>
                  <div className="tag-row">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                  <a href={href} className="text-link mt-8 project-open">
                    {t.work.view}<Eye size={15} />
                  </a>
                  <p className="project-hint">{t.preview.directHint}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
        <div className="project-cta">
          <span>{t.work.all}</span>
          <a href="#contact" aria-label={t.nav.contact}><ArrowUpRight size={22} /></a>
        </div>
      </section>

      <section id="services" className="section-space section-muted scroll-mt-24">
        <div className="container-shell">
          <div className="section-heading">
            <div>
              <div className="eyebrow">{t.services.eyebrow}</div>
              <h2 className="section-title">{t.services.title}<br /><span className="text-acid">{t.services.accent}</span></h2>
            </div>
            <p className="section-intro">{t.services.intro}</p>
          </div>
          <div className="services-grid">
            {services.map((service, index) => (
              <motion.article key={service.number} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeUp} transition={{ delay: index * 0.06 }} className="service-card">
                <div className="flex items-center justify-between">
                  <span className="mono-label">{service.number}</span>
                  <span className="service-icon">{index === 0 ? <Code2 /> : index === 1 ? <Layers3 /> : index === 2 ? <Zap /> : <Globe2 />}</span>
                </div>
                <h3>{service.title[language]}</h3>
                <p>{service.description[language]}</p>
                <ul>{service.items.map(item => <li key={item.en}><span />{item[language]}</li>)}</ul>
              </motion.article>
            ))}
          </div>
          <a href="#contact" className="text-link mt-9">{t.services.more}<ArrowUpRight size={15} /></a>
        </div>
      </section>

      <section className="section-space container-shell">
        <div className="section-heading">
          <div>
            <div className="eyebrow">{t.process.eyebrow}</div>
            <h2 className="section-title">{t.process.title}<br /><span className="text-acid">{t.process.accent}</span></h2>
          </div>
          <div className="process-mark"><span>NT</span><ArrowDownRight /></div>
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

      <section id="about" className="section-space section-muted scroll-mt-24">
        <div className="container-shell about-grid">
          <div className="about-visual">
            <div className="about-frame">
              <img
                className="about-photo"
                src="/profil.jpg"
                alt={t.about.photoAlt}
                width={1000}
                height={1000}
                loading="lazy"
                decoding="async"
              />
              <div className="about-frame-overlay" />
              <div className="about-frame-top"><span>PROFILE / 001</span><span>NT—26</span></div>
              <div className="about-frame-bottom"><span>BUILDING THE<br />DIGITAL FUTURE</span><span>WORLDWIDE</span></div>
            </div>
            <div className="about-stamp"><span>THINK</span><span>BUILD</span><span>SHIP</span></div>
          </div>
          <div className="about-copy">
            <div className="eyebrow">{t.about.eyebrow}</div>
            <h2 className="section-title">{t.about.title}<br /><span className="text-acid">{t.about.accent}</span></h2>
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
            <div className="location-line"><Globe2 size={17} />{t.about.location}</div>
            <div className="skills-block">
              <div className="eyebrow">{t.stack}</div>
              <div className="skills-list">
                {skills.map(group => <div className="skill-group" key={group.label}><span>{group.label}</span><div>{group.values.map(value => <span key={value}>{value}</span>)}</div></div>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section-space container-shell scroll-mt-24">
        <div className="contact-top">
          <div>
            <div className="eyebrow">{t.contact.eyebrow}</div>
            <h2 className="contact-title">{t.contact.title}<br /><span className="text-acid">{t.contact.accent}</span></h2>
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
                <a href={profile.whatsapp} target="_blank" rel="noreferrer">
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
          </div>
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <label>{t.contact.name}<input name="name" type="text" placeholder="John Doe" required /></label>
            <label>{t.contact.emailLabel}<input name="email" type="email" placeholder="john@company.com" required /></label>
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
