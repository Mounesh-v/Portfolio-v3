'use client'

import { motion } from 'framer-motion'
import {
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiBootstrap,
  SiTypescript,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiGit,
  SiGithub,
  SiPostman,
  SiCloudinary,
  SiNetlify,
  SiRender,
  SiVercel,
  SiFirebase,
  SiHtml5,
  SiCss,
} from 'react-icons/si'

const skillIconMap: Record<string, React.ReactNode> = {
  JavaScript: <SiJavascript className="w-8 h-8" />,
  HTML: <SiHtml5 className="w-8 h-8" />,
  CSS: <SiCss className="w-8 h-8" />,
  SQL: <SiMysql className="w-8 h-8" />,
  React: <SiReact className="w-8 h-8" />,
  'React Hooks': <SiReact className="w-8 h-8" />,
  'Tailwind CSS': <SiTailwindcss className="w-8 h-8" />,
  Bootstrap: <SiBootstrap className="w-8 h-8" />,
  'Responsive Design': <SiHtml5 className="w-8 h-8" />,
  'Node.js': <SiNodedotjs className="w-8 h-8" />,
  'Express.js': <SiExpress className="w-8 h-8" />,
  'REST APIs': <SiPostman className="w-8 h-8" />,
  Middleware: <SiNodedotjs className="w-8 h-8" />,
  MongoDB: <SiMongodb className="w-8 h-8" />,
  MySQL: <SiMysql className="w-8 h-8" />,
  'Database Design': <SiMongodb className="w-8 h-8" />,
  Indexing: <SiMongodb className="w-8 h-8" />,
  JWT: <SiTypescript className="w-8 h-8" />,
  RBAC: <SiTypescript className="w-8 h-8" />,
  'Password Hashing': <SiTypescript className="w-8 h-8" />,
  'Secure Sessions': <SiTypescript className="w-8 h-8" />,
  Git: <SiGit className="w-8 h-8" />,
  GitHub: <SiGithub className="w-8 h-8" />,
  Postman: <SiPostman className="w-8 h-8" />,
  Cloudinary: <SiCloudinary className="w-8 h-8" />,
  Netlify: <SiNetlify className="w-8 h-8" />,
  Render: <SiRender className="w-8 h-8" />,
  Vercel: <SiVercel className="w-8 h-8" />,
  Firebase: <SiFirebase className="w-8 h-8" />,
  TypeScript: <SiTypescript className="w-8 h-8" />,
  'Next.js': <SiNextdotjs className="w-8 h-8" />,
}

interface SkillCardProps {
  name: string
}

export function SkillCard({ name }: SkillCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -4 }}
      whileTap={{ scale: 0.95 }}
      className="flex-shrink-0"
    >
      <div className="relative group">
        {/* Gradient border glow on hover */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-cyan-500/0 to-blue-500/0 group-hover:from-blue-500/50 group-hover:via-cyan-500/50 group-hover:to-blue-500/50 rounded-2xl blur-lg transition-all duration-300 opacity-0 group-hover:opacity-100" />

        {/* Card background */}
        <div className="relative bg-secondary/40 backdrop-blur-sm border border-border/50 group-hover:border-cyan-500/30 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 h-32 w-32 transition-all duration-300">
          {/* Icon */}
          <div className="text-accent group-hover:text-cyan-400 transition-colors duration-300">
            {skillIconMap[name] || <div className="w-8 h-8" />}
          </div>

          {/* Label */}
          <p className="text-center text-sm font-medium text-foreground/80 group-hover:text-foreground transition-colors duration-300">
            {name}
          </p>
        </div>
      </div>
    </motion.div>
  )
}
