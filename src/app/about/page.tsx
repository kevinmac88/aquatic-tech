'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { 
  Users, 
  Target, 
  Eye, 
  Heart,
  Award,
  Shield,
  CheckCircle,
  ArrowRight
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

// Page Hero
function PageHero() {
  return (
    <section className="relative pt-32 pb-20 bg-secondary overflow-hidden">
      {/* Blueprint grid */}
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
            About Us
          </span>
          <h1 className="font-heading text-display text-white mb-6">
            Building Excellence<br />Since 1997
          </h1>
          <p className="text-xl text-white/70">
            Employee-owned. In-house expertise. Uncompromising quality. 
            We're not just contractors—we're craftsmen dedicated to creating 
            aquatic facilities that stand the test of time.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

// Mission, Vision, Values Section
function MissionSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  const items = [
    {
      icon: Target,
      title: 'Our Mission',
      content: 'To design and build swimming pools and water features that create enduring value for our clients while maintaining prosperous relationships with our customers and employee owners.',
    },
    {
      icon: Eye,
      title: 'Our Vision',
      content: 'To be the leader in all aspects of aquatic design and construction, setting the standard for excellence across California, Arizona, Idaho, and Nevada.',
    },
    {
      icon: Heart,
      title: 'Our Values',
      content: "Do the right thing through Integrity, Excellence, and Teamwork. These aren't just words—they guide every decision we make and every project we build.",
    },
  ]

  return (
    <section ref={ref} className="section-padding bg-background">
      <div className="container-custom">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-3 gap-8"
        >
          {items.map((item) => (
            <motion.div key={item.title} variants={fadeInUp} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 mb-6">
                <item.icon className="w-8 h-8 text-primary" />
              </div>
              <h2 className="font-heading text-heading-3 text-secondary mb-4">
                {item.title}
              </h2>
              <p className="text-secondary/70">
                {item.content}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// Company Story Section
function StorySection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section ref={ref} className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="font-heading text-sm uppercase tracking-[0.2em] text-accent mb-4 block">
              Our Story
            </span>
            <h2 className="font-heading text-heading-1 text-secondary mb-6">
              Employee-Owned Excellence
            </h2>
            
            <div className="space-y-4 text-secondary/70">
              <p>
                Aquatic Technologies was formed in 1997 through the partnership of three industry 
                professionals: Ken Hart, David Hart, and Andy Taylor. Together, they used their 
                combined industry experience of more than fifty years as the foundation for their 
                new construction company.
              </p>
              <p>
                Ken Hart serves as the Company President and used his years of sales contacts to 
                obtain the initial clients for the newly formed company. David is the Executive 
                Vice President and Andy is the Vice President of Construction.
              </p>
              <p>
                It has always been a priority for the Company to be much more than just a sales 
                office. Aquatic Technologies is a full-service commercial pool construction company 
                that can take any size project from conceptual design to the finished product.
              </p>
              <p>
                Aquatic Technologies employs their own plumbers, electricians, and superintendents 
                who are part of an in-house labor force that is used to ensure each of the projects 
                is built to their high standard of quality.
              </p>
            </div>

            <blockquote className="mt-8 pl-6 border-l-4 border-accent">
              <p className="text-lg text-secondary italic">
                "By having our own crews building the heart of each project we can ensure things 
                are built our way—not the easiest way, but the right way."
              </p>
              <cite className="block mt-2 font-heading font-bold text-primary not-italic">
                — Andy Taylor, Vice President of Construction
              </cite>
            </blockquote>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/3] relative">
              <Image
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1600&auto=format&fit=crop"
                alt="Aquatic Technologies team at work"
                fill
                className="object-cover"
              />
            </div>
            
            {/* Stats overlay */}
            <div className="absolute -bottom-8 -left-8 bg-primary p-8 text-white">
              <div className="font-heading font-bold text-5xl text-accent mb-2">
                25+
              </div>
              <div className="font-heading text-sm uppercase tracking-wider">
                Years of Excellence
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// What Sets Us Apart Section
function DifferentiatorsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  const differentiators = [
    {
      icon: Users,
      title: 'Employee-Owned',
      description: "Our employee ownership model means every team member has a stake in your project's success. We take pride in our work because it's our company.",
    },
    {
      icon: Shield,
      title: 'In-House Crews',
      description: 'Unlike companies that subcontract, we employ our own plumbers, electricians, and superintendents. This ensures consistent quality and accountability.',
    },
    {
      icon: Award,
      title: 'Multi-State Licensed',
      description: 'Licensed in California, Arizona, Idaho, and Nevada, we bring consistent excellence to projects across the Southwest.',
    },
    {
      icon: CheckCircle,
      title: '25+ Years Experience',
      description: "From Olympic pools to casino resorts, we've built over 500 commercial aquatic projects since 1997.",
    },
  ]

  return (
    <section ref={ref} className="section-padding bg-secondary">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-heading text-sm uppercase tracking-[0.2em] text-accent mb-4 block">
            Why Choose Us
          </span>
          <h2 className="font-heading text-heading-1 text-white">
            What Sets Us Apart
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {differentiators.map((item) => (
            <motion.div 
              key={item.title}
              variants={fadeInUp}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 mb-6">
                <item.icon className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-heading text-xl text-white mb-3">
                {item.title}
              </h3>
              <p className="text-white/60 text-sm">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// Leadership Team Section
function TeamSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  const team = [
    {
      name: 'Ken Hart',
      role: 'President',
      bio: 'Founding partner with decades of industry relationships that helped establish Aquatic Technologies as a trusted name in commercial pool construction.',
      image: null, // Placeholder - client to provide
    },
    {
      name: 'David Hart',
      role: 'Executive Vice President',
      bio: 'Founding partner overseeing operations and business development, ensuring the company maintains its commitment to quality and client relationships.',
      image: null,
    },
    {
      name: 'Andy Taylor',
      role: 'Vice President of Construction',
      bio: 'Founding partner leading all construction operations, championing the "right way, not the easy way" approach that defines our work.',
      image: null,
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
            Leadership
          </span>
          <h2 className="font-heading text-heading-1 text-secondary">
            Meet Our Team
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-3 gap-8"
        >
          {team.map((member) => (
            <motion.div key={member.name} variants={fadeInUp} className="text-center">
              <div className="aspect-square relative mb-6 bg-primary/10 flex items-center justify-center">
                {member.image ? (
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="text-center p-8">
                    <Users className="w-16 h-16 text-primary/30 mx-auto mb-2" />
                    <span className="text-sm text-primary/50 font-heading">
                      [PLACEHOLDER: Professional headshot]
                    </span>
                  </div>
                )}
              </div>
              <h3 className="font-heading text-xl text-secondary mb-1">
                {member.name}
              </h3>
              <div className="font-heading text-sm text-accent uppercase tracking-wider mb-3">
                {member.role}
              </div>
              <p className="text-secondary/70 text-sm">
                {member.bio}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// Licenses & Certifications Section
function LicensesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })

  const licenses = [
    { state: 'California', number: 'CA 744177', classes: 'Class A, B, C-53' },
    { state: 'Arizona', number: 'ROC 347832', classes: 'Class A-9' },
    { state: 'Idaho', number: 'RCE-70536', classes: 'Full Commercial License' },
    { state: 'Nevada', number: 'Licensed', classes: 'Commercial Pool Construction' },
  ]

  return (
    <section ref={ref} className="py-16 bg-white border-t border-gray-100">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <span className="font-heading text-sm uppercase tracking-[0.2em] text-secondary/50">
            Licensed & Insured Across Four States
          </span>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {licenses.map((license) => (
            <motion.div 
              key={license.state}
              variants={fadeInUp}
              className="text-center p-6 border border-gray-100"
            >
              <div className="font-heading font-bold text-lg text-secondary mb-1">
                {license.state}
              </div>
              <div className="font-mono text-sm text-primary mb-1">
                {license.number}
              </div>
              <div className="text-xs text-secondary/50">
                {license.classes}
              </div>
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
    <section ref={ref} className="section-padding bg-primary">
      <div className="container-custom text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-heading-1 text-white mb-6">
            Let's Build Something<br />Extraordinary Together
          </h2>
          <p className="text-xl text-white/70 mb-10 max-w-2xl mx-auto">
            Whether you're planning a resort pool, community amenity, or water park, 
            our team is ready to bring your vision to life.
          </p>
          <Link href="/contact" className="btn-primary">
            Start Your Project
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default function AboutPage() {
  return (
    <>
      <PageHero />
      <MissionSection />
      <StorySection />
      <DifferentiatorsSection />
      <TeamSection />
      <LicensesSection />
      <CTASection />
    </>
  )
}
