import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-brand-charcoal border-t border-gray-800">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-brand-blue to-brand-navy flex items-center justify-center shadow-lg">
                <span className="font-display text-2xl text-white">OG</span>
              </div>
              <div>
                <span className="font-display text-xl tracking-wider text-white block">
                  OG CAPITAL
                </span>
                <span className="text-xs text-brand-silver tracking-wide">
                  MOBILE WINDOW TINTING & REMOVAL
                </span>
              </div>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              The DMV's most trusted mobile window tinting expert since 2006. 
              18 years of craftsmanship, integrity, and dedication to excellence. 
              We come to you — anytime, anywhere.
            </p>
            <div className="flex items-center gap-4">
              <span className="px-3 py-1 bg-brand-blue/20 text-brand-blue text-sm rounded-full">
                ⭐ 4.9/5 Rated
              </span>
              <span className="px-3 py-1 bg-green-500/20 text-green-400 text-sm rounded-full">
                ✓ 24/7 Available
              </span>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="font-heading font-bold text-white mb-6 text-lg">Services</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/automotive" className="text-gray-400 hover:text-brand-blue transition-colors">
                  Automotive Tinting
                </Link>
              </li>
              <li>
                <Link href="/automotive#ceramic" className="text-gray-400 hover:text-brand-blue transition-colors">
                  Ceramic Tint
                </Link>
              </li>
              <li>
                <Link href="/residential" className="text-gray-400 hover:text-brand-blue transition-colors">
                  Residential Tinting
                </Link>
              </li>
              <li>
                <Link href="/commercial" className="text-gray-400 hover:text-brand-blue transition-colors">
                  Commercial Tinting
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-brand-blue transition-colors">
                  Tint Removal
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="font-heading font-bold text-white mb-6 text-lg">Contact</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+12029777483"
                  className="flex items-center gap-3 text-gray-400 hover:text-brand-blue transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full bg-brand-blue/20 flex items-center justify-center group-hover:bg-brand-blue/30 transition-colors">
                    <svg className="w-5 h-5 text-brand-blue" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                    </svg>
                  </div>
                  <span>(202) 977-7483</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@ogcapitaltint.com"
                  className="flex items-center gap-3 text-gray-400 hover:text-brand-blue transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full bg-brand-blue/20 flex items-center justify-center group-hover:bg-brand-blue/30 transition-colors">
                    <svg className="w-5 h-5 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                    </svg>
                  </div>
                  <span>info@ogcapitaltint.com</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-gray-400">
                <div className="w-10 h-10 rounded-full bg-brand-blue/20 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                </div>
                <span>
                  Serving Washington DC,<br />
                  Maryland & Virginia
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} OG Capital Mobile Window Tinting & Removal. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm">
            Serving the DMV with excellence since 2006.
          </p>
        </div>
      </div>
    </footer>
  )
}
