import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Globe2, Mail, Menu, MessageCircle, X } from "lucide-react";
import { profile } from "../data";
import type { Translation } from "../translations";
import { alternatePath, homePath, type Route } from "../router";

interface SiteHeaderProps {
  route: Route;
  t: Translation;
}

export function SiteHeader({ route, t }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isHome = route.kind === "home";
  const home = homePath(route.lang);
  const section = (id: string) => (isHome ? `#${id}` : `${home}#${id}`);
  const alternate = alternatePath(route);
  const alternateLabel = route.lang === "fr" ? "EN" : "FR";
  const navItems = [
    ["work", t.nav.work, section("work")],
    ["services", t.nav.services, section("services")],
    ["about", t.nav.about, section("about")],
    ["contact", t.nav.contact, section("contact")]
  ];
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container-shell flex h-[82px] items-center justify-between">
        <a href={home} className="brand-mark" aria-label="Nathan Tchinda — Accueil">
          <span className="brand-symbol">N</span>
          <span className="font-bold tracking-[-0.04em]">Nathan T<span className="text-acid">.</span></span>
        </a>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Navigation principale">
          {navItems.map(([key, label, href]) => (
            <a key={key} href={href} className="nav-link">{label}</a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <a
            className="language-switch"
            href={alternate}
            hrefLang={route.lang === "fr" ? "en" : "fr"}
            aria-label={route.lang === "fr" ? "Switch to English" : "Passer en français"}
          >
            <Globe2 size={14} />
            {alternateLabel}
          </a>
          <a href={section("contact")} className="button-small">{t.nav.start}<ArrowUpRight size={15} /></a>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <a
            className="language-switch"
            href={alternate}
            hrefLang={route.lang === "fr" ? "en" : "fr"}
            aria-label={route.lang === "fr" ? "Switch to English" : "Passer en français"}
          >
            <Globe2 size={14} />
            {alternateLabel}
          </a>
          <button className="icon-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" aria-expanded={menuOpen}>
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
            <a href={section("contact")} onClick={closeMenu} className="text-acid">{t.nav.start}<ArrowUpRight size={16} /></a>
            <div className="mobile-contact">
              <a href={`mailto:${profile.email}`}><Mail size={15} />{profile.email}</a>
              <a href={profile.whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={16} />{profile.phoneDisplay}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
