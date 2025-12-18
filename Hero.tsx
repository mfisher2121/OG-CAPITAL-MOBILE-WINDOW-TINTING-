'use client'

import Link from 'next/link'

interface HeroProps {
  title: string
  subtitle: string
  showBadges?: boolean
  ctaPrimary?: string
  ctaSecondary?: string
}

export default function Hero({
  title,
  subtitle,
  showBadges = true,
  ctaPrimary = "Get a Free Quote",
  ctaSecondary = "Call Now — 24/7"
}: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center hero-mesh overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-blue/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-navy/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(0,156,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,156,255,0.3) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8 text-center pt-32 pb-20">
        {/* Badge */}
        {showBadges && (
          <div className="inline-flex items-center gap-3 mb-8 animate-fade-in">
            <span className="px-4 py-2 bg-brand-gold/20 text-brand-gold text-sm font-bold rounded-full border border-brand-gold/30">
              🏆 EST. 2006 — 18 YEARS OF EXCELLENCE
            </span>
          </div>
        )}

        {/* Main Title */}
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-white mb-6 tracking-wider animate-slide-up hero-title">
          {title.split(' ').map((word, i) => (
            <span key={i} className={word === 'OG' || word === 'CAPITAL' ? 'gradient-text' : ''}>
              {word}{' '}
            </span>
          ))}
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-10 animate-slide-up stagger-2 font-light">
          {subtitle}
        </p>

        {/* Trust Indicators */}
        {showBadges && (
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-12 animate-slide-up stagger-3">
            <div className="flex items-center gap-2 text-gray-400">
              <svg className="w-5 h-5 text-brand-blue" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
              <span>4.9/5 Rating</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/>
              </svg>
              <span>500+ Vehicles Tinted</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <svg className="w-5 h-5 text-brand-blue" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
              <span>24/7 Available</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <svg className="w-5 h-5 text-brand-gold" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
              </svg>
              <span>Trusted by Athletes & Celebrities</span>
            </div>
          </div>
        )}

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 animate-slide-up stagger-4">
          <Link href="/contact" className="btn-primary text-lg">
            {ctaPrimary}
          </Link>
          <a href="tel:+12029777483" className="btn-secondary text-lg flex items-center justify-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
            </svg>
            {ctaSecondary}
          </a>
        </div>

        {/* Phone Number Highlight */}
        <div className="mt-12 animate-slide-up stagger-5">
          <p className="text-gray-500 text-sm mb-2">Emergency tinting? We answer calls at 2AM.</p>
          <a href="tel:+12029777483" className="phone-link">
            (202) 977-7483
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
        </svg>
      </div>
    </section>
  )
}
