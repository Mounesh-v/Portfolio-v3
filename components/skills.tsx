'use client'

import { motion } from 'framer-motion'
import { SkillsRow } from './skills-row'

export function Skills() {
  const skillRows = [
    {
      skills: ['JavaScript', 'React', 'Next.js', 'Node.js','MongoDB', 'MySQL', 'Express.js', 'Git', 'GitHub'],
      direction: 'left' as const,
    },
    {
      skills: [ 'Firebase', 'Vercel','JavaScript','React','Tailwind CSS', 'Bootstrap', 'HTML', 'CSS', 'Responsive Design', 'Postman'],
      direction: 'right' as const,
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  return (
    <section id="skills" className="py-20 md:py-32 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="w-full"
        >
          {/* Section Title */}
          <motion.div variants={itemVariants} className="mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Skills
            </h2>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 64 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              viewport={{ once: true }}
              className="h-1 bg-gradient-to-r from-cyan-500 to-blue-500"
            />
          </motion.div>

          {/* Marquee Rows */}
          <div className="space-y-2">
            {skillRows.map((row, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="w-full"
              >
                <SkillsRow skills={row.skills} direction={row.direction} />
              </motion.div>
            ))}
          </div>

          {/* Bottom Accent */}
          
        </motion.div>
      </div>
    </section>
  )
}
