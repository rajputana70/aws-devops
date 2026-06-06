'use client'

import { motion } from 'framer-motion'

interface Tool {
  name: string
  color: string
  x: number
  y: number
}

export function ToolsEcosystem() {
  const tools: Tool[] = [
    { name: 'AWS', color: 'from-yellow-500 to-orange-500', x: 50, y: 10 },
    { name: 'Terraform', color: 'from-purple-500 to-pink-500', x: 80, y: 30 },
    { name: 'Docker', color: 'from-blue-400 to-cyan-400', x: 70, y: 60 },
    { name: 'Kubernetes', color: 'from-purple-500 to-indigo-500', x: 30, y: 70 },
    { name: 'Jenkins', color: 'from-blue-500 to-blue-600', x: 10, y: 50 },
    { name: 'Git', color: 'from-orange-500 to-red-500', x: 20, y: 20 },
    { name: 'Ansible', color: 'from-red-500 to-pink-500', x: 40, y: 40 },
  ]

  const connections = [
    [0, 1], [0, 2], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [1, 6], [6, 3]
  ]

  return (
    <div className="relative w-full h-96 flex items-center justify-center">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
        <defs>
          <linearGradient id="ecosystem-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#B600A8" />
            <stop offset="100%" stopColor="#7621B0" />
          </linearGradient>
        </defs>

        {/* Animated connections */}
        {connections.map((conn, i) => {
          const tool1 = tools[conn[0]]
          const tool2 = tools[conn[1]]

          return (
            <motion.line
              key={`line-${i}`}
              x1={tool1.x}
              y1={tool1.y}
              x2={tool2.x}
              y2={tool2.y}
              stroke="url(#ecosystem-gradient)"
              strokeWidth="0.5"
              opacity="0.3"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              transition={{ duration: 2, delay: i * 0.1 }}
            />
          )
        })}
      </svg>

      {/* Tool nodes */}
      {tools.map((tool, i) => (
        <motion.div
          key={tool.name}
          className="absolute"
          style={{
            left: `${tool.x}%`,
            top: `${tool.y}%`,
          }}
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: i * 0.08 }}
        >
          <motion.div
            whileHover={{ scale: 1.2 }}
            className={`bg-gradient-to-r ${tool.color} p-1 rounded-lg shadow-lg`}
          >
            <div className="bg-black/80 px-3 py-1.5 rounded backdrop-blur-sm cursor-pointer">
              <span className="text-xs font-bold text-white whitespace-nowrap">
                {tool.name}
              </span>
            </div>
          </motion.div>
        </motion.div>
      ))}

      {/* Center glow effect */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        <div className="w-20 h-20 bg-gradient-to-r from-primary to-secondary rounded-full blur-3xl opacity-20" />
      </motion.div>
    </div>
  )
}
