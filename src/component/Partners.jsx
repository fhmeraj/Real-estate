import React, { useState, useEffect } from 'react'

const partners = [
  { img: 'https://picsum.photos/seed/ltecc/160/80', name: 'Partner 1' },
  { img: 'https://picsum.photos/seed/jaquar/160/80', name: 'Partner 2' },
  { img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&q=80', name: 'Partner 3' },
  { img: 'https://picsum.photos/seed/havells/160/80', name: 'Partner 4' },
  { img: 'https://picsum.photos/seed/ultratech/160/80', name: 'Partner 5' },
  { img: 'https://picsum.photos/seed/tatasteel/160/80', name: 'Partner 6' },
]

function Partners() {
  const [current, setCurrent] = useState(0)
  const visible = 4
  const max = partners.length - visible

  // Auto slide
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev >= max ? 0 : prev + 1))
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  const prev = () => setCurrent((prev) => (prev <= 0 ? max : prev - 1))
  const next = () => setCurrent((prev) => (prev >= max ? 0 : prev + 1))

  return (
    <section className="fade-in-section bg-gray-50 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">

        {/* Header */}
        <div className="mb-12 text-center">
          <div className="mb-4 flex items-center justify-center gap-2">
            <span className="h-1 w-12 bg-orange-500" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-500">
              OUR PARTNERS
            </span>
          </div>
          <h2 className="text-3xl font-bold md:text-4xl">
            Trusted by <span className="text-orange-500">Industry Leaders</span>
          </h2>
        </div>

        {/* Slider */}
        <div className="relative flex items-center gap-4">

          {/* Prev */}
          <button
            onClick={prev}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gray-300 text-gray-500 transition hover:border-orange-500 hover:text-orange-500"
          >
            ←
          </button>

          {/* Images */}
          <div className="flex-1 overflow-hidden">
            <div
              className="flex gap-4 transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(calc(-${current} * (25% + 4px)))` }}
            >
              {partners.map((partner) => (
                <div key={partner.name} className="w-1/4 shrink-0">
                  <img
                    src={partner.img}
                    alt={partner.name}
                    className="h-48 w-full rounded-xl object-cover grayscale transition duration-300 hover:grayscale-0"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Next */}
          <button
            onClick={next}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gray-300 text-gray-500 transition hover:border-orange-500 hover:text-orange-500"
          >
            →
          </button>

        </div>

        {/* Dots */}
        <div className="mt-8 flex justify-center gap-2">
          {Array.from({ length: max + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all duration-300 ${current === i ? 'w-6 bg-orange-500' : 'w-2 bg-gray-300'}`}
            />
          ))}
        </div>

      </div>
    </section>
  )
}

export default Partners