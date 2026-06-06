export interface WorkflowArchitecture {
  id: string;
  name: string;
  description: string;
  tools: string[];
  diagram: string;
  steps: { name: string; tools: string[]; description: string }[];
  benefits: string[];
  useCases: string[];
}

export const workflowArchitectures: WorkflowArchitecture[] = [
  {
    id: 'ci-cd-pipeline',
    name: 'Complete CI/CD Pipeline',
    description: 'Full continuous integration and deployment workflow from code to production',
    tools: ['Git', 'Jenkins', 'Docker', 'Kubernetes', 'Prometheus', 'Grafana'],
    diagram: `Git → Jenkins → Docker → Kubernetes → Prometheus → Grafana`,
    steps: [
      { name: 'Code Commit', tools: ['Git'], description: 'Developer pushes code to Git' },
      { name: 'Build & Test', tools: ['Jenkins'], description: 'Jenkins CI builds and tests code' },
      { name: 'Containerize', tools: ['Docker'], description: 'Application containerized' },
      { name: 'Deploy', tools: ['Kubernetes'], description: 'Deployed to Kubernetes cluster' },
      { name: 'Monitor', tools: ['Prometheus', 'Grafana'], description: 'Real-time monitoring' }
    ],
    benefits: ['Fully automated deployment', 'Continuous monitoring', 'Quick rollback', 'High availability'],
    useCases: ['Microservices applications', 'High-frequency deployments', 'Cloud-native apps']
  },
  {
    id: 'infrastructure-as-code',
    name: 'Infrastructure as Code Stack',
    description: 'Infrastructure provisioning and management workflow',
    tools: ['Terraform', 'Ansible', 'Git', 'AWS', 'Jenkins'],
    diagram: `Git → Terraform → AWS → Ansible → Running Infrastructure`,
    steps: [
      { name: 'Code Version Control', tools: ['Git'], description: 'Infrastructure code in Git' },
      { name: 'Plan Infrastructure', tools: ['Terraform'], description: 'Terraform plans changes' },
      { name: 'Provision Resources', tools: ['Terraform', 'AWS'], description: 'AWS resources created' },
      { name: 'Configure Systems', tools: ['Ansible'], description: 'Ansible configures servers' },
      { name: 'Automate Deployment', tools: ['Jenkins'], description: 'Jenkins orchestrates workflow' }
    ],
    benefits: ['Repeatable infrastructure', 'Version controlled', 'Faster provisioning', 'Cost optimization'],
    useCases: ['Multi-environment deployments', 'Disaster recovery', 'Infrastructure scaling']
  },
  {
    id: 'enterprise-monitoring',
    name: 'Enterprise Monitoring Stack',
    description: 'Comprehensive monitoring, alerting, and visualization system',
    tools: ['Prometheus', 'Grafana', 'Nagios'],
    diagram: `Metrics → Prometheus → Grafana Dashboard → Alerts`,
    steps: [
      { name: 'Collect Metrics', tools: ['Prometheus'], description: 'Scrape metrics from sources' },
      { name: 'Store Time Series', tools: ['Prometheus'], description: 'Store in database' },
      { name: 'Create Dashboards', tools: ['Grafana'], description: 'Visualize in Grafana' },
      { name: 'Set Alerts', tools: ['Prometheus'], description: 'Configure alert rules' },
      { name: 'Monitor Alerts', tools: ['Nagios'], description: 'Centralized management' }
    ],
    benefits: ['Real-time visibility', 'Proactive detection', 'Historical analysis', 'Multi-source collection'],
    useCases: ['Enterprise monitoring', 'SLA tracking', 'Capacity planning']
  },
  {
    id: 'configuration-management',
    name: 'Configuration Management System',
    description: 'Automated configuration and state management',
    tools: ['Ansible', 'Chef', 'Puppet', 'Git'],
    diagram: `Git → Configuration Tool → Target Servers → Compliance Check`,
    steps: [
      { name: 'Version Code', tools: ['Git'], description: 'Config code in Git' },
      { name: 'Plan Configuration', tools: ['Ansible', 'Chef', 'Puppet'], description: 'Define desired state' },
      { name: 'Apply Configuration', tools: ['Ansible', 'Chef', 'Puppet'], description: 'Apply to servers' },
      { name: 'Validate Compliance', tools: ['Ansible', 'Chef', 'Puppet'], description: 'Verify configuration' },
      { name: 'Monitor Drift', tools: ['Ansible', 'Chef', 'Puppet'], description: 'Detect changes' }
    ],
    benefits: ['Consistent configuration', 'Automated compliance', 'Disaster recovery', 'Reduced errors'],
    useCases: ['Large infrastructure', 'Compliance enforcement', 'Application deployment']
  }
];

export interface ToolIntegration {
  tool1: string;
  tool2: string;
  integrationDescription: string;
  dataFlow: string;
  bestFor: string[];
}

export const toolIntegrations: ToolIntegration[] = [
  {
    tool1: 'Git',
    tool2: 'Jenkins',
    integrationDescription: 'Git webhooks trigger Jenkins pipelines automatically on code push',
    dataFlow: 'Code changes → Git Push → Webhook Event → Jenkins Build Trigger → Automated Pipeline',
    bestFor: ['CI/CD', 'Automated Testing', 'Continuous Integration', 'Code Quality Checks', 'Automated Deployment']
  },
  {
    tool1: 'Git',
    tool2: 'GitLab',
    integrationDescription: 'GitLab CI/CD pipelines configured in git repository',
    dataFlow: '.gitlab-ci.yml → Pipeline Stages → Automated Builds & Tests → Deployment',
    bestFor: ['DevOps Platform', 'Integrated CI/CD', 'Code Review', 'Security Scanning']
  },
  {
    tool1: 'Jenkins',
    tool2: 'Docker',
    integrationDescription: 'Jenkins builds Docker images and pushes to registry, builds applications in containers',
    dataFlow: 'Jenkins Build → Docker Build → Container Image → Docker Registry (Docker Hub, ECR)',
    bestFor: ['Container Deployment', 'Microservices', 'Orchestration', 'Artifact Management']
  },
  {
    tool1: 'Docker',
    tool2: 'Kubernetes',
    integrationDescription: 'Kubernetes orchestrates and manages Docker containers at scale',
    dataFlow: 'Docker Image → Kubernetes Pod → Replica Sets → Service → Load Balancing',
    bestFor: ['Scaling', 'High Availability', 'Load Balancing', 'Container Orchestration', 'Self-Healing']
  },
  {
    tool1: 'Kubernetes',
    tool2: 'Helm',
    integrationDescription: 'Helm packages Kubernetes applications for easy deployment and management',
    dataFlow: 'Helm Chart → Template Rendering → Kubernetes Manifests → Deployment',
    bestFor: ['Application Packaging', 'Release Management', 'Version Control', 'Multi-Environment Deployment']
  },
  {
    tool1: 'Terraform',
    tool2: 'AWS',
    integrationDescription: 'Terraform provisions and manages AWS infrastructure as code',
    dataFlow: 'Terraform Code → AWS API → Infrastructure Creation → State Management',
    bestFor: ['Infrastructure Provisioning', 'Multi-Region Deployment', 'Cost Optimization', 'Disaster Recovery']
  },
  {
    tool1: 'Terraform',
    tool2: 'Ansible',
    integrationDescription: 'Terraform provisions infrastructure, Ansible configures it',
    dataFlow: 'Terraform → Infrastructure → Inventory → Ansible Configuration → Desired State',
    bestFor: ['Full Stack Automation', 'Infrastructure Setup', 'Application Deployment', 'Configuration Management']
  },
  {
    tool1: 'Ansible',
    tool2: 'Chef',
    integrationDescription: 'Both tools manage server configuration, can be used complementarily',
    dataFlow: 'Ansible Playbooks ↔ Chef Recipes → Server Configuration → Compliance',
    bestFor: ['Hybrid Infrastructure', 'Configuration Management', 'Compliance Enforcement']
  },
  {
    tool1: 'Ansible',
    tool2: 'Puppet',
    integrationDescription: 'Both provide declarative configuration management',
    dataFlow: 'Ansible/Puppet → Target Nodes → Configuration Application → State Verification',
    bestFor: ['Multi-Tool Strategy', 'Enterprise Management', 'Hybrid Cloud']
  },
  {
    tool1: 'Kubernetes',
    tool2: 'Prometheus',
    integrationDescription: 'Prometheus scrapes Kubernetes metrics and Pod metrics automatically',
    dataFlow: 'Kubernetes Metrics API → Prometheus Scrape → Time Series Storage → Queries',
    bestFor: ['Monitoring', 'Performance Tracking', 'Alerts', 'Kubernetes Native Monitoring']
  },
  {
    tool1: 'Prometheus',
    tool2: 'Grafana',
    integrationDescription: 'Grafana visualizes Prometheus metrics in interactive dashboards',
    dataFlow: 'Prometheus Data Source → Grafana Queries → Dashboard Panels → Real-time Visualization',
    bestFor: ['Visualization', 'Dashboards', 'Real-time Monitoring', 'Historical Analysis', 'SLA Tracking']
  },
  {
    tool1: 'Prometheus',
    tool2: 'Nagios',
    integrationDescription: 'Both monitor infrastructure, can be used in multi-tool monitoring strategy',
    dataFlow: 'Prometheus Metrics ↔ Nagios Checks → Alerting → Notifications',
    bestFor: ['Enterprise Monitoring', 'Legacy Integration', 'High Availability']
  },
  {
    tool1: 'Grafana',
    tool2: 'AlertManager',
    integrationDescription: 'Grafana alerts integrated with Alertmanager for advanced routing',
    dataFlow: 'Grafana Alert Rules → AlertManager → Alert Routing → Notifications (Email, Slack)',
    bestFor: ['Alert Management', 'On-Call Integration', 'Intelligent Routing']
  },
  {
    tool1: 'Docker',
    tool2: 'NGINX',
    integrationDescription: 'NGINX acts as reverse proxy and load balancer for Docker containers',
    dataFlow: 'Client Request → NGINX → Container:Port → Application Response',
    bestFor: ['Reverse Proxy', 'Load Balancing', 'SSL Termination', 'API Gateway']
  },
  {
    tool1: 'Jenkins',
    tool2: 'Kubernetes',
    integrationDescription: 'Jenkins deploys applications directly to Kubernetes clusters',
    dataFlow: 'Jenkins Pipeline → kubectl commands → Kubernetes API → Pod Deployment',
    bestFor: ['Kubernetes Deployment', 'GitOps', 'Continuous Deployment', 'Blue-Green Deployments']
  },
  {
    tool1: 'GitLab',
    tool2: 'Kubernetes',
    integrationDescription: 'GitLab integrates with Kubernetes for automated deployments',
    dataFlow: 'GitLab CI/CD → Kubernetes API → Deployment → Auto Scaling',
    bestFor: ['Native Integration', 'GitOps', 'DevOps Platform', 'Cloud Native']
  }
];

export interface DevelopmentScenario {
  id: string;
  title: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  description: string;
  tools: string[];
  estimatedDuration: string;
  learningPath: string[];
}

export const developmentScenarios: DevelopmentScenario[] = [
  {
    id: 'simple-deployment',
    title: 'Simple Application Deployment',
    level: 'beginner',
    description: 'Deploy a basic web application using Git and Jenkins with automated build pipelines',
    tools: ['Git', 'Jenkins'],
    estimatedDuration: '2-4 hours',
    learningPath: [
      'Git basics - clone, push, pull, branching',
      'Jenkins installation and configuration',
      'Create first Jenkins job',
      'Set up Git webhook for auto-trigger',
      'Configure build parameters',
      'Basic error handling'
    ]
  },
  {
    id: 'microservices-git',
    title: 'Microservices with Git and GitLab CI',
    level: 'intermediate',
    description: 'Build microservices with automated CI/CD using GitLab integrated pipelines',
    tools: ['Git', 'GitLab', 'NGINX'],
    estimatedDuration: '6-10 hours',
    learningPath: [
      'GitLab project setup',
      '.gitlab-ci.yml configuration',
      'Pipeline stages (build, test, deploy)',
      'Artifact management',
      'Environment variables',
      'NGINX reverse proxy setup',
      'Service routing'
    ]
  },
  {
    id: 'docker-deployment',
    title: 'Containerized Application Deployment',
    level: 'intermediate',
    description: 'Build and deploy containerized applications using Docker, Jenkins, and Kubernetes cluster',
    tools: ['Git', 'Docker', 'Jenkins', 'Kubernetes'],
    estimatedDuration: '8-16 hours',
    learningPath: [
      'Docker fundamentals - images, containers, registries',
      'Write Dockerfile for applications',
      'Docker Compose for local development',
      'Jenkins Docker integration',
      'Kubernetes basics - pods, services, deployments',
      'Deploying to Kubernetes cluster',
      'Service discovery and networking',
      'Scaling and load balancing'
    ]
  },
  {
    id: 'infrastructure-provisioning',
    title: 'Infrastructure Provisioning with Terraform',
    level: 'intermediate',
    description: 'Provision and manage cloud infrastructure using Terraform and AWS',
    tools: ['Git', 'Terraform', 'AWS'],
    estimatedDuration: '10-15 hours',
    learningPath: [
      'HCL syntax basics',
      'Terraform providers - AWS, Azure, GCP',
      'State management and locking',
      'Variables, outputs, and modules',
      'AWS resources - EC2, VPC, RDS, S3',
      'Multi-environment setup',
      'Terraform plan and apply workflow',
      'Disaster recovery and scaling'
    ]
  },
  {
    id: 'config-management',
    title: 'Configuration Management with Ansible',
    level: 'intermediate',
    description: 'Automate server configuration and application deployment using Ansible',
    tools: ['Git', 'Ansible', 'AWS'],
    estimatedDuration: '8-12 hours',
    learningPath: [
      'Ansible playbooks and roles',
      'Inventory management',
      'Variables and templates',
      'Handlers and notifications',
      'Error handling and validation',
      'AWS EC2 dynamic inventory',
      'Application deployment automation',
      'Compliance and idempotency'
    ]
  },
  {
    id: 'monitoring-analytics',
    title: 'Monitoring and Analytics Stack',
    level: 'intermediate',
    description: 'Set up comprehensive monitoring with Prometheus, Grafana, and Nagios for infrastructure visibility',
    tools: ['Prometheus', 'Grafana', 'Nagios', 'AlertManager'],
    estimatedDuration: '8-12 hours',
    learningPath: [
      'Prometheus installation and configuration',
      'Metric collection and scraping',
      'PromQL query language',
      'Recording rules and alerts',
      'AlertManager setup and routing',
      'Grafana dashboard creation',
      'Data sources and variables',
      'Nagios integration and legacy systems',
      'SLA tracking and reporting'
    ]
  },
  {
    id: 'helm-kubernetes',
    title: 'Kubernetes Package Management with Helm',
    level: 'advanced',
    description: 'Master Kubernetes application packaging and deployment using Helm charts',
    tools: ['Kubernetes', 'Helm', 'Docker', 'Git'],
    estimatedDuration: '10-16 hours',
    learningPath: [
      'Helm architecture and concepts',
      'Chart structure and templates',
      'Values.yaml and customization',
      'Helm repositories and releases',
      'Upgrading and rollbacking releases',
      'Chart dependencies and subcharts',
      'Helm hooks and tests',
      'Publishing to Helm repositories',
      'GitOps with Helm'
    ]
  },
  {
    id: 'full-devops-stack',
    title: 'Complete DevOps Infrastructure',
    level: 'advanced',
    description: 'Build enterprise-grade infrastructure with IaC, config management, CI/CD, containerization, and monitoring',
    tools: ['Git', 'Terraform', 'Ansible', 'Jenkins', 'Docker', 'Kubernetes', 'Helm', 'Prometheus', 'Grafana', 'NGINX'],
    estimatedDuration: '40-60 hours',
    learningPath: [
      'Architecture design and planning',
      'VPC and network design with Terraform',
      'Kubernetes cluster provisioning',
      'Helm chart development',
      'CI/CD pipeline setup with Jenkins',
      'Application deployment strategy',
      'Monitoring and alerting setup',
      'Security implementation (TLS, RBAC)',
      'Backup and disaster recovery',
      'Performance optimization',
      'Cost management',
      'Documentation and runbooks'
    ]
  },
  {
    id: 'enterprise-automation',
    title: 'Enterprise Configuration Automation',
    level: 'advanced',
    description: 'Implement enterprise-scale configuration management with Chef, Puppet, and Ansible',
    tools: ['Git', 'Chef', 'Puppet', 'Ansible', 'Nagios'],
    estimatedDuration: '30-40 hours',
    learningPath: [
      'Chef cookbook development',
      'Puppet manifest and modules',
      'Ansible playbook organization',
      'Multi-tool strategy and integration',
      'Test Kitchen for testing',
      'Compliance and hardening',
      'Drift detection and remediation',
      'Large-scale deployment',
      'Monitoring with Nagios',
      'Documentation and governance'
    ]
  },
  {
    id: 'gitops-workflow',
    title: 'GitOps Workflow Implementation',
    level: 'advanced',
    description: 'Implement GitOps principles with Git as single source of truth for infrastructure and applications',
    tools: ['Git', 'GitLab', 'Kubernetes', 'Helm', 'Terraform', 'Ansible'],
    estimatedDuration: '20-30 hours',
    learningPath: [
      'GitOps principles and benefits',
      'Git repository structure design',
      'Infrastructure as Code in Git',
      'Application manifests in Git',
      'GitLab CI/CD for automation',
      'Pull request workflow',
      'GitOps operators and controllers',
      'Multi-cluster management',
      'Secrets management',
      'Audit and compliance tracking'
    ]
  }
];
