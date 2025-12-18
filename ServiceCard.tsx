import Link from 'next/link'

interface ServiceCardProps {
  title: string
  description: string
  icon: React.ReactNode
  href: string
  features?: string[]
}

export default function ServiceCard({ title, description, icon, href, features }: ServiceCardProps) {
  return (
    <Link href={href} className="block group">
      <div className="card-dark h-full">
        {/* Icon */}
        <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-brand-blue/20 to-brand-navy/20 flex items-center justify-center mb-6 group-hover:from-brand-blue/30 group-hover:to-brand-navy/30 transition-all duration-300">
          <div className="text-brand-blue group-hover:scale-110 transition-transform duration-300">
            {icon}
          </div>
        </div>

        {/* Title */}
        <h3 className="font-heading font-bold text-xl text-white mb-3 group-hover:text-brand-blue transition-colors duration-300">
          {title}
        </h3>

        {/* Description */}
        <p className="text-gray-400 mb-6">
          {description}
        </p>

        {/* Features */}
        {features && features.length > 0 && (
          <ul className="space-y-2 mb-6">
            {features.map((feature, index) => (
              <li key={index} className="flex items-center gap-2 text-sm text-gray-400">
                <svg className="w-4 h-4 text-brand-blue flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                </svg>
                {feature}
              </li>
            ))}
          </ul>
        )}

        {/* Learn More Link */}
        <div className="flex items-center gap-2 text-brand-blue font-medium group-hover:gap-4 transition-all duration-300">
          <span>Learn More</span>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
          </svg>
        </div>
      </div>
    </Link>
  )
}
