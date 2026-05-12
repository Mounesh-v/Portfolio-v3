'use client'

import { motion } from 'framer-motion'
import { Github, Mail, Linkedin, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Contact() {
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  const socialLinks = [
    {
      icon: Github,
      label: 'GitHub',
      url: 'https://github.com/Mounesh-v',
      color: 'hover:text-blue-400',
    },
    {
      icon: Mail,
      label: 'Email',
      url: 'mailto:mounesh@example.com',
      color: 'hover:text-red-400',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/mounesh-v/',
      color: 'hover:text-blue-500',
    },
  ]

  return (
    <section id="contact" className="py-20 md:py-32 bg-card/50">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="text-center"
        >
          {/* Section Title */}
          <motion.div variants={itemVariants} className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Let&apos;s Connect
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              I&apos;m always interested in hearing about new projects and opportunities. Feel free to reach out!
            </p>
          </motion.div>

          {/* Email CTA */}
          <motion.div variants={itemVariants} className="mb-12">
            <p className="text-muted-foreground mb-4">Drop me an email at</p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                size="lg"
                className="bg-foreground text-background hover:bg-foreground/90 text-lg px-8"
                asChild
              >
                <a href="mailto:mounesh@example.com" className="flex items-center gap-2">
                  <Mail size={20} />
                  mouneshv696@gmail.com
                </a>
              </Button>
            </motion.div>
          </motion.div>

          {/* Social Links */}
          <motion.div variants={itemVariants}>
            <p className="text-muted-foreground mb-6 text-sm uppercase tracking-wider">
              Or connect on social media
            </p>
            <div className="flex gap-6 justify-center">
              {socialLinks.map((link, index) => {
                const Icon = link.icon
                return (
                  <motion.a
                    key={index}
                    whileHover={{ y: -5, scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 rounded-lg bg-card border border-border hover:border-accent transition-all duration-300 ${link.color}`}
                    title={link.label}
                  >
                    <Icon size={24} />
                  </motion.a>
                )
              })}
            </div>
          </motion.div>

          {/* Footer */}
          <motion.div
            variants={itemVariants}
            className="mt-16 pt-8 border-t border-border"
          >
            <p className="text-muted-foreground text-sm">
              © 2025 Mounesh V. Built with React, Next.js, and Tailwind CSS.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
