'use client'

import { motion } from 'framer-motion'
import { SkillCard } from './skill-card'
import { useState } from 'react'

interface SkillsRowProps {
  skills: string[]
  direction?: 'left' | 'right'
}

export function SkillsRow({ skills, direction = 'left' }: SkillsRowProps) {
  const [isHovered, setIsHovered] = useState(false)

  // Duplicate skills to create seamless loop
  const duplicatedSkills = [...skills, ...skills]

  const scrollVariants = {
    animate: {
      x: direction === 'left' ? [0, -1000] : [0, 1000],
      transition: {
        duration: 30,
        repeat: Infinity,
        ease: 'linear',
        paused: isHovered,
      },
    },
  }

  return (
    <div
      className="w-full overflow-hidden py-8"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        variants={scrollVariants}
        animate="animate"
        className="flex gap-6 whitespace-nowrap"
      >
        {duplicatedSkills.map((skill, index) => (
          <SkillCard key={`${skill}-${index}`} name={skill} />
        ))}
      </motion.div>
    </div>
  )
}
