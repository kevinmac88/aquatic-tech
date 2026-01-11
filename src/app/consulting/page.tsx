'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { 
  ArrowRight, 
  FileCheck,
  Clock,
  Shield,
  Users,
  CheckCircle,
  FileText,
  Building,
  Zap
} from 'lucide-react'

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.19, 1, 0.22, 1] } }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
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
            Services
          </span>
          <h1 className="font-heading text-display text-white mb-6">
            Design Services
          </h1>
          <p className="text-xl text-white/70">
            Our Design Document Service streamlines the county health department 
            approval process, cutting approval time by at least 30 days.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

function ValueProp() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  const benefits = [
    {
      icon: Clock,
      title: 'Save 30+ Days',
      description: 'Jump-start your project by cutting the approval process by at least 30 days.',
    },
    {
      icon: Shield,
      title: 'Errors & Omissions Insured',
      description: 'We carry E&O insurance for our Design Document Service for your protection.',
    },
    {
      icon: Users,
      title: 'Expert Support Included',
      description: 'Fees include up to two meetings and four hours of telephone support.',
    },
  ]

  return (
    <section ref={ref} className="section-padding bg-background">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-heading text-sm uppercase tracking-[0.2em] text-accent mb-4 block">
            Why Choose Our Design Service
          </span>
          <h2 className="font-heading text-heading-1 text-secondary mb-6">
            Streamlined Health Department Approvals
          </h2>
          <p className="text-lg text-secondary/70 max-w-2xl mx-auto">
            This value-added service eliminates any guesswork that comes from 
            submitting a design-build set of plans. We handle the complexity so you don't have to.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-3 gap-8"
        >
          {benefits.map((benefit) => (
            <motion.div key={benefit.title} variants={fadeInUp} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 mb-6">
                <benefit.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-heading text-heading-3 text-secondary mb-3">
                {benefit.title}
              </h3>
              <p className="text-secondary/70">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function DeliverablesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  const deliverables = [
    'Site Plan',
    'Cross Sections',
    'Plumbing Layout',
    'Americans with Disabilities Act (ADA) Requirements',
    'Equipment Schematics and Equipment Room Layout',
    'Mechanical Specifications',
    'Utility Coordination',
    'Miscellaneous Construction Details',
  ]

  return (
    <section ref={ref} className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="font-heading text-sm uppercase tracking-[0.2em] text-accent mb-4 block">
              Complete Documentation
            </span>
            <h2 className="font-heading text-heading-1 text-secondary mb-6">
              What's Included
            </h2>
            <p className="text-secondary/70 mb-8">
              Our Design Document Service provides complete drawings as required by 
              county health departments' review and approval processes. Proudly serving 
              California, Arizona, Idaho, and Nevada.
            </p>

            <ul className="space-y-3">
              {deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-secondary">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square relative bg-primary/5 p-8 flex items-center justify-center">
              {/* Blueprint illustration placeholder */}
              <div className="text-center">
                <FileText className="w-24 h-24 text-primary/20 mx-auto mb-4" />
                <p className="text-primary/50 font-heading text-sm">
                  [PLACEHOLDER: Blueprint or design document illustration]
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function ProcessSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section ref={ref} className="section-padding bg-secondary">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="font-heading text-sm uppercase tracking-[0.2em] text-accent mb-4 block">
            Collaborative Process
          </span>
          <h2 className="font-heading text-heading-1 text-white mb-6">
            Working With Your Team
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Our Design Document Service staff works directly with all related project 
            design consultants—from building and landscape architects to electrical, 
            plumbing, mechanical, and civil engineers—to ensure all components of 
            your commercial project meet state requirements.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-4 gap-6"
        >
          {['Architects', 'Engineers', 'Contractors', 'Health Depts'].map((partner, index) => (
            <motion.div 
              key={partner}
              variants={fadeInUp}
              className="bg-white/5 p-6 text-center border border-white/10"
            >
              <Building className="w-8 h-8 text-accent mx-auto mb-3" />
              <span className="font-heading text-white">{partner}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function ClientsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  const clientGroups = {
    'Builders & Developers': [
      'Black Mountain Ranch LLC',
      'D.R. Horton',
      'Irvine Apartment Communities',
      'Lennar Multifamily',
      'McMillin Homes',
      'Rancho Mission Viejo',
      'Shea Properties',
      'Standard Pacific Homes',
    ],
    'Architects & Landscape Architects': [
      'Collaborative West',
      'EPT Landscape Architects',
      'Land Concern',
      'MJS Design Group',
      'MVE Architects',
      'Silverwood Landscape Architects',
      'Sitescapes',
      'Summer Murphy Partners',
      'Valley Crest Design Group',
      'William Hezmalhalch Architects',
    ],
  }

  return (
    <section ref={ref} className="section-padding bg-background">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="font-heading text-sm uppercase tracking-[0.2em] text-accent mb-4 block">
            Design Document Clients
          </span>
          <h2 className="font-heading text-heading-1 text-secondary">
            Trusted Partners
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 gap-12"
        >
          {Object.entries(clientGroups).map(([category, clients]) => (
            <motion.div key={category} variants={fadeInUp}>
              <h3 className="font-heading text-lg text-primary mb-6 border-b border-gray-200 pb-3">
                {category}
              </h3>
              <ul className="grid grid-cols-2 gap-2">
                {clients.map((client) => (
                  <li key={client} className="text-secondary/70 text-sm">
                    {client}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function ContactCTA() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })

  return (
    <section ref={ref} className="section-padding bg-primary">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="font-heading text-heading-1 text-white mb-6">
            Get Started with<br />Design Document Service
          </h2>
          <p className="text-xl text-white/70 mb-10 max-w-2xl mx-auto">
            For more information about our Design Document Service, 
            contact Dave or Danny Hart at (949) 493-9548.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary">
              Request Information
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
            <a 
              href="tel:949-493-9548" 
              className="btn-secondary text-white border-white/30 hover:bg-white hover:text-secondary"
            >
              Call 949-493-9548
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default function ConsultingPage() {
  return (
    <>
      <PageHero />
      <ValueProp />
      <DeliverablesSection />
      <ProcessSection />
      <ClientsSection />
      <ContactCTA />
    </>
  )
}
