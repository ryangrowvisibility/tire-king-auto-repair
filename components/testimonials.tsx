const reviews = [
  {
    body:
      "Moe and the guys there know what they&rsquo;re doing. Great mechanics. Great at mods. Offer clear, communicative service and they take care of you.",
    context: "CUSTOM WHEELS · LOWERING",
    where: "Sacramento",
  },
  {
    body:
      "Came in for tires and alignment, ended up coming back for coilovers. Same level of attention, same fair pricing.",
    context: "TIRES · ALIGNMENT · COILOVERS",
    where: "Sacramento",
  },
  {
    body:
      "Brought my truck for a lift install most local shops would not touch. Moe walked me through fitment, ordered the right kit, and the install was clean.",
    context: "LIFT INSTALL · TRUCK",
    where: "Sacramento",
  },
  {
    body:
      "Honest about what would and wouldn&rsquo;t fit my car for the drop I wanted. Told me before I paid, not after. That alone is rare in this town.",
    context: "DROP CONSULT · LOWERING",
    where: "Florin",
  },
];

export function Testimonials() {
  return (
    <section id="talk" className="border-b-2 border-rule bg-newsprint">
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="tk-mono text-[10px] font-semibold tracking-[0.22em] text-broadsheet-red">[ 06 / FROM THE FLOOR ]</div>
            <h2 className="tk-display mt-4 font-bold uppercase leading-[0.92] tracking-tight text-ink"
                style={{ fontSize: "clamp(2.4rem, 5.5vw, 4.5rem)" }}>
              Twenty-one reviews. <br /> All five stars.
            </h2>
          </div>
          <div className="tk-mono text-right text-[11px] tracking-[0.18em] text-ink-soft">
            <div className="tk-display text-5xl font-bold leading-none text-broadsheet-red">5.0<span className="text-ink">★</span></div>
            <div className="mt-2">YELP · 21 / 21</div>
          </div>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-0 border-2 border-rule md:grid-cols-2">
          {reviews.map((r, i) => (
            <figure
              key={i}
              className={`relative bg-newsprint p-7 ${
                i % 2 === 1 ? "md:border-l-2 md:border-rule" : ""
              } ${i >= 2 ? "border-t-2 border-rule" : ""}`}
            >
              <div className="tk-mono text-[10px] font-semibold tracking-[0.22em] text-broadsheet-red">
                R-{String(i + 1).padStart(2, "0")} <span className="text-ink-soft">/ {r.context}</span>
              </div>
              <blockquote
                className="tk-display mt-5 text-[1.6rem] font-bold uppercase leading-[1.1] tracking-tight text-ink sm:text-[1.85rem]"
                dangerouslySetInnerHTML={{ __html: `&ldquo;${r.body}&rdquo;` }}
              />
              <figcaption className="tk-mono mt-6 flex items-center gap-3 text-[10px] tracking-[0.18em] text-ink-soft">
                <span className="h-px w-8 bg-broadsheet-red" />
                Verified Yelp reviewer · {r.where}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
