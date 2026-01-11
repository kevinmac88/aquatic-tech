'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ArrowRight, Play, X } from 'lucide-react'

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
            Our Work
          </span>
          <h1 className="font-heading text-display text-white mb-6">
            Featured Projects
          </h1>
          <p className="text-xl text-white/70">
            From casino resorts to luxury residential developments, explore 
            our portfolio of commercial aquatic projects across the Southwest.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

// Project Categories Filter
function CategoryFilter({ 
  categories, 
  activeCategory, 
  setActiveCategory 
}: { 
  categories: string[]
  activeCategory: string
  setActiveCategory: (cat: string) => void 
}) {
  return (
    <div className="flex flex-wrap gap-3 justify-center mb-12">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setActiveCategory(category)}
          className={`px-6 py-2 font-heading text-sm uppercase tracking-wider transition-all ${
            activeCategory === category
              ? 'bg-primary text-white'
              : 'bg-white text-secondary border border-gray-200 hover:border-primary'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  )
}

// Projects Grid
function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })
  const [activeCategory, setActiveCategory] = useState('All')

  const categories = ['All', 'Casinos & Resorts', 'Residential', 'Community', 'Commercial']

  const projects = [
    {
      id: 1,
      title: 'Tourmaline Pools',
      client: 'Pala Casino Spa & Resort',
      category: 'Casinos & Resorts',
      description: 'Adults-only pool experience featuring waterfalls, fire pits, whirlpools, and cushy daybeds. The outdoor Starlight Theater provides live entertainment after sunset.',
      image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1600&auto=format&fit=crop',
      featured: true,
    },
    {
      id: 2,
      title: 'Ranch Camp',
      client: 'Village of Rienda, Rancho Mission Viejo',
      category: 'Residential',
      description: 'Community amenity providing residents the Freedom to Flourish with comprehensive aquatic facilities and recreation areas.',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1600&auto=format&fit=crop',
      featured: true,
    },
    {
      id: 3,
      title: 'Shoreline Gateway',
      client: 'Long Beach',
      category: 'Commercial',
      description: 'The tallest tower in Long Beach featuring a stunning rooftop pool deck with panoramic views, redefining luxury apartment living.',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1600&auto=format&fit=crop',
      featured: true,
    },
    {
      id: 4,
      title: '[PLACEHOLDER: Casino Project]',
      client: 'Pechanga Resort and Casino',
      category: 'Casinos & Resorts',
      description: '[PLACEHOLDER: Description of the Pechanga pool complex project, including scope, features, and any unique challenges overcome.]',
      image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1600&auto=format&fit=crop',
      featured: false,
    },
    {
      id: 5,
      title: '[PLACEHOLDER: Fitness Center]',
      client: 'Lifetime Fitness, San Clemente',
      category: 'Commercial',
      description: '[PLACEHOLDER: Description of the Lifetime Fitness aquatic facility, including lap pools, recreational areas, and spa features.]',
      image: 'https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?q=80&w=1600&auto=format&fit=crop',
      featured: false,
    },
    {
      id: 6,
      title: '[PLACEHOLDER: Community Pool]',
      client: 'Esencia Sports Park',
      category: 'Community',
      description: '[PLACEHOLDER: Description of the Esencia community pool and recreation facility.]',
      image: 'https://images.unsplash.com/photo-1562778612-e1e0cda9915c?q=80&w=1600&auto=format&fit=crop',
      featured: false,
    },
    {
      id: 7,
      title: '[PLACEHOLDER: Hotel Pool]',
      client: 'Marriott, Irvine',
      category: 'Commercial',
      description: '[PLACEHOLDER: Description of the Marriott hotel pool project, including design features and guest amenities.]',
      image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=1600&auto=format&fit=crop',
      featured: false,
    },
    {
      id: 8,
      title: '[PLACEHOLDER: Luxury Development]',
      client: 'Monarch Beach Resort',
      category: 'Casinos & Resorts',
      description: '[PLACEHOLDER: Description of the Monarch Beach Resort pool and water feature project.]',
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1600&auto=format&fit=crop',
      featured: false,
    },
  ]

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeCategory)

  return (
    <section ref={ref} className="section-padding bg-background">
      <div className="container-custom">
        <CategoryFilter 
          categories={categories} 
          activeCategory={activeCategory} 
          setActiveCategory={setActiveCategory} 
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                variants={fadeInUp}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className={`group relative overflow-hidden bg-white ${
                  project.featured ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className="aspect-[4/3] relative overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Hover overlay content */}
                  <div className="absolute inset-0 p-6 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-white/80 text-sm line-clamp-3">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="p-6">
                  <span className="font-heading text-xs uppercase tracking-wider text-accent mb-2 block">
                    {project.client}
                  </span>
                  <h3 className="font-heading text-xl text-secondary mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <span className="text-sm text-secondary/50">
                    {project.category}
                  </span>
                </div>

                {/* Featured badge */}
                {project.featured && (
                  <div className="absolute top-4 right-4 bg-accent text-secondary font-heading text-xs font-bold uppercase tracking-wider px-3 py-1">
                    Featured
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

// Video Showcase Section
function VideoSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })
  const [isPlaying, setIsPlaying] = useState(false)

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
            See Our Work
          </span>
          <h2 className="font-heading text-heading-1 text-white">
            Project Showcase
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative aspect-video bg-secondary/50 flex items-center justify-center"
        >
          {/* Placeholder for video */}
          <Image
            src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1920&auto=format&fit=crop"
            alt="Project video thumbnail"
            fill
            className="object-cover opacity-50"
          />
          
          <div className="relative z-10 text-center">
            <button 
              onClick={() => setIsPlaying(true)}
              className="inline-flex items-center justify-center w-20 h-20 bg-accent hover:bg-accent/90 transition-colors mb-4"
            >
              <Play className="w-8 h-8 text-secondary ml-1" />
            </button>
            <div className="text-white font-heading">
              [PLACEHOLDER: Project showcase video]
            </div>
            <div className="text-white/50 text-sm mt-2">
              Client to provide drone footage or project walkthrough video
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// Client List Section
function ClientsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  const clientGroups = {
    'Developers & General Contractors': [
      'Lennar Homes', 'Brookfield Homes', 'DPR Construction', 'Five Point',
      'Alliance Residential', 'Avalon Bay Communities', 'JPI Communities',
      'MBK Homes', 'The New Home Company', 'Portrait Homes'
    ],
    'Casinos & Resorts': [
      'Pechanga Resort and Casino', 'Pala Casino', 'Sycuan Casino', 
      'Viejas Casino', 'Monarch Beach Resort', 'Marriott'
    ],
    'Construction Partners': [
      'Swinerton Builders', 'Suffolk Construction', 'C.W. Driver',
      'R.D. Olson Construction', 'Layton Construction', 'TB Penick & Sons',
      'Consolidated Contracting', 'Western National Contractors'
    ],
  }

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
            Our Partners
          </span>
          <h2 className="font-heading text-heading-1 text-secondary">
            Trusted By Industry Leaders
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-12"
        >
          {Object.entries(clientGroups).map(([category, clients]) => (
            <motion.div key={category} variants={fadeInUp}>
              <h3 className="font-heading text-lg text-primary mb-6 text-center">
                {category}
              </h3>
              <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
                {clients.map((client) => (
                  <span 
                    key={client} 
                    className="font-heading text-secondary/40 hover:text-secondary/70 transition-colors"
                  >
                    {client}
                  </span>
                ))}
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
            Ready to Add Your Project<br />to Our Portfolio?
          </h2>
          <p className="text-xl text-white/70 mb-10 max-w-2xl mx-auto">
            Let's discuss how we can bring your commercial aquatic vision to life 
            with the same excellence we've delivered for hundreds of clients.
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

export default function ProjectsPage() {
  return (
    <>
      <PageHero />
      <ProjectsSection />
      <VideoSection />
      <ClientsSection />
      <CTASection />
    </>
  )
}
