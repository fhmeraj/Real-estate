
const services = [
  { emoji: '🏠', num: '01', title: 'Residential Complexes',      desc: 'Luxury and premium housing solutions — from high-rise towers to plotted developments.' },
  { emoji: '🏢', num: '02', title: 'Commercial Towers',          desc: 'Grade-A offices, retail malls, and IT parks engineered for productivity and ROI.' },
  { emoji: '🏛️', num: '03', title: 'Institutional Construction', desc: 'Schools, hospitals, and government buildings built to last generations.' },
  { emoji: '🏭', num: '04', title: 'Industrial Parks',            desc: 'Factories, warehouses, and logistics hubs designed for operational efficiency.' },
  { emoji: '🔧', num: '05', title: 'Turnkey Execution',           desc: 'End-to-end from concept to handover — design, procurement, build, commission.' },
  { emoji: '🔨', num: '06', title: 'Renovation & Retrofitting',   desc: 'Structural upgrades, MEP overhauls, and seismic retrofitting for existing buildings.' },
]

function Service() {
  return (
    <section id="services" className="fade-in-section bg-gray-50 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">

        {/* Header */}
        <div className="mb-12 flex items-end justify-between">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <span className="h-1 w-12 bg-orange-500" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-500">
                WHAT WE DELIVER
              </span>
            </div>
            <h2 className="text-4xl font-bold md:text-5xl">
              Expertise that <span className="text-orange-500">builds every sector.</span>
            </h2>
          </div>
          <a href="#" className="hidden text-orange-500 hover:text-orange-600 md:block">
            View All Services →
          </a>
        </div>

        {/* Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.num}
              className="group rounded-3xl bg-white p-8 border border-transparent hover:border-orange-200 hover:shadow-lg hover:-translate-y-1 transition duration-400"
            >
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-lg bg-gray-100 group-hover:bg-orange-100 transition duration-300">
                <span className="text-3xl">{service.emoji}</span>
              </div>
              <div className="mb-2 text-sm font-semibold text-gray-400">{service.num}</div>
              <h3 className="mb-4 text-2xl font-bold">{service.title}</h3>
              <p className="mb-6 text-gray-600">{service.desc}</p>
              <a href="#" className="font-semibold text-orange-500 hover:text-orange-600">
                Explore Service →
              </a>
            </div>
          ))}
        </div>

        {/* Mobile View All Button */}
        <div className="mt-8 text-center md:hidden">
          <a href="#" className="inline-block font-semibold text-orange-500 hover:text-orange-600">
            View All Services →
          </a>
        </div>

      </div>
    </section>
  )
}

export default Service