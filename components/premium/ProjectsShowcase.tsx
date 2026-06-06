'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Github, ExternalLink } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'CI/CD Pipeline',
    description: 'End-to-end automated deployment pipeline with Jenkins, Docker, and Kubernetes.',
    difficulty: 'Intermediate',
    tools: ['Jenkins', 'Docker', 'Kubernetes', 'GitLab'],
    timeline: '4 weeks',
    architecture: 'Git → Jenkins → Docker Registry → K8s Cluster',
    skills: ['Groovy scripting', 'Container orchestration', 'Infrastructure automation'],
    color: '#B600A8',
  },
  {
    id: 2,
    title: 'Kubernetes Deployment',
    description: 'Multi-tier microservices architecture with persistent storage and auto-scaling.',
    difficulty: 'Advanced',
    tools: ['Kubernetes', 'Helm', 'Prometheus', 'Grafana'],
    timeline: '5 weeks',
    architecture: 'EKS Cluster → Microservices → Service Mesh → Monitoring',
    skills: ['K8s manifests', 'Service mesh', 'Observability stack'],
    color: '#7621B0',
  },
  {
    id: 3,
    title: 'Terraform AWS Infrastructure',
    description: 'Production-grade infrastructure as code with VPC, RDS, and auto-scaling groups.',
    difficulty: 'Advanced',
    tools: ['Terraform', 'AWS', 'Ansible', 'Vault'],
    timeline: '6 weeks',
    architecture: 'VPC → RDS → EC2 ASG → CloudFront → Route53',
    skills: ['Terraform modules', 'State management', 'Secrets management'],
    color: '#B600A8',
  },
  {
    id: 4,
    title: 'Dockerized Application',
    description: 'Multi-stage containerized app with health checks, logging, and registry push.',
    difficulty: 'Intermediate',
    tools: ['Docker', 'Docker Compose', 'Docker Swarm'],
    timeline: '2 weeks',
    architecture: 'Dockerfile → Image Build → Registry → Container Orchestration',
    skills: ['Image optimization', 'Multi-stage builds', 'Container networking'],
    color: '#7621B0',
  },
  {
    id: 5,
    title: 'Monitoring Dashboard',
    description: 'Complete observability stack with metrics, logs, and distributed tracing.',
    difficulty: 'Intermediate',
    tools: ['Prometheus', 'Grafana', 'ELK Stack', 'Jaeger'],
    timeline: '3 weeks',
    architecture: 'Metrics → Prometheus → Grafana → Alert Manager',
    skills: ['Metrics collection', 'Dashboard design', 'Alert configuration'],
    color: '#B600A8',
  },
  {
    id: 6,
    title: 'Multi-Region AWS Architecture',
    description: 'Highly available, disaster-resistant infrastructure across multiple regions.',
    difficulty: 'Advanced',
    tools: ['AWS', 'Terraform', 'CloudFormation', 'Route53'],
    timeline: '7 weeks',
    architecture: 'Multi-Region VPC → Cross-region Replication → Global Load Balancing',
    skills: ['Disaster recovery', 'Global infrastructure', 'Cost optimization'],
    color: '#7621B0',
  },
];

export function ProjectsShowcase() {
  const containerRef = useRef(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <div ref={containerRef} className="relative py-32 px-4 bg-gradient-to-b from-[#0C0C0C] to-[#1A1A1A]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24 text-center"
        >
          <h2 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-[#D7E2EA] via-[#B600A8] to-[#7621B0] bg-clip-text text-transparent">
            Build Real Projects
          </h2>
          <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
            Not toy examples. Production-grade infrastructure projects that you'll deploy to real cloud environments.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group relative"
            >
              {/* Card */}
              <motion.div
                className="relative rounded-3xl border border-[#2A2A2A] bg-[#1A1A1A]/60 backdrop-blur-xl p-8 md:p-12 overflow-hidden h-full flex flex-col"
                whileHover={{
                  borderColor: project.color,
                  boxShadow: `0 0 40px ${project.color}20`,
                }}
              >
                {/* Animated background */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity"
                  style={{ backgroundColor: project.color }}
                />

                {/* Content */}
                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <Badge
                        variant="outline"
                        className="border-[#2A2A2A] text-foreground/70 mb-4"
                      >
                        {project.difficulty}
                      </Badge>
                      <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                        {project.title}
                      </h3>
                    </div>
                    <motion.div
                      animate={{ rotate: hoveredId === project.id ? 360 : 0 }}
                      transition={{ duration: 0.6 }}
                      className={`w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0`}
                      style={{
                        backgroundColor: `${project.color}15`,
                        borderColor: project.color,
                      }}
                    >
                      <div
                        className="w-8 h-8 rounded-lg"
                        style={{ backgroundColor: project.color }}
                      />
                    </motion.div>
                  </div>

                  {/* Description */}
                  <p className="text-lg text-foreground/70 mb-8 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Architecture */}
                  <div className="mb-8 p-4 rounded-xl bg-[#0C0C0C]/80 border border-[#2A2A2A] group-hover:border-[#2A2A2A]">
                    <p className="text-xs text-foreground/50 font-mono mb-2">ARCHITECTURE</p>
                    <code className="text-sm text-[#D7E2EA] font-mono block">
                      {project.architecture}
                    </code>
                  </div>

                  {/* Tools */}
                  <div className="mb-8">
                    <p className="text-xs text-foreground/50 font-mono mb-3">TECH STACK</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tools.map((tool) => (
                        <span
                          key={tool}
                          className="px-3 py-1 rounded-full text-sm bg-[#2A2A2A] text-foreground/70 group-hover:text-[#D7E2EA] transition-colors"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="mb-8">
                    <p className="text-xs text-foreground/50 font-mono mb-3">SKILLS YOU'LL GAIN</p>
                    <ul className="space-y-2">
                      {project.skills.map((skill) => (
                        <li key={skill} className="text-sm text-foreground/60 flex items-center">
                          <span
                            className="w-2 h-2 rounded-full mr-3"
                            style={{ backgroundColor: project.color }}
                          />
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Timeline */}
                  <p className="text-sm text-foreground/60 mb-8">
                    <span className="text-foreground/50">Timeline: </span>
                    {project.timeline}
                  </p>

                  {/* Buttons */}
                  <div className="flex gap-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all text-white"
                      style={{
                        backgroundColor: project.color,
                        opacity: hoveredId === project.id ? 1 : 0.8,
                      }}
                    >
                      <Github size={18} />
                      View on GitHub
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 px-6 py-3 rounded-xl border border-[#2A2A2A] font-semibold text-foreground hover:border-[#D7E2EA] transition-colors"
                    >
                      <ExternalLink size={18} />
                      Learn More
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 text-center"
        >
          <p className="text-xl text-foreground/60">
            6 large-scale projects • Deploy to real AWS accounts • Build a production portfolio
          </p>
        </motion.div>
      </div>
    </div>
  );
}
