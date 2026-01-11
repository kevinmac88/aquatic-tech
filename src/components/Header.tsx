'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, Menu, X, ChevronDown } from 'lucide-react'

const navItems = [
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { 
    label: 'Services', 
    href: '#',
    children: [
      { label: 'Construction', href: '/construction' },
      { label: 'Design', href: '/consulting' },
      { label: 'Maintenance', href: 'http://aquaticserviceinc.com/', external: true },
    ]
  },
  { label: 'Process', href: '/process' },
  { label: 'Contact', href: '/contact' },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg py-4' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container-custom flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="relative z-10">
          <motion.div 
            className="flex items-center gap-3"
            whileHover={{ scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 400, damping: 10 }}
          >
            <div className="w-12 h-12 bg-primary flex items-center justify-center">
              <span className="text-white font-heading font-bold text-xl">AT</span>
            </div>
            <div className="hidden sm:block">
              <div className={`font-heading font-bold text-lg tracking-tight transition-colors ${
                isScrolled ? 'text-secondary' : 'text-white'
              }`}>
                AQUATIC
              </div>
              <div className={`font-heading text-xs tracking-[0.2em] uppercase transition-colors ${
                isScrolled ? 'text-primary' : 'text-accent'
              }`}>
                Technologies
              </div>
            </div>
          </motion.div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <div 
              key={item.label}
              className="relative"
              onMouseEnter={() => item.children && setActiveDropdown(item.label)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              {item.children ? (
                <>
                  <button 
                    className={`flex items-center gap-1 font-heading font-medium text-sm uppercase tracking-wider transition-colors ${
                      isScrolled 
                        ? 'text-secondary hover:text-primary' 
                        : 'text-white/90 hover:text-white'
                    }`}
                  >
                    {item.label}
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  <AnimatePresence>
                    {activeDropdown === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 mt-2 py-3 bg-white shadow-xl min-w-[200px]"
                      >
                        {item.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            target={child.external ? '_blank' : undefined}
                            rel={child.external ? 'noopener noreferrer' : undefined}
                            className="block px-5 py-2 font-heading text-sm text-secondary hover:bg-primary hover:text-white transition-colors"
                          >
                            {child.label}
                            {child.external && <span className="text-xs ml-1">↗</span>}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              ) : (
                <Link 
                  href={item.href}
                  className={`font-heading font-medium text-sm uppercase tracking-wider transition-colors animated-underline ${
                    isScrolled 
                      ? 'text-secondary hover:text-primary' 
                      : 'text-white/90 hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
        </nav>

        {/* CTA Button & Phone */}
        <div className="hidden lg:flex items-center gap-6">
          <a 
            href="tel:949-493-9548" 
            className={`flex items-center gap-2 font-heading font-medium text-sm transition-colors ${
              isScrolled ? 'text-primary' : 'text-accent'
            }`}
          >
            <Phone className="w-4 h-4" />
            949-493-9548
          </a>
          <Link href="/contact" className="btn-primary text-sm py-3 px-6">
            Start Project
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden relative z-10 p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? (
            <X className={`w-6 h-6 ${isScrolled ? 'text-secondary' : 'text-white'}`} />
          ) : (
            <Menu className={`w-6 h-6 ${isScrolled ? 'text-secondary' : 'text-white'}`} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white absolute top-full left-0 right-0 shadow-xl"
          >
            <nav className="container-custom py-6 space-y-4">
              {navItems.map((item) => (
                <div key={item.label}>
                  {item.children ? (
                    <div className="space-y-2">
                      <span className="block font-heading font-bold text-sm uppercase tracking-wider text-secondary">
                        {item.label}
                      </span>
                      <div className="pl-4 space-y-2 border-l-2 border-accent">
                        {item.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            target={child.external ? '_blank' : undefined}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block font-heading text-sm text-secondary/70 hover:text-primary transition-colors"
                          >
                            {child.label}
                            {child.external && <span className="text-xs ml-1">↗</span>}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block font-heading font-bold text-sm uppercase tracking-wider text-secondary hover:text-primary transition-colors"
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
              
              <div className="pt-4 border-t border-gray-200 space-y-4">
                <a 
                  href="tel:949-493-9548" 
                  className="flex items-center gap-2 font-heading font-bold text-primary"
                >
                  <Phone className="w-5 h-5" />
                  949-493-9548
                </a>
                <Link 
                  href="/contact" 
                  className="btn-primary w-full text-center"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Start Your Project
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
