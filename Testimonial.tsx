interface TestimonialProps {
  quote: string
  author: string
  location: string
  rating?: number
}

export default function Testimonial({ quote, author, location, rating = 5 }: TestimonialProps) {
  return (
    <div className="card-dark h-full flex flex-col">
      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {[...Array(rating)].map((_, i) => (
          <svg key={i} className="w-5 h-5 text-brand-gold" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
        ))}
      </div>

      {/* Quote */}
      <blockquote className="text-gray-300 text-lg mb-6 flex-grow">
        "{quote}"
      </blockquote>

      {/* Author */}
      <div className="flex items-center gap-3 pt-4 border-t border-gray-700">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-blue to-brand-navy flex items-center justify-center">
          <span className="text-white font-bold text-lg">{author.charAt(0)}</span>
        </div>
        <div>
          <p className="text-white font-medium">{author}</p>
          <p className="text-gray-500 text-sm">{location}</p>
        </div>
      </div>
    </div>
  )
}
