'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { 
  ArrowRight,
  MessageSquare,
  PenTool,
  FileCheck,
  HardHat,
  CheckCircle,
  Handshake,
  Phone
} from 'lucide-react'

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.19, 1, 0.22, 1] } }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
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
            How We Work
          </span>
          <h1 className="font-heading text-display text-white mb-6">
            Our Process
          </h1>
          <p className="text-xl text-white/70">
            From initial consultation to final handover, we guide you through every 
            step with transparent communication and expert execution. Here's how 
            we turn your vision into reality.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

function ProcessTimeline() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  const steps = [
    {
      number: '01',
      icon: MessageSquare,
      title: 'Initial Consultation',
      description: 'We start by understanding your vision, requirements, and project scope. Our team discusses your goals, timeline, and budget to ensure we\'re aligned from day one.',
      details: [
        'Understand your project vision',
        'Review site conditions and constraints',
        'Discuss timeline and budget',
        'Identify key stakeholders',
      ],
      duration: '1-2 Weeks',
    },
    {
      number: '02',
      icon: PenTool,
      title: 'Design & Planning',
      description: 'Our design team creates detailed plans tailored to your needs. We coordinate with architects, engineers, and health departments to ensure full compliance.',
      details: [
        'Create detailed design documents',
        'Coordinate with consultants',
        'Prepare health department submissions',
        'Develop project specifications',
      ],
      duration: '4-8 Weeks',
    },
    {
      number: '03',
      icon: FileCheck,
      title: 'Permits & Approvals',
      description: 'We handle all permit applications and health department approvals. Our Design Document Service can cut this process by 30+ days.',
      details: [
        'Submit to health departments',
        'Obtain building permits',
        'Coordinate inspections',
        'Address any revisions',
      ],
      duration: '4-12 Weeks',
    },
    {
      number: '04',
      icon: HardHat,
      title: 'Construction',
      description: 'Our in-house crews—plumbers, electricians, and superintendents—build your project to our exacting standards. We maintain constant communication throughout.',
      details: [
        'Excavation and steel work',
        'Plumbing and electrical',
        'Shotcrete and finishing',
        'Tile, coping, and decking',
      ],
      duration: '8-16 Weeks',
    },
    {
      number: '05',
      icon: CheckCircle,
      title: 'Inspection & Testing',
      description: 'We conduct thorough inspections and testing to ensure everything meets our standards and all regulatory requirements.',
      details: [
        'Final health department inspection',
        'Equipment testing and calibration',
        'Water chemistry balancing',
        'Safety compliance verification',
      ],
      duration: '1-2 Weeks',
    },
    {
      number: '06',
      icon: Handshake,
      title: 'Handover & Training',
      description: 'We walk you through your new facility, provide training on all equipment and systems, and ensure you\'re fully prepared to operate.',
      details: [
        'Facility walkthrough',
        'Equipment training',
        'Documentation handover',
        'Maintenance guidance',
      ],
      duration: 'Project Complete',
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
            Step by Step
          </span>
          <h2 className="font-heading text-heading-1 text-secondary">
            Your Project Journey
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="relative"
        >
          {/* Vertical line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gray-200 -translate-x-1/2" />

          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              variants={fadeInUp}
              className={`relative grid lg:grid-cols-2 gap-8 mb-16 last:mb-0 ${
                index % 2 === 0 ? '' : 'lg:direction-rtl'
              }`}
            >
              {/* Content */}
              <div className={`${index % 2 === 0 ? 'lg:text-right lg:pr-16' : 'lg:order-2 lg:pl-16'}`}>
                <div className="inline-block mb-4">
                  <span className="font-heading font-bold text-5xl text-primary/10">
                    {step.number}
                  </span>
                </div>
                <h3 className="font-heading text-heading-2 text-secondary mb-4">
                  {step.title}
                </h3>
                <p className="text-secondary/70 mb-6">
                  {step.description}
                </p>
                <ul className={`space-y-2 ${index % 2 === 0 ? 'lg:text-right' : ''}`}>
                  {step.details.map((detail) => (
                    <li 
                      key={detail} 
                      className={`flex items-center gap-2 text-sm text-secondary/60 ${
                        index % 2 === 0 ? 'lg:flex-row-reverse' : ''
                      }`}
                    >
                      <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                      {detail}
                    </li>
                  ))}
                </ul>
                <div className={`mt-6 font-heading text-sm text-accent ${
                  index % 2 === 0 ? 'lg:text-right' : ''
                }`}>
                  Typical Duration: {step.duration}
                </div>
              </div>

              {/* Icon */}
              <div className={`hidden lg:flex items-start justify-center ${
                index % 2 === 0 ? 'lg:order-2' : 'lg:order-1'
              }`}>
                <div className="relative">
                  <div className="w-20 h-20 bg-primary flex items-center justify-center relative z-10">
                    <step.icon className="w-10 h-10 text-white" />
                  </div>
                  {/* Connector */}
                  <div className={`absolute top-1/2 w-16 h-px bg-gray-200 ${
                    index % 2 === 0 ? '-left-16' : '-right-16'
                  }`} />
                </div>
              </div>

              {/* Mobile icon */}
              <div className="lg:hidden flex items-center gap-4 mb-4 order-first">
                <div className="w-14 h-14 bg-primary flex items-center justify-center">
                  <step.icon className="w-7 h-7 text-white" />
                </div>
                <span className="font-heading font-bold text-3xl text-primary/20">
                  {step.number}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function FAQSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  const faqs = [
    {
      question: 'How long does a typical commercial pool project take?',
      answer: 'Project timelines vary based on scope and complexity. A typical commercial pool project takes 6-9 months from initial consultation to completion. Our Design Document Service can reduce the permitting phase by 30+ days.',
    },
    {
      question: 'Do you work with our existing architects and engineers?',
      answer: 'Absolutely. Our team collaborates closely with your project consultants, including architects, landscape architects, civil engineers, and other specialists to ensure seamless coordination.',
    },
    {
      question: 'What states are you licensed in?',
      answer: 'We hold commercial pool construction licenses in California, Arizona, Idaho, and Nevada. Each license covers the full scope of commercial aquatic construction.',
    },
    {
      question: 'Do you provide maintenance services after construction?',
      answer: 'We partner with Aquatic Service Inc. for ongoing maintenance needs. This ensures your facility continues to operate at peak performance after handover.',
    },
    {
      question: 'What makes your in-house crew different from subcontractors?',
      answer: 'Our in-house plumbers, electricians, and superintendents are direct employees invested in our company\'s reputation. This ensures consistent quality, accountability, and adherence to our standards on every project.',
    },
  ]

  return (
    <section ref={ref} className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-heading text-sm uppercase tracking-[0.2em] text-accent mb-4 block">
            Common Questions
          </span>
          <h2 className="font-heading text-heading-1 text-secondary">
            Frequently Asked Questions
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-3xl mx-auto space-y-6"
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="border-b border-gray-200 pb-6"
            >
              <h3 className="font-heading text-lg text-secondary mb-3">
                {faq.question}
              </h3>
              <p className="text-secondary/70">
                {faq.answer}
              </p>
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
            Ready to Start<br />Your Journey?
          </h2>
          <p className="text-xl text-white/70 mb-10 max-w-2xl mx-auto">
            Let's discuss your commercial pool project and how our proven process 
            can bring your vision to life.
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

export default function ProcessPage() {
  return (
    <>
      <PageHero />
      <ProcessTimeline />
      <FAQSection />
      <CTASection />
    </>
  )
}
