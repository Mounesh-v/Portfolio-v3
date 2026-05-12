"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import profilepic from "../public/profile.png";

export function ProfileImage() {
  return (
    <motion.div
      animate={{ y: [0, 20, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      className="relative w-full max-w-sm aspect-square mx-auto"
    >
      {/* Gradient Glow Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-blue-500/10 to-purple-500/20 rounded-full blur-2xl animate-pulse" />

      {/* Inner Container */}
      <div className="absolute inset-0 bg-background rounded-full overflow-hidden shadow-2xl border border-border/40">
        {/* Additional depth shadow */}
        <div className="absolute inset-0  pointer-events-none rounded-full" />

        {/* Profile Image */}
        <div className="relative w-full h-full rounded-full overflow-hidden">
          <Image
            src={profilepic}
            alt="Mounesh V - Full Stack Developer"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 90vw, 500px"
          />

          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-transparent rounded-full" />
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
