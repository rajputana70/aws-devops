export interface ProjectStep {
  title: string;
  description: string;
  commands?: string[];
  configFile?: string;
  configContent?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  type: 'sample' | 'learning' | 'case-study' | 'portfolio';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: string;
  icon: string;
  tools: string[];
  learningObjectives: string[];
  prerequisites: string[];
  steps: ProjectStep[];
  skillsGained: string[];
  resources: { title: string; url: string }[];
  githubUrl: string;
}

export const projects: Project[] = [
  {
    id: 'git-collaboration',
    title: 'Git & GitHub Collaboration Workflow',
    description: 'Learn professional Git workflows with branching, merging, and pull requests',
    type: 'sample',
    difficulty: 'beginner',
    duration: '2 hours',
    icon: '📦',
    tools: ['Git', 'GitHub'],
    learningObjectives: [
      'Master Git branching and merging strategies',
      'Understand pull request workflows and code review',
      'Practice collaborative development patterns',
      'Learn conflict resolution techniques'
    ],
    prerequisites: [
      'Basic command line knowledge',
      'GitHub account',
      'Git installed on local machine'
    ],
    steps: [
      {
        title: 'Initialize Repository',
        description: 'Create a new Git repository and set up initial configuration',
        commands: [
          'mkdir devops-project && cd devops-project',
          'git init',
          'git config user.name "Your Name"',
          'git config user.email "you@example.com"',
          'echo "# DevOps Project" > README.md',
          'git add README.md',
          'git commit -m "Initial commit"'
        ]
      },
      {
        title: 'Create Feature Branch',
        description: 'Create and switch to a new feature branch for development',
        commands: [
          'git branch feature/add-dockerfile',
          'git checkout feature/add-dockerfile',
          'echo "FROM ubuntu:22.04" > Dockerfile',
          'git add Dockerfile',
          'git commit -m "Add Dockerfile for application"'
        ]
      },
      {
        title: 'Merge and Resolve Conflicts',
        description: 'Practice merging branches and resolving conflicts safely',
        commands: [
          'git checkout main',
          'git merge feature/add-dockerfile',
          'git branch -d feature/add-dockerfile',
          'git log --oneline --graph --all'
        ]
      },
      {
        title: 'Push to Remote Repository',
        description: 'Connect to GitHub and push your repository',
        commands: [
          'git remote add origin https://github.com/username/devops-project.git',
          'git branch -M main',
          'git push -u origin main'
        ]
      }
    ],
    skillsGained: [
      'Git repository management',
      'Branching and merging strategies',
      'Pull request creation and review',
      'Conflict resolution',
      'Collaborative workflows'
    ],
    resources: [
      { title: 'Git Official Documentation', url: 'https://git-scm.com/doc' },
      { title: 'GitHub Flow Guide', url: 'https://guides.github.com/introduction/flow/' },
      { title: 'Git Branching Model', url: 'https://nvie.com/posts/a-successful-git-branching-model/' }
    ],
    githubUrl: 'https://github.com/examples/git-collaboration-workflow'
  },
  {
    id: 'docker-containerize',
    title: 'Containerize a Multi-Tier Application',
    description: 'Build and deploy a complete containerized application with Docker',
    type: 'sample',
    difficulty: 'intermediate',
    duration: '3 hours',
    icon: '🐳',
    tools: ['Docker', 'Docker Compose'],
    learningObjectives: [
      'Understand Docker fundamentals and containers',
      'Write Dockerfiles for different application types',
      'Use Docker Compose for multi-container orchestration',
      'Implement Docker networking and volumes',
      'Build and push images to registries'
    ],
    prerequisites: [
      'Docker installed',
      'Basic understanding of Linux commands',
      'Familiarity with application architecture'
    ],
    steps: [
      {
        title: 'Create Dockerfile for Backend',
        description: 'Write a Dockerfile for a Node.js backend service',
        configFile: 'Dockerfile',
        configContent: 'FROM node:18-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm install\nCOPY . .\nEXPOSE 3000\nCMD ["node", "index.js"]'
      },
      {
        title: 'Create Dockerfile for Frontend',
        description: 'Create a multi-stage Dockerfile for React frontend',
        configFile: 'frontend/Dockerfile',
        configContent: 'FROM node:18-alpine AS builder\nWORKDIR /app\nCOPY package*.json ./\nRUN npm install\nCOPY . .\nRUN npm run build\n\nFROM nginx:alpine\nCOPY --from=builder /app/build /usr/share/nginx/html\nCOPY nginx.conf /etc/nginx/conf.d/default.conf\nEXPOSE 80\nCMD ["nginx", "-g", "daemon off;"]'
      },
      {
        title: 'Create Docker Compose File',
        description: 'Set up multi-container orchestration with Docker Compose',
        configFile: 'docker-compose.yml',
        configContent: 'version: "3.8"\nservices:\n  backend:\n    build: ./backend\n    ports:\n      - "3000:3000"\n    environment:\n      - NODE_ENV=production\n    networks:\n      - app-network\n\n  frontend:\n    build: ./frontend\n    ports:\n      - "80:80"\n    depends_on:\n      - backend\n    networks:\n      - app-network\n\n  database:\n    image: postgres:15-alpine\n    environment:\n      - POSTGRES_PASSWORD=password\n    volumes:\n      - db-data:/var/lib/postgresql/data\n    networks:\n      - app-network\n\nvolumes:\n  db-data:\n\nnetworks:\n  app-network:\n    driver: bridge'
      },
      {
        title: 'Build and Run Containers',
        description: 'Build images and start the application',
        commands: [
          'docker-compose build',
          'docker-compose up -d',
          'docker-compose ps',
          'docker-compose logs -f'
        ]
      },
      {
        title: 'Push to Registry',
        description: 'Push images to Docker Hub or private registry',
        commands: [
          'docker tag myapp:latest username/myapp:latest',
          'docker login',
          'docker push username/myapp:latest'
        ]
      }
    ],
    skillsGained: [
      'Dockerfile creation and optimization',
      'Multi-stage Docker builds',
      'Docker Compose orchestration',
      'Container networking',
      'Volume management',
      'Docker registry operations'
    ],
    resources: [
      { title: 'Docker Official Documentation', url: 'https://docs.docker.com' },
      { title: 'Docker Compose Guide', url: 'https://docs.docker.com/compose/' },
      { title: 'Best Practices for Dockerfiles', url: 'https://docs.docker.com/develop/dev-best-practices/' }
    ],
    githubUrl: 'https://github.com/examples/docker-multi-tier-app'
  },
  {
    id: 'terraform-infrastructure',
    title: 'Build Infrastructure with Terraform',
    description: 'Create and manage AWS infrastructure using Infrastructure as Code',
    type: 'sample',
    difficulty: 'intermediate',
    duration: '4 hours',
    icon: '🏗️',
    tools: ['Terraform', 'AWS'],
    learningObjectives: [
      'Understand Terraform configuration language (HCL)',
      'Create AWS resources (VPC, EC2, RDS, Security Groups)',
      'Implement modular infrastructure code',
      'Manage state files and sensitive data',
      'Use variables and outputs effectively'
    ],
    prerequisites: [
      'AWS account with appropriate permissions',
      'Terraform installed',
      'AWS CLI configured',
      'Basic understanding of cloud infrastructure'
    ],
    steps: [
      {
        title: 'Initialize Terraform Project',
        description: 'Set up a new Terraform project structure',
        commands: [
          'mkdir terraform-project && cd terraform-project',
          'terraform init',
          'touch main.tf variables.tf outputs.tf'
        ]
      },
      {
        title: 'Create VPC and Networking',
        description: 'Define VPC, subnets, and security groups',
        configFile: 'main.tf',
        configContent: 'provider "aws" {\n  region = var.aws_region\n}\n\nresource "aws_vpc" "main" {\n  cidr_block = "10.0.0.0/16"\n  tags = { Name = "devops-vpc" }\n}\n\nresource "aws_subnet" "public" {\n  vpc_id            = aws_vpc.main.id\n  cidr_block        = "10.0.1.0/24"\n  availability_zone = data.aws_availability_zones.available.names[0]\n  tags = { Name = "public-subnet" }\n}\n\nresource "aws_security_group" "app" {\n  vpc_id = aws_vpc.main.id\n  ingress {\n    from_port   = 80\n    to_port     = 80\n    protocol    = "tcp"\n    cidr_blocks = ["0.0.0.0/0"]\n  }\n  tags = { Name = "app-sg" }\n}'
      },
      {
        title: 'Add EC2 Instance',
        description: 'Launch an EC2 instance in the VPC',
        configFile: 'main.tf',
        configContent: 'resource "aws_instance" "app" {\n  ami                    = data.aws_ami.ubuntu.id\n  instance_type          = "t3.medium"\n  subnet_id              = aws_subnet.public.id\n  vpc_security_group_ids = [aws_security_group.app.id]\n  tags = { Name = "app-server" }\n}'
      },
      {
        title: 'Define Variables and Outputs',
        description: 'Create reusable variables for flexibility',
        configFile: 'variables.tf',
        configContent: 'variable "aws_region" {\n  default = "us-east-1"\n}\n\nvariable "instance_type" {\n  default = "t3.medium"\n}\n\nvariable "environment" {\n  default = "development"\n}'
      },
      {
        title: 'Plan and Apply',
        description: 'Review and deploy infrastructure changes',
        commands: [
          'terraform plan -out=tfplan',
          'terraform apply tfplan',
          'terraform output -json',
          'terraform state list'
        ]
      }
    ],
    skillsGained: [
      'HCL syntax and Terraform configuration',
      'AWS resource management with IaC',
      'State file management',
      'Variable and output handling',
      'Module creation and reuse',
      'Infrastructure planning and deployment'
    ],
    resources: [
      { title: 'Terraform Documentation', url: 'https://www.terraform.io/docs' },
      { title: 'AWS Terraform Provider', url: 'https://registry.terraform.io/providers/hashicorp/aws' },
      { title: 'Terraform Best Practices', url: 'https://www.terraform.io/cloud-docs/guides/recommended-practices' }
    ],
    githubUrl: 'https://github.com/examples/terraform-aws-infrastructure'
  },
  {
    id: 'monitoring-stack',
    title: 'Set Up Monitoring Stack',
    description: 'Implement complete monitoring with Prometheus and Grafana',
    type: 'learning',
    difficulty: 'intermediate',
    duration: '3 hours',
    icon: '📊',
    tools: ['Prometheus', 'Grafana', 'Docker'],
    learningObjectives: [
      'Deploy Prometheus for metrics collection',
      'Configure scrape targets and jobs',
      'Create Grafana dashboards',
      'Set up alerts and notifications',
      'Monitor application and infrastructure metrics'
    ],
    prerequisites: [
      'Docker and Docker Compose installed',
      'Basic understanding of metrics and monitoring',
      'PromQL knowledge helpful but not required'
    ],
    steps: [
      {
        title: 'Create Docker Compose Stack',
        description: 'Set up Prometheus and Grafana containers',
        configFile: 'docker-compose.yml',
        configContent: 'version: "3.8"\nservices:\n  prometheus:\n    image: prom/prometheus:latest\n    ports:\n      - "9090:9090"\n    volumes:\n      - ./prometheus.yml:/etc/prometheus/prometheus.yml\n      - prometheus-data:/prometheus\n    command:\n      - "--config.file=/etc/prometheus/prometheus.yml"\n\n  grafana:\n    image: grafana/grafana:latest\n    ports:\n      - "3000:3000"\n    environment:\n      - GF_SECURITY_ADMIN_PASSWORD=admin\n    volumes:\n      - grafana-data:/var/lib/grafana\n\n  node-exporter:\n    image: prom/node-exporter:latest\n    ports:\n      - "9100:9100"\n\nvolumes:\n  prometheus-data:\n  grafana-data:'
      },
      {
        title: 'Configure Prometheus Scrape Jobs',
        description: 'Define targets for metric collection',
        configFile: 'prometheus.yml',
        configContent: 'global:\n  scrape_interval: 15s\n  evaluation_interval: 15s\n\nscrape_configs:\n  - job_name: "prometheus"\n    static_configs:\n      - targets: ["localhost:9090"]\n\n  - job_name: "node-exporter"\n    static_configs:\n      - targets: ["node-exporter:9100"]\n\n  - job_name: "docker"\n    static_configs:\n      - targets: ["docker-host:9323"]'
      },
      {
        title: 'Deploy and Access Services',
        description: 'Start services and verify connectivity',
        commands: [
          'docker-compose up -d',
          'docker-compose ps',
          'curl http://localhost:9090/api/v1/targets',
          'curl http://localhost:9100/metrics'
        ]
      },
      {
        title: 'Create Grafana Dashboards',
        description: 'Build custom monitoring dashboards',
        commands: [
          'Open http://localhost:3000',
          'Login with admin:admin',
          'Add Prometheus as data source',
          'Create dashboard with panels for CPU, Memory, Disk usage'
        ]
      },
      {
        title: 'Set Up Alerting Rules',
        description: 'Define alert rules for important metrics',
        configFile: 'alerts.yml',
        configContent: 'groups:\n  - name: basic_alerts\n    rules:\n      - alert: HighCPUUsage\n        expr: node_cpu_seconds_total > 0.8\n        for: 5m\n        annotations:\n          summary: "High CPU usage detected"\n\n      - alert: DiskSpaceLow\n        expr: node_filesystem_avail_bytes / node_filesystem_size_bytes < 0.1\n        for: 5m\n        annotations:\n          summary: "Low disk space warning"'
      }
    ],
    skillsGained: [
      'Prometheus configuration and management',
      'PromQL metric queries',
      'Grafana dashboard creation',
      'Alert rule definition',
      'Metrics-based monitoring strategies',
      'Performance baseline establishment'
    ],
    resources: [
      { title: 'Prometheus Documentation', url: 'https://prometheus.io/docs' },
      { title: 'Grafana Getting Started', url: 'https://grafana.com/docs/grafana/latest/getting-started/' },
      { title: 'PromQL Queries Guide', url: 'https://prometheus.io/docs/prometheus/latest/querying/basics/' }
    ],
    githubUrl: 'https://github.com/examples/monitoring-stack-docker'
  },
  {
    id: 'netflix-case-study',
    title: 'Netflix DevOps Architecture at Scale',
    description: 'Learn how Netflix manages infrastructure and deployments at massive scale',
    type: 'case-study',
    difficulty: 'advanced',
    duration: '4 hours (reading)',
    icon: '🏢',
    tools: ['Docker', 'Kubernetes', 'AWS'],
    learningObjectives: [
      'Understand microservices architecture patterns',
      'Learn chaos engineering and resilience testing',
      'Study continuous deployment practices',
      'Understand observability and monitoring at scale',
      'Learn infrastructure as code patterns'
    ],
    prerequisites: [
      'Intermediate DevOps knowledge',
      'Understanding of microservices',
      'Familiarity with Docker and Kubernetes'
    ],
    steps: [
      {
        title: 'Microservices Architecture Overview',
        description: 'Study how Netflix decomposed its monolith into microservices'
      },
      {
        title: 'Container Orchestration with Titus',
        description: 'Learn about Netflix Titus, their container orchestration platform'
      },
      {
        title: 'Chaos Engineering with Chaos Monkey',
        description: 'Understand Netflix approach to resilience testing'
      },
      {
        title: 'Observability and Monitoring',
        description: 'Learn about metrics, logging, and tracing at Netflix scale'
      },
      {
        title: 'Deployment Strategies',
        description: 'Understand canary deployments and traffic shifting'
      }
    ],
    skillsGained: [
      'Large-scale architecture design',
      'Chaos engineering principles',
      'Observability implementations',
      'Continuous deployment patterns',
      'High availability and fault tolerance'
    ],
    resources: [
      { title: 'Netflix Engineering Blog', url: 'https://netflixtechblog.com' },
      { title: 'Chaos Monkey on GitHub', url: 'https://github.com/Netflix/SimianArmy' },
      { title: 'Titus Container Service', url: 'https://netflix.github.io/titus' }
    ],
    githubUrl: 'https://github.com/Netflix/SimianArmy'
  },
  {
    id: 'complete-ci-cd',
    title: 'Complete DevOps CI/CD Pipeline',
    description: 'Build an end-to-end CI/CD pipeline with GitHub Actions, Docker, and Kubernetes',
    type: 'portfolio',
    difficulty: 'advanced',
    duration: '10 hours',
    icon: '⭐',
    tools: ['Git', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins'],
    learningObjectives: [
      'Design complete CI/CD pipelines',
      'Implement automated testing and quality checks',
      'Deploy applications to Kubernetes',
      'Manage environments and configurations',
      'Implement monitoring and logging',
      'Set up security scanning and compliance checks'
    ],
    prerequisites: [
      'Strong Docker and Kubernetes knowledge',
      'Terraform experience',
      'Git and GitHub workflows',
      'Linux command line proficiency'
    ],
    steps: [
      {
        title: 'Repository Setup with Branch Protection',
        description: 'Configure GitHub repository with security rules and branch protection'
      },
      {
        title: 'Build Stage - Compile and Test',
        description: 'Create build pipeline with testing and linting'
      },
      {
        title: 'Container Stage - Build and Push Docker Image',
        description: 'Build Docker images and push to registry'
      },
      {
        title: 'Deploy Stage - Kubernetes Deployment',
        description: 'Deploy to multiple Kubernetes environments'
      },
      {
        title: 'Integration Stage - Infrastructure Update',
        description: 'Update infrastructure with Terraform'
      },
      {
        title: 'Monitoring and Observability',
        description: 'Set up monitoring, logging, and alerting'
      },
      {
        title: 'Security and Compliance',
        description: 'Implement SAST, DAST, and dependency scanning'
      }
    ],
    skillsGained: [
      'End-to-end CI/CD pipeline design',
      'GitHub Actions or Jenkins automation',
      'Kubernetes deployment strategies',
      'Infrastructure as Code',
      'Security in DevOps',
      'Monitoring and logging',
      'Release management',
      'Documentation and communication'
    ],
    resources: [
      { title: 'GitHub Actions Documentation', url: 'https://docs.github.com/en/actions' },
      { title: 'Jenkins Pipeline Guide', url: 'https://jenkins.io/doc/book/pipeline/' },
      { title: 'Kubernetes Deployment Strategies', url: 'https://kubernetes.io/docs/concepts/workloads/controllers/deployment/' }
    ],
    githubUrl: 'https://github.com/examples/complete-cicd-pipeline'
  }
];
