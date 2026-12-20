import { useEffect, useRef, useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";
import type { Language } from "../data";

interface ArticleShareProps {
  title: string;
  url: string;
  language: Language;
}

export function ArticleShare({ title, url, language }: ArticleShareProps) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("");
  const [deviceShareAvailable, setDeviceShareAvailable] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuId = "article-share-options";
  const en = language === "en";
  const shareText = `${title} ${url}`;

  useEffect(() => {
    setDeviceShareAvailable(typeof navigator.share === "function");
  }, []);

  useEffect(() => {
    if (!open) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) setOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  async function copyLink() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        throw new Error("Clipboard API is unavailable");
      }
    } catch {
      const field = document.createElement("textarea");
      field.value = url;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      const copied = document.execCommand("copy");
      field.remove();
      if (!copied) {
        setStatus(en ? "Could not copy the link" : "Impossible de copier le lien");
        return;
      }
    }

    setStatus(en ? "Link copied" : "Lien copié");
  }

  async function shareFromDevice() {
    if (!navigator.share) {
      await copyLink();
      return;
    }
    try {
      await navigator.share({ title, text: title, url });
      setStatus(en ? "Article shared" : "Article partagé");
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      setStatus(en ? "Sharing is unavailable" : "Le partage est indisponible");
    }
  }

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
  const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
  const emailUrl = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(shareText)}`;

  return (
    <div className="article-share" ref={rootRef}>
      <button
        className="article-share-trigger"
        type="button"
        ref={triggerRef}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
      >
        <Share2 size={15} aria-hidden="true" />
        {en ? "Share article" : "Partager l’article"}
      </button>
      {open && (
        <div className="article-share-menu" id={menuId} role="group" aria-label={en ? "Share options" : "Options de partage"}>
          {deviceShareAvailable && <button type="button" onClick={shareFromDevice}><Share2 size={14} aria-hidden="true" />{en ? "Share using device" : "Partager via l’appareil"}</button>}
          <button type="button" onClick={copyLink}>
            {status === (en ? "Link copied" : "Lien copié") ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
            {status === (en ? "Link copied" : "Lien copié") ? (en ? "Link copied" : "Lien copié") : (en ? "Copy link" : "Copier le lien")}
          </button>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a href={linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={emailUrl}>{en ? "Email" : "E-mail"}</a>
        </div>
      )}
      <span className="sr-only" aria-live="polite">{status}</span>
    </div>
  );
}
