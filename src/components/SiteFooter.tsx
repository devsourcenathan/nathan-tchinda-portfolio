import { ArrowUpRight, Download, Mail, MessageCircle } from "lucide-react";
import { profile, type Language } from "../data";
import type { Translation } from "../translations";
import { homePath } from "../router";

interface SiteFooterProps {
  language: Language;
  t: Translation;
}

export function SiteFooter({ language, t }: SiteFooterProps) {
  const socials = profile.socials.filter((social) => social.url);
  return (
    <footer className="footer">
      <div className="container-shell">
        <div className="footer-main">
          <div className="footer-brand">
            <a href={homePath(language)} className="brand-mark">
              <span className="brand-symbol" aria-hidden="true">N</span>
              <span className="font-bold tracking-[-0.04em]">Nathan T<span className="text-acid">.</span></span>
            </a>
            <p>{t.footer.line}</p>
            <div className="footer-contact">
              <a href={`mailto:${profile.email}`}><Mail size={14} aria-hidden="true" />{profile.email}</a>
              <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={15} aria-hidden="true" />{profile.phoneDisplay}</a>
              <a href={profile.cv} download><Download size={14} aria-hidden="true" />{t.footer.cv}</a>
            </div>
            {socials.length > 0 && (
              <div className="footer-socials">
                {socials.map((social) => (
                  <a key={social.label} href={social.url} target="_blank" rel="noopener noreferrer">
                    {social.label}<ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>
          <a href={`${homePath(language)}#top`} className="back-top">{t.footer.top}<ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {profile.name}. {t.footer.rights}</span>
          <span>{profile.email} · {profile.phoneDisplay}</span>
        </div>
      </div>
    </footer>
  );
}
