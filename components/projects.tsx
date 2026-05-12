"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

export function Projects() {
  const projects = [
    {
      title: "AI-Powered MERN E-Commerce Platform",
      description:
        "A production-oriented full-stack MERN E-Commerce application with AI-powered semantic product search, Stripe payment integration, vector similarity search using Pinecone, and scalable backend architecture. Features secure authentication, intelligent product discovery, and role-based admin management.",

      tags: [
        "React",
        "Node.js",
        "MongoDB",
        "Express",
        "JWT",
        "Stripe",
        "Pinecone",
        "Cloudinary",
        "AI APIs",
        "Tailwind CSS",
      ],

      features: [
        "AI-powered semantic product search",
        "JWT authentication with RBAC",
        "Stripe payment integration",
        "Pinecone vector similarity search",
        "Cloudinary media integration",
        "Product & order management",
        "Responsive UI",
      ],

      link: "https://e-commarce-xi.vercel.app/",
      github: "https://github.com/Mounesh-v/E-Commarce",
    },
    {
      title: "PixelVault",
      description:
        "A modern image discovery platform built using React.js and Tailwind CSS with secure authentication and authorization. The application integrates Pixabay API for fetching high-quality images and allows users to like, share, and download images seamlessly across multiple platforms.",

      tags: [
        "React",
        "Tailwind CSS",
        "Node.js",
        "Express",
        "MongoDB",
        "JWT",
        "Pixabay API",
        "REST API",
      ],

      features: [
        "Pixabay API image search integration",
        "JWT authentication & authorization",
        "Image like & save functionality",
        "Profile-based liked image storage",
        "Multi-platform image sharing",
        "Image download support",
        "Responsive modern UI",
      ],

      link: "https://image-finder-frontend.vercel.app/",
      github: "https://github.com/Mounesh-v/image-Finder-frontend",
      github: "https://github.com/Mounesh-v/image-Finder-backend",
    },
    {
      title: "AI-Powered Skincare Clinic Platform",
      description:
        "A comprehensive MERN application for skincare clinics with AI-driven recommendations, appointment scheduling, and secure payment integration. Features role-based access control for admins and users.",
      tags: [
        "React",
        "Node.js",
        "MongoDB",
        "Express",
        "JWT",
        "Cloudinary",
        "AI APIs",
      ],
      features: [
        "AI-powered skincare recommendations",
        "JWT authentication with RBAC",
        "Cloudinary media integration",
        "REST API design",
        "Responsive UI",
      ],
      link: "https://skincare-ai-tawny.vercel.app/",
      github: "https://github.com/Mounesh-v/skincare-clinic-ai",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section id="projects" className="py-20 md:py-32">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Section Title */}
          <motion.div variants={itemVariants} className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-2">
              Projects
            </h2>
            <div className="w-16 h-1 bg-accent"></div>
          </motion.div>

          {/* Projects Grid */}
          <div className="space-y-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="group relative bg-card border border-border rounded-lg p-8 hover:border-accent transition-all duration-300"
              >
                {/* Status Badge */}
                {project.status && (
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="text-xs">
                      {project.status}
                    </Badge>
                  </div>
                )}

                {/* Project Header */}
                <div className="mb-4">
                  <h3 className="text-2xl font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">
                    Key Features
                  </p>
                  <ul className="grid md:grid-cols-2 gap-2">
                    {project.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="text-sm text-muted-foreground flex gap-2"
                      >
                        <span className="text-accent">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div className="mb-6 flex flex-wrap gap-2">
                  {project.tags.map((tag, idx) => (
                    <Badge
                      key={idx}
                      variant="outline"
                      className="border-accent text-accent text-xs"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4">
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-foreground text-foreground hover:bg-foreground/10"
                    asChild
                  >
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-foreground text-foreground hover:bg-foreground/10"
                    asChild
                  >
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      <Github size={16} />
                      Code
                    </a>
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
