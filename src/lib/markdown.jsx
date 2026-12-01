/* A small, safe markdown renderer for the blog, news and terms text that the team writes in the admin.
   It builds React elements and never uses innerHTML, so nothing typed in the admin can run as script.
   Supported: # ## ### headings, paragraphs, - * bullet and 1. numbered lists, > quotes, --- rule,
   **bold**, *italic*, `code` and [links](https://...). Links are limited to https, http, mailto, tel and
   addresses on this site; anything else (such as javascript:) is shown as plain text. */
import { Link } from "react-router-dom";

// "/x" is allowed; "//host" and "/\host" are not (browsers read both as another website)
const SAFE = /^(https?:\/\/|mailto:|tel:|\/(?![/\\]))/i;

function inline(text, key) {
  const out = [];
  const re = /(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g;
  let last = 0, m, n = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const t = m[0], k = `${key}-${n++}`;
    if (t.startsWith("**")) out.push(<strong key={k}>{inline(t.slice(2, -2), k)}</strong>);
    else if (t.startsWith("`")) out.push(<code key={k}>{t.slice(1, -1)}</code>);
    else if (t.startsWith("[")) {
      const [, label, href] = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(t);
      if (!SAFE.test(href)) out.push(label);
      else if (href.startsWith("/")) out.push(<Link key={k} to={href}>{label}</Link>);
      else out.push(<a key={k} href={href} target="_blank" rel="noopener noreferrer nofollow">{label}</a>);
    } else out.push(<em key={k}>{inline(t.slice(1, -1), k)}</em>);
    last = m.index + t.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function Markdown({ source }) {
  const lines = String(source || "").replace(/\r\n?/g, "\n").split("\n");
  const blocks = [];
  let i = 0, k = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    const h = /^(#{1,3})\s+(.*)$/.exec(line);
    if (h) { const L = h[1].length + 1; const Tag = `h${Math.min(L, 4)}`; blocks.push(<Tag key={k++}>{inline(h[2], k)}</Tag>); i++; continue; }
    if (/^---+\s*$/.test(line)) { blocks.push(<hr key={k++} />); i++; continue; }
    if (/^>\s?/.test(line)) {
      const q = []; while (i < lines.length && /^>\s?/.test(lines[i])) q.push(lines[i++].replace(/^>\s?/, ""));
      blocks.push(<blockquote key={k++}>{inline(q.join(" "), k)}</blockquote>); continue;
    }
    if (/^\s*[-*]\s+/.test(line)) {
      const items = []; while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*[-*]\s+/, ""));
      blocks.push(<ul key={k++}>{items.map((t, j) => <li key={j}>{inline(t, `${k}-${j}`)}</li>)}</ul>); continue;
    }
    if (/^\s*\d+[.)]\s+/.test(line)) {
      const items = []; while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*\d+[.)]\s+/, ""));
      blocks.push(<ol key={k++}>{items.map((t, j) => <li key={j}>{inline(t, `${k}-${j}`)}</li>)}</ol>); continue;
    }
    const para = []; while (i < lines.length && lines[i].trim() && !/^(#{1,3}\s|>|---+\s*$|\s*[-*]\s+|\s*\d+[.)]\s+)/.test(lines[i])) para.push(lines[i++]);
    blocks.push(<p key={k++}>{inline(para.join(" "), k)}</p>);
  }
  return <div className="prose">{blocks}</div>;
}
