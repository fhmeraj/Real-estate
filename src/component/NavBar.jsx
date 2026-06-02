import React from 'react'

function NavBar() {
  return (
    <header className="fixed inset-x-0 z-50 bg-white/95 shadow-sm backdrop-blur-md transition-all duration-300">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
          {/* Logo */}
          <img
            src="https://dssinfra.dssup.in/assets/images/Construction%20Logo.png"
            alt="DSS Infrabuild"
            className="h-12 w-auto object-contain"
          />

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            <a href="#home" className="text-lg font-medium text-gray-700 transition hover:text-orange-500">
              Home
            </a>
            <a href="#about" className="text-lg font-medium text-gray-700 transition hover:text-orange-500">
              About Us
            </a>
            <div className="relative">
              <button className="text-lg font-medium text-gray-700 transition hover:text-orange-500">
                Services 
              </button>
            </div>
            <a href="#projects" className="text-lg font-medium text-gray-700 transition hover:text-orange-500">
              Projects
            </a>
            <a href="#gallery" className="text-lg font-medium text-gray-700 transition hover:text-orange-500">
              Gallery
            </a>
            <a href="#insights" className="text-lg font-medium text-gray-700 transition hover:text-orange-500">
              Insights
            </a>
            <a href="#contact" className="text-lg font-medium text-gray-700 transition hover:text-orange-500">
              Contact
            </a>
          </nav>

          {/* Right Side - Phone & CTA */}
          <div className="hidden items-center gap-6 md:flex">
            <a href="tel:+917393056555" className="flex items-center gap-2 text-lg font-medium text-gray-700">
              <span>📞</span> +91 7393056555
            </a>
            <button className="rounded-lg bg-orange-500 px-6 py-2 font-semibold text-white transition hover:bg-orange-600">
              Get Quote →
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1 rounded border border-slate-300 bg-white text-slate-700 md:hidden"
            aria-label="Toggle navigation"
          >
            <span className="h-[3px] w-6 rounded-full bg-slate-700" />
            <span className="h-[3px] w-6 rounded-full bg-slate-700" />
            <span className="h-[3px] w-6 rounded-full bg-slate-700" />
          </button>
        </div>
      </header>
  )
}

export default NavBar