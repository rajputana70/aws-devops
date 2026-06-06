import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export const metadata = {
  title: 'DevOps Case Studies - DevOps Hub',
  description: 'Real-world case studies showing how companies implement DevOps practices and tools',
};

export default function CaseStudiesPage() {
  const caseStudies = [
    {
      id: 'netflix',
      company: 'Netflix',
      industry: 'Streaming & Entertainment',
      challenge: 'Managing millions of concurrent users with microsservices architecture',
      solution: 'Implemented container orchestration with Kubernetes, automated CI/CD, and chaos engineering',
      tools: ['Docker', 'Kubernetes', 'Jenkins', 'Prometheus', 'Grafana'],
      results: {
        deployment: '4,000+ deployments per week',
        reliability: '99.99% uptime',
        scale: '100+ microservices'
      },
      learnings: [
        'Automation is critical at scale',
        'Chaos engineering improves reliability',
        'Microservices require strong observability',
        'Culture change is essential for adoption'
      ]
    },
    {
      id: 'amazon',
      company: 'Amazon',
      industry: 'E-Commerce & Cloud Services',
      challenge: 'Scaling infrastructure to handle holiday traffic spikes',
      solution: 'Infrastructure as Code with Terraform, automated scaling policies, and cost optimization',
      tools: ['Terraform', 'AWS', 'CloudFormation', 'Auto Scaling', 'CloudWatch'],
      results: {
        cost: '30% infrastructure cost reduction',
        deployment: 'Within 11.6 seconds average',
        scale: 'Multi-region global deployment'
      },
      learnings: [
        'Infrastructure as Code enables rapid scaling',
        'Automation reduces human errors',
        'Cost monitoring is crucial',
        'Global distribution requires careful planning'
      ]
    },
    {
      id: 'uber',
      company: 'Uber',
      industry: 'Ride-Sharing & Mobility',
      challenge: 'Managing millions of requests per second across global regions',
      solution: 'Service mesh with Envoy, distributed tracing, and comprehensive monitoring',
      tools: ['Kubernetes', 'Envoy', 'Jaeger', 'Prometheus', 'Grafana'],
      results: {
        requests: '1.3M+ requests per second',
        deployment: 'Canary deployments reduce risk',
        recovery: 'Sub-second anomaly detection'
      },
      learnings: [
        'Distributed tracing is essential for microservices',
        'Service mesh improves reliability',
        'Real-time monitoring enables quick response',
        'Canary deployments reduce risk'
      ]
    },
    {
      id: 'spotify',
      company: 'Spotify',
      industry: 'Music Streaming',
      challenge: 'Deploying to 500+ services with multiple teams',
      solution: 'GitOps workflow with automated deployments, strong testing culture',
      tools: ['Git', 'GitLab', 'Kubernetes', 'Helm', 'Prometheus'],
      results: {
        deployment: '500+ daily deployments',
        teams: 'Autonomous team deployment',
        downtime: 'Minimal production incidents'
      },
      learnings: [
        'GitOps enables self-service deployments',
        'Autonomous teams improve velocity',
        'Strong testing culture prevents issues',
        'Communication between teams is key'
      ]
    },
    {
      id: 'google',
      company: 'Google',
      industry: 'Cloud & Search',
      challenge: 'Managing billions of containers across multiple datacenters',
      solution: 'Developed Kubernetes and built extensive automation platform',
      tools: ['Kubernetes', 'Docker', 'Prometheus', 'Grafana', 'Custom tools'],
      results: {
        containers: 'Billions of containers running daily',
        utilization: '90%+ server utilization',
        reliability: '99.99%+ service availability'
      },
      learnings: [
        'Container orchestration enables massive scale',
        'Automation is foundation of operations',
        'Global distribution requires sophisticated tools',
        'Open source can drive industry standards'
      ]
    },
    {
      id: 'airbnb',
      company: 'Airbnb',
      industry: 'Travel & Hospitality',
      challenge: 'Handling peak traffic during travel seasons',
      solution: 'Automated testing, feature flags, and safe deployment practices',
      tools: ['Git', 'Jenkins', 'Kubernetes', 'Prometheus', 'Custom tools'],
      results: {
        deployment: '50+ deploys per day',
        testing: '95% test coverage',
        incidents: '70% reduction in production issues'
      },
      learnings: [
        'Feature flags enable safe deployments',
        'Automated testing prevents defects',
        'Incremental rollouts reduce risk',
        'Team collaboration is essential'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            DevOps Case Studies
          </h1>
          <p className="text-xl text-foreground/70">
            Learn from companies at scale implementing DevOps practices and tools
          </p>
        </div>

        {/* Case Studies */}
        <div className="space-y-8 mb-12">
          {caseStudies.map((study) => (
            <Card key={study.id} className="bg-card border-border p-8 hover:border-primary transition-smooth">
              <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1">
                  <h2 className="text-3xl font-bold text-primary mb-2">{study.company}</h2>
                  <p className="text-foreground/70 text-sm">{study.industry}</p>
                </div>

                <div className="lg:col-span-2">
                  <div className="mb-6">
                    <h3 className="font-bold text-foreground mb-2">Challenge</h3>
                    <p className="text-foreground/80">{study.challenge}</p>
                  </div>

                  <div className="mb-6">
                    <h3 className="font-bold text-foreground mb-2">Solution</h3>
                    <p className="text-foreground/80">{study.solution}</p>
                  </div>

                  <div className="mb-6">
                    <h3 className="font-bold text-foreground mb-2">Tools & Technologies</h3>
                    <div className="flex flex-wrap gap-2">
                      {study.tools.map((tool) => (
                        <span key={tool} className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4 mb-6 p-4 bg-muted/50 rounded-lg">
                    {Object.entries(study.results).map(([key, value]) => (
                      <div key={key}>
                        <p className="text-xs text-foreground/70 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</p>
                        <p className="text-lg font-bold text-primary">{value}</p>
                      </div>
                    ))}
                  </div>

                  <div>
                    <h3 className="font-bold text-foreground mb-2">Key Learnings</h3>
                    <ul className="space-y-2">
                      {study.learnings.map((learning, index) => (
                        <li key={index} className="flex gap-2 text-foreground/80">
                          <span className="text-secondary">→</span>
                          <span>{learning}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Key Takeaways */}
        <Card className="bg-card/50 border-border p-8 mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Common Themes Across Case Studies</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-4 bg-muted/30 rounded-lg">
              <h3 className="font-bold text-primary mb-2">Automation First</h3>
              <p className="text-sm text-foreground/70">Successful organizations automate everything possible, from testing to infrastructure provisioning</p>
            </div>
            <div className="p-4 bg-muted/30 rounded-lg">
              <h3 className="font-bold text-secondary mb-2">Continuous Deployment</h3>
              <p className="text-sm text-foreground/70">Companies deploy multiple times per day safely using automated testing and gradual rollouts</p>
            </div>
            <div className="p-4 bg-muted/30 rounded-lg">
              <h3 className="font-bold text-accent mb-2">Observability</h3>
              <p className="text-sm text-foreground/70">Real-time monitoring and detailed logging enable quick detection and recovery from issues</p>
            </div>
            <div className="p-4 bg-muted/30 rounded-lg">
              <h3 className="font-bold text-primary mb-2">Team Autonomy</h3>
              <p className="text-sm text-foreground/70">Empowering teams to own their services and deployment leads to faster innovation</p>
            </div>
          </div>
        </Card>

        {/* Related Resources */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-6">Want to Learn More?</h2>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button asChild>
              <Link href="/projects">View Real Projects</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/resources/best-practices">View Best Practices</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/learning-paths">Start Learning</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
