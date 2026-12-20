import { ArrowLeft, ArrowUpRight, Clock3 } from "lucide-react";
import { blogArticles, blogPath, type BlogArticle } from "../blog";
import type { Language } from "../data";
import { profile } from "../data";
import { MarkdownContent } from "../components/MarkdownContent";
import { ArticleShare } from "../components/ArticleShare";
import { SITE_URL } from "../seo";

function formatDate(value: string, lang: Language): string {
  return new Intl.DateTimeFormat(lang === "fr" ? "fr-FR" : "en-US", {
    year: "numeric", month: "long", day: "numeric", timeZone: "UTC"
  }).format(new Date(`${value}T00:00:00Z`));
}

export function BlogIndexPage({ language }: { language: Language }) {
  const articles = blogArticles.filter((article) => article.lang === language);
  const isEnglish = language === "en";

  return (
    <section className="blog-index container-shell" aria-labelledby="blog-title">
      <div className="eyebrow">{isEnglish ? "NOTES & IDEAS" : "NOTES & IDÉES"}</div>
      <h1 id="blog-title" className="section-title">{isEnglish ? "The blog" : "Le blog"}<span className="text-acid">.</span></h1>
      <p className="blog-intro">
        {isEnglish
          ? "Thoughts and practical notes on building digital products, SaaS and useful software."
          : "Des réflexions et conseils pratiques sur la création de produits numériques, de SaaS et de logiciels utiles."}
      </p>

      {articles.length > 0 ? (
        <div className="blog-list">
          {articles.map((article) => <ArticleCard key={article.slug} article={article} language={language} />)}
        </div>
      ) : (
        <p className="blog-empty">{isEnglish ? "New articles are coming soon." : "De nouveaux articles arrivent bientôt."}</p>
      )}
    </section>
  );
}

function ArticleCard({ article, language }: { article: BlogArticle; language: Language }) {
  const en = language === "en";
  return (
    <article className="blog-card">
      <div className="blog-card-meta">
        <time dateTime={article.publishedAt}>{formatDate(article.publishedAt, language)}</time>
        <span aria-hidden="true">·</span>
        <span>{article.readingMinutes} {en ? "min read" : "min de lecture"}</span>
      </div>
      <h2><a href={blogPath(language, article.slug)}>{article.title}</a></h2>
      <p>{article.description}</p>
      <div className="blog-card-bottom">
        <ul className="tag-row" aria-label={en ? "Topics" : "Thèmes"}>
          {article.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        <a className="blog-read-link" href={blogPath(language, article.slug)}>
          {en ? "Read article" : "Lire l’article"}<ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

export function BlogPostPage({ article, language }: { article: BlogArticle; language: Language }) {
  const en = language === "en";
  return (
    <article className="blog-post container-shell">
      <a className="blog-back" href={blogPath(language)}><ArrowLeft size={15} aria-hidden="true" />{en ? "All articles" : "Tous les articles"}</a>
      <header className="blog-post-header">
        <div className="eyebrow">{en ? "ARTICLE" : "ARTICLE"}</div>
        <h1>{article.title}</h1>
        <p className="blog-post-description">{article.description}</p>
        <div className="blog-post-meta">
          <span>{profile.name}</span><span aria-hidden="true">·</span>
          <time dateTime={article.publishedAt}>{formatDate(article.publishedAt, language)}</time><span aria-hidden="true">·</span>
          <span className="blog-reading-time"><Clock3 size={14} aria-hidden="true" />{article.readingMinutes} {en ? "min read" : "min de lecture"}</span>
        </div>
        {article.tags.length > 0 && <ul className="tag-row blog-tags">{article.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>}
        <div className="blog-post-actions">
          <ArticleShare title={article.title} url={`${SITE_URL}${blogPath(language, article.slug)}`} language={language} />
        </div>
      </header>
      {article.image && <img className="blog-cover" src={article.image} alt="" />}
      <MarkdownContent content={article.content} />
      <footer className="blog-post-footer">
        <p>{en ? "Have a project or a question?" : "Un projet ou une question ?"}</p>
        <a href={`${language === "en" ? "/en/" : "/"}#contact`} className="button-primary">
          {en ? "Let's talk" : "Discutons-en"}<ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </footer>
    </article>
  );
}
