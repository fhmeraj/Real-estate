import { FaBuilding, FaTint, FaHome, FaBolt, FaVideo, FaFire, FaPaintBrush, FaTools, FaSnowflake } from 'react-icons/fa'

const services = [
  { icon: FaBuilding,   img: '/section3A.jpeg', title: 'Civil & Structural Work',    desc: 'RCC framing, foundation engineering, and structural analysis with BIM integration.' },
  { icon: FaTint,       img: '/section3b.jpeg', title: 'Waterproofing Solutions',     desc: 'Crystalline, membrane, and injection-based systems for basements, terraces.' },
  { icon: FaHome,       img: '/section3c.jpeg', title: 'Tile & Flooring Mastery',     desc: 'Large-format tiles, marble inlays, epoxy floors, and anti-static systems.' },
  { icon: FaBolt,       img: '/section3d.jpeg', title: 'Electrical & Plumbing',       desc: 'LT/HT panels, solar integration, CPVC piping, and fire hydrant systems.' },
  { icon: FaVideo,      img: '/section3e.jpeg', title: 'Site Supervision & Planning', desc: 'Drone surveillance, Gantt-based scheduling, and daily progress tracking.' },
  { icon: FaFire,       img: '/section3f.jpeg', title: 'Metal & Welding Works',       desc: 'Structural steel, cladding, railing fabrication, and MIG/TIG welding.' },
  { icon: FaPaintBrush, img: '/section3g.jpeg', title: 'Plaster & Finishing',         desc: 'Gypsum, POP, AAC block plastering, and textured exterior finishes.' },
  { icon: FaTools,      img: '/section3h.jpeg', title: 'Woodwork & Joinery',          desc: 'Modular kitchens, custom millwork, acoustic paneling, and false ceilings.' },
  { icon: FaSnowflake,  img: '/section3i.jpeg', title: 'HVAC & MEP',                  desc: 'VRF systems, chilled water plants, BMS integration, and energy-efficient MEP design.' },
]

function Specialized() {
  return (
    <section className="bg-black py-16 md:py-24 text-white">
      <div className="mx-auto max-w-7xl px-4 md:px-8">

        {/* Header */}
        <div className="mb-12 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-500">
            PRECISION IN EVERY DETAIL
          </span>
          <h2 className="mt-4 mb-6 text-4xl font-bold md:text-5xl">
            Specialized <span className="text-orange-500">Execution Services</span>
          </h2>
          <p className="mx-auto max-w-2xl text-gray-300">
            Nine distinct disciplines. One integrated delivery team.
          </p>
        </div>

        {/* Grid */}
        <div className="fade-in-section grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <div key={service.title} className="group relative h-56 overflow-hidden rounded-xl bg-gray-700">

                {/* Image */}
                <img
                  src={service.img}
                  alt={service.title}
                  className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />

                {/* Overlay - darkens on hover on desktop, slightly darker by default on mobile for readability */}
                <div className="absolute inset-0 bg-black/65 md:bg-black/50 transition duration-500 md:group-hover:bg-black/75" />

                {/* Content */}
                <div className="relative flex h-full flex-col justify-between p-6">

                  {/* Icon - shrinks on hover on desktop */}
                  <div className="flex h-14 w-14 items-center justify-center rounded-lg border-2 border-orange-400 bg-orange-500 transition duration-300 md:group-hover:scale-90">
                    <Icon className="text-2xl text-white" />
                  </div>

                  {/* Text - slides up on hover on desktop, always visible on mobile */}
                  <div className="translate-y-0 md:translate-y-4 transition duration-300 md:group-hover:translate-y-0">
                    <h3 className="mb-2 text-xl font-bold">{service.title}</h3>
                    <p className="text-sm text-gray-300 opacity-100 md:opacity-0 transition duration-300 md:group-hover:opacity-100">
                      {service.desc}
                    </p>
                  </div>

                </div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}

export default Specialized