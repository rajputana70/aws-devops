import { Card } from '@/components/ui/card';
import Link from 'next/link';

export const metadata = {
  title: 'DevOps Best Practices - DevOps Hub',
  description: 'Comprehensive guide to DevOps best practices, patterns, and industry standards',
};

export default function BestPracticesPage() {
  const practices = [
    {
      id: 'version-control',
      title: 'Version Control Best Practices',
      icon: '📝',
      practices: [
        'Use meaningful commit messages describing changes',
        'Create feature branches for isolated development',
        'Implement code review process before merging',
        'Tag releases for easy version identification',
        'Maintain clean commit history',
        'Use .gitignore to exclude sensitive files',
        'Document branching strategy (Git Flow, GitHub Flow)',
        'Regularly synchronize with main branch'
      ]
    },
    {
      id: 'ci-cd',
      title: 'CI/CD Pipeline Best Practices',
      icon: '🔄',
      practices: [
        'Automate tests on every commit',
        'Use parallel job execution for faster feedback',
        'Implement quality gates before deployment',
        'Keep pipelines fast (< 10 minutes)',
        'Store artifacts in secure repositories',
        'Implement blue-green deployments',
        'Use canary releases for risk reduction',
        'Maintain detailed pipeline logs for debugging'
      ]
    },
    {
      id: 'containerization',
      title: 'Container Best Practices',
      icon: '📦',
      practices: [
        'Use minimal base images (Alpine, distroless)',
        'Run containers as non-root users',
        'Implement health checks for containers',
        'Use specific image tags, not latest',
        'Scan images for vulnerabilities',
        'Keep images small and focused',
        'Use Docker layer caching effectively',
        'Document dependencies in Dockerfile'
      ]
    },
    {
      id: 'kubernetes',
      title: 'Kubernetes Best Practices',
      icon: '☸️',
      practices: [
        'Set resource requests and limits',
        'Use namespaces for multi-team environments',
        'Implement network policies for security',
        'Use readiness and liveness probes',
        'Deploy with high availability (3+ replicas)',
        'Use labels and annotations effectively',
        'Implement RBAC for access control',
        'Regular backup of cluster state'
      ]
    },
    {
      id: 'infrastructure',
      title: 'Infrastructure as Code Best Practices',
      icon: '🏗️',
      practices: [
        'Version control all infrastructure code',
        'Use modular and reusable code',
        'Implement state management strategy',
        'Use variables for environment-specific values',
        'Implement approval workflow for changes',
        'Regular plan and apply reviews',
        'Maintain documentation of architecture',
        'Use consistent naming conventions'
      ]
    },
    {
      id: 'monitoring',
      title: 'Monitoring & Observability Best Practices',
      icon: '📊',
      practices: [
        'Monitor key business metrics',
        'Set realistic alert thresholds',
        'Implement distributed tracing',
        'Collect structured logs',
        'Use dashboards for quick insights',
        'Regular alert review and tuning',
        'Implement SLI/SLO framework',
        'Use centralized log aggregation'
      ]
    },
    {
      id: 'security',
      title: 'Security Best Practices',
      icon: '🔐',
      practices: [
        'Never commit secrets to repositories',
        'Use secrets management systems',
        'Implement least privilege access',
        'Regular security scanning',
        'Use TLS for all communications',
        'Implement strong authentication',
        'Regular security audits',
        'Follow principle of defense in depth'
      ]
    },
    {
      id: 'documentation',
      title: 'Documentation Best Practices',
      icon: '📖',
      practices: [
        'Keep documentation close to code',
        'Use README files for each project',
        'Document architecture decisions',
        'Maintain runbooks for operations',
        'Create troubleshooting guides',
        'Document all custom scripts',
        'Keep docs in version control',
        'Regular documentation reviews'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            DevOps Best Practices
          </h1>
          <p className="text-xl text-foreground/70">
            Industry standards and proven patterns for building reliable DevOps systems
          </p>
        </div>

        {/* Practices Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {practices.map((category) => (
            <Card key={category.id} className="bg-card border-border p-6 hover:border-primary transition-smooth">
              <div className="flex items-start gap-3 mb-4">
                <span className="text-4xl">{category.icon}</span>
                <h2 className="text-2xl font-bold text-foreground">{category.title}</h2>
              </div>
              <ul className="space-y-2">
                {category.practices.map((practice, index) => (
                  <li key={index} className="flex gap-2 text-foreground/80">
                    <span className="text-primary mt-1">✓</span>
                    <span>{practice}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        {/* Core Principles */}
        <Card className="bg-card/50 border-border p-8 mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Core DevOps Principles</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-bold text-lg text-primary mb-3">Culture</h3>
              <ul className="space-y-2 text-foreground/70">
                <li>Collaboration between teams</li>
                <li>Shared responsibility for code and operations</li>
                <li>Continuous learning and improvement</li>
                <li>Blameless incident post-mortems</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg text-secondary mb-3">Automation</h3>
              <ul className="space-y-2 text-foreground/70">
                <li>Automate repetitive tasks</li>
                <li>Infrastructure as code</li>
                <li>Automated testing and deployment</li>
                <li>Continuous integration and delivery</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg text-accent mb-3">Measurement</h3>
              <ul className="space-y-2 text-foreground/70">
                <li>Monitor all systems and applications</li>
                <li>Track deployment frequency</li>
                <li>Measure lead time for changes</li>
                <li>Monitor mean time to recovery</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg text-primary mb-3">Sharing</h3>
              <ul className="space-y-2 text-foreground/70">
                <li>Share knowledge across teams</li>
                <li>Document learnings and decisions</li>
                <li>Regular communication and updates</li>
                <li>Open feedback loops</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Anti-Patterns */}
        <Card className="bg-destructive/5 border-destructive/20 p-8">
          <h2 className="text-3xl font-bold text-foreground mb-6">Common Anti-Patterns to Avoid</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-bold text-lg text-destructive mb-3">Technical Debt</h3>
              <ul className="space-y-2 text-foreground/70">
                <li>Skipping automated testing</li>
                <li>Manual configuration management</li>
                <li>Lack of code review process</li>
                <li>Outdated dependencies</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg text-destructive mb-3">Organizational Issues</h3>
              <ul className="space-y-2 text-foreground/70">
                <li>Siloed teams and responsibilities</li>
                <li>Lack of communication channels</li>
                <li>Blame-focused incident responses</li>
                <li>Knowledge hoarding</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg text-destructive mb-3">Operational Failures</h3>
              <ul className="space-y-2 text-foreground/70">
                <li>Manual deployments</li>
                <li>Inadequate monitoring</li>
                <li>No backup/disaster recovery</li>
                <li>Undocumented processes</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg text-destructive mb-3">Security Risks</h3>
              <ul className="space-y-2 text-foreground/70">
                <li>Hardcoded secrets in code</li>
                <li>Overly permissive access controls</li>
                <li>No security scanning in pipelines</li>
                <li>Unencrypted sensitive data</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
