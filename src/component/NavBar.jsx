import { useState } from 'react'

function NavBar() {
  const [isOpen, setIsOpen] = useState(false)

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
          <a href="#services" className="text-lg font-medium text-gray-700 transition hover:text-orange-500">
            Services
          </a>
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
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1 rounded border border-slate-300 bg-white text-slate-700 md:hidden"
          aria-label="Toggle navigation"
        >
          {isOpen ? (
            <span className="text-xl font-bold">✕</span>
          ) : (
            <>
              <span className="h-[3px] w-6 rounded-full bg-slate-700" />
              <span className="h-[3px] w-6 rounded-full bg-slate-700" />
              <span className="h-[3px] w-6 rounded-full bg-slate-700" />
            </>
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="border-t border-slate-100 bg-white px-6 py-4 shadow-inner md:hidden">
          <nav className="flex flex-col gap-4">
            <a
              href="#home"
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-gray-700 transition hover:text-orange-500"
            >
              Home
            </a>
            <a
              href="#about"
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-gray-700 transition hover:text-orange-500"
            >
              About Us
            </a>
            <a
              href="#services"
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-gray-700 transition hover:text-orange-500"
            >
              Services
            </a>
            <a
              href="#projects"
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-gray-700 transition hover:text-orange-500"
            >
              Projects
            </a>
            <a
              href="#gallery"
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-gray-700 transition hover:text-orange-500"
            >
              Gallery
            </a>
            <a
              href="#insights"
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-gray-700 transition hover:text-orange-500"
            >
              Insights
            </a>
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-gray-700 transition hover:text-orange-500"
            >
              Contact
            </a>
            <hr className="my-2 border-gray-100" />
            <div className="flex flex-col gap-4 pt-2">
              <a
                href="tel:+917393056555"
                className="flex items-center gap-2 text-lg font-medium text-gray-700 hover:text-orange-500"
              >
                <span>📞</span> +91 7393056555
              </a>
              <button className="w-full rounded-lg bg-orange-500 py-3 font-semibold text-white transition hover:bg-orange-600">
                Get Quote →
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}

export default NavBar