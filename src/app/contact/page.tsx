'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock,
  Send,
  CheckCircle,
  Building2
} from 'lucide-react'

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.19, 1, 0.22, 1] } }
}

function PageHero() {
  return (
    <section className="relative pt-32 pb-20 bg-secondary overflow-hidden">
      <div className="absolute inset-0 opacity-[0.02]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="font-heading text-sm uppercase tracking-[0.2em] text-accent mb-4 block">
            Get In Touch
          </span>
          <h1 className="font-heading text-display text-white mb-6">
            Contact Us
          </h1>
          <p className="text-xl text-white/70">
            Ready to start your commercial pool project? Our team is here to help. 
            Reach out today for a consultation.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    projectType: '',
    message: '',
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formState)
    setIsSubmitted(true)
  }

  const projectTypes = [
    'Commercial Pool Construction',
    'Water Features',
    'Spa / Hot Tub',
    'Cold Plunge',
    'Design Document Service',
    'General Inquiry',
  ]

  return (
    <section ref={ref} className="section-padding bg-background">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-heading-2 text-secondary mb-8">
              Let's Discuss Your Project
            </h2>
            
            <div className="space-y-6 mb-12">
              <a href="tel:949-493-9548" className="flex items-start gap-4 group">
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors">
                  <Phone className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="font-heading font-bold text-secondary text-lg group-hover:text-primary transition-colors">
                    949-493-9548
                  </div>
                  <div className="text-secondary/60 text-sm">Speak directly with a specialist</div>
                </div>
              </a>

              <a href="mailto:info@aquatictechnologies.com" className="flex items-start gap-4 group">
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors">
                  <Mail className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="font-heading font-bold text-secondary text-lg group-hover:text-primary transition-colors">
                    info@aquatictechnologies.com
                  </div>
                  <div className="text-secondary/60 text-sm">Email us anytime</div>
                </div>
              </a>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-heading font-bold text-secondary text-lg">32232 Paseo Adelanto Suite A</div>
                  <div className="text-secondary/60 text-sm">San Juan Capistrano, CA 92675</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-heading font-bold text-secondary text-lg">Mon - Fri: 8:00 AM - 5:00 PM</div>
                  <div className="text-secondary/60 text-sm">Pacific Time Zone</div>
                </div>
              </div>
            </div>

            {/* Service Areas */}
            <div className="bg-white p-8 border border-gray-100">
              <h3 className="font-heading text-lg text-secondary mb-4 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-accent" />
                Service Areas
              </h3>
              <p className="text-secondary/70 mb-4">Licensed and serving commercial clients across:</p>
              <div className="grid grid-cols-2 gap-3">
                {['California', 'Arizona', 'Idaho', 'Nevada'].map((state) => (
                  <div key={state} className="flex items-center gap-2 text-secondary">
                    <CheckCircle className="w-4 h-4 text-accent" />
                    {state}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {isSubmitted ? (
              <div className="bg-white p-12 border border-gray-100 text-center">
                <div className="w-16 h-16 bg-accent/10 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-8 h-8 text-accent" />
                </div>
                <h3 className="font-heading text-heading-3 text-secondary mb-4">Thank You!</h3>
                <p className="text-secondary/70 mb-6">
                  We have received your message and will get back to you within one business day.
                </p>
                <button
                  onClick={() => {
                    setIsSubmitted(false)
                    setFormState({ name: '', email: '', phone: '', company: '', projectType: '', message: '' })
                  }}
                  className="text-primary font-heading font-bold hover:text-accent transition-colors"
                >
                  Submit another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white p-8 lg:p-12 border border-gray-100">
                <h3 className="font-heading text-heading-3 text-secondary mb-6">Request a Consultation</h3>
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block font-heading text-sm font-bold text-secondary mb-2">Name *</label>
                      <input type="text" id="name" name="name" required value={formState.name} onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-200 focus:border-primary focus:outline-none transition-colors"
                        placeholder="Your name" />
                    </div>
                    <div>
                      <label htmlFor="company" className="block font-heading text-sm font-bold text-secondary mb-2">Company</label>
                      <input type="text" id="company" name="company" value={formState.company} onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-200 focus:border-primary focus:outline-none transition-colors"
                        placeholder="Company name" />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block font-heading text-sm font-bold text-secondary mb-2">Email *</label>
                      <input type="email" id="email" name="email" required value={formState.email} onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-200 focus:border-primary focus:outline-none transition-colors"
                        placeholder="your@email.com" />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block font-heading text-sm font-bold text-secondary mb-2">Phone</label>
                      <input type="tel" id="phone" name="phone" value={formState.phone} onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-200 focus:border-primary focus:outline-none transition-colors"
                        placeholder="(555) 555-5555" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="projectType" className="block font-heading text-sm font-bold text-secondary mb-2">Project Type</label>
                    <select id="projectType" name="projectType" value={formState.projectType} onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-200 focus:border-primary focus:outline-none transition-colors bg-white">
                      <option value="">Select a project type</option>
                      {projectTypes.map((type) => (<option key={type} value={type}>{type}</option>))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="message" className="block font-heading text-sm font-bold text-secondary mb-2">Message *</label>
                    <textarea id="message" name="message" required rows={5} value={formState.message} onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-200 focus:border-primary focus:outline-none transition-colors resize-none"
                      placeholder="Tell us about your project..." />
                  </div>
                  <button type="submit" className="btn-primary w-full justify-center">
                    Send Message
                    <Send className="w-5 h-5 ml-2" />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function MapSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section ref={ref} className="bg-secondary">
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6 }}
        className="aspect-[21/9] w-full bg-secondary/50 relative"
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-12 h-12 text-accent mx-auto mb-4" />
            <p className="text-white font-heading">[PLACEHOLDER: Google Maps embed]</p>
            <p className="text-white/50 text-sm mt-2">32232 Paseo Adelanto Suite A, San Juan Capistrano, CA 92675</p>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default function ContactPage() {
  return (
    <>
      <PageHero />
      <ContactSection />
      <MapSection />
    </>
  )
}
