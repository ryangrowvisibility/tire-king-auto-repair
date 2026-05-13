export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-rule bg-newsprint">
      <div className="mx-auto flex max-w-[1400px] items-stretch justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-3 py-3" aria-label="Tire King Auto Repair home">
          <span className="grid h-10 w-10 place-items-center bg-ink text-newsprint">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
              <path d="M12 3v18M3 12h18" stroke="currentColor" strokeWidth="2" />
            </svg>
          </span>
          <span className="tk-display text-[16px] font-bold leading-none tracking-tight text-ink">
            <span className="block uppercase">TIRE KING<span className="text-broadsheet-red">®</span></span>
            <span className="tk-mono mt-1 block text-[10px] font-medium tracking-[0.18em] text-ink-soft">AUTO · WHEEL · SUSPENSION · EST. SAC</span>
          </span>
        </a>
        <nav className="hidden items-center gap-0 lg:flex">
          {[
            { href: "#cap", label: "CAPABILITIES" },
            { href: "#mods", label: "MOD WORK" },
            { href: "#how", label: "PROCEDURE" },
            { href: "#talk", label: "REVIEWS" },
            { href: "#visit", label: "VISIT" },
          ].map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="tk-mono border-l border-rule-soft px-4 py-5 text-[11px] font-semibold tracking-[0.16em] text-ink transition-colors hover:bg-ink hover:text-newsprint"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="tel:+19167061886"
          className="tk-mono flex items-center gap-2 border-l-2 border-rule bg-broadsheet-red px-5 text-[12px] font-bold tracking-[0.12em] text-bone hover:bg-broadsheet-red-deep"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 4h4l2 5-3 2a12 12 0 005 5l2-3 5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" fill="currentColor" />
          </svg>
          <span className="tabular-nums">916.706.1886</span>
        </a>
      </div>
    </header>
  );
}
