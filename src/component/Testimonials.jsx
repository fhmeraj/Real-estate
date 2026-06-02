import { useState } from 'react'
import { FaQuoteRight, FaStar } from 'react-icons/fa'

const slides = [
  [
    {
      initials: 'SM',
      name: 'Dr. Sunita Mehta',
      role: 'Director, Horizon Healthcare',
      text: 'What distinguishes DSS is their transparency. Monthly billing with zero surprises, real-time drone updates, and a project manager who answers calls at 10 PM.',
    },
    {
      initials: 'AP',
      name: 'Anil Prasad',
      role: 'Head of Infra, Indus Supply Chain',
      text: 'We engaged DSS for a 6.5-lakh sq. ft. logistics park — a tight 14-month programme. They brought in drone supervision and daily progress dashboards.',
    },
  ],
  [
    {
      initials: 'RK',
      name: 'Rajesh Kumar',
      role: 'CEO, BuildTech Solutions',
      text: 'DSS delivered our commercial tower 3 weeks ahead of schedule. Their BIM-first approach eliminated costly reworks and kept every stakeholder aligned.',
    },
    {
      initials: 'PV',
      name: 'Priya Verma',
      role: 'MD, Verma Hospitality Group',
      text: 'From foundation to finishing, DSS handled our 5-star hotel project with exceptional precision. Their MEP coordination was flawless throughout.',
    },
  ],
]

function Testimonials() {
  const [active, setActive] = useState(0)

  return (
    <section className="fade-in-section bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">

        {/* Header */}
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-0">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <span className="h-1 w-12 bg-orange-500" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-500">
                CLIENT VOICE
              </span>
            </div>
            <h2 className="mb-2 text-4xl font-bold md:text-5xl">
              What our clients <span className="text-orange-500">say.</span>
            </h2>
            <p className="text-gray-500">Nine distinct disciplines. One integrated delivery team.</p>
          </div>

          {/* Slide buttons */}
          <div className="flex items-center gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`flex h-10 w-10 items-center justify-center rounded border text-sm font-semibold transition duration-300
                  ${active === i
                    ? 'border-orange-500 bg-orange-500 text-white'
                    : 'border-gray-300 text-gray-400 hover:border-orange-400 hover:text-orange-400'
                  }`}
              >
                0{i + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {slides[active].map((t) => (
            <div key={t.name} className="rounded-xl border border-gray-100 p-8 shadow-sm transition duration-300 hover:border-orange-200 hover:shadow-md">

              <FaQuoteRight className="mb-6 text-3xl text-orange-200" />

              <p className="mb-8 leading-relaxed text-gray-600">{t.text}</p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-500 text-sm font-bold text-white">
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-bold">{t.name}</p>
                    <p className="text-sm text-gray-500">{t.role}</p>
                  </div>
                </div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className="text-orange-400" />
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Testimonials