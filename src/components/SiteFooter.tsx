import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { profile, type Language } from "../data";
import type { Translation } from "../translations";
import { homePath } from "../router";

interface SiteFooterProps {
  language: Language;
  t: Translation;
}

export function SiteFooter({ language, t }: SiteFooterProps) {
  return (
    <footer className="footer">
      <div className="container-shell">
        <div className="footer-main">
          <div className="footer-brand">
            <a href={homePath(language)} className="brand-mark">
              <span className="brand-symbol">N</span>
              <span className="font-bold tracking-[-0.04em]">Nathan T<span className="text-acid">.</span></span>
            </a>
            <p>{t.footer.line}</p>
            <div className="footer-contact">
              <a href={`mailto:${profile.email}`}><Mail size={14} />{profile.email}</a>
              <a href={profile.whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={15} />{profile.phoneDisplay}</a>
            </div>
          </div>
          <a href={`${homePath(language)}#top`} className="back-top">{t.footer.top}<ArrowUpRight size={15} /></a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {profile.name}. {t.footer.rights}</span>
        </div>
      </div>
    </footer>
  );
}
