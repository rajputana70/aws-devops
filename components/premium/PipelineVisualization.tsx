'use client';

import { motion } from 'framer-motion';
import { Code2, GitBranch, Zap, Package, Cloud, CheckCircle } from 'lucide-react';

const stages = [
  {
    icon: GitBranch,
    label: 'GitHub',
    description: 'Source code',
    color: '#B600A8',
    delay: 0,
  },
  {
    icon: Zap,
    label: 'Jenkins',
    description: 'Build & Test',
    color: '#7621B0',
    delay: 0.2,
  },
  {
    icon: Package,
    label: 'Docker',
    description: 'Container',
    color: '#B600A8',
    delay: 0.4,
  },
  {
    icon: Cloud,
    label: 'Kubernetes',
    description: 'Orchestrate',
    color: '#7621B0',
    delay: 0.6,
  },
  {
    icon: CheckCircle,
    label: 'AWS',
    description: 'Production',
    color: '#B600A8',
    delay: 0.8,
  },
];

export function PipelineVisualization() {
  return (
    <div className="relative py-32 px-4 bg-gradient-to-r from-[#0C0C0C] via-[#1A1A1A] to-[#0C0C0C] overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#B600A8] rounded-full opacity-20"
            animate={{
              x: [Math.random() * 1000, Math.random() * 1000],
              y: [Math.random() * 600, Math.random() * 600],
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: 'linear',
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-[#B600A8] to-[#7621B0] bg-clip-text text-transparent">
            Real DevOps Pipeline
          </h2>
          <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
            See how code flows from repository to production in an actual DevOps workflow.
          </p>
        </motion.div>

        {/* Pipeline Visualization */}
        <div className="relative">
          {/* Main pipeline */}
          <div className="flex flex-col md:flex-row items-stretch justify-between gap-4 md:gap-2">
            {stages.map((stage, idx) => {
              const Icon = stage.icon;
              return (
                <div key={idx} className="flex-1 flex flex-col items-center relative">
                  {/* Stage box */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: stage.delay }}
                    className="relative w-full"
                  >
                    {/* Glowing background */}
                    <motion.div
                      className="absolute inset-0 rounded-2xl opacity-0 blur-2xl"
                      style={{ backgroundColor: stage.color }}
                      animate={{
                        opacity: [0.1, 0.3, 0.1],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: stage.delay,
                      }}
                    />

                    {/* Card */}
                    <div
                      className="relative rounded-2xl border-2 bg-[#1A1A1A]/80 backdrop-blur-xl p-6 md:p-8 text-center group hover:bg-[#1A1A1A] transition-colors"
                      style={{ borderColor: stage.color }}
                    >
                      {/* Icon */}
                      <motion.div
                        animate={{
                          y: [0, -10, 0],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: stage.delay,
                        }}
                        className="flex justify-center mb-4"
                      >
                        <div
                          className="w-16 h-16 rounded-xl flex items-center justify-center"
                          style={{ backgroundColor: `${stage.color}20` }}
                        >
                          <Icon size={32} style={{ color: stage.color }} />
                        </div>
                      </motion.div>

                      {/* Label */}
                      <h3 className="text-xl font-bold text-foreground mb-1">
                        {stage.label}
                      </h3>
                      <p className="text-sm text-foreground/60">{stage.description}</p>
                    </div>
                  </motion.div>

                  {/* Connector arrow (hidden on mobile) */}
                  {idx < stages.length - 1 && (
                    <motion.div
                      className="hidden md:flex absolute top-1/2 right-0 translate-x-full -translate-y-1/2 items-center"
                      style={{ width: '50px', height: '4px' }}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: stage.delay + 0.3 }}
                    >
                      {/* Arrow line */}
                      <div className="w-full h-1 bg-gradient-to-r from-[#B600A8] to-[#7621B0] relative overflow-hidden rounded-full">
                        {/* Animated flow */}
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent"
                          animate={{
                            x: ['-100%', '100%'],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: 'linear',
                          }}
                        />
                      </div>
                      {/* Arrow head */}
                      <div
                        className="w-3 h-3 bg-[#B600A8] transform rotate-45 -ml-1.5 flex-shrink-0"
                        style={{
                          background: `linear-gradient(135deg, #B600A8, #7621B0)`,
                        }}
                      />
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Deployment flow info */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-16 p-8 rounded-2xl border border-[#2A2A2A] bg-[#1A1A1A]/50 backdrop-blur-xl"
          >
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <h4 className="text-lg font-bold text-[#B600A8] mb-3">Continuous Integration</h4>
                <p className="text-foreground/60 text-sm leading-relaxed">
                  Code changes automatically trigger builds, tests, and security scans in Jenkins.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-bold text-[#7621B0] mb-3">Container Delivery</h4>
                <p className="text-foreground/60 text-sm leading-relaxed">
                  Validated code is packaged into Docker containers and pushed to registries.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-bold text-[#B600A8] mb-3">Production Deployment</h4>
                <p className="text-foreground/60 text-sm leading-relaxed">
                  Kubernetes orchestrates containers in AWS, managing scaling and updates.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid md:grid-cols-4 gap-6 text-center"
        >
          {[
            { label: 'Deployment Time', value: '< 5 minutes' },
            { label: 'Success Rate', value: '99.9%' },
            { label: 'Security Scans', value: '8 stages' },
            { label: 'Rollback Ready', value: 'Instant' },
          ].map((stat) => (
            <div key={stat.label} className="p-6 rounded-xl border border-[#2A2A2A] bg-[#1A1A1A]/50">
              <p className="text-foreground/50 text-sm mb-2">{stat.label}</p>
              <p className="text-3xl font-bold bg-gradient-to-r from-[#B600A8] to-[#7621B0] bg-clip-text text-transparent">
                {stat.value}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
