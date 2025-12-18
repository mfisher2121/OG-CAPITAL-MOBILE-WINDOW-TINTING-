import Link from 'next/link'
import CTA from '@/components/CTA'

export const metadata = {
  title: 'Residential Window Tinting DC MD VA | OG Capital',
  description: 'Professional home window tinting in DC, Maryland & Virginia. Reduce energy costs, block UV rays, increase privacy. Free in-home estimates.',
}

export default function ResidentialPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center hero-mesh overflow-hidden pt-32">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-blue/10 rounded-full blur-3xl animate-pulse" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-8 text-center">
          <span className="text-brand-blue font-medium tracking-wider uppercase text-sm">Home Solutions</span>
          <h1 className="font-display text-5xl md:text-7xl text-white mt-4 mb-6 tracking-wider">
            RESIDENTIAL <span className="gradient-text">TINTING</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
            Protect your home, reduce energy costs, and increase comfort with professional window film installation.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn-primary">Get Free Estimate</Link>
            <a href="tel:+12029777483" className="btn-secondary">Call (202) 977-7483</a>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding bg-brand-dark">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-brand-blue font-medium tracking-wider uppercase text-sm">Benefits</span>
            <h2 className="font-display text-4xl md:text-5xl text-white mt-4 tracking-wider">
              PROTECT YOUR <span className="gradient-text">HOME</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="card-dark">
              <div className="w-14 h-14 rounded-xl bg-brand-blue/20 flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707"/>
                </svg>
              </div>
              <h3 className="font-heading font-bold text-xl text-white mb-3">Energy Savings</h3>
              <p className="text-gray-400">Reduce cooling costs by up to 30% by blocking solar heat gain through your windows.</p>
            </div>

            <div className="card-dark">
              <div className="w-14 h-14 rounded-xl bg-brand-blue/20 flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                </svg>
              </div>
              <h3 className="font-heading font-bold text-xl text-white mb-3">UV Protection</h3>
              <p className="text-gray-400">Block 99% of harmful UV rays to protect your skin, furniture, and flooring from fading.</p>
            </div>

            <div className="card-dark">
              <div className="w-14 h-14 rounded-xl bg-brand-blue/20 flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                </svg>
              </div>
              <h3 className="font-heading font-bold text-xl text-white mb-3">Enhanced Privacy</h3>
              <p className="text-gray-400">Enjoy daytime privacy without sacrificing natural light with reflective or frosted films.</p>
            </div>

            <div className="card-dark">
              <div className="w-14 h-14 rounded-xl bg-brand-blue/20 flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
              </div>
              <h3 className="font-heading font-bold text-xl text-white mb-3">Glare Reduction</h3>
              <p className="text-gray-400">Reduce screen glare and eye strain while watching TV or working from home.</p>
            </div>

            <div className="card-dark">
              <div className="w-14 h-14 rounded-xl bg-brand-blue/20 flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                </svg>
              </div>
              <h3 className="font-heading font-bold text-xl text-white mb-3">Security Film</h3>
              <p className="text-gray-400">Add a layer of protection with shatter-resistant films that hold glass together on impact.</p>
            </div>

            <div className="card-dark">
              <div className="w-14 h-14 rounded-xl bg-brand-blue/20 flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                </svg>
              </div>
              <h3 className="font-heading font-bold text-xl text-white mb-3">Decorative Options</h3>
              <p className="text-gray-400">Frosted, patterned, and decorative films for bathrooms, offices, and glass doors.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Film Types */}
      <section className="section-padding bg-brand-charcoal">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-brand-blue font-medium tracking-wider uppercase text-sm">Film Options</span>
            <h2 className="font-display text-4xl md:text-5xl text-white mt-4 tracking-wider">
              RESIDENTIAL <span className="gradient-text">SOLUTIONS</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="card-dark">
              <h3 className="font-heading font-bold text-2xl text-white mb-4">Solar Control Films</h3>
              <p className="text-gray-400 mb-4">
                High-performance ceramic and neutral films that reject heat while maintaining clear views. Perfect for living rooms, sunrooms, and large windows.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-gray-300">
                  <svg className="w-5 h-5 text-brand-blue" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                  Up to 70% heat rejection
                </li>
                <li className="flex items-center gap-2 text-gray-300">
                  <svg className="w-5 h-5 text-brand-blue" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                  Natural light transmission
                </li>
                <li className="flex items-center gap-2 text-gray-300">
                  <svg className="w-5 h-5 text-brand-blue" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                  Lifetime warranty
                </li>
              </ul>
            </div>

            <div className="card-dark">
              <h3 className="font-heading font-bold text-2xl text-white mb-4">Privacy & Decorative</h3>
              <p className="text-gray-400 mb-4">
                Frosted, etched, and decorative films for bathrooms, entryways, and office spaces. Get privacy without losing light.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-gray-300">
                  <svg className="w-5 h-5 text-brand-blue" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                  Multiple patterns available
                </li>
                <li className="flex items-center gap-2 text-gray-300">
                  <svg className="w-5 h-5 text-brand-blue" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                  Custom cut options
                </li>
                <li className="flex items-center gap-2 text-gray-300">
                  <svg className="w-5 h-5 text-brand-blue" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                  Easy to clean
                </li>
              </ul>
            </div>

            <div className="card-dark">
              <h3 className="font-heading font-bold text-2xl text-white mb-4">Security Films</h3>
              <p className="text-gray-400 mb-4">
                Shatter-resistant films that hold glass together on impact. Protects against break-ins, accidents, and severe weather.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-gray-300">
                  <svg className="w-5 h-5 text-brand-blue" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                  4-14 mil thickness options
                </li>
                <li className="flex items-center gap-2 text-gray-300">
                  <svg className="w-5 h-5 text-brand-blue" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                  Clear or tinted options
                </li>
                <li className="flex items-center gap-2 text-gray-300">
                  <svg className="w-5 h-5 text-brand-blue" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                  Deters burglars
                </li>
              </ul>
            </div>

            <div className="card-dark">
              <h3 className="font-heading font-bold text-2xl text-white mb-4">Dual Reflective</h3>
              <p className="text-gray-400 mb-4">
                Maximum daytime privacy with clear nighttime views. Perfect for street-facing windows in urban areas.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-gray-300">
                  <svg className="w-5 h-5 text-brand-blue" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                  Mirror-like exterior
                </li>
                <li className="flex items-center gap-2 text-gray-300">
                  <svg className="w-5 h-5 text-brand-blue" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                  Subtle interior finish
                </li>
                <li className="flex items-center gap-2 text-gray-300">
                  <svg className="w-5 h-5 text-brand-blue" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                  Heat rejection + privacy
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding bg-brand-dark">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-brand-blue font-medium tracking-wider uppercase text-sm">Our Process</span>
            <h2 className="font-display text-4xl md:text-5xl text-white mt-4 tracking-wider">
              HOW IT <span className="gradient-text">WORKS</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-brand-blue text-white flex items-center justify-center font-display text-2xl">1</div>
              <h3 className="font-heading font-bold text-lg text-white mb-2">Free Consultation</h3>
              <p className="text-gray-400 text-sm">We assess your needs and recommend the best film options for your home.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-brand-blue text-white flex items-center justify-center font-display text-2xl">2</div>
              <h3 className="font-heading font-bold text-lg text-white mb-2">Custom Quote</h3>
              <p className="text-gray-400 text-sm">Transparent pricing with no hidden fees. Know exactly what you're paying.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-brand-blue text-white flex items-center justify-center font-display text-2xl">3</div>
              <h3 className="font-heading font-bold text-lg text-white mb-2">Professional Install</h3>
              <p className="text-gray-400 text-sm">Our expert technicians install your film with precision and care.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-brand-blue text-white flex items-center justify-center font-display text-2xl">4</div>
              <h3 className="font-heading font-bold text-lg text-white mb-2">Enjoy & Save</h3>
              <p className="text-gray-400 text-sm">Start saving on energy bills immediately. Backed by our warranty.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTA
        title="READY TO PROTECT YOUR HOME?"
        subtitle="Get a free in-home estimate. We'll assess your needs and provide a custom quote."
        buttonText="Get Free Estimate"
        variant="gradient"
      />
    </>
  )
}
