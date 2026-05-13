const rows = [
  { topic: "Lift kit on a half-ton truck", basic: "Politely declined or sent to dealer", tk: "Routine — A.01 capability" },
  { topic: "Coilover install + ride-height set", basic: "Charged extra, often skipped corner-weight balance", tk: "Standard procedure with corner balance" },
  { topic: "Custom wheel fitment / offset spec", basic: "&ldquo;Order what you want, we&rsquo;ll mount it&rdquo;", tk: "We spec the fitment first, then order" },
  { topic: "Air suspension partial-job rescue", basic: "&ldquo;We don&rsquo;t touch other people&rsquo;s air&rdquo;", tk: "We finish ours, we won&rsquo;t patch a stranger&rsquo;s" },
  { topic: "Alignment after suspension change", basic: "Often skipped or pushed to a third shop", tk: "Included where it belongs — same visit" },
  { topic: "TPMS reprogram after new wheels", basic: "&ldquo;Drive a few miles, it&rsquo;ll learn&rdquo;", tk: "Diagnosed and reprogrammed on the spot" },
];

export function VsBasic() {
  return (
    <section className="border-b-2 border-rule bg-newsprint-deep">
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 md:py-28">
        <div className="tk-mono text-[10px] font-semibold tracking-[0.22em] text-broadsheet-red">[ 04 / SIDE-BY-SIDE ]</div>
        <h2 className="tk-display mt-4 font-bold uppercase leading-[0.9] tracking-tight text-ink"
            style={{ fontSize: "clamp(2.4rem, 5.5vw, 4.5rem)" }}>
          Tire King vs the basic tire shop.
        </h2>
        <p className="mt-6 max-w-3xl text-[16px] leading-relaxed text-ink">
          Most local tire shops can mount and balance. Fewer can fit, spec, and finish enthusiast modification work without it turning into a months-long saga. Here&rsquo;s the honest read of what we do that the place down the street usually won&rsquo;t.
        </p>
        <div className="mt-12 border-2 border-rule bg-newsprint">
          <div className="hidden grid-cols-[1fr_1fr_1fr] border-b-2 border-rule md:grid">
            <div className="tk-mono p-4 text-[10px] font-semibold tracking-[0.22em] text-ink-soft">REQUEST</div>
            <div className="tk-mono border-l-2 border-rule p-4 text-[10px] font-semibold tracking-[0.22em] text-ink-soft">BASIC TIRE SHOP</div>
            <div className="tk-mono border-l-2 border-rule bg-ink p-4 text-[10px] font-semibold tracking-[0.22em] text-broadsheet-red">TIRE KING</div>
          </div>
          {rows.map((r, i) => (
            <div
              key={i}
              className={`grid grid-cols-1 md:grid-cols-[1fr_1fr_1fr] ${
                i > 0 ? "border-t-2 border-rule" : ""
              }`}
            >
              <div className="p-5">
                <div className="tk-mono text-[10px] font-medium tracking-[0.18em] text-broadsheet-red md:hidden">REQUEST</div>
                <div className="tk-display mt-1 text-lg font-bold uppercase leading-snug text-ink md:mt-0">{r.topic}</div>
              </div>
              <div className="border-t-2 border-rule p-5 text-[14px] leading-relaxed text-ink-soft md:border-l-2 md:border-t-0">
                <div className="tk-mono text-[10px] font-medium tracking-[0.18em] text-ink-soft md:hidden">BASIC TIRE SHOP</div>
                <div className="mt-1 md:mt-0" dangerouslySetInnerHTML={{ __html: r.basic }} />
              </div>
              <div className="border-t-2 border-rule bg-ink p-5 text-[14px] leading-relaxed text-newsprint md:border-l-2 md:border-t-0">
                <div className="tk-mono text-[10px] font-medium tracking-[0.18em] text-broadsheet-red md:hidden">TIRE KING</div>
                <div className="mt-1 md:mt-0" dangerouslySetInnerHTML={{ __html: r.tk }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
