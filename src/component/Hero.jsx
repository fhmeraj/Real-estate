
function Hero() {
  return (
    <section className="hero relative min-h-screen overflow-hidden text-white">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src="/DSS_Infrabuild_Video_pwq4d1.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="none"
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-4 text-center md:px-8">
            {/* Badge */}
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 max-w-full text-center">
              <span className="h-2 w-2 shrink-0 rounded-full bg-orange-500" />
              <span className="text-xs sm:text-sm font-medium uppercase tracking-[0.08em] sm:tracking-[0.15em] text-orange-400">
                EST. 2006 — 18+ YEARS OF ENGINEERING EXCELLENCE
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="mb-6 text-4xl sm:text-5xl font-bold leading-tight md:text-7xl">
              Shaping the{' '}
              <span className="text-orange-500">Future</span>
              <br />
              with Innovation.
            </h1>

            {/* Subheading */}
            <p className="mb-10 max-w-2xl text-base sm:text-lg text-gray-300 md:text-xl">
              End-to-end construction, design, and project management across residential, commercial, and industrial sectors. DSS Infrabuild — where engineering meets excellence.
            </p>

            {/* Buttons */}
            <div className="mb-16 flex flex-col gap-4 sm:flex-row sm:justify-center w-full max-w-md sm:max-w-none">
              <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-8 py-3 font-semibold uppercase tracking-[0.1em] text-white transition hover:bg-orange-600 cursor-pointer">
                <span>📁</span> View Projects <span>→</span>
              </button>
              <button className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-white px-8 py-3 font-semibold uppercase tracking-[0.1em] text-white transition hover:bg-white/10 cursor-pointer">
                <span>💬</span> Discuss Your Project
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4 w-full">
              <div className="text-center">
                <div className="mb-1 text-3xl sm:text-4xl font-bold text-orange-500">1.2M+</div>
                <div className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.1em] text-gray-400">SQ. FT. DELIVERED</div>
              </div>
              <div className="text-center">
                <div className="mb-1 text-3xl sm:text-4xl font-bold text-orange-500">18+</div>
                <div className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.1em] text-gray-400">YEARS OF EXPERTISE</div>
              </div>
              <div className="text-center">
                <div className="mb-1 text-3xl sm:text-4xl font-bold text-orange-500">9</div>
                <div className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.1em] text-gray-400">CITIES SERVED</div>
              </div>
              <div className="text-center">
                <div className="mb-1 text-3xl sm:text-4xl font-bold text-orange-500">45+</div>
                <div className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.1em] text-gray-400">EXPERT PROFESSIONALS</div>
              </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 text-center">
              <div className="mb-2 text-sm uppercase tracking-[0.15em] text-gray-400">SCROLL TO EXPLORE</div>
              <div className="text-3xl">⬇</div>
            </div>
          </div>
        </section>
  )
}

export default Hero