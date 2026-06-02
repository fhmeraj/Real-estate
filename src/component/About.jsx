
function About() {
  return (
    <section id="about" className="fade-in-section py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <div className="grid gap-12 md:grid-cols-2 md:items-center">
              {/* Left - Image with Badge */}
              <div className="relative">
                <div className="absolute -left-4 top-0 h-20 w-1 bg-orange-500" />
                <img
                  src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&h=600&fit=crop"
                  alt="Construction Workers"
                  className="w-full rounded-lg object-cover"
                />
                {/* Badge */}
                <div className="absolute bottom-4 left-4 md:-bottom-8 md:-left-10 bg-orange-500 px-6 py-4 text-white rounded-lg shadow-lg">
                  <div className="text-3xl sm:text-4xl font-bold">18+</div>
                  <div className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.15em]">Years of Excellence</div>
                </div>
              </div>

              {/* Right - Content */}
              <div className="pt-8 md:pt-0">
                <div className="mb-4 flex items-center gap-2">
                  <span className="h-1 w-12 bg-orange-500" />
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-500">OUR STORY</span>
                </div>

                <h2 className="mb-6 text-4xl font-bold leading-tight md:text-5xl">
                  We don't just build structures. We engineer{' '}
                  <span className="text-orange-500">legacies.</span>
                </h2>

                <p className="mb-4 text-gray-600">
                  Since 2006, DSS Infrabuild has delivered landmark projects that redefine skylines across India. From luxury residential complexes to large-scale industrial parks, we engineer every structure with precision, accountability, and uncompromising quality.
                </p>

                <p className="mb-6 text-gray-600">
                  Our multi-disciplinary team integrates BIM technology, drone site intelligence, and ISO-certified processes to execute projects that endure beyond deadlines and budget constraints.
                </p>

                <a href="#" className="inline-flex items-center gap-2 text-lg font-semibold text-orange-500 transition hover:text-orange-600">
                  Read the Full Story <span>→</span>
                </a>
              </div>
            </div>
          </div>
        </section>
  )
}

export default About