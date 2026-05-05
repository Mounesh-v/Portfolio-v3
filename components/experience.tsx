'use client'

import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'

export function Experience() {
  const experiences = [
    {
      company: 'Alagu Tech Solutions',
      position: 'Full Stack Developer',
      period: 'Nov 2025 – May 2026',
      location: 'Remote',
      achievements: [
        'Built 3+ MERN stack applications from concept to production',
        'Designed and implemented REST APIs with Express.js',
        'Implemented JWT authentication and role-based access control (RBAC)',
        'Integrated Cloudinary for media management and Stripe for payment processing',
        'Resolved CORS and microservices architecture challenges',
      ],
    },
    {
      company: 'IEEE Photonics Club',
      position: 'Webmaster',
      period: 'Jan 2025 – Present',
      location: 'On-site',
      achievements: [
        'Designed and maintained the official IEEE Photonics Club website with modern, responsive UI',
        'Built scalable frontend components using React and Next.js with Tailwind CSS',
        'Managed website content updates, performance optimization, and feature rollouts',
        'Collaborated with club leadership to promote technical events and activities',
        'Ensured accessibility standards and optimal user experience across devices',
      ],
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section id="experience" className="py-20 md:py-32 bg-card/50">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Section Title */}
          <motion.div variants={itemVariants} className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-2">
              Experience
            </h2>
            <div className="w-16 h-1 bg-accent"></div>
          </motion.div>

          {/* Experience Items */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="border-l-2 border-accent pl-8 pb-8"
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 w-4 h-4 bg-accent rounded-full transform -translate-x-2.5 mt-2"></div>

                <div className="space-y-3">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                    <div>
                      <h3 className="text-2xl font-bold text-foreground">
                        {exp.position}
                      </h3>
                      <p className="text-accent text-lg">{exp.company}</p>
                    </div>
                    <div className="text-muted-foreground text-sm">
                      <p>{exp.period}</p>
                      <p>{exp.location}</p>
                    </div>
                  </div>

                  {/* Achievements */}
                  <ul className="space-y-2 mt-4">
                    {exp.achievements.map((achievement, idx) => (
                      <li key={idx} className="text-muted-foreground flex gap-3">
                        <span className="text-accent mt-1">→</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
