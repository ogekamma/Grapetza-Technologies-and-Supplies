import Logo from './Logo'
import { navLinks } from '../data/content'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Logo size={38} />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-grape-100/60">
              Your trusted value added reseller for enterprise hardware,
              software and managed IT services.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-grape-100/60 transition-all duration-200 hover:pl-1 hover:text-lime-brand"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-grape-100/60">
              <li>grapetzatech@gmail.com</li>
              <li>+234 8031571423</li>
              <li>Lagos, Nigeria</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-grape-100/40 sm:flex-row">
          <p>
            © 2026 GRAPETZA Technologies &amp; Supplies. All rights reserved.
          </p>
          
        </div>
      </div>
    </footer>
  );
}
