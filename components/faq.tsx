const faqs = [
  {
    q: "Do you actually do lift kits and air suspension, or just mount tires?",
    a: "We do both. Lift kits, lowering kits, coilovers, and full air-suspension installs are the work we&rsquo;re known for in south Sacramento — most chain tire shops decline this work. Routine tires, alignment, brakes, and TPMS are also part of the daily mix; the same techs handle both.",
  },
  {
    q: "How long does it take to install a lift kit or coilovers?",
    a: "Most lift kit installs are a single full day in the shop once the parts are at the bay. Coilovers typically run half a day plus alignment. Air-suspension installs depend on what you&rsquo;re running — bag-only is shorter, full bag-and-manifold-and-tank kits run multi-day. We&rsquo;ll give you a real estimate before we start.",
  },
  {
    q: "Will my truck or car actually accept the lift / drop I want?",
    a: "Sometimes yes, sometimes no, and there&rsquo;s usually a smaller version that will. We go over fitment options — tire size, wheel offset, clearance, steering geometry — before anything is ordered, so you don&rsquo;t pay for a kit that doesn&rsquo;t fit. If what you want isn&rsquo;t possible on your vehicle, we tell you straight rather than sell you the wrong parts.",
  },
  {
    q: "Do you do alignment after a suspension change?",
    a: "Yes — and it&rsquo;s essentially mandatory. A lifted truck or dropped car on factory alignment specs will eat a new set of tires in months. Alignment is built into our suspension-work pricing rather than charged as a surprise add-on at the end.",
  },
  {
    q: "I&rsquo;ve had my air suspension half-installed by someone else. Can you finish it?",
    a: "Generally no. Air-suspension systems need to be installed as one coherent system — we won&rsquo;t take responsibility for tubing routing, manifold logic, or compressor wiring we didn&rsquo;t do ourselves, because failures in those systems usually trace back to install quality. If you want to start over with us, we&rsquo;ll do the whole install.",
  },
  {
    q: "Do you sell tires and wheels, or do I bring my own?",
    a: "Both. We sell tires across passenger, light truck, and performance lines. For wheels, we&rsquo;ll source what you want — custom-wheel ordering is one of our specialties. You can also bring your own; we&rsquo;ll mount and balance them with the same care as wheels we sold you.",
  },
  {
    q: "Where are you and when are you open?",
    a: "6161 Power Inn Road, Suite C, Sacramento 95824. Monday through Friday 8am to 5:30pm, Saturday 8am to 5pm, closed Sunday. Walk-ins for routine work are fine; mod work goes faster with a call ahead at (916) 706-1886.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="border-b-2 border-rule bg-newsprint">
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 md:py-28">
        <div className="tk-mono text-[10px] font-semibold tracking-[0.22em] text-broadsheet-red">[ 08 / FAQ ]</div>
        <h2 className="tk-display mt-4 font-bold uppercase leading-[0.92] tracking-tight text-ink"
            style={{ fontSize: "clamp(2.4rem, 5.5vw, 4.5rem)" }}>
          Common questions, plainly answered.
        </h2>
        <dl className="mt-12 grid grid-cols-1 gap-0 border-2 border-rule md:grid-cols-2">
          {faqs.map((f, i) => (
            <div
              key={f.q}
              className={`p-7 ${
                i % 2 === 1 ? "md:border-l-2 md:border-rule" : ""
              } ${i >= 2 ? "border-t-2 border-rule" : ""}`}
            >
              <dt className="tk-mono text-[10px] font-semibold tracking-[0.22em] text-broadsheet-red">
                Q-{String(i + 1).padStart(2, "0")}
              </dt>
              <div
                className="tk-display mt-3 text-xl font-bold uppercase leading-snug text-ink sm:text-2xl"
                dangerouslySetInnerHTML={{ __html: f.q }}
              />
              <dd
                className="mt-4 max-w-2xl text-[14px] leading-relaxed text-ink"
                dangerouslySetInnerHTML={{ __html: f.a }}
              />
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
