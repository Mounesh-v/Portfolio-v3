"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function ProfileImage() {
  return (
    <motion.div
      animate={{ y: [0, 20, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      className="relative w-full max-w-sm mx-auto"
    >
      {/* Gradient Glow Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-blue-500/10 to-purple-500/20 rounded-3xl blur-2xl animate-pulse" />

      {/* Outer Gradient Border */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/30 via-blue-400/20 to-purple-400/30 rounded-3xl p-1" />

      {/* Inner Container */}
      <div className="relative bg-background rounded-3xl overflow-hidden shadow-2xl border border-border/50">
        {/* Additional depth shadow */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none rounded-3xl" />

        {/* Profile Image */}
        <div className="relative w-full aspect-square">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-04-26%20215904-E9kOeLguSizIVlcus0gJadnGoOU2Nk.png"
            alt="Mounesh V - Full Stack Developer"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 90vw, 500px"
          />

          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-transparent" />
        </div>
      </div>

      {/* Floating Particles Effect (decorative circles) */}
      <motion.div
        animate={{
          x: [0, 30, 0],
          y: [0, -20, 0],
        }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute -top-10 -right-10 w-20 h-20 bg-gradient-to-br from-cyan-400/30 to-blue-400/30 rounded-full blur-xl pointer-events-none"
      />

      <motion.div
        animate={{
          x: [0, -25, 0],
          y: [0, 25, 0],
        }}
        transition={{ duration: 6, repeat: Infinity, delay: 0.5 }}
        className="absolute -bottom-10 -left-10 w-24 h-24 bg-gradient-to-br from-purple-400/30 to-pink-400/30 rounded-full blur-xl pointer-events-none"
      />
    </motion.div>
  );
}
