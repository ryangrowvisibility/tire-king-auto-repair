export function Visit() {
  const hours = [
    ["MON", "08:00 – 17:30"],
    ["TUE", "08:00 – 17:30"],
    ["WED", "08:00 – 17:30"],
    ["THU", "08:00 – 17:30"],
    ["FRI", "08:00 – 17:30"],
    ["SAT", "08:00 – 17:00"],
    ["SUN", "CLOSED"],
  ];
  return (
    <section id="visit" className="bg-newsprint">
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 md:py-28">
        <div className="tk-mono text-[10px] font-semibold tracking-[0.22em] text-broadsheet-red">[ 09 / VISIT ]</div>
        <h2 className="tk-display mt-4 font-bold uppercase leading-[0.92] tracking-tight text-ink"
            style={{ fontSize: "clamp(2.6rem, 6vw, 5rem)" }}>
          6161 Power Inn Road, <br /> Suite C.
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-0 border-2 border-rule lg:grid-cols-[1.4fr_1fr]">
          <div className="bg-ink p-8 text-newsprint sm:p-12">
            <div className="tk-mono text-[10px] font-semibold tracking-[0.22em] text-broadsheet-red">/// CALL · 916.706.1886</div>
            <a
              href="tel:+19167061886"
              className="tk-display mt-4 block font-bold uppercase leading-[0.88] tracking-tight text-newsprint hover:text-broadsheet-red"
              style={{ fontSize: "clamp(3rem, 7vw, 6rem)" }}
            >
              916.706.1886
            </a>
            <div className="tk-mono mt-3 text-[11px] tracking-[0.2em] text-newsprint/70">
              MOE PICKS UP · DESCRIBE THE VEHICLE AND THE JOB
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <div>
                <div className="tk-mono text-[10px] font-semibold tracking-[0.22em] text-newsprint/55">EMAIL</div>
                <a
                  href="mailto:tireking0786@gmail.com"
                  className="mt-2 block text-base font-semibold text-newsprint hover:text-broadsheet-red break-all"
                >
                  tireking0786@gmail.com
                </a>
              </div>
              <div>
                <div className="tk-mono text-[10px] font-semibold tracking-[0.22em] text-newsprint/55">ADDRESS</div>
                <div className="mt-2 text-sm leading-snug text-newsprint/85">
                  6161 Power Inn Rd<br />Suite C · Sacramento, CA 95824
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-0">
              <a
                href="https://www.google.com/maps/search/?api=1&query=6161+Power+Inn+Rd+Suite+C+Sacramento+CA+95824"
                target="_blank"
                rel="noopener noreferrer"
                className="tk-mono inline-flex items-center gap-2 border-2 border-broadsheet-red bg-broadsheet-red px-5 py-3.5 text-[12px] font-bold tracking-[0.12em] text-bone hover:bg-broadsheet-red-deep"
              >
                GET DIRECTIONS <span aria-hidden="true">{">>>"}</span>
              </a>
              <a
                href="tel:+19167061886"
                className="tk-mono inline-flex items-center gap-2 border-2 border-l-0 border-newsprint px-5 py-3.5 text-[12px] font-bold tracking-[0.12em] text-newsprint hover:bg-newsprint hover:text-ink"
              >
                CALL NOW
              </a>
            </div>
          </div>
          <div className="border-t-2 border-rule bg-newsprint p-8 sm:p-12 lg:border-l-2 lg:border-t-0">
            <div className="tk-mono text-[10px] font-semibold tracking-[0.22em] text-broadsheet-red">/// HOURS</div>
            <dl className="mt-5 divide-y divide-rule-soft">
              {hours.map(([d, h]) => {
                const closed = h === "CLOSED";
                return (
                  <div key={d} className="flex items-center justify-between py-3">
                    <dt className="tk-mono text-[12px] font-semibold tracking-[0.22em] text-ink">{d}</dt>
                    <dd className={`tk-mono text-[12px] tabular-nums tracking-[0.16em] ${closed ? "text-broadsheet-red" : "text-ink"}`}>
                      {h}
                    </dd>
                  </div>
                );
              })}
            </dl>
            <p className="mt-7 text-[13px] leading-relaxed text-ink-soft">
              Walk-ins are fine for tires, alignment, and brakes. For lift kits, drops, coilovers and air suspension, a phone call first lets us check the calendar and order parts before you make the trip.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
