const steps = [
  {
    n: "01",
    title: "Call the shop",
    body:
      "Call 916.706.1886 or come by 6161 Power Inn Road, Suite C. Tell us the car, what you&rsquo;re running, and what you want — lift, drop, coilovers, air, or just tires and alignment.",
    note: "Moe usually answers",
  },
  {
    n: "02",
    title: "Fitment consult",
    body:
      "We go over what your vehicle will actually accept and what the trade-offs are — clearance, ride quality, wheel offset, tire size. Then we tell you a real price with parts and labor separated, before you commit.",
    note: "No surprise upcharges",
  },
  {
    n: "03",
    title: "Order what we don&rsquo;t stock",
    body:
      "Custom wheels, specialty tires, lift kits — we order through our distributor network. Most special orders are at the shop in one to three business days. We&rsquo;ll let you know the day they arrive.",
    note: "1–3 business days typical",
  },
  {
    n: "04",
    title: "Install in our bay",
    body:
      "The work happens in our shop, on our lift, with our techs. Mod jobs include alignment as part of the install — not a separate trip to another place. We close out the dash lights, hand the keys back, and you drive away.",
    note: "Alignment included",
  },
];

export function Procedure() {
  return (
    <section id="how" className="border-b-2 border-rule bg-newsprint">
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 md:py-28">
        <div className="tk-mono text-[10px] font-semibold tracking-[0.22em] text-broadsheet-red">[ 05 / PROCEDURE ]</div>
        <h2 className="tk-display mt-4 font-bold uppercase leading-[0.9] tracking-tight text-ink"
            style={{ fontSize: "clamp(2.4rem, 5.5vw, 4.5rem)" }}>
          Four steps. <br /> No mystery.
        </h2>
        <div className="mt-12 grid gap-0 border-2 border-rule md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div
              key={s.n}
              className={`relative bg-newsprint p-7 ${
                i > 0 ? "md:border-l-2 md:border-rule" : ""
              } ${i > 0 && i % 2 === 0 ? "border-t-2 border-rule md:border-t-0" : ""} ${
                i === 1 ? "border-t-2 border-rule md:border-t-0" : ""
              } ${i === 3 ? "border-t-2 border-rule md:border-t-0" : ""}`}
            >
              <div className="tk-mono text-[10px] font-semibold tracking-[0.22em] text-broadsheet-red">PROCESS STEP</div>
              <div className="tk-display mt-2 text-7xl font-bold leading-none text-ink tabular-nums">{s.n}</div>
              <h3 className="tk-display mt-5 text-2xl font-bold uppercase leading-tight text-ink"
                  dangerouslySetInnerHTML={{ __html: s.title }} />
              <p
                className="mt-3 text-[14px] leading-relaxed text-ink"
                dangerouslySetInnerHTML={{ __html: s.body }}
              />
              <div className="tk-mono mt-6 inline-flex border border-rule px-2 py-1 text-[10px] font-medium tracking-[0.15em] text-ink">
                + {s.note}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
