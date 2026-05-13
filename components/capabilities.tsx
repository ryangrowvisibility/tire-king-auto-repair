const cats = [
  {
    n: "A.01",
    name: "Lift Kits",
    sub: "INSTALL · TRUCK / SUV",
    body:
      "Suspension lift kits, body lifts, and leveling kits. Moe walks you through fitment options — tire size, wheel offset, what your factory geometry will accept, what it won&rsquo;t — before anything is ordered. The install is clean and the wheel alignment is part of the package, not an upsell.",
    tags: ["Spacers", "Suspension lift", "Body lift", "Leveling kits"],
    accent: true,
  },
  {
    n: "A.02",
    name: "Lowering Kits",
    sub: "INSTALL · CAR / TRUCK",
    body:
      "Lowering springs and drop spindles. We tell you up front what your fender clearance, ride quality, and tire wear will look like after a drop — not after you&rsquo;ve already paid. If a kit won&rsquo;t deliver what you want, we say so.",
    tags: ["Springs", "Drop spindles", "Coil compression"],
  },
  {
    n: "A.03",
    name: "Coilovers",
    sub: "INSTALL · TUNE · SET HEIGHT",
    body:
      "Full coilover installation, including initial corner-weight balance and ride-height setting per your spec. We&rsquo;ll explain damping clicks and stiffness so you can actually tune the car after you take it home — not just dial guesses.",
    tags: ["Install", "Set ride height", "Damping intro", "Alignment"],
  },
  {
    n: "A.04",
    name: "Air Suspension",
    sub: "INSTALL · BAG / MANIFOLD",
    body:
      "Air-ride install — bags, manifolds, compressors, tanks. Done in a real shop, on a real lift, by techs who&rsquo;ve done it before. We will not patch a half-installed kit a friend started; we&rsquo;ll fix one we install ourselves.",
    tags: ["Bag install", "Manifold + tank", "Compressor", "Tuning"],
  },
  {
    n: "B.01",
    name: "Tires & Wheels",
    sub: "MOUNT · BAL · FITMENT",
    body:
      "Tire sales — passenger, light truck, performance. Custom wheel sourcing and fitment is one of our specialties: we&rsquo;ll spec offset, backspacing, and stud pattern correctly the first time. Once parts arrive, mount and balance is typically finished in under an hour.",
    tags: ["Mount & balance", "Custom wheels", "Fitment specialist"],
  },
  {
    n: "B.02",
    name: "Alignment",
    sub: "FULL · 4-WHEEL · POST-INSTALL",
    body:
      "Toe, camber, caster, steering-wheel centering on modern equipment. Required after any suspension work — a lifted truck with stock alignment will eat a new set of tires in months. We include it where it belongs.",
    tags: ["Toe / camber / caster", "Post-install", "Steering centering"],
  },
  {
    n: "B.03",
    name: "Brake Service",
    sub: "PADS · ROTORS · LINES",
    body:
      "Pads, rotors, and hydraulic line work. If you&rsquo;re running bigger wheels or upgraded brakes after a lift or drop, we&rsquo;ll spec the right combo. Plain pad-and-rotor work also welcome — we don&rsquo;t look down on bread-and-butter service.",
    tags: ["Pads + rotors", "Caliper work", "Brake lines", "Big-brake"],
  },
  {
    n: "B.04",
    name: "TPMS",
    sub: "DIAG · REPROGRAM · REPLACE",
    body:
      "Tire-pressure-monitoring sensor diagnosis and replacement. New wheels usually need new TPMS, and the dash light is not a suggestion — we&rsquo;ll diagnose, replace, and reprogram so the light goes off and stays off.",
    tags: ["Sensor diag", "Replace", "Reprogram"],
  },
];

export function Capabilities() {
  return (
    <section id="cap" className="border-b-2 border-rule bg-newsprint">
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 md:py-28">
        <div className="grid gap-6 md:grid-cols-[1fr_2fr] md:gap-12">
          <div>
            <div className="tk-mono text-[10px] font-semibold tracking-[0.22em] text-broadsheet-red">[ 03 / CAPABILITIES ]</div>
            <h2 className="tk-display mt-4 font-bold uppercase leading-[0.9] tracking-tight text-ink"
                style={{ fontSize: "clamp(2.6rem, 6vw, 5rem)" }}>
              Mod work. <br /> Tire work. <br /> The complete shop.
            </h2>
          </div>
          <div>
            <p className="text-[17px] leading-relaxed text-ink">
              Two ways to think about Tire King. <strong className="text-broadsheet-red">Category A</strong> is the enthusiast-mod work most chain tire shops decline — lifts, drops, coilovers, air. <strong className="text-broadsheet-red">Category B</strong> is the everyday tire, wheel, alignment, and brake work every car needs. We do both, with the same techs, in the same bays.
            </p>
            <div id="mods" className="mt-7 grid grid-cols-2 gap-0 border-2 border-rule">
              <div className="border-r-2 border-rule bg-newsprint p-5">
                <div className="tk-mono text-[10px] font-semibold tracking-[0.22em] text-broadsheet-red">CATEGORY A</div>
                <div className="tk-display mt-2 text-2xl font-bold uppercase leading-none">Mod work</div>
                <div className="tk-mono mt-2 text-[10px] tracking-[0.16em] text-ink-soft">A.01 — A.04</div>
              </div>
              <div className="bg-ink p-5 text-newsprint">
                <div className="tk-mono text-[10px] font-semibold tracking-[0.22em] text-newsprint/60">CATEGORY B</div>
                <div className="tk-display mt-2 text-2xl font-bold uppercase leading-none">Routine</div>
                <div className="tk-mono mt-2 text-[10px] tracking-[0.16em] text-newsprint/65">B.01 — B.04</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-0 border-2 border-rule md:grid-cols-2 lg:grid-cols-4">
          {cats.map((c, i) => (
            <article
              key={c.n}
              className={`relative flex flex-col p-7 ${
                c.accent ? "bg-broadsheet-red text-bone" : "bg-newsprint text-ink"
              } ${i % 2 === 1 ? "md:border-l-2 md:border-rule" : ""} ${
                i >= 2 ? "md:border-t-2 md:border-rule" : ""
              } ${i % 4 === 1 || i % 4 === 2 || i % 4 === 3 ? "lg:border-l-2 lg:border-rule" : ""} ${
                i >= 4 ? "lg:border-t-2 lg:border-rule" : "lg:border-t-0"
              } lg:border-t-0`}
            >
              <div
                className={`tk-mono text-[10px] font-semibold tracking-[0.22em] ${
                  c.accent ? "text-bone/80" : "text-broadsheet-red"
                }`}
              >
                /// {c.n}
              </div>
              <h3
                className={`tk-display mt-3 text-3xl font-bold uppercase leading-[0.95] tracking-tight ${
                  c.accent ? "text-bone" : "text-ink"
                }`}
              >
                {c.name}
              </h3>
              <div
                className={`tk-mono mt-3 text-[10px] font-medium tracking-[0.18em] ${
                  c.accent ? "text-bone/85" : "text-ink-soft"
                }`}
              >
                {c.sub}
              </div>
              <p
                className={`mt-5 text-[14px] leading-relaxed ${
                  c.accent ? "text-bone/95" : "text-ink"
                }`}
                dangerouslySetInnerHTML={{ __html: c.body }}
              />
              <div className="mt-6 flex flex-wrap gap-1.5">
                {c.tags.map((t) => (
                  <span
                    key={t}
                    className={`tk-mono inline-flex items-center border px-2 py-1 text-[10px] tracking-[0.12em] ${
                      c.accent
                        ? "border-bone/40 text-bone"
                        : "border-rule-soft text-ink-soft"
                    }`}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
