"use client"

import Link from 'next/link'
import Image from 'next/image'
import TextHoverEffectFooter from './text-hover-effect-footer'

const FOOTER_LINKS = [
  { label: 'Home',       href: '/' },
  { label: 'About',      href: '/about' },
  { label: 'Hackathon',  href: '/hackathon' },
  { label: 'Speakers',   href: '/speakers' },
  { label: 'Partners',   href: '/partners' },
]

const SOCIAL_LINKS = [
  { label: 'Instagram', link: '#' },
  { label: 'LinkedIn',  link: '#' },
  { label: 'Twitter',   link: '#' },
]

export function Footer() {
  return (
    <footer className="bg-black text-white pt-24 pb-8 overflow-hidden border-t border-white/10 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Logo, Description & Socials */}
          <div className="flex flex-col items-start gap-6">
            <Link
              href="/"
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5227FF] rounded-sm"
            >
              <Image
                src="/logo.png"
                alt="Innovators Conclave 2026"
                width={200}
                height={60}
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              India&apos;s premier platform bringing together student innovators, entrepreneurs, and change-makers from across the country.
            </p>
            <div className="flex items-center gap-4 mt-2">
              {SOCIAL_LINKS.map(({ label, link }) => (
                <a
                  key={label}
                  href={link}
                  className="text-white/40 hover:text-[#5227FF] transition-colors duration-200 text-sm font-bold uppercase tracking-wider"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-6 lg:ml-auto">
            <h4 className="text-sm font-bold tracking-[0.2em] uppercase text-white/50">
              Quick Links
            </h4>
            <nav className="flex flex-col gap-4">
              {FOOTER_LINKS.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  className="text-white/70 hover:text-white transition-colors duration-200 w-fit font-medium"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-6">
            <h4 className="text-sm font-bold tracking-[0.2em] uppercase text-white/50">
              Contact Info
            </h4>
            <div className="flex flex-col gap-4 text-white/70 font-medium">
              <p className="leading-relaxed">
                +91 8008270087<br/>
                +91 8884756333
              </p>
              <a href="mailto:secretariat@innovatorsconclave.org.in" className="hover:text-white transition-colors w-fit break-all">
                secretariat@innovatorsconclave.org.in
              </a>
              <p>Hyderabad, India</p>
            </div>
          </div>

          {/* Subscribe */}
          <div className="flex flex-col gap-6">
            <h4 className="text-sm font-bold tracking-[0.2em] uppercase text-white/50">
              Subscribe to Updates
            </h4>
            <p className="text-white/60 text-sm leading-relaxed">
              Get the latest news and announcements straight to your inbox.
            </p>
            <form className="flex flex-col gap-3 mt-2" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-white/5 border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#5227FF] transition-colors rounded-sm"
                required 
              />
              <button 
                type="submit" 
                className="w-full bg-[#5227FF] hover:bg-[#3615b5] text-white text-xs font-bold tracking-widest uppercase px-6 py-4 transition-colors duration-300 rounded-sm"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>

        {/* Divider */}
        <div className="w-full h-px bg-white/10 mb-8" />

        {/* Bottom text */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium tracking-wider text-white/40 mb-12">
          <p>© {new Date().getFullYear()} Innovators Conclave. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>

        < TextHoverEffectFooter />
      </div>
    </footer>
  )
}
