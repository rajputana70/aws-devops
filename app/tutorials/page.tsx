import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { tools } from '@/lib/tools-data';

export const metadata = {
  title: 'DevOps Tutorials - DevOps Hub',
  description: 'Step-by-step tutorials for learning DevOps tools and practices',
};

export default function TutorialsPage() {
  const tutorials = [
    {
      id: 'git-basics',
      title: 'Git Basics for DevOps',
      difficulty: 'beginner',
      duration: '2-3 hours',
      tool: 'Git',
      description: 'Learn version control fundamentals with Git',
      topics: [
        'Repository initialization and cloning',
        'Commits, branches, and merging',
        'Remote repositories and collaboration',
        'Conflict resolution',
        'Git workflows and best practices'
      ]
    },
    {
      id: 'docker-intro',
      title: 'Docker Containerization Basics',
      difficulty: 'beginner',
      duration: '3-4 hours',
      tool: 'Docker',
      description: 'Get started with containerizing applications',
      topics: [
        'Docker architecture and concepts',
        'Writing and building Dockerfiles',
        'Running and managing containers',
        'Docker images and registries',
        'Multi-container applications with Docker Compose'
      ]
    },
    {
      id: 'kubernetes-deploy',
      title: 'Deploying Applications to Kubernetes',
      difficulty: 'intermediate',
      duration: '4-5 hours',
      tool: 'Kubernetes',
      description: 'Learn to deploy and manage applications on K8s',
      topics: [
        'Kubernetes architecture and components',
        'Creating and managing pods and deployments',
        'Services and networking',
        'Persistent volumes and storage',
        'Configuration management with ConfigMaps and Secrets'
      ]
    },
    {
      id: 'jenkins-pipeline',
      title: 'Building CI/CD Pipelines with Jenkins',
      difficulty: 'intermediate',
      duration: '4-5 hours',
      tool: 'Jenkins',
      description: 'Create automated build and deployment pipelines',
      topics: [
        'Jenkins installation and configuration',
        'Job creation and pipeline syntax',
        'Source control integration',
        'Automated testing and code quality',
        'Deployment automation'
      ]
    },
    {
      id: 'terraform-iac',
      title: 'Infrastructure as Code with Terraform',
      difficulty: 'intermediate',
      duration: '5-6 hours',
      tool: 'Terraform',
      description: 'Provision and manage cloud infrastructure with code',
      topics: [
        'Terraform basics and HCL syntax',
        'Provider configuration',
        'Resources and data sources',
        'Variables and outputs',
        'Modules and remote state'
      ]
    },
    {
      id: 'ansible-config',
      title: 'Configuration Management with Ansible',
      difficulty: 'intermediate',
      duration: '4-5 hours',
      tool: 'Ansible',
      description: 'Automate server configuration and deployment',
      topics: [
        'Ansible architecture and installation',
        'Inventory and hosts',
        'Playbooks and tasks',
        'Variables and handlers',
        'Roles and best practices'
      ]
    },
    {
      id: 'prometheus-monitoring',
      title: 'Monitoring with Prometheus and Grafana',
      difficulty: 'intermediate',
      duration: '5-6 hours',
      tool: 'Prometheus',
      description: 'Set up comprehensive infrastructure monitoring',
      topics: [
        'Prometheus architecture and scraping',
        'Metric collection and storage',
        'PromQL query language',
        'Alerting and AlertManager',
        'Grafana dashboards and visualization'
      ]
    },
    {
      id: 'helm-packages',
      title: 'Package Management with Helm',
      difficulty: 'advanced',
      duration: '6-7 hours',
      tool: 'Kubernetes',
      description: 'Create and manage Kubernetes application packages',
      topics: [
        'Helm architecture and concepts',
        'Chart structure and templates',
        'Values.yaml customization',
        'Chart dependencies and subcharts',
        'Publishing and sharing charts'
      ]
    },
    {
      id: 'gitops-workflow',
      title: 'GitOps: Git as Single Source of Truth',
      difficulty: 'advanced',
      duration: '6-8 hours',
      tool: 'Git',
      description: 'Implement GitOps principles in your infrastructure',
      topics: [
        'GitOps concepts and benefits',
        'Git repository structure design',
        'Infrastructure and application as code',
        'Pull request workflows',
        'Continuous synchronization and reconciliation'
      ]
    },
    {
      id: 'devops-security',
      title: 'DevSecOps: Security in CI/CD',
      difficulty: 'advanced',
      duration: '7-8 hours',
      tool: 'Jenkins',
      description: 'Integrate security practices into your pipelines',
      topics: [
        'Security scanning and vulnerability detection',
        'Container image scanning',
        'Secret management in pipelines',
        'SAST and DAST integration',
        'Compliance automation'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            DevOps Tutorials
          </h1>
          <p className="text-xl text-foreground/70">
            Step-by-step guides to master DevOps tools and practices
          </p>
        </div>

        {/* Filter Options */}
        <div className="mb-8 flex flex-wrap gap-4">
          <Button variant="outline">All Levels</Button>
          <Button variant="outline">Beginner</Button>
          <Button variant="outline">Intermediate</Button>
          <Button variant="outline">Advanced</Button>
        </div>

        {/* Tutorials Grid */}
        <div className="space-y-4 mb-12">
          {tutorials.map((tutorial) => (
            <Link key={tutorial.id} href={`/tutorials/${tutorial.id}`}>
              <Card className="bg-card border-border p-6 hover:border-primary transition-smooth cursor-pointer">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex-grow">
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="text-2xl font-bold text-foreground">{tutorial.title}</h2>
                      <span className="text-sm px-3 py-1 bg-primary/20 text-primary rounded-full">
                        {tutorial.tool}
                      </span>
                    </div>
                    <p className="text-foreground/80 mb-4">{tutorial.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {tutorial.topics.map((topic) => (
                        <span key={topic} className="text-xs bg-muted text-foreground/70 px-2 py-1 rounded">
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-foreground/70">Duration:</span>
                      <span className="font-bold text-foreground">{tutorial.duration}</span>
                    </div>
                    <span className={`text-sm font-semibold px-3 py-1 rounded-full ${
                      tutorial.difficulty === 'beginner' ? 'bg-green-500/20 text-green-500' :
                      tutorial.difficulty === 'intermediate' ? 'bg-yellow-500/20 text-yellow-500' :
                      'bg-red-500/20 text-red-500'
                    }`}>
                      {tutorial.difficulty.charAt(0).toUpperCase() + tutorial.difficulty.slice(1)}
                    </span>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Want Structured Learning?</h2>
          <p className="text-foreground/70 mb-6">Check out our complete learning paths that combine tutorials with projects and best practices.</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button asChild size="lg">
              <Link href="/learning-paths">View Learning Paths</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/projects">Start a Project</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
