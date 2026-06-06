'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Book, Download, Github, Users } from 'lucide-react';

const tools = [
  {
    name: 'Docker',
    category: 'Containerization',
    description: 'Container platform for packaging and deploying applications',
    icon: '🐋',
    href: '/tools/docker',
    verified: true,
    users: '10M+',
  },
  {
    name: 'Kubernetes',
    category: 'Orchestration',
    description: 'Container orchestration platform for managing containerized workloads',
    icon: '☸️',
    href: '/tools/kubernetes',
    verified: true,
    users: '8M+',
  },
  {
    name: 'Jenkins',
    category: 'CI/CD',
    description: 'Automation server for continuous integration and deployment',
    icon: '⚙️',
    href: '/tools/jenkins',
    verified: true,
    users: '5M+',
  },
  {
    name: 'Terraform',
    category: 'Infrastructure as Code',
    description: 'Infrastructure automation tool for provisioning cloud resources',
    icon: '🏗️',
    href: '/tools/terraform',
    verified: true,
    users: '3M+',
  },
  {
    name: 'Ansible',
    category: 'Configuration Management',
    description: 'Automation tool for infrastructure configuration and deployment',
    icon: '🤖',
    href: '/tools/ansible',
    verified: true,
    users: '2M+',
  },
  {
    name: 'AWS',
    category: 'Cloud Platform',
    description: 'Amazon Web Services cloud computing platform',
    icon: '☁️',
    href: '/tools/aws',
    verified: true,
    users: '1M+',
  },
  {
    name: 'Prometheus',
    category: 'Monitoring',
    description: 'Metrics-based monitoring and alerting system',
    icon: '📊',
    href: '/tools/prometheus',
    verified: false,
    users: '500K+',
  },
  {
    name: 'Grafana',
    category: 'Visualization',
    description: 'Analytics and monitoring visualization platform',
    icon: '📈',
    href: '/tools/grafana',
    verified: false,
    users: '1M+',
  },
  {
    name: 'Git',
    category: 'Version Control',
    description: 'Distributed version control system',
    icon: '🔀',
    href: '/tools/git',
    verified: true,
    users: '5M+',
  },
];

export default function DevOpsToolsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="py-20 px-6 lg:px-8 border-b border-border text-center"
      >
        <h1 className="text-5xl font-bold mb-4">DevOps Tools Reference</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Comprehensive guide to essential DevOps tools, commands, and best practices
        </p>
      </motion.div>

      {/* Tools Grid */}
      <div className="py-12 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link href={tool.href}>
                  <div className="h-full bg-card/50 border border-border rounded-lg p-6 hover:border-primary/50 hover:bg-card/80 transition-all cursor-pointer group">
                    <div className="flex items-start justify-between mb-4">
                      <div className="text-4xl">{tool.icon}</div>
                      {tool.verified && (
                        <div className="text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded-full border border-green-500/30">
                          Verified
                        </div>
                      )}
                    </div>

                    <h3 className="text-xl font-semibold mb-1">{tool.name}</h3>
                    <p className="text-xs text-primary mb-3">{tool.category}</p>
                    <p className="text-sm text-muted-foreground mb-4">{tool.description}</p>

                    <div className="flex items-center justify-between pt-4 border-t border-border group-hover:border-primary/30 transition-colors">
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Users size={14} />
                        {tool.users}
                      </div>
                      <ArrowRight size={16} className="text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Categories */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="py-12 px-6 lg:px-8 border-t border-border"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Tool Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card/50 border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-3">Containerization & Orchestration</h3>
              <p className="text-sm text-muted-foreground">
                Docker for containerization, Kubernetes for orchestration. Essential for modern application deployment.
              </p>
            </div>
            <div className="bg-card/50 border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-3">CI/CD & Automation</h3>
              <p className="text-sm text-muted-foreground">
                Jenkins, GitLab CI, GitHub Actions. Automate building, testing, and deployment of applications.
              </p>
            </div>
            <div className="bg-card/50 border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-3">Infrastructure as Code</h3>
              <p className="text-sm text-muted-foreground">
                Terraform, CloudFormation, Ansible. Define infrastructure programmatically for reproducibility.
              </p>
            </div>
            <div className="bg-card/50 border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-3">Monitoring & Observability</h3>
              <p className="text-sm text-muted-foreground">
                Prometheus, Grafana, ELK Stack. Monitor systems, collect metrics, and visualize data.
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Learning Resources */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="py-12 px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-lg p-8">
          <h2 className="text-2xl font-bold mb-4">Master These Tools</h2>
          <p className="text-muted-foreground mb-6">
            Learn DevOps tools with hands-on courses, real-world projects, and expert guidance.
          </p>
          <div className="flex gap-4">
            <button className="px-6 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg font-semibold transition-colors flex items-center gap-2">
              <Book size={18} />
              Explore Courses
            </button>
            <button className="px-6 py-2 border border-border rounded-lg hover:bg-card transition-colors flex items-center gap-2">
              <Github size={18} />
              View GitHub
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
