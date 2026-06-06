'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Navbar } from '@/components/navbar';

interface RoadmapPhase {
  phase: number;
  title: string;
  description: string;
  tools: Array<{
    name: string;
    icon: string;
    difficulty: string;
  }>;
  estimatedTime: string;
  outcomes: string[];
}

const roadmapPhases: RoadmapPhase[] = [
  {
    phase: 1,
    title: 'Foundation & Version Control',
    description: 'Start with the fundamentals of version control and basic command-line tools',
    tools: [
      { name: 'Git', icon: '📦', difficulty: 'Beginner' },
      { name: 'NGINX', icon: '🚀', difficulty: 'Beginner' },
    ],
    estimatedTime: '1-2 weeks',
    outcomes: [
      'Master Git workflows and branching strategies',
      'Understand version control best practices',
      'Set up and configure web servers',
    ],
  },
  {
    phase: 2,
    title: 'Containerization',
    description: 'Learn containerization concepts and Docker fundamentals',
    tools: [
      { name: 'Docker', icon: '🐳', difficulty: 'Beginner' },
      { name: 'Grafana', icon: '📈', difficulty: 'Beginner' },
    ],
    estimatedTime: '2-3 weeks',
    outcomes: [
      'Build and run Docker containers',
      'Create Docker images and registries',
      'Understand container networking',
    ],
  },
  {
    phase: 3,
    title: 'Infrastructure & Configuration',
    description: 'Learn Infrastructure as Code and configuration management',
    tools: [
      { name: 'Terraform', icon: '🏗️', difficulty: 'Intermediate' },
      { name: 'Ansible', icon: '🤖', difficulty: 'Intermediate' },
    ],
    estimatedTime: '3-4 weeks',
    outcomes: [
      'Write Infrastructure as Code',
      'Automate infrastructure provisioning',
      'Manage configurations at scale',
    ],
  },
  {
    phase: 4,
    title: 'Orchestration & Cloud',
    description: 'Master Kubernetes and cloud platforms',
    tools: [
      { name: 'Kubernetes', icon: '☸️', difficulty: 'Advanced' },
      { name: 'AWS', icon: '☁️', difficulty: 'Intermediate' },
      { name: 'Helm', icon: '⛵', difficulty: 'Advanced' },
    ],
    estimatedTime: '4-6 weeks',
    outcomes: [
      'Deploy applications on Kubernetes',
      'Manage cloud infrastructure',
      'Implement advanced orchestration patterns',
    ],
  },
  {
    phase: 5,
    title: 'CI/CD & Automation',
    description: 'Implement continuous integration and deployment pipelines',
    tools: [
      { name: 'Jenkins', icon: '🔨', difficulty: 'Intermediate' },
      { name: 'GitLab', icon: '🦊', difficulty: 'Intermediate' },
    ],
    estimatedTime: '3-4 weeks',
    outcomes: [
      'Build CI/CD pipelines',
      'Implement automated testing',
      'Set up deployment automation',
    ],
  },
  {
    phase: 6,
    title: 'Monitoring & Observability',
    description: 'Set up monitoring, logging, and observability solutions',
    tools: [
      { name: 'Prometheus', icon: '📊', difficulty: 'Intermediate' },
      { name: 'Grafana', icon: '📈', difficulty: 'Beginner' },
    ],
    estimatedTime: '2-3 weeks',
    outcomes: [
      'Monitor system performance',
      'Create alerting rules',
      'Build observability dashboards',
    ],
  },
];

export default function RoadmapPage() {
  const [expandedPhase, setExpandedPhase] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-20 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-3">DevOps Learning Roadmap</h1>
            <p className="text-foreground/70 text-lg">
              A structured path to becoming a DevOps engineer. Start from the foundations and progress through advanced topics.
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical Line */}
            <div className="hidden md:block absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-secondary to-accent"></div>

            {/* Phases */}
            <div className="space-y-6">
              {roadmapPhases.map((phase, index) => (
                <div key={phase.phase} className="md:pl-32">
                  {/* Timeline Dot */}
                  <div className="hidden md:flex absolute left-0 top-6 w-16 h-16 items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-primary/20 border-4 border-primary flex items-center justify-center">
                      <span className="text-lg font-bold text-primary">0{phase.phase}</span>
                    </div>
                  </div>

                  {/* Card */}
                  <Card
                    className="bg-card border-border p-6 cursor-pointer hover:border-primary transition"
                    onClick={() => setExpandedPhase(expandedPhase === phase.phase ? null : phase.phase)}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h2 className="text-2xl font-bold text-foreground mb-2">{phase.title}</h2>
                        <p className="text-foreground/70 mb-4">{phase.description}</p>

                        {/* Quick Info */}
                        <div className="flex flex-wrap gap-4 text-sm mb-4">
                          <div>
                            <span className="text-foreground/60">Duration: </span>
                            <span className="text-foreground font-medium">{phase.estimatedTime}</span>
                          </div>
                          <div>
                            <span className="text-foreground/60">Tools: </span>
                            <span className="text-foreground font-medium">{phase.tools.length}</span>
                          </div>
                        </div>

                        {/* Tools Preview */}
                        <div className="flex flex-wrap gap-2">
                          {phase.tools.map(tool => (
                            <span key={tool.name} className="px-3 py-1 rounded-full bg-muted text-foreground text-sm">
                              {tool.icon} {tool.name}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Toggle Icon */}
                      <span className={`text-2xl transition transform ${expandedPhase === phase.phase ? 'rotate-180' : ''}`}>
                        ▼
                      </span>
                    </div>

                    {/* Expanded Content */}
                    {expandedPhase === phase.phase && (
                      <div className="mt-6 pt-6 border-t border-border space-y-6">
                        {/* Outcomes */}
                        <div>
                          <h3 className="text-lg font-bold text-foreground mb-3">Learning Outcomes</h3>
                          <ul className="space-y-2">
                            {phase.outcomes.map((outcome, i) => (
                              <li key={i} className="flex gap-3 text-foreground/80">
                                <span className="text-primary font-bold min-w-fit">✓</span>
                                <span>{outcome}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Detailed Tools */}
                        <div>
                          <h3 className="text-lg font-bold text-foreground mb-3">Tools to Learn</h3>
                          <div className="grid sm:grid-cols-2 gap-3">
                            {phase.tools.map(tool => (
                              <Link key={tool.name} href={`/tools/${tool.name.toLowerCase().replace(/\s+/g, '-')}`}>
                                <Card className="bg-muted border-border p-4 hover:border-primary transition">
                                  <div className="text-3xl mb-2">{tool.icon}</div>
                                  <h4 className="font-bold text-foreground">{tool.name}</h4>
                                  <p className="text-xs text-foreground/60 mt-1">{tool.difficulty}</p>
                                </Card>
                              </Link>
                            ))}
                          </div>
                        </div>

                        {/* Action Button */}
                        <Button asChild className="w-full bg-primary text-primary-foreground">
                          <Link href="/tools">Start Learning</Link>
                        </Button>
                      </div>
                    )}
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Summary Card */}
          <Card className="mt-16 bg-card border-border p-8 bg-gradient-to-r from-primary/10 to-secondary/10">
            <h2 className="text-2xl font-bold text-foreground mb-4">Ready to Begin Your Journey?</h2>
            <p className="text-foreground/80 mb-6">
              This roadmap is designed to take you from zero to DevOps engineer in 4-6 months of dedicated learning. Each phase builds on the previous one, so we recommend following them in order.
            </p>
            <Button asChild size="lg">
              <Link href="/tools">Explore All Tools</Link>
            </Button>
          </Card>
        </div>
      </main>
    </div>
  );
}
