'use client'

import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'

export function Education() {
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
    <section id="education" className="py-20 md:py-32">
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
              Education
            </h2>
            <div className="w-16 h-1 bg-accent"></div>
          </motion.div>

          {/* Education Card */}
          <motion.div
            variants={itemVariants}
            className="bg-card border border-border rounded-lg p-8 hover:border-accent transition-all duration-300"
          >
            <div className="space-y-6">
              {/* Institution */}
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  BMS Institute of Technology and Management
                </h3>
                <p className="text-accent text-lg">Bengaluru, India</p>
              </div>

              {/* Degree & Period */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <p className="text-foreground font-semibold text-lg">
                    Bachelor of Engineering in Computer Science
                  </p>
                  <p className="text-muted-foreground">2024 – 2028</p>
                </div>
                <div className="text-right">
                  <p className="text-foreground font-semibold text-lg">CGPA: 8.6/10</p>
                </div>
              </div>

              {/* Coursework */}
              <div className="space-y-3 border-t border-border pt-6">
                <p className="text-sm text-muted-foreground uppercase tracking-wider">
                  Relevant Coursework
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Data Structures & Algorithms',
                    'Database Management Systems',
                    'Operating Systems',
                    'Computer Networks',
                    'Web Development',
                    'Software Engineering',
                  ].map((course, idx) => (
                    <Badge
                      key={idx}
                      variant="outline"
                      className="border-accent text-accent text-xs"
                    >
                      {course}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
