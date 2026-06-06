'use client'

import { motion } from 'framer-motion'
import { Code2 } from 'lucide-react'

interface FloatingTerminalProps {
  command: string
  output: string[]
  delay?: number
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
}

export function FloatingTerminal({
  command,
  output,
  delay = 0,
  position = 'top-right',
}: FloatingTerminalProps) {
  const positionClasses = {
    'top-left': 'top-8 left-8',
    'top-right': 'top-8 right-8',
    'bottom-left': 'bottom-8 left-8',
    'bottom-right': 'bottom-8 right-8',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      className={`absolute ${positionClasses[position]} w-96 bg-black/40 backdrop-blur-xl border border-purple-500/20 rounded-lg p-4 shadow-2xl`}
    >
      <div className="flex items-center gap-3 mb-3 pb-3 border-b border-purple-500/10">
        <Code2 className="w-4 h-4 text-purple-400" />
        <span className="text-xs font-mono text-purple-300">devops@cloud</span>
      </div>
      
      <div className="space-y-2">
        <div className="font-mono text-sm">
          <span className="text-purple-400">$ </span>
          <span className="text-gray-300">{command}</span>
        </div>
        
        {output.map((line, i) => (
          <div key={i} className="font-mono text-xs text-gray-400">
            {line}
          </div>
        ))}
      </div>
    </motion.div>
  )
}
