import Link from "@/components/common/SiteLink";

/* =========================================================
   BLOG BODY
   Turns the plain text typed in the admin into the article,
   with a few simple marks and no raw HTML:

     ## Heading          a section heading
     ### Smaller heading
     - item              a bullet list (one item per line)
     **bold words**
     [link text](/india/kerala-tour-packages)   a link

   An empty line starts a new paragraph.
========================================================= */

/** Only site paths and web links become links. */
const safeHref = (href) => (/^(https?:\/\/|\/)/.test(href) ? href : null);

function Inline({ text }) {
  const parts = [];
  const pattern = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let match;

  while ((match = pattern.exec(text))) {
    if (match.index > last) parts.push(text.slice(last, match.index));

    if (match[1] !== undefined) {
      parts.push(<strong key={match.index}>{match[1]}</strong>);
    } else {
      const href = safeHref(match[3]);
      if (!href) parts.push(match[2]);
      else if (href.startsWith("/")) {
        parts.push(
          <Link key={match.index} href={href} className="font-semibold text-[#0F4C81] underline underline-offset-2 hover:text-[#FF7A1A]">
            {match[2]}
          </Link>,
        );
      } else {
        parts.push(
          <a key={match.index} href={href} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#0F4C81] underline underline-offset-2 hover:text-[#FF7A1A]">
            {match[2]}
          </a>,
        );
      }
    }
    last = pattern.lastIndex;
  }

  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

export default function BlogBody({ text = "" }) {
  const blocks = String(text)
    .replace(/\r\n/g, "\n")
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);

  return (
    <div className="space-y-5 text-[16px] leading-[1.85] text-[#334155]">
      {blocks.map((block, index) => {
        if (block.startsWith("### ")) {
          return (
            <h3 key={index} className="pt-2 text-[19px] font-bold leading-snug text-[#0F172A]">
              <Inline text={block.slice(4)} />
            </h3>
          );
        }
        if (block.startsWith("## ")) {
          return (
            <h2 key={index} className="pt-4 text-[23px] font-bold leading-snug text-[#0B3B63]">
              <Inline text={block.slice(3)} />
            </h2>
          );
        }

        const lines = block.split("\n");
        if (lines.every((line) => /^\s*[-*]\s+/.test(line))) {
          return (
            <ul key={index} className="list-disc space-y-2 pl-6 marker:text-[#17BEBB]">
              {lines.map((line, i) => (
                <li key={i}>
                  <Inline text={line.replace(/^\s*[-*]\s+/, "")} />
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={index}>
            {lines.map((line, i) => (
              <span key={i}>
                {i > 0 && <br />}
                <Inline text={line} />
              </span>
            ))}
          </p>
        );
      })}
    </div>
  );
}
