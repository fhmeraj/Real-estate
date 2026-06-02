import React from 'react'
import { FaPencilRuler, FaClipboardList, FaHardHat, FaCheckCircle } from 'react-icons/fa'

const steps = [
  { icon: FaPencilRuler,    num: '01', title: 'Design',  desc: 'Concept development, architectural drawings, structural design & BIM modelling.' },
  { icon: FaClipboardList,  num: '02', title: 'Plan',    desc: 'Procurement strategy, site mobilisation, BOQ preparation & approval processing.' },
  { icon: FaHardHat,        num: '03', title: 'Build',   desc: 'Multi-trade execution, quality audits, milestone reviews & change management.' },
  { icon: FaCheckCircle,    num: '04', title: 'Deliver', desc: 'Commissioning, snag resolution, documentation & post-handover support.' },
]

function HowWeWork() {
  return (
    <section className="fade-in-section bg-gray-50 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">

        {/* Header */}
        <div className="mb-16 text-center">
          <div className="mb-4 flex items-center justify-center gap-2">
            <span className="h-1 w-12 bg-orange-500" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-500">
              HOW WE WORK
            </span>
          </div>
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">
            From concept to <span className="text-orange-500">completion.</span>
          </h2>
          <p className="text-gray-500">
            A proven four-phase methodology — refined across 200+ projects.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">

          {/* Connecting line */}
          <div className="absolute top-10 left-[12.5%] right-[12.5%] hidden h-px bg-gray-300 md:block" />

          <div className="grid gap-10 md:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon
              const isLast = index === steps.length - 1
              return (
                <div key={step.num} className="flex flex-col items-center text-center">

                  {/* Circle */}
                  <div className={`relative z-10 mb-6 flex h-20 w-20 items-center justify-center rounded-full border-4 
                    ${isLast ? 'border-gray-300 bg-white text-gray-400' : 'border-orange-200 bg-orange-500 text-white'}`}>
                    <span className="absolute -top-2 -right-1 text-xs font-bold">{step.num}</span>
                    <Icon className="text-2xl" />
                  </div>

                  <h3 className="mb-2 text-lg font-bold">{step.title}</h3>
                  <p className="text-sm text-gray-500">{step.desc}</p>

                </div>
              )
            })}
          </div>

        </div>
      </div>
    </section>
  )
}

export default HowWeWork