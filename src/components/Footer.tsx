'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Facebook, ExternalLink } from 'lucide-react'

const footerLinks = {
  services: [
    { label: 'Pool Construction', href: '/construction' },
    { label: 'Design Services', href: '/consulting' },
    { label: 'Water Features', href: '/construction' },
    { label: 'Cold Plunges', href: '/construction' },
    { label: 'Maintenance', href: 'http://aquaticserviceinc.com/', external: true },
  ],
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Projects', href: '/projects' },
    { label: 'Our Process', href: '/process' },
    { label: 'Contact', href: '/contact' },
  ],
  serviceAreas: [
    'California',
    'Arizona',
    'Idaho',
    'Nevada',
  ],
}

export function Footer() {
  return (
    <footer className="bg-secondary text-white">
      {/* Main Footer */}
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-accent flex items-center justify-center">
                <span className="text-secondary font-heading font-bold text-xl">AT</span>
              </div>
              <div>
                <div className="font-heading font-bold text-lg tracking-tight text-white">
                  AQUATIC
                </div>
                <div className="font-heading text-xs tracking-[0.2em] uppercase text-accent">
                  Technologies
                </div>
              </div>
            </div>
            
            <p className="text-white/70 mb-6 text-sm leading-relaxed">
              Employee-owned commercial pool contractor with 25+ years of experience building 
              pools, spas, water features, and cold plunges for resorts, casinos, and developments.
            </p>
            
            <div className="flex gap-4">
              <a 
                href="https://www.facebook.com/Aquatic-Technologies-113359458729267" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-accent flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="https://www.yelp.com/biz/aquatic-technologies-san-juan-capistrano" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-accent flex items-center justify-center transition-colors"
                aria-label="Yelp"
              >
                <span className="font-bold text-sm">Y!</span>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading font-bold text-sm uppercase tracking-wider mb-6 text-accent">
              Services
            </h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    className="text-white/70 hover:text-accent transition-colors text-sm flex items-center gap-1"
                  >
                    {link.label}
                    {link.external && <ExternalLink className="w-3 h-3" />}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-heading font-bold text-sm uppercase tracking-wider mb-6 text-accent">
              Company
            </h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href}
                    className="text-white/70 hover:text-accent transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            
            <h3 className="font-heading font-bold text-sm uppercase tracking-wider mt-8 mb-4 text-accent">
              Service Areas
            </h3>
            <ul className="space-y-1">
              {footerLinks.serviceAreas.map((area) => (
                <li key={area} className="text-white/70 text-sm">
                  {area}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-bold text-sm uppercase tracking-wider mb-6 text-accent">
              Contact Us
            </h3>
            
            <div className="space-y-4">
              <a 
                href="tel:949-493-9548" 
                className="flex items-start gap-3 text-white/70 hover:text-accent transition-colors group"
              >
                <Phone className="w-5 h-5 mt-0.5 text-accent" />
                <div>
                  <div className="font-heading font-bold text-white group-hover:text-accent transition-colors">
                    949-493-9548
                  </div>
                  <div className="text-xs">Speak with a specialist</div>
                </div>
              </a>
              
              <a 
                href="mailto:info@aquatictechnologies.com" 
                className="flex items-start gap-3 text-white/70 hover:text-accent transition-colors"
              >
                <Mail className="w-5 h-5 mt-0.5 text-accent" />
                <span className="text-sm">info@aquatictechnologies.com</span>
              </a>
              
              <div className="flex items-start gap-3 text-white/70">
                <MapPin className="w-5 h-5 mt-0.5 text-accent flex-shrink-0" />
                <div className="text-sm">
                  32232 Paseo Adelanto Suite A<br />
                  San Juan Capistrano, CA 92675
                </div>
              </div>
            </div>

            {/* Licenses */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <h4 className="font-heading font-bold text-xs uppercase tracking-wider mb-3 text-white/50">
                Licenses
              </h4>
              <div className="space-y-1 text-xs text-white/50">
                <div>CA #744177 (A, B, C-53)</div>
                <div>AZ #ROC 347832 (A-9)</div>
                <div>ID #RCE-70536</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-custom py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-white/50 text-sm">
            © {new Date().getFullYear()} Aquatic Technologies. All Rights Reserved.
          </div>
          <div className="flex gap-6 text-sm text-white/50">
            <Link href="/privacy" className="hover:text-accent transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-accent transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
