import FAQAccordion from "@/components/common/FAQAccordion";
import JsonLd from "@/components/common/JsonLd";
import { faqSchema } from "@/lib/seo";

/* =========================================================
   SEO GUIDE BLOCK
   A plain reading section for pages that were mostly cards
   and links: a heading, a short intro, a few titled blocks
   (paragraph and/or bullet points) and an optional FAQ with
   its FAQPage schema. Gives visitors and Google real text
   about what the page offers.
========================================================= */

export default function SeoGuide({ heading, intro, blocks = [], faqHeading = "Frequently Asked Questions", faqs = [], tone = "white" }) {
  return (
    <section className={`px-3 py-12 sm:px-6 lg:px-8 ${tone === "grey" ? "bg-[#F7F9FC]" : "bg-white"}`}>
      <div className="mx-auto w-full max-w-[1000px]">
        {heading && <h2 className="text-[24px] font-bold text-[#0F172A] sm:text-[28px]">{heading}</h2>}
        {intro && <p className="mt-3 text-[15px] leading-[1.8] text-[#475569]">{intro}</p>}

        {blocks.length > 0 && (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {blocks.map((block) => (
              <div key={block.title} className="rounded-[14px] border border-[#E5E7EB] bg-white p-5 sm:p-6">
                <h3 className="text-[17px] font-bold text-[#0F172A]">{block.title}</h3>
                {block.text && <p className="mt-2 text-[14px] leading-[1.75] text-[#475569]">{block.text}</p>}
                {block.points?.length > 0 && (
                  <ul className="mt-3 space-y-2">
                    {block.points.map((point) => (
                      <li key={point} className="flex gap-2.5 text-[14px] leading-[1.6] text-[#475569]">
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF7A1A]" />
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        )}

        {faqs.length > 0 && (
          <div className="mt-12">
            <JsonLd schema={faqSchema(faqs)} />
            <h2 className="mb-6 text-center text-[22px] font-bold text-[#0F172A] sm:text-[26px]">{faqHeading}</h2>
            <FAQAccordion items={faqs} />
          </div>
        )}
      </div>
    </section>
  );
}
