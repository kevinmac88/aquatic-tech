'use client'

import { useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { 
  ArrowRight, 
  Building2, 
  Droplets, 
  PenTool, 
  Wrench, 
  Users, 
  Award,
  CheckCircle,
  Phone,
  ChevronRight
} from 'lucide-react'

// Animation variants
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

// Blueprint Grid SVG Component
function BlueprintGrid() {
  return (
    <svg 
      className="absolute inset-0 w-full h-full opacity-[0.03]" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="blueprint-grid" width="50" height="50" patternUnits="userSpaceOnUse">
          <path 
            d="M 50 0 L 0 0 0 50" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="0.5"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#blueprint-grid)" />
    </svg>
  )
}

// Hero Section
function HeroSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  })
  
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <section 
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-secondary"
    >
      {/* Background with blueprint grid */}
      <div className="absolute inset-0 text-primary">
        <BlueprintGrid />
      </div>
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary via-secondary/95 to-primary/20" />
      
      {/* Animated blueprint lines */}
      <motion.svg 
        className="absolute inset-0 w-full h-full pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        <motion.line
          x1="10%"
          y1="0"
          x2="10%"
          y2="100%"
          stroke="rgba(0, 212, 170, 0.1)"
          strokeWidth="1"
          strokeDasharray="1000"
          initial={{ strokeDashoffset: 1000 }}
          animate={{ strokeDashoffset: 0 }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
        <motion.line
          x1="90%"
          y1="0"
          x2="90%"
          y2="100%"
          stroke="rgba(0, 212, 170, 0.1)"
          strokeWidth="1"
          strokeDasharray="1000"
          initial={{ strokeDashoffset: 1000 }}
          animate={{ strokeDashoffset: 0 }}
          transition={{ duration: 2, ease: "easeInOut", delay: 0.3 }}
        />
        <motion.line
          x1="0"
          y1="50%"
          x2="100%"
          y2="50%"
          stroke="rgba(0, 212, 170, 0.05)"
          strokeWidth="1"
          strokeDasharray="1000"
          initial={{ strokeDashoffset: 1000 }}
          animate={{ strokeDashoffset: 0 }}
          transition={{ duration: 2.5, ease: "easeInOut", delay: 0.5 }}
        />
      </motion.svg>

      <motion.div 
        style={{ y, opacity }}
        className="container-custom relative z-10 text-center"
      >
        {/* Main headline */}
        <div className="space-y-2 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            className="overflow-hidden"
          >
            <span className="font-heading font-bold text-display-xl text-white block">
              WE BUILD
            </span>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1], delay: 0.15 }}
            className="overflow-hidden"
          >
            <span className="font-heading font-bold text-display text-white/70 block">
              WHAT OTHERS
            </span>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1], delay: 0.3 }}
            className="overflow-hidden"
          >
            <span className="font-heading font-bold text-display-xl text-accent block">
              CAN'T.
            </span>
          </motion.div>
        </div>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="font-heading text-lg md:text-xl text-white/60 uppercase tracking-[0.2em] mb-12"
        >
          Commercial Aquatic Construction • CA AZ ID NV
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link href="/contact" className="btn-primary">
            Start Your Project
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
          <Link href="/projects" className="btn-secondary text-white border-white/30 hover:bg-white hover:text-secondary">
            View Our Work
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2"
        >
          <div className="w-1.5 h-1.5 bg-accent rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  )
}

// Stats Bar
function StatsBar() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })
  
  const stats = [
    { value: '25+', label: 'Years Experience' },
    { value: '500+', label: 'Projects Completed' },
    { value: '4', label: 'States Licensed' },
    { value: '100%', label: 'Employee Owned' },
  ]

  return (
    <section ref={ref} className="bg-primary py-12 md:py-16">
      <div className="container-custom">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4"
        >
          {stats.map((stat, index) => (
            <motion.div 
              key={stat.label}
              variants={fadeInUp}
              className="text-center"
            >
              <div className="font-heading font-bold text-4xl md:text-5xl text-accent mb-2">
                {stat.value}
              </div>
              <div className="font-heading text-sm uppercase tracking-wider text-white/70">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// Services Section
function ServicesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  const services = [
    {
      icon: Building2,
      title: 'Pool Construction',
      description: 'From Olympic-sized facilities to intimate resort spas, we construct commercial pools of any scale with precision and expertise.',
      href: '/construction',
    },
    {
      icon: PenTool,
      title: 'Design Services',
      description: 'Our Design Document Service streamlines county health approvals, cutting the process by at least 30 days.',
      href: '/consulting',
    },
    {
      icon: Droplets,
      title: 'Water Features',
      description: 'Fountains, waterfalls, splash pads, and interactive water elements that create unforgettable experiences.',
      href: '/construction',
    },
  ]

  return (
    <section ref={ref} className="section-padding bg-background blueprint-grid">
      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-heading text-sm uppercase tracking-[0.2em] text-accent mb-4 block">
            What We Do
          </span>
          <h2 className="font-heading text-heading-1 text-secondary mb-6">
            Full-Service Commercial<br />Aquatic Construction
          </h2>
          <p className="text-lg text-secondary/70 max-w-2xl mx-auto">
            From concept to completion, we handle every aspect of your commercial pool project 
            with in-house crews and decades of expertise.
          </p>
        </motion.div>

        {/* Service Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div key={service.title} variants={fadeInUp}>
              <Link href={service.href} className="card group block h-full">
                <service.icon className="w-12 h-12 text-primary mb-6 group-hover:text-accent transition-colors" />
                <h3 className="font-heading text-heading-3 text-secondary mb-4">
                  {service.title}
                </h3>
                <p className="text-secondary/70 mb-6">
                  {service.description}
                </p>
                <span className="inline-flex items-center font-heading text-sm font-bold uppercase tracking-wider text-primary group-hover:text-accent transition-colors">
                  Learn More
                  <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// Featured Projects Section
function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const projects = [
    {
      title: 'Tourmaline Pools',
      client: 'Pala Casino Spa & Resort',
      description: 'Adults-only pool experience featuring waterfalls, fire pits, whirlpools, and the outdoor Starlight Theater.',
      image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1600&auto=format&fit=crop',
    },
    {
      title: 'Ranch Camp',
      client: 'Village of Rienda, Rancho Mission Viejo',
      description: 'Community amenity providing residents the Freedom to Flourish with comprehensive aquatic facilities.',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1600&auto=format&fit=crop',
    },
    {
      title: 'Shoreline Gateway',
      client: 'Long Beach',
      description: "The tallest tower in Long Beach, featuring luxury amenities including a stunning rooftop pool deck.",
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1600&auto=format&fit=crop',
    },
  ]

  return (
    <section ref={ref} className="section-padding bg-secondary">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16"
        >
          <div>
            <span className="font-heading text-sm uppercase tracking-[0.2em] text-accent mb-4 block">
              Our Work
            </span>
            <h2 className="font-heading text-heading-1 text-white">
              Featured Projects
            </h2>
          </div>
          <Link 
            href="/projects" 
            className="mt-6 md:mt-0 inline-flex items-center font-heading text-sm font-bold uppercase tracking-wider text-accent hover:text-white transition-colors"
          >
            View All Projects
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </motion.div>

        {/* Project Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-3 gap-6"
        >
          {projects.map((project, index) => (
            <motion.div 
              key={project.title}
              variants={fadeInUp}
              className="group relative overflow-hidden aspect-[4/5]"
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/50 to-transparent" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <span className="font-heading text-xs uppercase tracking-wider text-accent mb-2">
                  {project.client}
                </span>
                <h3 className="font-heading text-heading-3 text-white mb-3">
                  {project.title}
                </h3>
                <p className="text-white/70 text-sm line-clamp-2 mb-4">
                  {project.description}
                </p>
                <span className="inline-flex items-center font-heading text-sm font-bold uppercase tracking-wider text-accent opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  View Project
                  <ChevronRight className="w-4 h-4 ml-1" />
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// Process Preview Section
function ProcessSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  const steps = [
    { number: '01', title: 'Consultation', description: 'We discuss your vision, requirements, and project scope.' },
    { number: '02', title: 'Design', description: 'Our team creates detailed plans and obtains health dept. approvals.' },
    { number: '03', title: 'Construction', description: 'In-house crews build your project to our exacting standards.' },
    { number: '04', title: 'Completion', description: 'Final inspections, training, and handover of your new facility.' },
  ]

  return (
    <section ref={ref} className="section-padding bg-background">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-heading text-sm uppercase tracking-[0.2em] text-accent mb-4 block">
            How We Work
          </span>
          <h2 className="font-heading text-heading-1 text-secondary mb-6">
            Our Proven Process
          </h2>
          <p className="text-lg text-secondary/70 max-w-2xl mx-auto">
            From initial consultation to final handover, we guide you through every step 
            with transparent communication and expert execution.
          </p>
        </motion.div>

        {/* Process Steps */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-4 gap-8"
        >
          {steps.map((step, index) => (
            <motion.div key={step.number} variants={fadeInUp} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-px bg-primary/20" />
              )}
              
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary text-white font-heading font-bold text-xl mb-4">
                  {step.number}
                </div>
                <h3 className="font-heading text-heading-3 text-secondary mb-2">
                  {step.title}
                </h3>
                <p className="text-secondary/70 text-sm">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link href="/process" className="btn-secondary">
            Learn More About Our Process
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

// Testimonials Section
function TestimonialsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  // Placeholder testimonials - marked clearly for client to provide
  const testimonials = [
    {
      quote: "[PLACEHOLDER: Testimonial from a major developer client, e.g., Lennar Homes, describing their experience working with Aquatic Technologies on a residential development project]",
      author: "[Client Name]",
      role: "[Title, Company]",
    },
    {
      quote: "[PLACEHOLDER: Testimonial from a casino/resort client, e.g., Pala Casino, describing the quality and professionalism of the pool construction]",
      author: "[Client Name]",
      role: "[Title, Company]",
    },
    {
      quote: "[PLACEHOLDER: Testimonial from a general contractor partner, e.g., DPR Construction, highlighting Aquatic Technologies' reliability and expertise]",
      author: "[Client Name]",
      role: "[Title, Company]",
    },
  ]

  return (
    <section ref={ref} className="section-padding bg-primary/5">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-heading text-sm uppercase tracking-[0.2em] text-accent mb-4 block">
            Client Success
          </span>
          <h2 className="font-heading text-heading-1 text-secondary mb-6">
            Trusted By Industry Leaders
          </h2>
        </motion.div>

        {/* Testimonial Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={index}
              variants={fadeInUp}
              className="bg-white p-8 relative"
            >
              <div className="absolute top-6 left-6 text-6xl font-heading text-accent/20">
                "
              </div>
              <div className="relative z-10">
                <p className="text-secondary/80 mb-6 italic">
                  {testimonial.quote}
                </p>
                <div>
                  <div className="font-heading font-bold text-secondary">
                    {testimonial.author}
                  </div>
                  <div className="text-sm text-secondary/60">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// Client Logos Section
function ClientLogosSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })

  const clients = [
    'Lennar Homes',
    'DPR Construction',
    'Pechanga Resort',
    'Marriott',
    'Lifetime Fitness',
    'Swinerton',
    'Suffolk Construction',
    'Rancho Mission Viejo',
  ]

  return (
    <section ref={ref} className="py-16 bg-white border-y border-gray-100">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <span className="font-heading text-sm uppercase tracking-[0.2em] text-secondary/50">
            Trusted by Leading Developers & Contractors
          </span>
        </motion.div>
        
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6"
        >
          {clients.map((client) => (
            <motion.div 
              key={client}
              variants={fadeInUp}
              className="font-heading text-lg font-bold text-secondary/30 hover:text-secondary/60 transition-colors"
            >
              {client}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// CTA Section
function CTASection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })

  return (
    <section ref={ref} className="section-padding bg-primary relative overflow-hidden">
      {/* Blueprint grid background */}
      <div className="absolute inset-0 text-accent">
        <BlueprintGrid />
      </div>
      
      <div className="container-custom relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-heading-1 text-white mb-6">
            Ready to Start Your<br />Next Project?
          </h2>
          <p className="text-xl text-white/70 mb-10 max-w-2xl mx-auto">
            Let our team of commercial pool experts bring your vision to life. 
            Contact us today for a consultation.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/contact" className="btn-primary">
              Request Consultation
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
            <a 
              href="tel:949-493-9548" 
              className="inline-flex items-center gap-2 font-heading font-bold text-white hover:text-accent transition-colors"
            >
              <Phone className="w-5 h-5" />
              949-493-9548
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// Main Page Component
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsBar />
      <ServicesSection />
      <ProjectsSection />
      <ProcessSection />
      <TestimonialsSection />
      <ClientLogosSection />
      <CTASection />
    </>
  )
}
