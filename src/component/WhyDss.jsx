import React from 'react'
import { FaUserTie, FaMedal, FaClock, FaCamera, FaFileInvoiceDollar, FaVideo } from 'react-icons/fa'

const reasons = [
  { icon: FaUserTie,           title: 'Expert Team — Avg 12+ Yrs',  desc: 'Our engineers bring a combined 500+ years of site experience.' },
  { icon: FaMedal,             title: 'Grade-A Quality Materials',   desc: 'Every material is tested, documented, and traceable to source.' },
  { icon: FaClock,             title: '98% On-Time Delivery',        desc: 'Milestone-driven schedules keep every project on track.' },
  { icon: FaCamera,            title: 'BIM & Drone Technology',      desc: 'Real-time site intelligence via drone surveys and 3D BIM.' },
  { icon: FaFileInvoiceDollar, title: 'Full Cost Transparency',      desc: 'Itemised BOQ, monthly billing, no hidden variations.' },
  { icon: FaVideo,             title: '24/7 Site Intelligence',      desc: 'CCTV monitoring and client dashboards for full visibility.' },
]

function WhyDss() {
  return (
    <section className="fade-in-section bg-black py-16 md:py-24 text-white">
      <div className="mx-auto max-w-7xl px-4 md:px-8">

        {/* Header */}
        <div className="mb-12 text-center">
          <div className="mb-4 flex items-center justify-center gap-2">
            <span className="h-1 w-12 bg-orange-500" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-500">
              WHY DSS
            </span>
          </div>
          <h2 className="mb-6 text-4xl font-bold md:text-5xl">
            Six reasons clients trust us with their{' '}
            <span className="text-orange-500">biggest projects.</span>
          </h2>
          <p className="mx-auto max-w-2xl text-gray-300">
            Nine distinct disciplines. One integrated delivery team.
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason) => {
            const Icon = reason.icon
            return (
              <div
                key={reason.title}
                className="group rounded-xl bg-[#1a1a1a] p-8 text-center border border-transparent hover:border-orange-500 transition-transform duration-300 ease-in-out hover:scale-105"
              >
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-orange-100">
                  <Icon className="text-2xl text-orange-400 group-hover:text-orange-800 transition duration-300" />
                </div>
                <h3 className="mb-3 text-lg font-bold">{reason.title}</h3>
                <p className="text-sm text-gray-400">{reason.desc}</p>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}

export default WhyDss