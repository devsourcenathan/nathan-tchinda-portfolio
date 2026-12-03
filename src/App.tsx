import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown, ArrowDownRight, ArrowUpRight, Check, Code2,
  Globe2, Layers3, Menu, MessageCircle, Send, X, Zap
} from "lucide-react";
import { profile, projects, services, skills } from "./data";
import { translations } from "./translations";

type Language = "en" | "fr";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }
};

function App() {
  const [language, setLanguage] = useState<Language>("fr");
  const [menuOpen, setMenuOpen] = useState(false);
  const [formState, setFormState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [formError, setFormError] = useState(false);
  const t = translations[language];

  const closeMenu = () => setMenuOpen(false);
  const navItems = [
    ["work", t.nav.work, "#work"],
    ["services", t.nav.services, "#services"],
    ["about", t.nav.about, "#about"],
    ["contact", t.nav.contact, "#contact"]
  ];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(false);
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const subject = String(data.get("subject") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || !subject || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormError(true);
      return;
    }

    setFormState("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message })
      });
      if (!response.ok) throw new Error("Request failed");
      setFormState("success");
      form.reset();
    } catch {
      setFormState("error");
    }
  }

  return (
    <div className="min-h-screen overflow-hidden bg-ink text-white">
      <div className="pointer-events-none fixed inset-0 z-0 grid-noise opacity-[0.035]" />
      <header className="site-header">
        <div className="container-shell flex h-[82px] items-center justify-between">
          <a href="#top" className="brand-mark" aria-label="Nathan Tchinda home">
            <span className="brand-symbol">N</span>
            <span className="font-bold tracking-[-0.04em]">Nathan T<span className="text-acid">.</span></span>
          </a>

          <nav className="hidden items-center gap-9 md:flex">
            {navItems.map(([key, label, href]) => (
              <a key={key} href={href} className="nav-link">{label}</a>
            ))}
          </nav>

          <div className="hidden items-center gap-4 md:flex">
            <button className="language-switch" onClick={() => setLanguage(language === "fr" ? "en" : "fr")} aria-label="Switch language">
              <Globe2 size={14} />
              {language.toUpperCase()}
            </button>
            <a href="#contact" className="button-small">{t.nav.start}<ArrowUpRight size={15} /></a>
          </div>

          <div className="flex items-center gap-3 md:hidden">
            <button className="language-switch" onClick={() => setLanguage(language === "fr" ? "en" : "fr")}>{language.toUpperCase()}</button>
            <button className="icon-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {menuOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="mobile-menu md:hidden">
              {navItems.map(([key, label, href]) => (
                <a key={key} href={href} onClick={closeMenu}>{label}<ArrowUpRight size={16} /></a>
              ))}
              <a href="#contact" onClick={closeMenu} className="text-acid">{t.nav.start}<ArrowUpRight size={16} /></a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main id="top" className="relative z-10">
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
          </motion.div>
          <div className="hero-bottom">
            <span className="mono-label">01 / 04</span>
            <span className="availability"><span className="status-dot" />{t.hero.availability}</span>
            <span className="mono-label hidden sm:block">NATHAN TCHINDA © 2026</span>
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
            {projects.map((project, index) => (
              <motion.article key={project.name} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeUp} className="project-row">
                <div className={`project-art bg-gradient-to-br ${project.accent}`}>
                  <div className="project-art-grid" />
                  <span className="project-index">{project.number} / 03</span>
                  <span className="project-monogram">{project.symbol}</span>
                  <div className="project-art-caption"><span>{project.type}</span><ArrowUpRight size={17} /></div>
                </div>
                <div className="project-info">
                  <div className="flex items-center justify-between gap-4">
                    <span className="mono-label">{project.number} — FEATURED PROJECT</span>
                    <span className="project-arrow"><ArrowUpRight size={19} /></span>
                  </div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="tag-row">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                  <a href={project.url} target="_blank" rel="noreferrer" className="text-link mt-8">{t.work.view}<ArrowUpRight size={15} /></a>
                </div>
              </motion.article>
            ))}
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
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ul>{service.items.map(item => <li key={item}><span />{item}</li>)}</ul>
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
                <div className="about-frame-top"><span>PROFILE / 001</span><span>NT—26</span></div>
                <div className="about-big">N<span>.</span></div>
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
                <a href={`mailto:${profile.email}`}><span className="contact-direct-icon"><Send size={17} /></span><span><small>{t.contact.email}</small><strong>{profile.email}</strong></span><ArrowUpRight size={16} /></a>
                <a href={profile.whatsapp} target="_blank" rel="noreferrer"><span className="contact-direct-icon"><MessageCircle size={18} /></span><span><small>{t.contact.whatsapp}</small><strong>{profile.phone}</strong></span><ArrowUpRight size={16} /></a>
              </div>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <label>{t.contact.name}<input name="name" type="text" placeholder="John Doe" required /></label>
              <label>{t.contact.emailLabel}<input name="email" type="email" placeholder="john@company.com" required /></label>
              <label>{t.contact.subject}<input name="subject" type="text" placeholder={language === "fr" ? "Site web, application, automatisation..." : "Website, application, automation..."} required /></label>
              <label>{t.contact.message}<textarea name="message" rows={4} placeholder={language === "fr" ? "Quelques détails sur votre besoin..." : "A few details about your needs..."} required /></label>
              {formError && <p className="form-feedback error">{t.contact.required}</p>}
              {formState === "success" && <p className="form-feedback success"><Check size={16} />{t.contact.success}</p>}
              {formState === "error" && <p className="form-feedback error">{t.contact.error}</p>}
              <button className="button-primary w-full justify-center" type="submit" disabled={formState === "sending"}>
                {formState === "sending" ? t.contact.sending : t.contact.send}<ArrowUpRight size={17} />
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container-shell">
          <div className="footer-main">
            <a href="#top" className="brand-mark"><span className="brand-symbol">N</span><span className="font-bold tracking-[-0.04em]">Nathan T<span className="text-acid">.</span></span></a>
            <p>{t.footer.line}</p>
            <a href="#top" className="back-top">{t.footer.top}<ArrowUpRight size={15} /></a>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} {profile.name}. {t.footer.rights}</span>
            {/* <span className="mono-label">DESIGNED & BUILT WITH INTENTION</span> */}
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
