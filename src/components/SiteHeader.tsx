import { useState } from "react";
import { ArrowUpRight, Globe2, Mail, Menu, MessageCircle, X } from "lucide-react";
import { profile } from "../data";
import type { Translation } from "../translations";
import { alternatePath, homePath, type Route } from "../router";
import { blogPath } from "../blog";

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
  const alternateAria = route.lang === "fr" ? "EN — Passer en anglais" : "FR — Switch to French";
  const navLabel = route.lang === "fr" ? "Navigation principale" : "Main navigation";
  const navItems = [
    ["work", t.nav.work, section("work")],
    ["services", t.nav.services, section("services")],
    ["about", t.nav.about, section("about")],
    ["contact", t.nav.contact, section("contact")],
    ["blog", t.nav.blog, blogPath(route.lang)]
  ];
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container-shell flex h-[82px] items-center justify-between">
        <a href={home} className="brand-mark">
          <span className="brand-symbol" aria-hidden="true">N</span>
          <span className="font-bold tracking-[-0.04em]">Nathan T<span className="text-acid">.</span></span>
        </a>

        <nav className="hidden items-center gap-9 md:flex" aria-label={navLabel}>
          {navItems.map(([key, label, href]) => (
            <a key={key} href={href} className="nav-link">{label}</a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <a
            className="language-switch"
            href={alternate}
            hrefLang={route.lang === "fr" ? "en" : "fr"}
            lang={route.lang === "fr" ? "en" : "fr"}
            aria-label={alternateAria}
          >
            <Globe2 size={14} aria-hidden="true" />
            {alternateLabel}
          </a>
          <a href={section("contact")} className="button-small">{t.nav.start}<ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <a
            className="language-switch"
            href={alternate}
            hrefLang={route.lang === "fr" ? "en" : "fr"}
            lang={route.lang === "fr" ? "en" : "fr"}
            aria-label={alternateAria}
          >
            <Globe2 size={14} aria-hidden="true" />
            {alternateLabel}
          </a>
          <button
            type="button"
            className="icon-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? (route.lang === "fr" ? "Fermer le menu" : "Close menu") : (route.lang === "fr" ? "Ouvrir le menu" : "Open menu")}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <div id="mobile-menu" className="mobile-menu md:hidden">
          {navItems.map(([key, label, href]) => (
            <a key={key} href={href} onClick={closeMenu}>{label}<ArrowUpRight size={16} aria-hidden="true" /></a>
          ))}
          <a href={section("contact")} onClick={closeMenu} className="text-acid">{t.nav.start}<ArrowUpRight size={16} aria-hidden="true" /></a>
          <a href={profile.cv} download onClick={closeMenu}>{t.footer.cv}<ArrowUpRight size={16} aria-hidden="true" /></a>
          <div className="mobile-contact">
            <a href={`mailto:${profile.email}`}><Mail size={15} aria-hidden="true" />{profile.email}</a>
            <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} aria-hidden="true" />{profile.phoneDisplay}</a>
          </div>
        </div>
      )}
    </header>
  );
}
