import { FaCalendar } from 'react-icons/fa'

const articles = [
  {
    img: '/section3b.jpeg',
    date: 'March 15, 2024',
    title: 'How BIM is Revolutionizing Construction in India',
    desc: 'Discover how Building Information Modeling is reducing project delays and cost overruns...',
  },
  {
    img: '/articlesB.jpeg',
    date: 'March 8, 2024',
    title: 'Sustainable Building Practices for 2024',
    desc: 'From green materials to energy-efficient designs, explore the future of eco-construction.',
  },
  {
    img: '/section3A.jpeg',
    date: 'February 28, 2024',
    title: 'Top 10 Safety Standards Every Site Must Follow',
    desc: 'Ensuring worker safety and compliance with OSHA standards on every construction site.',
  },
]

function Articles() {
  return (
    <section className="fade-in-section bg-black py-16 md:py-24 text-white">
      <div className="mx-auto max-w-7xl px-4 md:px-8">

        {/* Header */}
        <div className="mb-12 flex items-end justify-between">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <span className="h-1 w-12 bg-orange-500" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-500">
                INSIGHTS
              </span>
            </div>
            <h2 className="mb-2 text-4xl font-bold md:text-5xl">
              Latest <span className="text-orange-500">Articles</span>
            </h2>
            <p className="text-gray-400">Expert insights from the construction industry</p>
          </div>
          <a
            href="#"
            className="hidden rounded border border-orange-500 px-5 py-2 text-sm font-semibold text-orange-500 transition hover:bg-orange-500 hover:text-white md:block">
            View All →
          </a>
        </div>

        {/* Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 ">
          {articles.map((article) => (
            <div key={article.title} className="group overflow-hidden rounded-xl bg-[#1a1a1a] hover:border-orange-500 transition-transform duration-300 ease-in-out hover:scale-105">

              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={article.img}
                  alt={article.title}
                  className="h-56 w-full object-cover transition duration-500 group-hover:scale-110"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="mb-3 flex items-center gap-2 text-sm text-orange-500">
                  <FaCalendar className="text-xs" />
                  <span>{article.date}</span>
                </div>
                <h3 className="mb-3 text-lg font-bold leading-snug group-hover:text-orange-500 transition duration-300">
                  {article.title}
                </h3>
                <p className="mb-6 text-sm text-gray-400">{article.desc}</p>
                <a href="#" className="text-sm font-semibold text-orange-500 hover:text-orange-400 transition">
                  Read More →
                </a>
              </div>

            </div>
          ))}
        </div>

        {/* Mobile View All Button */}
        <div className="mt-8 text-center md:hidden">
          <a
            href="#"
            className="inline-block rounded border border-orange-500 px-6 py-2.5 text-sm font-semibold text-orange-500 transition hover:bg-orange-500 hover:text-white"
          >
            View All Insights →
          </a>
        </div>

      </div>
    </section>
  )
}

export default Articles