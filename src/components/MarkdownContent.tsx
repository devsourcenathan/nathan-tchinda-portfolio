import type { ReactNode } from "react";

const inlinePattern = /(!?\[[^\]]+\]\([^)]+\)|`[^`]+`|\*\*.+?\*\*|__.+?__|~~.+?~~|\*[^*]+\*|_[^_]+_)/g;

function safeHref(value: string): string | null {
  const href = value.trim();
  if (/^(https?:\/\/|mailto:|\/|#)/i.test(href) && !href.startsWith("//")) return href;
  if (!/^[a-z][a-z\d+.-]*:/i.test(href) && !href.startsWith("\\")) return href;
  return null;
}

function renderInline(source: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  for (const match of source.matchAll(inlinePattern)) {
    const index = match.index ?? 0;
    if (index > lastIndex) nodes.push(source.slice(lastIndex, index));
    const token = match[0];
    const link = token.match(/^(!?)\[([^\]]+)\]\((\S+?)(?:\s+["'][^"']*["'])?\)$/);

    if (link) {
      const [, image, label, destination] = link;
      const href = safeHref(destination);
      if (image && href) nodes.push(<img key={index} src={href} alt={label} loading="lazy" />);
      else if (!image && href) {
        const external = /^https?:\/\//i.test(href);
        nodes.push(<a key={index} href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{renderInline(label)}</a>);
      } else nodes.push(label);
    } else if (token.startsWith("`")) {
      nodes.push(<code key={index}>{token.slice(1, -1)}</code>);
    } else if (token.startsWith("**") || token.startsWith("__")) {
      nodes.push(<strong key={index}>{renderInline(token.slice(2, -2))}</strong>);
    } else if (token.startsWith("~~")) {
      nodes.push(<del key={index}>{renderInline(token.slice(2, -2))}</del>);
    } else if (token.startsWith("*") || token.startsWith("_")) {
      nodes.push(<em key={index}>{renderInline(token.slice(1, -1))}</em>);
    }
    lastIndex = index + token.length;
  }
  if (lastIndex < source.length) nodes.push(source.slice(lastIndex));
  return nodes;
}

function headingId(text: string): string {
  return text.toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-");
}

function isBlockStart(line: string): boolean {
  return /^(#{1,6}\s|```|\s*[-*+]\s+|\s*\d+\.\s+|>\s?|\s*([-*_]\s*){3,}$)/.test(line);
}

export function MarkdownContent({ content }: { content: string }) {
  const lines = content.replace(/\r\n?/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];
    if (!line.trim()) { index += 1; continue; }

    const fence = line.match(/^```([\w-]*)\s*$/);
    if (fence) {
      const language = fence[1];
      const code: string[] = [];
      index += 1;
      while (index < lines.length && !/^```\s*$/.test(lines[index])) code.push(lines[index++]);
      if (index < lines.length) index += 1;
      blocks.push(<pre key={blocks.length}><code className={language ? `language-${language}` : undefined}>{code.join("\n")}</code></pre>);
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.+?)\s*#*\s*$/);
    if (heading) {
      const level = heading[1].length;
      const text = heading[2];
      const id = headingId(text);
      const children = renderInline(text);
      if (level === 1) blocks.push(<h2 key={blocks.length} id={id}>{children}</h2>);
      else if (level === 2) blocks.push(<h2 key={blocks.length} id={id}>{children}</h2>);
      else if (level === 3) blocks.push(<h3 key={blocks.length} id={id}>{children}</h3>);
      else if (level === 4) blocks.push(<h4 key={blocks.length} id={id}>{children}</h4>);
      else blocks.push(<h5 key={blocks.length} id={id}>{children}</h5>);
      index += 1;
      continue;
    }

    if (/^\s*([-*_]\s*){3,}$/.test(line)) {
      blocks.push(<hr key={blocks.length} />); index += 1; continue;
    }

    if (/^\s*>/.test(line)) {
      const quote: string[] = [];
      while (index < lines.length && /^\s*>/.test(lines[index])) quote.push(lines[index++].replace(/^\s*>\s?/, ""));
      blocks.push(<blockquote key={blocks.length}><p>{renderInline(quote.join(" "))}</p></blockquote>);
      continue;
    }

    const listItem = line.match(/^\s*([-*+] |\d+\. )(.+)$/);
    if (listItem) {
      const ordered = /^\d+\./.test(listItem[1]);
      const items: ReactNode[] = [];
      while (index < lines.length) {
        const item = lines[index].match(/^\s*([-*+] |\d+\. )(.+)$/);
        if (!item || /^\d+\./.test(item[1]) !== ordered) break;
        items.push(<li key={items.length}>{renderInline(item[2])}</li>);
        index += 1;
      }
      blocks.push(ordered ? <ol key={blocks.length}>{items}</ol> : <ul key={blocks.length}>{items}</ul>);
      continue;
    }

    const paragraph: string[] = [line];
    index += 1;
    while (index < lines.length && lines[index].trim() && !isBlockStart(lines[index])) paragraph.push(lines[index++]);
    blocks.push(<p key={blocks.length}>{renderInline(paragraph.join(" "))}</p>);
  }

  return <div className="markdown-content">{blocks}</div>;
}
