export function Footer() {
  return (
    <footer className="border-t-2 border-rule bg-ink text-newsprint">
      <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center bg-newsprint text-ink">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
                  <path d="M12 3v18M3 12h18" stroke="currentColor" strokeWidth="2" />
                </svg>
              </span>
              <div className="tk-display text-lg font-bold uppercase leading-none">
                TIRE KING<span className="text-broadsheet-red">®</span>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-newsprint/70">
              South Sacramento&rsquo;s tire, wheel, and suspension shop on Power Inn Road. Lift kits, lowering kits, coilovers, air suspension — the work other shops decline. Tire King LLC.
            </p>
          </div>
          <div>
            <div className="tk-mono text-[10px] font-semibold tracking-[0.22em] text-broadsheet-red">CONTACT</div>
            <ul className="mt-3 space-y-2 text-sm">
              <li><a href="tel:+19167061886" className="text-newsprint hover:text-broadsheet-red tabular-nums">916.706.1886</a></li>
              <li><a href="mailto:tireking0786@gmail.com" className="text-newsprint hover:text-broadsheet-red break-all">tireking0786@gmail.com</a></li>
              <li className="text-newsprint/70">6161 Power Inn Rd · Suite C<br />Sacramento, CA 95824</li>
            </ul>
          </div>
          <div>
            <div className="tk-mono text-[10px] font-semibold tracking-[0.22em] text-broadsheet-red">HOURS</div>
            <ul className="tk-mono mt-3 space-y-1.5 text-sm tracking-[0.1em] text-newsprint/80 tabular-nums">
              <li>MON – FRI &nbsp; 08:00 – 17:30</li>
              <li>SAT &nbsp; 08:00 – 17:00</li>
              <li>SUN &nbsp; <span className="text-broadsheet-red">CLOSED</span></li>
            </ul>
          </div>
          <div>
            <div className="tk-mono text-[10px] font-semibold tracking-[0.22em] text-broadsheet-red">FIND US</div>
            <ul className="mt-3 space-y-2 text-sm">
              <li><a href="https://www.facebook.com/tireking916" target="_blank" rel="noopener noreferrer" className="text-newsprint/90 hover:text-broadsheet-red">Facebook</a></li>
              <li><a href="https://www.instagram.com/tireking916/" target="_blank" rel="noopener noreferrer" className="text-newsprint/90 hover:text-broadsheet-red">Instagram</a></li>
              <li><a href="https://www.yelp.com/biz/tire-king-sacramento-4" target="_blank" rel="noopener noreferrer" className="text-newsprint/90 hover:text-broadsheet-red">Yelp</a></li>
            </ul>
          </div>
        </div>
        <div className="tk-mono mt-14 flex flex-col gap-3 border-t border-newsprint/15 pt-6 text-[10px] tracking-[0.2em] text-newsprint/55 sm:flex-row sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} TIRE KING LLC · 6161 POWER INN RD · SACRAMENTO CA</div>
          <div>REV 5.0 · UNIT D-01 · POWER INN</div>
        </div>
      </div>
    </footer>
  );
}
