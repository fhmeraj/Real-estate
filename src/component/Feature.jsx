
const projects = [
  {
    img: '/section4a.jpeg',
    alt: 'Urban Commercial Complex',
    badge: 'COMPLETED 2023',
    title: 'Emerald Heights',
    location: 'Lucknow, UP',
  },
  {
    img: '/section4b.jpeg',
    alt: 'Modern Office Space',
    badge: 'COMPLETED 2022',
    title: 'Modern Office Space',
    location: 'Lucknow, UP',
  },
]

function Feature() {
  return (
    <section id="projects" className=" py-16 md:py-24">
      <div className=" mx-auto max-w-7xl px-4 md:px-8">
        <div className="fade-in-section mb-12">
          <div className="mb-4 flex items-center gap-2">
            <span className="h-1 w-12 bg-orange-500" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-500">
              OUR WORK
            </span>
          </div>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <h2 className="text-4xl font-bold md:text-5xl">
              Featured <span className="text-orange-500">Projects</span>
            </h2>
            <p className="max-w-sm text-gray-600">
              Nine distinct disciplines. One integrated delivery team.
            </p>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="fade-in-section grid gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <div key={project.title} className="group relative overflow-hidden rounded-xl">
              <img
                src={project.img}
                alt={project.alt}
                className="h-80 w-full object-cover transition duration-500 group-hover:scale-110"
              />

              {/* Gradient - shows on hover on desktop, always visible on mobile */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition duration-300" />

              {/* Text content - shows on hover on desktop, always visible on mobile */}
              <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-0 opacity-100 md:translate-y-4 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 transition duration-300">
                <span className="mb-2 inline-flex items-center gap-1 rounded-full bg-orange-500 px-3 py-1 text-xs font-semibold text-white">
                  ● {project.badge}
                </span>
                <h3 className="text-xl font-bold text-white">{project.title}</h3>
                <p className="mb-4 flex items-center gap-1 text-sm text-white/80">
                  📍 {project.location}
                </p>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-5 py-2 text-sm font-semibold text-white hover:bg-orange-600 transition"
                >
                  View Case Study →
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* View More Link */}
        <div className="mt-12 text-center">
          <a href="#" className="inline-flex items-center gap-2 text-lg font-semibold text-orange-500 hover:text-orange-600">
            View Complete Portfolio →
          </a>
        </div>
      </div>
    </section>
  )
}

export default Feature