import React from 'react'
import { FaLinkedin, FaInstagram, FaYoutube, FaFacebook, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'

const quickLinks = ['About Us', 'Services', 'Projects', 'Gallery', 'Insights', 'Contact']

const socials = [
  { icon: FaLinkedin,  href: '#' },
  { icon: FaXTwitter,  href: '#' },
  { icon: FaInstagram, href: '#' },
  { icon: FaYoutube,   href: '#' },
  { icon: FaFacebook,  href: '#' },
]

function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        <div className="grid gap-12 md:grid-cols-4">

          {/* Col 1 - Logo & About */}
          <div>
            <div className="mb-6 bg-white p-4 rounded">
                <img src="https://dssinfra.dssup.in/assets/images/Construction%20Logo.png" alt="DSS Infrabuild" className="mb-4 h-24 w-auto" />
            </div>
            <p className="mb-6 text-sm text-gray-400">
              Engineering infrastructure that outlasts timelines and exceeds expectations. 18 years. 9 cities. Zero compromise.
            </p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href }) => (
                <a
                  key={href + Icon.name}
                  href={href}
                  className="flex h-9 w-9 items-center justify-center rounded border border-gray-700 text-gray-400 transition hover:border-orange-500 hover:text-orange-500"
                >
                  <Icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 - Quick Links */}
          <div>
            <div className="mb-6 flex items-center gap-2">
              <FaPhone className="text-orange-500" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-500">
                Quick Links
              </span>
            </div>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="flex items-center gap-2 text-sm text-gray-400 transition hover:text-orange-500">
                    <span className="text-orange-500">›</span> {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 - Contact Info */}
          <div>
            <div className="mb-6 flex items-center gap-2">
              <FaPhone className="text-orange-500" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-500">
                Contact Info
              </span>
            </div>
            <div className="space-y-5 text-sm">
              <div className="flex gap-3">
                <FaPhone className="mt-1 shrink-0 text-orange-500" />
                <div>
                  <p className="mb-1 font-semibold text-white">Contact Numbers</p>
                  <a href="tel:+917393056555" className="text-orange-500 hover:text-orange-400">+91 73930 56555</a>
                  <span className="mx-2 text-gray-600">|</span>
                  <a href="tel:+916386901011" className="text-orange-500 hover:text-orange-400">+91 63869 01011</a>
                </div>
              </div>
              <div className="flex gap-3">
                <FaEnvelope className="mt-1 shrink-0 text-orange-500" />
                <div>
                  <p className="mb-1 font-semibold text-white">Email</p>
                  <a href="mailto:dssfabinteriors@gmail.com" className="text-orange-500 hover:text-orange-400">
                    dssfabinteriors@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex gap-3">
                <FaMapMarkerAlt className="mt-1 shrink-0 text-orange-500" />
                <div>
                  <p className="mb-1 font-semibold text-white">Head Office</p>
                  <p className="text-gray-400">DSS Tower, Gomti Nagar Extension, Lucknow — 226010, UP</p>
                </div>
              </div>
            </div>
          </div>

          {/* Col 4 - Map */}
          <div>
            <div className="mb-6 flex items-center gap-2">
              <FaMapMarkerAlt className="text-orange-500" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-500">
                Find Us
              </span>
            </div>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14238.900716371978!2d80.942513!3d26.848692!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfd991f32b16b%3A0x93ccba8909978be7!2sLucknow%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1780359801276!5m2!1sen!2sin"
              width="120%"
              height="170"
              className="rounded-xl border-0"
              allowFullScreen
              loading="lazy"
            />
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm text-gray-500 md:flex-row md:px-8">
          <p>© 2026 DSS Infrabuild Pvt. Ltd. All rights reserved.</p>
          <p>Precision Crafted with Digital Intelligence by <span className="text-orange-500">CodeRafter</span></p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-orange-500 transition">Privacy Policy</a>
            <a href="#" className="hover:text-orange-500 transition">Terms of Service</a>
            <a href="#" className="hover:text-orange-500 transition">Sitemap</a>
          </div>
        </div>
      </div>

    </footer>
  )
}

export default Footer