'use client';

import { motion } from 'framer-motion';
import { devopsRoadmapData } from '@/lib/devops-roadmap-data';
import { RoadmapNode } from '@/components/premium/RoadmapNode';
import { SectionHeading } from '@/components/premium/SectionHeading';
import { GlassCard } from '@/components/premium/GlassCard';

export default function RoadmapPage() {
  const foundationNodes = devopsRoadmapData.filter((n) => n.category === 'Foundation');
  const intermediateNodes = devopsRoadmapData.filter((n) => n.category === 'Intermediate');
  const advancedNodes = devopsRoadmapData.filter((n) => n.category === 'Advanced');

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <SectionHeading
              title="DevOps Learning Roadmap"
              subtitle="Master the complete DevOps ecosystem with our comprehensive, structured learning path"
              centered
            />
          </motion.div>

          {/* Legend */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-16 grid md:grid-cols-3 gap-4"
          >
            <GlassCard delay={0}>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full bg-[#B600A8]" />
                <div>
                  <p className="font-semibold text-sm text-foreground">Recommended</p>
                  <p className="text-xs text-foreground/60">Core learning path</p>
                </div>
              </div>
            </GlassCard>

            <GlassCard delay={0.1}>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full bg-[#7621B0]" />
                <div>
                  <p className="font-semibold text-sm text-foreground">Alternative</p>
                  <p className="text-xs text-foreground/60">Optional alternatives</p>
                </div>
              </div>
            </GlassCard>

            <GlassCard delay={0.2}>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full bg-[#D7E2EA]" />
                <div>
                  <p className="font-semibold text-sm text-foreground">Optional</p>
                  <p className="text-xs text-foreground/60">Learn as needed</p>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      {/* Roadmap Sections */}
      <section className="pb-32 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Foundation Level */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-20"
          >
            <h2 className="text-2xl font-bold mb-8 text-foreground">
              <span className="bg-gradient-to-r from-[#B600A8] to-[#7621B0] bg-clip-text text-transparent">
                Phase 1: Foundation
              </span>
            </h2>
            <div className="space-y-4">
              {foundationNodes.map((node) => (
                <RoadmapNode key={node.id} node={node} level={0} />
              ))}
            </div>
          </motion.div>

          {/* Intermediate Level */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-20"
          >
            <h2 className="text-2xl font-bold mb-8 text-foreground">
              <span className="bg-gradient-to-r from-[#7621B0] to-[#B600A8] bg-clip-text text-transparent">
                Phase 2: Intermediate
              </span>
            </h2>
            <div className="space-y-4">
              {intermediateNodes.map((node) => (
                <RoadmapNode key={node.id} node={node} level={0} />
              ))}
            </div>
          </motion.div>

          {/* Advanced Level */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-20"
          >
            <h2 className="text-2xl font-bold mb-8 text-foreground">
              <span className="bg-gradient-to-r from-[#B600A8] to-[#D7E2EA] bg-clip-text text-transparent">
                Phase 3: Advanced
              </span>
            </h2>
            <div className="space-y-4">
              {advancedNodes.map((node) => (
                <RoadmapNode key={node.id} node={node} level={0} />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tips Section */}
      <section className="py-20 px-4 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            title="Learning Tips"
            subtitle="Make the most of your DevOps journey"
            centered
          />

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {[
              {
                title: 'Order is Not Strict',
                description: 'You can learn topics in parallel. Focus on what interests you most while building a strong foundation.',
              },
              {
                title: 'Hands-On Practice',
                description: 'The best way to learn DevOps is by doing. Set up real environments and deploy actual applications.',
              },
              {
                title: 'Build Projects',
                description: 'Create personal projects that combine multiple tools and technologies. This reinforces learning.',
              },
            ].map((tip, i) => (
              <GlassCard key={i} delay={i * 0.1}>
                <h3 className="font-bold text-foreground mb-2">{tip.title}</h3>
                <p className="text-sm text-foreground/70">{tip.description}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
