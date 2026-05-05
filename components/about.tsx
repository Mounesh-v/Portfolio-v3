'use client'

import { motion } from 'framer-motion'

export function About() {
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
    <section id="about" className="py-20 md:py-32">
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
              About
            </h2>
            <div className="w-16 h-1 bg-accent"></div>
          </motion.div>

          {/* About Content */}
          <motion.div variants={itemVariants} className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Results-driven Computer Science undergraduate specializing in MERN stack development. Passionate about building scalable, secure, and production-ready web applications that solve real-world problems.
            </p>

            {/* Highlights */}
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              {[
                {
                  title: 'Scalable Apps',
                  description: 'Architecting applications that grow with your business',
                },
                {
                  title: 'Secure Systems',
                  description: 'Implementing JWT, RBAC, and industry best practices',
                },
                {
                  title: 'Cloud Ready',
                  description: 'Cloud integrations, APIs, and modern deployment strategies',
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="p-6 rounded-lg bg-card border border-border hover:border-accent transition-colors group"
                >
                  <h3 className="text-foreground font-semibold mb-2 group-hover:text-accent transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
