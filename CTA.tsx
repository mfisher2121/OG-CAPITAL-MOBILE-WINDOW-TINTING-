import Link from 'next/link'

interface CTAProps {
  title: string
  subtitle?: string
  buttonText?: string
  buttonHref?: string
  showPhone?: boolean
  variant?: 'default' | 'dark' | 'gradient'
}

export default function CTA({
  title,
  subtitle,
  buttonText = "Get a Free Quote",
  buttonHref = "/contact",
  showPhone = true,
  variant = 'default'
}: CTAProps) {
  const bgClasses = {
    default: 'bg-brand-charcoal',
    dark: 'bg-brand-dark',
    gradient: 'bg-gradient-to-r from-brand-navy to-brand-blue'
  }

  return (
    <section className={`section-padding ${bgClasses[variant]} relative overflow-hidden`}>
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -right-1/4 w-96 h-96 bg-brand-blue/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-1/2 -left-1/4 w-96 h-96 bg-brand-navy/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white mb-6 tracking-wider">
          {title}
        </h2>

        {subtitle && (
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}

        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
          <Link href={buttonHref} className="btn-primary text-lg">
            {buttonText}
          </Link>
          {showPhone && (
            <a href="tel:+12029777483" className="btn-secondary text-lg flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
              </svg>
              (202) 977-7483
            </a>
          )}
        </div>

        {showPhone && (
          <p className="text-gray-500 text-sm">
            Yes, we answer calls at 2AM. That's OG Capital dedication.
          </p>
        )}
      </div>
    </section>
  )
}
