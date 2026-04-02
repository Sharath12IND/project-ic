"use client"

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Instagram, Linkedin, Facebook, Phone, Mail, MapPin } from 'lucide-react'
import { ArrowRight } from 'lucide-react'

const FOOTER_LINKS = [
  { label: 'Home',       href: '/' },
  { label: 'About',      href: '/about' },
  { label: 'Gallery',    href: '/gallery' },
  { label: 'Speakers',   href: '/speakers' },
  { label: 'Partners',   href: '/partners' },
]

const EVENT_LINKS = [
  { label: 'Hackathon',              href: '/events/hackathon' },
  { label: 'The Pitch Floor',        href: '/events/pitch-floor' },
  { label: 'Startup Expo',           href: '/events/startup-expo' },
  { label: 'School Innovation Expo', href: '/events/school-innovation' },
  { label: 'Strategic Dialogues',    href: '/events/strategic-dialogues' },
]

export function Footer() {
  const pathname = usePathname()

  // Hide footer on specific pages like infinite canvas gallery
  if (pathname === '/gallery') {
    return null
  }

  return (
    <footer className="bg-black text-white pt-24 pb-8 overflow-hidden border-t border-white/10 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 lg:gap-8 mb-20">
          
          {/* Logo, Description & Socials */}
          <div className="flex flex-col items-start gap-6 lg:col-span-1">
            <Link
              href="/"
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-sm"
            >
              <Image
                src="/logo.png"
                alt="Innovators Conclave 2026"
                width={200}
                height={60}
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="text-white/60 text-sm leading-relaxed max-w-70">
              India&apos;s premier platform bringing together student innovators, entrepreneurs, and change-makers from across the country.
            </p>
            <div className="flex items-center gap-8 mt-4">
              <a href="https://www.instagram.com/innovators_conclave/" target='_blank' className="text-white/40 hover:text-brand transition-colors duration-200">
                <Instagram size={24} />
              </a>
              <a href="https://www.linkedin.com/company/ic2026" target='_blank' className="text-white/40 hover:text-brand transition-colors duration-200">
                <Linkedin size={24} />
              </a>
              <a href="https://www.facebook.com/innovatorsconclave/" target='_blank' className="text-white/40 hover:text-brand transition-colors duration-200">
                <Facebook size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-6 lg:pl-8">
            <h4 className="text-[13px] font-bold tracking-[0.15em] uppercase text-white/50">
              Quick Links
            </h4>
            <nav className="flex flex-col gap-4">
              {FOOTER_LINKS.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  className="text-white/80 hover:text-white transition-colors duration-200 w-fit text-[15px] font-medium"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Events Links */}
          <div className="flex flex-col gap-6">
            <h4 className="text-[13px] font-bold tracking-[0.15em] uppercase text-white/50">
              Events
            </h4>
            <nav className="flex flex-col gap-4">
              {EVENT_LINKS.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  className="text-white/80 hover:text-white transition-colors duration-200 w-fit text-[15px] font-medium"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Tourism Links */}
          <div className="flex flex-col gap-6">
            <h4 className="text-[13px] font-bold tracking-[0.15em] uppercase text-white/50">
              Explore
            </h4>
            <nav className="flex flex-col gap-4">
              <Link href="/tourism/how-to-reach" className="text-white/80 hover:text-white transition-colors duration-200 w-fit text-[15px] font-medium">How to Reach</Link>
              <Link href="/tourism/places-of-interest" className="text-white/80 hover:text-white transition-colors duration-200 w-fit text-[15px] font-medium">Places of Interest</Link>
              <Link href="/tourism/eco-tourism" className="text-white/80 hover:text-white transition-colors duration-200 w-fit text-[15px] font-medium">Eco Tourism</Link>
              <Link href="/tourism/heritage-tourism" className="text-white/80 hover:text-white transition-colors duration-200 w-fit text-[15px] font-medium">Heritage Tourism</Link>
              <Link href="/tourism/religious-tourism" className="text-white/80 hover:text-white transition-colors duration-200 w-fit text-[15px] font-medium">Religious Tourism</Link>
              <Link href="/tourism/ananthapuramu-cluster" className="text-white/80 hover:text-white transition-colors duration-200 w-fit text-[15px] font-medium">Ananthapuram Cluster</Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-6">
            <h4 className="text-[13px] font-bold tracking-[0.15em] uppercase text-white/50">
              Contact Info
            </h4>
            <div className="flex flex-col gap-5 text-white/80 text-[15px] font-medium">
              <div className="flex items-start gap-3">
                <Phone size={18} className="text-brand mt-0.5 shrink-0" />
                <div className="flex flex-col gap-1">
                  <a href="tel:+918008270087" className="hover:text-white transition-colors">+91 8008270087</a>
                  <a href="tel:+918884756333" className="hover:text-white transition-colors">+91 8884756333</a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-brand shrink-0" />
                <a href="mailto:secretariat@innovatorsconclave.org.in" className="hover:text-white transition-colors break-all">
                  secretariat@innovatorsconclave.org.in
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={18} className="text-brand shrink-0" />
                <a href="https://www.google.com/maps/search/JNTU%20College%20of%20Engineering%20,Anantapur,%20Ananthapuramu,%20Andhra%20Pradesh,%20India" target="_blank" rel="noopener noreferrer">
                  JNTU Anantapuram, Andhra Pradesh
                </a>
              </div>
            </div>
          </div>

          {/* Subscribe */}
          <div className="flex flex-col gap-6">
            <h4 className="text-[13px] font-bold tracking-[0.15em] uppercase text-white/50">
              Subscribe to Updates
            </h4>
            <p className="text-white/60 text-sm leading-relaxed">
              Get the latest news and announcements straight to your inbox.
            </p>
            <form className="flex flex-col gap-3 mt-2" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-[#111111] border border-white/5 px-4 py-3.5 text-sm text-white focus:outline-none focus:border-brand transition-colors"
                required 
              />
              <button 
                type="submit" 
                className="inline-flex flex-row items-center justify-center gap-3 bg-brand hover:bg-brand-hover text-white text-base font-black tracking-widest uppercase px-10 py-3 transition-colors duration-300 group cursor-pointer"
              >
                Subscribe
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-200" />
              </button>
            </form>
          </div>

        </div>

        {/* Massive Text Hover Effect at the bottom */}
        <div className="w-full mb-12 flex justify-center items-center overflow-hidden">
          <span className="text-[22vw] md:text-[18vw] lg:text-[15vw] font-black leading-none tracking-widest select-none text-transparent bg-clip-text [-webkit-text-stroke:1px_rgba(115,115,115,0.8)] md:[-webkit-text-stroke:2px_rgba(115,115,115,0.8)]">
            IC2026
          </span>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-white/10 mb-6" />

        {/* Previously Associated */}
        <div className="flex flex-col items-center">
          <p className="text-[11px] font-medium tracking-[0.15em] uppercase text-white/25 text-center mb-6">
            Previously Associated with
          </p>
          <Image src="/TBI White logo.png" alt="Logo" width={100} height={100} />
        </div>

        {/* Bottom text */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium tracking-wider text-white/40">
          <p>© {new Date().getFullYear()} Innovators Conclave. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="/INNOVATORS CONCLAVE 2026 COMPREHENSIVE LEGAL & POLICY FRAMEWORK.pdf" target="_blank" rel="noopener noreferrer" className="hover:text-brand transition-colors">Legal &amp; Policy Framework</a>
          </div>
        </div>

      </div>
    </footer>
  )
}
