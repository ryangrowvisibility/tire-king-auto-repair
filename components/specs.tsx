export function Specs() {
  const rows = [
    { k: "ESTABLISHED", v: "Tire King LLC · active CA entity" },
    { k: "ADDRESS", v: "6161 Power Inn Rd, Suite C · Sacramento, CA 95824" },
    { k: "HOURS", v: "Mon–Fri 08:00–17:30 · Sat 08:00–17:00 · Sun closed" },
    { k: "RATING", v: "5.0★ across 21 Yelp reviews · 45 customer photos" },
    { k: "SPECIALTIES", v: "Lift kits · lowering kits · coilovers · air suspension" },
    { k: "AREA SERVED", v: "South Sacramento · Power Inn · Lemon Hill · Florin · Meadowview · Elk Grove" },
  ];
  return (
    <section className="border-b-2 border-rule bg-newsprint">
      <div className="mx-auto grid max-w-[1400px] grid-cols-12 gap-0 px-5 sm:px-8">
        <div className="col-span-12 border-b border-rule-soft py-5 md:col-span-4 md:border-b-0 md:border-r md:border-rule-soft md:py-7">
          <div className="tk-mono text-[10px] font-semibold tracking-[0.22em] text-ink-soft">[ 01 / SHOP SHEET ]</div>
          <h2 className="tk-display mt-3 text-3xl font-bold uppercase leading-none text-ink sm:text-4xl">
            The basics, on the record.
          </h2>
        </div>
        <dl className="col-span-12 grid grid-cols-1 md:col-span-8 md:grid-cols-2">
          {rows.map((r, i) => (
            <div
              key={r.k}
              className={`flex flex-col gap-1 py-5 ${
                i % 2 === 0 ? "md:border-r md:border-rule-soft md:pr-7" : "md:pl-7"
              } ${i > 1 ? "md:border-t md:border-rule-soft" : ""} ${
                i > 0 && i < 2 ? "border-t border-rule-soft md:border-t-0" : ""
              } ${i >= 2 ? "border-t border-rule-soft" : ""}`}
            >
              <dt className="tk-mono text-[10px] font-semibold tracking-[0.2em] text-broadsheet-red">/// {r.k}</dt>
              <dd className="text-[15px] leading-relaxed text-ink">{r.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
