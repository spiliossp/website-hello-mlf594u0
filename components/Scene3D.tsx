'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { Suspense } from 'react'
import * as THREE from 'three'

function FloatingShape({ position, geometry, speed }: { position: [number, number, number], geometry: 'icosahedron' | 'torusKnot', speed: number }) {
  return (
    <mesh position={position}>
      {geometry === 'icosahedron' ? (
        <icosahedronGeometry args={[1, 0]} />
      ) : (
        <torusKnotGeometry args={[0.6, 0.2, 100, 16]} />
      )}
      <meshStandardMaterial
        color={new THREE.Color('#3b82f6')}
        emissive={new THREE.Color('#8b5cf6')}
        emissiveIntensity={0.5}
        metalness={0.8}
        roughness={0.2}
      />
    </mesh>
  )
}

function Scene() {
  const shapes: Array<{ position: [number, number, number], geometry: 'icosahedron' | 'torusKnot', speed: number }> = [
    { position: [-4, 2, -5], geometry: 'icosahedron', speed: 0.01 },
    { position: [4, -2, -8], geometry: 'torusKnot', speed: 0.008 },
    { position: [0, 3, -6], geometry: 'icosahedron', speed: 0.012 },
    { position: [-3, -3, -7], geometry: 'torusKnot', speed: 0.009 },
    { position: [5, 1, -9], geometry: 'icosahedron', speed: 0.011 },
    { position: [-2, 0, -4], geometry: 'torusKnot', speed: 0.007 }
  ]

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#3b82f6" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8b5cf6" />
      
      {shapes.map((shape, index) => (
        <FloatingShape key={index} {...shape} />
      ))}
      
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 2}
      />
    </>
  )
}

export default function Scene3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 75 }}
      style={{ background: 'transparent' }}
    >
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
    </Canvas>
  )
}