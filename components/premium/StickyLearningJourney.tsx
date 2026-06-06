'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Badge } from '@/components/ui/badge';

const modules = [
  {
    num: '01',
    title: 'Cloud & DevOps Fundamentals',
    topics: ['What is DevOps', 'CI/CD Concepts', 'Cloud Architecture', 'Infrastructure basics'],
    commands: ['git init', 'docker run', 'kubectl get pods'],
    duration: '2 weeks',
    difficulty: 'Beginner',
    color: '#B600A8',
  },
  {
    num: '02',
    title: 'Linux & Shell Mastery',
    topics: ['File systems', 'User management', 'Shell scripting', 'System administration'],
    commands: ['ls -la', 'chmod 755', 'systemctl status'],
    duration: '3 weeks',
    difficulty: 'Beginner',
    color: '#7621B0',
  },
  {
    num: '03',
    title: 'Git & Version Control',
    topics: ['Git basics', 'Branching strategy', 'Merge conflicts', 'Collaboration'],
    commands: ['git clone', 'git rebase', 'git merge'],
    duration: '2 weeks',
    difficulty: 'Beginner',
    color: '#B600A8',
  },
  {
    num: '04',
    title: 'Infrastructure as Code',
    topics: ['Terraform basics', 'AWS resources', 'State management', 'Modules'],
    commands: ['terraform init', 'terraform plan', 'terraform apply'],
    duration: '4 weeks',
    difficulty: 'Intermediate',
    color: '#7621B0',
  },
  {
    num: '05',
    title: 'CI/CD with Jenkins',
    topics: ['Pipeline creation', 'Groovy scripting', 'Integration', 'Automation'],
    commands: ['jenkins-cli', 'curl -X POST', 'pipeline syntax'],
    duration: '3 weeks',
    difficulty: 'Intermediate',
    color: '#B600A8',
  },
  {
    num: '06',
    title: 'Docker Containerization',
    topics: ['Docker basics', 'Images & layers', 'Dockerfile', 'Registries'],
    commands: ['docker build', 'docker push', 'docker compose up'],
    duration: '3 weeks',
    difficulty: 'Intermediate',
    color: '#7621B0',
  },
  {
    num: '07',
    title: 'Kubernetes Orchestration',
    topics: ['K8s architecture', 'Deployments', 'Services', 'Ingress'],
    commands: ['kubectl create', 'kubectl deploy', 'kubectl logs'],
    duration: '5 weeks',
    difficulty: 'Advanced',
    color: '#B600A8',
  },
  {
    num: '08',
    title: 'Configuration Management',
    topics: ['Ansible playbooks', 'Variables', 'Handlers', 'Modules'],
    commands: ['ansible-playbook', 'ansible-inventory', 'ansible-vault'],
    duration: '2 weeks',
    difficulty: 'Intermediate',
    color: '#7621B0',
  },
  {
    num: '09',
    title: 'Monitoring & Observability',
    topics: ['Prometheus', 'Grafana', 'ELK Stack', 'Alerting'],
    commands: ['curl metrics', 'prometheus query', 'grafana api'],
    duration: '3 weeks',
    difficulty: 'Advanced',
    color: '#B600A8',
  },
  {
    num: '10',
    title: 'Security & DevSecOps',
    topics: ['Container security', 'RBAC', 'Secrets management', 'Compliance'],
    commands: ['kubectl auth', 'vault kv', 'trivy scan'],
    duration: '3 weeks',
    difficulty: 'Advanced',
    color: '#7621B0',
  },
];

export function StickyLearningJourney() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const progressHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <div ref={containerRef} className="relative py-32 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-32"
        >
          <h2 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-[#B600A8] via-[#D7E2EA] to-[#7621B0] bg-clip-text text-transparent">
            Your Engineering Journey
          </h2>
          <p className="text-xl text-foreground/60 max-w-2xl">
            Master cloud engineering through 10 comprehensive modules. Each module builds your real-world infrastructure skills with hands-on projects and production-grade infrastructure.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Progress line */}
          <motion.div
            className="absolute left-0 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#B600A8] via-[#7621B0] to-[#D7E2EA]"
            style={{ height: progressHeight }}
          />

          {/* Modules */}
          <div className="space-y-24">
            {modules.map((module, idx) => (
              <motion.div
                key={module.num}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6 }}
                className={`flex ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 items-start`}
              >
                {/* Content */}
                <div className="flex-1 md:pr-12">
                  <motion.div
                    className="rounded-2xl border border-[#2A2A2A] bg-[#1A1A1A]/50 backdrop-blur-xl p-8 hover:border-[#B600A8] transition-colors group"
                    whileHover={{ y: -5 }}
                  >
                    {/* Module number and badge */}
                    <div className="flex items-center gap-4 mb-4">
                      <span className="text-5xl font-bold bg-gradient-to-r from-[#B600A8] to-[#7621B0] bg-clip-text text-transparent">
                        {module.num}
                      </span>
                      <Badge variant="outline" className="border-[#B600A8] text-[#B600A8]">
                        {module.difficulty}
                      </Badge>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl md:text-3xl font-bold mb-6 text-foreground">
                      {module.title}
                    </h3>

                    {/* Topics */}
                    <div className="mb-6">
                      <p className="text-sm text-foreground/50 mb-3">TOPICS</p>
                      <div className="flex flex-wrap gap-2">
                        {module.topics.map((topic) => (
                          <span
                            key={topic}
                            className="text-sm px-3 py-1 rounded-full bg-[#2A2A2A] text-foreground/70"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Commands */}
                    <div className="mb-6 p-4 rounded-lg bg-[#0C0C0C]/80 border border-[#2A2A2A]">
                      <p className="text-xs text-foreground/50 mb-2 font-mono">SAMPLE COMMANDS</p>
                      <div className="space-y-1">
                        {module.commands.map((cmd) => (
                          <code
                            key={cmd}
                            className="block text-sm text-[#B600A8] font-mono group-hover:text-[#D7E2EA] transition-colors"
                          >
                            $ {cmd}
                          </code>
                        ))}
                      </div>
                    </div>

                    {/* Duration */}
                    <p className="text-sm text-foreground/60">
                      <span className="text-foreground/50">Duration: </span>
                      {module.duration}
                    </p>
                  </motion.div>
                </div>

                {/* Timeline dot */}
                <motion.div
                  className="hidden md:flex items-center justify-center relative z-10"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                >
                  <div className="w-5 h-5 rounded-full bg-[#B600A8] border-4 border-[#0C0C0C] shadow-lg shadow-[#B600A8]/50" />
                </motion.div>

                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 text-center"
        >
          <h3 className="text-4xl font-bold mb-4 text-foreground">
            Complete your engineering journey
          </h3>
          <p className="text-lg text-foreground/60 mb-8">
            10 modules • 20 weeks • Production-ready skills
          </p>
        </motion.div>
      </div>
    </div>
  );
}
