'use client'

import { motion } from 'framer-motion'

export function DevOpsVisualization() {
  const nodes = [
    { label: 'Git', delay: 0, x: 0, y: 0, color: 'from-orange-500 to-red-500' },
    { label: 'Jenkins', delay: 0.2, x: 80, y: -40, color: 'from-blue-500 to-purple-500' },
    { label: 'Docker', delay: 0.4, x: 160, y: 0, color: 'from-blue-400 to-cyan-400' },
    { label: 'Kubernetes', delay: 0.6, x: 240, y: -40, color: 'from-purple-500 to-pink-500' },
    { label: 'AWS', delay: 0.8, x: 320, y: 0, color: 'from-yellow-500 to-orange-500' },
  ]

  return (
    <div className="relative w-full h-64 flex items-center justify-center overflow-hidden">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 600 200">
        {nodes.map((node, i) => {
          const nextNode = nodes[i + 1]
          if (!nextNode) return null
          
          return (
            <motion.g key={`line-${i}`}>
              <motion.line
                x1={node.x + 50}
                y1={100}
                x2={nextNode.x + 50}
                y2={100}
                stroke="url(#gradient)"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                transition={{ duration: 1, delay: node.delay }}
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#B600A8" />
                  <stop offset="100%" stopColor="#7621B0" />
                </linearGradient>
              </defs>
            </motion.g>
          )
        })}
      </svg>

      {nodes.map((node) => (
        <motion.div
          key={node.label}
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.5, delay: node.delay }}
          className="absolute"
          style={{
            left: `${(node.x / 400) * 100}%`,
            top: `${(node.y / 200) * 100 + 50}%`,
            transform: 'translate(-50%, -50%)',
          }}
        >
          <div className={`bg-gradient-to-r ${node.color} p-0.5 rounded-lg cursor-pointer`}>
            <div className="bg-black/80 px-4 py-2 rounded backdrop-blur-sm">
              <span className="text-sm font-bold text-white">{node.label}</span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
