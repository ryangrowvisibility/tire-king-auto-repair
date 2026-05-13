export function Hero() {
  return (
    <section id="top" className="relative border-b-2 border-rule bg-newsprint">
      {/* top meta bar */}
      <div className="border-b border-rule-soft">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 px-5 py-3 sm:px-8">
          <div className="tk-mono flex items-center gap-3 text-[10px] font-medium tracking-[0.18em] text-ink-soft">
            <span className="inline-flex h-2 w-2 bg-broadsheet-red" />
            <span>UNIT D-01 · POWER INN RD · SACRAMENTO CA 95824</span>
          </div>
          <div className="tk-mono text-[10px] font-medium tracking-[0.18em] text-ink-soft">
            ISSUE 026 · REV 5.0 · TIRE / WHEEL / SUSPENSION
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 pt-14 pb-20 sm:px-8 md:pt-20 lg:grid-cols-[2fr_1fr] lg:gap-14 lg:pt-24">
        {/* LEFT — display column */}
        <div className="relative">
          <div className="tk-mono inline-flex items-center gap-2 border border-rule px-3 py-1.5 text-[10px] font-semibold tracking-[0.22em] text-ink">
            <span className="inline-block h-2 w-2 bg-broadsheet-red" />
            <span>[ TIRE KING / SOUTH SACRAMENTO / OPEN ]</span>
          </div>
          <h1 className="tk-display mt-6 font-bold uppercase leading-[0.86] tracking-[-0.02em] text-ink"
              style={{ fontSize: "clamp(3.25rem, 11vw, 9rem)" }}>
            The lift kit<br />
            <span className="text-broadsheet-red">other shops</span><br />
            won&rsquo;t touch.<span className="text-broadsheet-red">®</span>
          </h1>
          <p className="mt-9 max-w-2xl text-lg leading-relaxed text-ink sm:text-xl">
            South Sacramento&rsquo;s tire and wheel specialist on Power Inn Road. Moe and the team take the enthusiast jobs the chain stores decline — lift kits, lowering kits, coilovers, full air suspension. Tires and alignment too, done right and done quickly.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-0">
            <a
              href="tel:+19167061886"
              className="tk-mono inline-flex items-center gap-2 border-2 border-rule bg-ink px-6 py-4 text-[12px] font-bold tracking-[0.12em] text-newsprint hover:bg-broadsheet-red hover:border-broadsheet-red"
            >
              <span>CALL · 916.706.1886</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" />
              </svg>
            </a>
            <a
              href="#cap"
              className="tk-mono inline-flex items-center gap-2 border-2 border-l-0 border-rule px-6 py-4 text-[12px] font-bold tracking-[0.12em] text-ink hover:bg-ink hover:text-newsprint"
            >
              CAPABILITIES <span aria-hidden="true">{">>>"}</span>
            </a>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-0 border-2 border-rule">
            {[
              { k: "RATING", v: "5.0★", sub: "21 / 21 five-star" },
              { k: "FOCUS", v: "MOD WORK", sub: "lift · drop · air" },
              { k: "LOCALE", v: "POWER INN", sub: "south sacramento" },
            ].map((s, i) => (
              <div
                key={s.k}
                className={`p-5 ${i > 0 ? "border-l-2 border-rule" : ""}`}
              >
                <div className="tk-mono text-[10px] font-medium tracking-[0.22em] text-ink-soft">/// {s.k}</div>
                <div className="tk-display mt-3 text-3xl font-bold leading-none text-ink sm:text-4xl">{s.v}</div>
                <div className="tk-mono mt-2 text-[10px] font-medium uppercase tracking-[0.15em] text-ink-soft">{s.sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — telemetry panel */}
        <aside className="relative border-2 border-rule bg-bone p-6">
          <div className="tk-mono flex items-center justify-between border-b-2 border-rule pb-3 text-[10px] font-semibold tracking-[0.18em] text-ink">
            <span>[ SHOP CAPABILITY MANIFEST ]</span>
            <span className="text-broadsheet-red">●</span>
          </div>
          <dl className="mt-5 space-y-3">
            {[
              ["LIFT KITS", "INSTALL"],
              ["LOWERING KITS", "INSTALL"],
              ["COILOVERS", "INSTALL · TUNE"],
              ["AIR SUSPENSION", "INSTALL"],
              ["CUSTOM WHEELS", "FITMENT · SOURCING"],
              ["TIRE MOUNT + BAL", "ROUTINE"],
              ["ALIGNMENT", "FULL · 4-WHEEL"],
              ["BRAKE SERVICE", "ROUTINE"],
              ["TPMS", "DIAG + REPLACE"],
            ].map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between gap-3 border-b border-rule-soft pb-2">
                <dt className="tk-mono text-[11px] font-semibold tracking-[0.14em] text-ink">{k}</dt>
                <dd className="tk-mono text-[10px] font-medium tracking-[0.12em] text-ink-soft">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 border-2 border-rule bg-ink p-4 text-newsprint">
            <div className="tk-mono text-[10px] font-semibold tracking-[0.22em] text-newsprint/60">/// LEAD TECH</div>
            <div className="tk-display mt-2 text-3xl font-bold uppercase leading-none">MOE</div>
            <div className="tk-mono mt-2 text-[10px] tracking-[0.15em] text-newsprint/75">
              Walks each install through fitment, ordering, and tune. Then signs off.
            </div>
          </div>
        </aside>
      </div>

      {/* bottom marquee strip */}
      <div className="border-t-2 border-rule bg-ink text-newsprint">
        <div className="overflow-hidden">
          <div className="tk-marquee tk-mono flex w-max items-center gap-10 py-3 text-[11px] font-medium tracking-[0.2em]">
            {[
              "LIFT KITS","LOWERING KITS","COILOVERS","AIR SUSPENSION","CUSTOM WHEELS","ALIGNMENT","TIRE REPAIR","BRAKE SERVICE","TPMS","LIFT KITS","LOWERING KITS","COILOVERS","AIR SUSPENSION","CUSTOM WHEELS","ALIGNMENT","TIRE REPAIR","BRAKE SERVICE","TPMS",
            ].map((s, i) => (
              <span key={i} className="flex items-center gap-10">
                <span className="text-broadsheet-red">+</span>
                <span>{s}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
