'use client'

import { useRef, useState, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Html, PerspectiveCamera } from '@react-three/drei'
import * as THREE from 'three'
import { motion } from 'framer-motion'

interface SkillItem {
  name: string
  category: string
}

const SkillBall = ({ position, skill, index }: { position: THREE.Vector3; skill: SkillItem; index: number }) => {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)
  const { camera } = useThree()

  useFrame(() => {
    if (meshRef.current) {
      // Gentle floating animation
      meshRef.current.position.y += Math.sin(Date.now() * 0.0005 + index) * 0.0001
      
      // Scale on hover
      meshRef.current.scale.lerp(
        new THREE.Vector3(hovered ? 1.3 : 1, hovered ? 1.3 : 1, hovered ? 1.3 : 1),
        0.1
      )
    }
  })

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        {/* Outer glow sphere */}
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshBasicMaterial
          color={hovered ? '#60a5fa' : '#64748b'}
          transparent
          opacity={hovered ? 0.3 : 0.2}
        />
      </mesh>

      {/* Core sphere with glow */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.35, 32, 32]} />
        <meshStandardMaterial
          color={hovered ? '#60a5fa' : '#34d399'}
          emissive={hovered ? '#60a5fa' : '#34d399'}
          emissiveIntensity={hovered ? 0.8 : 0.3}
          metalness={0.4}
          roughness={0.6}
        />
      </mesh>

      {/* Skill text label */}
      <Html
        position={[0, 0, 0]}
        scale={1}
        distanceFactor={1}
        className="pointer-events-none"
      >
        <div className="select-none text-center">
          <div className="text-xs font-semibold text-foreground whitespace-nowrap">
            {skill.name}
          </div>
          <div className="text-[10px] text-muted-foreground">
            {skill.category}
          </div>
        </div>
      </Html>
    </group>
  )
}

const SkillCloudScene = ({ skills }: { skills: SkillItem[] }) => {
  const groupRef = useRef<THREE.Group>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useFrame(({ mouse }) => {
    if (groupRef.current) {
      // Slow rotation animation
      groupRef.current.rotation.x += 0.0001
      groupRef.current.rotation.y += 0.0003

      // Mouse interaction - subtle camera movement
      groupRef.current.rotation.x += mouse.y * 0.1 * 0.01
      groupRef.current.rotation.y += mouse.x * 0.1 * 0.01
    }
  })

  // Generate skill positions in a sphere
  const skillPositions = skills.map((skill, index) => {
    const phi = Math.acos(2 * (index / skills.length) - 1)
    const theta = Math.sqrt(skills.length * Math.PI) * phi
    const radius = 4

    return new THREE.Vector3(
      radius * Math.sin(phi) * Math.cos(theta),
      radius * Math.sin(phi) * Math.sin(theta),
      radius * Math.cos(phi)
    )
  })

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 8]} />
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={0.5} />
      
      <group ref={groupRef}>
        {skills.map((skill, index) => (
          <SkillBall
            key={index}
            position={skillPositions[index]}
            skill={skill}
            index={index}
          />
        ))}
      </group>

      {/* Soft glow effect */}
      <mesh>
        <sphereGeometry args={[6, 32, 32]} />
        <meshBasicMaterial
          color="#0a0a0a"
          transparent
          opacity={0.1}
          side={THREE.BackSide}
        />
      </mesh>
    </>
  )
}

export function SkillCloud({ skills }: { skills: SkillItem[] }) {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Show 3D cloud only on desktop
  if (isMobile) {
    return null
  }

  return (
    <div className="w-full h-96 bg-gradient-to-b from-background to-card/50 rounded-xl border border-border overflow-hidden">
      <Canvas className="w-full h-full">
        <SkillCloudScene skills={skills} />
      </Canvas>
    </div>
  )
}
