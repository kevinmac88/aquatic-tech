'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { 
  ArrowRight, 
  Droplets, 
  Building2, 
  Waves, 
  Snowflake,
  CheckCircle,
  Users,
  Shield,
  Wrench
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
            Pool Construction
          </h1>
          <p className="text-xl text-white/70">
            From intimate resort spas to Olympic-sized facilities, we construct 
            commercial aquatic projects of any scale with in-house expertise 
            and uncompromising quality.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

function ServicesGrid() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  const services = [
    {
      icon: Building2,
      title: 'Commercial Pools',
      description: 'Resort pools, hotel amenities, apartment complexes, fitness centers, and municipal facilities built to commercial-grade specifications.',
      features: ['Residential developments', 'Hotels & resorts', 'Fitness centers', 'Municipal facilities'],
    },
    {
      icon: Waves,
      title: 'Spas & Hot Tubs',
      description: 'Commercial spa installations for resorts, hotels, and residential developments with advanced hydrotherapy features.',
      features: ['Hydrotherapy systems', 'Custom designs', 'ADA compliant', 'Commercial grade'],
    },
    {
      icon: Droplets,
      title: 'Water Features',
      description: 'Fountains, waterfalls, splash pads, and interactive water elements that create memorable experiences.',
      features: ['Fountains & waterfalls', 'Splash pads', 'Interactive elements', 'Custom designs'],
    },
    {
      icon: Snowflake,
      title: 'Cold Plunges',
      description: 'Commercial cold plunge installations for spas, fitness centers, and wellness facilities.',
      features: ['Temperature control', 'Filtration systems', 'Commercial capacity', 'Energy efficient'],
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
            What We Build
          </span>
          <h2 className="font-heading text-heading-1 text-secondary">
            Full-Service Aquatic Construction
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 gap-8"
        >
          {services.map((service) => (
            <motion.div key={service.title} variants={fadeInUp} className="card">
              <service.icon className="w-12 h-12 text-primary mb-6" />
              <h3 className="font-heading text-heading-3 text-secondary mb-4">
                {service.title}
              </h3>
              <p className="text-secondary/70 mb-6">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-secondary/70">
                    <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                    {feature}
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

function InHouseTeam() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  const capabilities = [
    { icon: Wrench, title: 'Plumbing', description: 'In-house commercial plumbing specialists' },
    { icon: Shield, title: 'Electrical', description: 'Licensed commercial electricians' },
    { icon: Users, title: 'Project Management', description: 'Dedicated superintendents' },
  ]

  return (
    <section ref={ref} className="section-padding bg-secondary">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="font-heading text-sm uppercase tracking-[0.2em] text-accent mb-4 block">
              Our Advantage
            </span>
            <h2 className="font-heading text-heading-1 text-white mb-6">
              In-House Excellence
            </h2>
            <p className="text-white/70 mb-8">
              Unlike companies that rely on subcontractors, Aquatic Technologies employs our own 
              plumbers, electricians, and superintendents. This in-house labor force ensures 
              every project is built to our exacting standards—not the easiest way, but the right way.
            </p>

            <div className="space-y-6">
              {capabilities.map((cap) => (
                <div key={cap.title} className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <cap.icon className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-white mb-1">
                      {cap.title}
                    </h3>
                    <p className="text-white/60 text-sm">
                      {cap.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/3] relative">
              <Image
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1600&auto=format&fit=crop"
                alt="Construction team at work"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function ProjectTypes() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  const types = [
    'Residential Developments',
    'Hotels & Resorts',
    'Casinos',
    'Fitness Centers',
    'Water Parks',
    'Municipal Facilities',
    'Schools & Universities',
    'Apartment Complexes',
    'HOA Communities',
    'Sports Facilities',
  ]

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
            Project Scope
          </span>
          <h2 className="font-heading text-heading-1 text-secondary mb-6">
            We Build Them All
          </h2>
          <p className="text-lg text-secondary/70 max-w-2xl mx-auto">
            From quiet courtyard fountains to Olympic-sized pools and water parks complete 
            with slides and water toys—no project is too small or too large.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="flex flex-wrap justify-center gap-4"
        >
          {types.map((type) => (
            <motion.div
              key={type}
              variants={fadeInUp}
              className="px-6 py-3 bg-white border border-gray-200 font-heading text-sm text-secondary hover:border-primary hover:bg-primary hover:text-white transition-all cursor-default"
            >
              {type}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function CTASection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })

  return (
    <section ref={ref} className="section-padding bg-primary">
      <div className="container-custom text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-heading-1 text-white mb-6">
            Ready to Start<br />Your Project?
          </h2>
          <p className="text-xl text-white/70 mb-10 max-w-2xl mx-auto">
            Contact our construction team to discuss your commercial pool project. 
            We'll guide you from concept to completion.
          </p>
          <Link href="/contact" className="btn-primary">
            Request Consultation
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default function ConstructionPage() {
  return (
    <>
      <PageHero />
      <ServicesGrid />
      <InHouseTeam />
      <ProjectTypes />
      <CTASection />
    </>
  )
}
