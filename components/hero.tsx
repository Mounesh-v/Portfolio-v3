'use client'

import { motion } from 'framer-motion'
import { Github, Mail, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ProfileImage } from './profile-image'

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section className="min-h-screen flex items-center justify-center pt-20">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-6xl mx-auto px-6"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Text Content */}
          <div className="flex flex-col justify-center">
            {/* Name */}
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-foreground"
            >
              Mounesh V
            </motion.h1>

            {/* Title */}
            <motion.h2
              variants={itemVariants}
              className="text-2xl md:text-3xl text-accent mb-6 font-light"
            >
              Full Stack Developer <span className="text-muted-foreground">·</span> MERN Stack
            </motion.h2>

            {/* Tagline */}
            <motion.p
              variants={itemVariants}
              className="text-lg text-muted-foreground mb-12 leading-relaxed"
            >
              Building scalable web applications with REST APIs, JWT authentication, and cloud integrations. Specializing in turning complex requirements into elegant, production-ready solutions.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  asChild
                  size="lg"
                  className="bg-foreground text-background hover:bg-foreground/90"
                >
                  <a href="#projects">View Projects</a>
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-foreground text-foreground hover:bg-foreground/10"
                >
                  <a href="#contact">Contact Me</a>
                </Button>
              </motion.div>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={itemVariants}
              className="flex gap-6"
            >
              <motion.a
                whileHover={{ y: -3 }}
                href="https://github.com/Mounesh-v"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Github size={28} />
              </motion.a>
              <motion.a
                whileHover={{ y: -3 }}
                href="mailto:mouneshv696@gmail.com"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Mail size={28} />
              </motion.a>
            </motion.div>
          </div>

          {/* Right Column - Profile Image */}
          <motion.div
            variants={itemVariants}
            className="hidden lg:flex justify-center"
          >
            <ProfileImage />
          </motion.div>
        </div>

      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="text-muted-foreground text-sm">Scroll to explore</div>
      </motion.div>
    </section>
  )
}
