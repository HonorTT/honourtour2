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
     | a | b |           a table (first row = header, a |---| row is skipped)

   Live package numbers, so an article never shows an old price:
     {{price:slug}}        the package's price, e.g. 8,430
     {{price:slug:+1800}}  price plus 1,800 (a worked example)
     {{price:slug:x2}}     price times 2 (for two people)
     {{days:slug}}  {{nights:slug}}
   A slug with no live package shows "—" so a wrong number is never printed.

   An empty line starts a new paragraph.
========================================================= */

const inr = (n) => Number(n).toLocaleString("en-IN");

/** Replaces {{price:slug}}-style tokens with the live package values. */
export function fillPackageTokens(text, packages) {
  return text.replace(/\{\{(price|days|nights):([a-z0-9-]+)(?::([x+])(\d+))?\}\}/g, (_, field, slug, op, amount) => {
    const pkg = packages?.[slug];
    const value = Number(pkg?.[field]);
    if (!pkg || !Number.isFinite(value) || value <= 0) return "—";
    if (field !== "price") return String(value);
    const n = op === "x" ? value * Number(amount) : op === "+" ? value + Number(amount) : value;
    return inr(n);
  });
}

const isTableRow = (line) => /^\s*\|.*\|\s*$/.test(line);
const cells = (line) => line.trim().replace(/^\||\|$/g, "").split("|").map((cell) => cell.trim());

/** Only site paths and web links become links. */
const safeHref = (href) => (/^(https?:\/\/|\/|tel:\+?[0-9]+$|mailto:)/.test(href) ? href : null);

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

export default function BlogBody({ text = "", packages = {} }) {
  const blocks = fillPackageTokens(String(text), packages)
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

        // "# Title" repeats the page heading; the article title is already the H1.
        if (block.startsWith("# ")) return null;

        const lines = block.split("\n");
        if (lines.length > 1 && lines.every(isTableRow)) {
          const rows = lines.filter((line) => !/^\s*\|[\s:|-]+\|\s*$/.test(line)).map(cells);
          const [head, ...body] = rows;
          return (
            <div key={index} className="overflow-x-auto rounded-[12px] border border-[#E2E8F0]">
              <table className="w-full min-w-[480px] border-collapse text-left text-[15px] leading-[1.6]">
                <thead className="bg-[#F1F5F9] text-[#0B3B63]">
                  <tr>
                    {head.map((cell, i) => (
                      <th key={i} className="px-4 py-3 font-bold">
                        <Inline text={cell} />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {body.map((row, r) => (
                    <tr key={r} className="border-t border-[#E2E8F0]">
                      {row.map((cell, i) => (
                        <td key={i} className="px-4 py-3 align-top">
                          <Inline text={cell} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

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

        if (lines.every((line) => /^\s*\d+\.\s+/.test(line))) {
          return (
            <ol key={index} className="list-decimal space-y-2 pl-6 marker:font-semibold marker:text-[#0B3B63]">
              {lines.map((line, i) => (
                <li key={i}>
                  <Inline text={line.replace(/^\s*\d+\.\s+/, "")} />
                </li>
              ))}
            </ol>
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
