export interface Tool {
  id: string;
  name: string;
  category: string;
  description: string;
  longDescription: string;
  advantages: string[];
  disadvantages: string[];
  documentationUrl: string;
  setupGuide: string;
  basicSetup: string;
  advancedSetup: string;
  commonCommands: { command: string; description: string }[];
  useCases: string[];
  labs: { title: string; description: string }[];
  bestPractices: string[];
  relatedTools: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  icon: string;
  version?: string;
  releaseDate?: string;
}

export const tools: Tool[] = [
  {
    id: 'git',
    name: 'Git',
    category: 'Version Control',
    description: 'Distributed version control system for tracking code changes',
    longDescription: 'Git is a free and open source distributed version control system designed to handle everything from small to very large projects with speed and efficiency. It enables multiple developers to work on the same codebase simultaneously without conflicts.',
    advantages: [
      'Distributed architecture enables offline work and local repositories',
      'Powerful branching and merging capabilities for feature development',
      'Fast performance even with large repositories and histories',
      'Wide industry adoption with massive community support',
      'Complete change history and ability to revert to any state',
      'Lightweight and compatible with all platforms'
    ],
    disadvantages: [
      'Steep learning curve for beginners with complex commands',
      'Large binary files are not handled efficiently',
      'Requires good understanding of branching strategies',
      'Can create confusing merge conflicts in large teams',
      'Performance issues with very large file counts'
    ],
    documentationUrl: 'https://git-scm.com/doc',
    setupGuide: 'sudo apt-get install git\ngit config --global user.name "Your Name"\ngit config --global user.email "you@example.com"',
    basicSetup: 'git init\ngit add .\ngit commit -m "Initial commit"\ngit remote add origin <url>\ngit push -u origin main',
    advancedSetup: 'git config --global alias.co checkout\ngit config --global alias.br branch\ngit config core.hooksPath .githooks\ngit config user.signingkey <GPG_KEY_ID>\ngit config commit.gpgSign true',
    commonCommands: [
      { command: 'git clone <url>', description: 'Clone a remote repository to your local machine' },
      { command: 'git branch -a', description: 'List all branches (local and remote)' },
      { command: 'git checkout -b <branch>', description: 'Create and switch to a new branch' },
      { command: 'git merge <branch>', description: 'Merge another branch into current branch' },
      { command: 'git rebase <branch>', description: 'Rebase current branch onto another branch' },
      { command: 'git log --oneline --graph', description: 'View commit history in graph format' },
      { command: 'git reset --hard <commit>', description: 'Reset to a specific commit discarding changes' },
      { command: 'git stash', description: 'Temporarily save uncommitted changes' }
    ],
    useCases: [
      'Source code version control and history tracking',
      'Collaborative development with multiple team members',
      'Feature branch development and release management',
      'Code review and pull request workflows',
      'Continuous integration and deployment pipelines',
      'Documentation and knowledge base management'
    ],
    labs: [
      { title: 'Create and Clone a Repository', description: 'Learn how to initialize a Git repository and clone existing ones from GitHub' },
      { title: 'Work with Branches and Merging', description: 'Master branch creation, switching, merging, and conflict resolution' },
      { title: 'Collaborate Using Pull Requests', description: 'Understand the pull request workflow and code review process' },
      { title: 'Advanced Git Workflows', description: 'Learn Git Flow, GitHub Flow, and trunk-based development strategies' }
    ],
    bestPractices: [
      'Write clear, descriptive commit messages in present tense',
      'Commit frequently with logical, atomic changes',
      'Use meaningful branch names following naming conventions',
      'Review and test code before merging to main branch',
      'Keep your repository clean by deleting merged branches',
      'Use .gitignore to exclude unnecessary files and secrets',
      'Sign commits with GPG for additional security',
      'Regularly pull changes from main to stay synchronized'
    ],
    relatedTools: ['GitHub', 'GitLab', 'Bitbucket', 'Jenkins'],
    difficulty: 'beginner',
    icon: '📦',
    version: '2.45.0',
    releaseDate: '2024'
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'Containerization',
    description: 'Container platform for packaging applications and dependencies',
    longDescription: 'Docker is a platform designed to help developers build, share, and run modern applications. We handle the tedious setup so you can focus on the code. Docker containers package your application and all its dependencies together.',
    advantages: [
      'Consistent environment across development and production',
      'Lightweight and fast compared to virtual machines',
      'Excellent for microservices architecture',
      'Extensive ecosystem with Docker Hub registry',
      'Easy to scale applications horizontally',
      'Built-in networking and volume management',
      'Version control for application infrastructure'
    ],
    disadvantages: [
      'Networking between containers can be complex',
      'Persistence and state management challenges',
      'Security considerations for container isolation',
      'Learning curve for Docker best practices',
      'Resource overhead for small applications',
      'Windows-specific limitations in some cases'
    ],
    documentationUrl: 'https://docs.docker.com',
    setupGuide: 'curl -fsSL https://get.docker.com -o get-docker.sh\nsudo sh get-docker.sh\nsudo usermod -aG docker $USER',
    basicSetup: 'docker pull ubuntu\ndocker run -it ubuntu /bin/bash\ndocker ps -a\ndocker stop <container_id>',
    advancedSetup: 'docker build -t myimage:latest .\ndocker run -d -p 8080:8080 --name myapp myimage:latest\ndocker exec -it myapp /bin/bash\ndocker network create mynetwork',
    commonCommands: [
      { command: 'docker pull <image>', description: 'Download an image from Docker Hub registry' },
      { command: 'docker run <image>', description: 'Create and run a new container from an image' },
      { command: 'docker ps', description: 'List all running containers' },
      { command: 'docker build -t <tag> .', description: 'Build an image from a Dockerfile' },
      { command: 'docker exec -it <container> <command>', description: 'Execute a command inside a running container' },
      { command: 'docker logs <container>', description: 'View container output logs' },
      { command: 'docker stop <container>', description: 'Stop a running container gracefully' },
      { command: 'docker compose up', description: 'Start all services defined in docker-compose.yml' }
    ],
    useCases: [
      'Local development environment setup for teams',
      'Microservices architecture deployment',
      'Continuous integration and deployment pipelines',
      'Development to production parity',
      'Easy environment reproduction for debugging',
      'Rapid application scaling and load balancing',
      'Multi-language application development'
    ],
    labs: [
      { title: 'Create and Run Your First Container', description: 'Pull an image and run a basic container with interactive shell' },
      { title: 'Build a Docker Image', description: 'Create a Dockerfile and build a custom image for a simple application' },
      { title: 'Work with Docker Compose', description: 'Define and run multi-container applications with docker-compose.yml' },
      { title: 'Docker Networking and Volumes', description: 'Learn container communication and persistent data management' }
    ],
    bestPractices: [
      'Use specific image tags instead of latest',
      'Keep images small by using minimal base images like Alpine',
      'Run containers as non-root users for security',
      'Use .dockerignore to exclude unnecessary files',
      'Organize Dockerfile instructions efficiently',
      'Use Docker Compose for local development workflows',
      'Enable container health checks in production',
      'Monitor container resource usage and limits'
    ],
    relatedTools: ['Kubernetes', 'Docker Compose', 'Docker Swarm', 'Jenkins'],
    difficulty: 'beginner',
    icon: '🐳',
    version: '25.0.0',
    releaseDate: '2024'
  },
  {
    id: 'kubernetes',
    name: 'Kubernetes',
    category: 'Orchestration',
    description: 'Container orchestration platform for managing containerized applications',
    longDescription: 'Kubernetes is an open-source system for automating deployment, scaling, and management of containerized applications across clusters of machines. It handles the complexity of running distributed systems.',
    advantages: [
      'Automated deployment, scaling, and rollback of applications',
      'Self-healing capabilities with automatic restart and replacement',
      'Load balancing and traffic distribution',
      'Declarative configuration management for infrastructure',
      'Cloud-agnostic deployment across providers',
      'Service discovery and DNS management',
      'Storage orchestration and persistent volumes',
      'Resource management and optimization'
    ],
    disadvantages: [
      'Steep learning curve even for experienced DevOps',
      'Complex configuration and setup requirements',
      'Significant operational overhead and monitoring needs',
      'Resource intensive for small applications',
      'Network and storage setup complexity',
      'Requires understanding of distributed systems concepts'
    ],
    documentationUrl: 'https://kubernetes.io/docs',
    setupGuide: 'curl -LO https://dl.k8s.io/release/$(curl -L -s https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl\nsudo install -o root -g root -m 0755 kubectl /usr/local/bin/kubectl',
    basicSetup: 'minikube start\nkubectl cluster-info\nkubectl get nodes\nkubectl apply -f deployment.yaml',
    advancedSetup: 'kubeadm init --pod-network-cidr=10.244.0.0/16\nkubectl apply -f https://raw.githubusercontent.com/coreos/flannel/master/Documentation/kube-flannel.yml\nkubectl taint nodes --all node-role.kubernetes.io/master-',
    commonCommands: [
      { command: 'kubectl cluster-info', description: 'Display cluster information and master node address' },
      { command: 'kubectl get pods -n default', description: 'List all pods in a namespace' },
      { command: 'kubectl apply -f deployment.yaml', description: 'Create or update resources from a YAML file' },
      { command: 'kubectl logs <pod_name>', description: 'View container logs for a specific pod' },
      { command: 'kubectl exec -it <pod> -- /bin/bash', description: 'Execute a command inside a pod' },
      { command: 'kubectl port-forward <pod> 8080:8080', description: 'Forward local port to a pod port' },
      { command: 'kubectl scale deployment <name> --replicas=3', description: 'Scale a deployment to specified replicas' },
      { command: 'kubectl rollout undo deployment/<name>', description: 'Rollback to previous deployment version' }
    ],
    useCases: [
      'Production container orchestration at scale',
      'Microservices deployment and management',
      'Auto-scaling applications based on demand',
      'Multi-cloud and hybrid cloud deployments',
      'Complex stateful and stateless applications',
      'Service mesh implementation and management',
      'GitOps continuous deployment workflows',
      'High availability and disaster recovery'
    ],
    labs: [
      { title: 'Deploy Your First Pod', description: 'Create and run a basic pod using kubectl and understand pod lifecycle' },
      { title: 'Manage Services and Ingress', description: 'Create services for pod communication and configure ingress for external access' },
      { title: 'Work with Deployments and Scaling', description: 'Create deployments, manage replicas, and perform rolling updates' },
      { title: 'Advanced Networking and Storage', description: 'Configure persistent volumes, storage classes, and network policies' }
    ],
    bestPractices: [
      'Use namespaces to organize and isolate resources',
      'Implement resource requests and limits for containers',
      'Use labels and selectors for resource organization',
      'Configure health checks with liveness and readiness probes',
      'Implement pod disruption budgets for high availability',
      'Use ConfigMaps and Secrets for configuration management',
      'Enable network policies for security isolation',
      'Monitor cluster and application metrics continuously'
    ],
    relatedTools: ['Docker', 'Helm', 'Prometheus', 'Grafana'],
    difficulty: 'advanced',
    icon: '☸️',
    version: '1.29.0',
    releaseDate: '2024'
  },
  {
    id: 'terraform',
    name: 'Terraform',
    category: 'Infrastructure as Code',
    description: 'Infrastructure as Code tool for managing cloud resources',
    longDescription: 'Terraform is an open-source infrastructure as code software tool that provides a consistent CLI workflow to manage hundreds of cloud services. Define your infrastructure with configuration files and version control it like code.',
    advantages: [
      'Multi-cloud support (AWS, Azure, GCP, and more)',
      'Version control and tracking for infrastructure changes',
      'Reusable modules and configurations across projects',
      'Clear state management with automatic tracking',
      'Immutable infrastructure approach',
      'Plan before apply for safe changes',
      'Community modules and providers ecosystem',
      'Easy disaster recovery and environment replication'
    ],
    disadvantages: [
      'Learning curve for HCL syntax',
      'State file management and locking complexity',
      'Limited support for some cloud services',
      'Requires careful planning for large-scale changes',
      'State file security considerations',
      'Debugging can be challenging with complex modules'
    ],
    documentationUrl: 'https://www.terraform.io/docs',
    setupGuide: 'wget https://releases.hashicorp.com/terraform/1.0.0/terraform_1.0.0_linux_amd64.zip\nunzip terraform_1.0.0_linux_amd64.zip\nsudo mv terraform /usr/local/bin/',
    basicSetup: 'terraform init\nterraform plan\nterraform apply\nterraform destroy',
    advancedSetup: 'terraform workspace new prod\nterraform workspace select prod\nterraform remote config -backend=s3\nterraform import aws_instance.example i-1234567890abcdef0',
    commonCommands: [
      { command: 'terraform init', description: 'Initialize a Terraform working directory' },
      { command: 'terraform plan -out=plan.tfplan', description: 'Create an execution plan showing what will change' },
      { command: 'terraform apply plan.tfplan', description: 'Apply the changes required to reach desired state' },
      { command: 'terraform destroy', description: 'Destroy all managed infrastructure' },
      { command: 'terraform validate', description: 'Validate the syntax of Terraform files' },
      { command: 'terraform fmt', description: 'Format Terraform code to canonical style' },
      { command: 'terraform state list', description: 'List all resources tracked in state' },
      { command: 'terraform output', description: 'Display output values from the configuration' }
    ],
    useCases: [
      'Infrastructure provisioning and management',
      'Multi-cloud deployments with consistent code',
      'Development environment automation',
      'Disaster recovery and infrastructure replication',
      'Infrastructure scaling and updates',
      'GitOps based infrastructure management',
      'Infrastructure testing and validation',
      'Cost optimization and resource auditing'
    ],
    labs: [
      { title: 'Create Your First Terraform Configuration', description: 'Write and deploy basic infrastructure using HCL configuration' },
      { title: 'Manage AWS Resources with Terraform', description: 'Create EC2 instances, VPC, subnets, and security groups' },
      { title: 'Work with Modules and Variables', description: 'Create reusable modules and manage configuration with variables' },
      { title: 'State Management and Remote Backends', description: 'Configure remote state storage and team collaboration' }
    ],
    bestPractices: [
      'Store state files remotely with proper locking',
      'Use variables and locals to reduce code duplication',
      'Organize code with modules for reusability',
      'Use meaningful names for resources and variables',
      'Always run plan before apply to review changes',
      'Store sensitive data in secure backends',
      'Version lock providers and modules',
      'Implement code review process for infrastructure changes'
    ],
    relatedTools: ['AWS', 'Ansible', 'GitLab', 'Jenkins'],
    difficulty: 'intermediate',
    icon: '🏗️',
    version: '1.7.0',
    releaseDate: '2024'
  },
  {
    id: 'jenkins',
    name: 'Jenkins',
    category: 'CI/CD',
    description: 'Open-source automation server for continuous integration and delivery',
    longDescription: 'Jenkins is a free and open source automation server that helps automate parts of software development related to building, testing, and deploying. It supports distributed builds across multiple machines.',
    advantages: [
      'Extensive plugin ecosystem (1800+ plugins)',
      'Flexible pipeline configuration with code-as-config',
      'Distributed build capabilities for parallel execution',
      'Strong community support and documentation',
      'Master-slave architecture for scalability',
      'Easy integration with popular tools',
      'Webhook support for automated triggers',
      'Comprehensive reporting and visualization'
    ],
    disadvantages: [
      'Complex setup and configuration',
      'Resource intensive for large-scale deployments',
      'Declarative pipeline can be verbose',
      'Security requires careful management',
      'UI can feel dated compared to modern tools',
      'Java dependency and maintenance required'
    ],
    documentationUrl: 'https://www.jenkins.io/doc',
    setupGuide: 'docker run -d --name jenkins -p 8080:8080 -p 50000:50000 jenkins/jenkins:latest\ndocker exec jenkins cat /var/jenkins_home/secrets/initialAdminPassword',
    basicSetup: 'curl -fsSL https://pkg.jenkins.io/debian-stable/jenkins.io-2023.key | sudo tee /usr/share/keyrings/jenkins-keyring.asc\nsudo apt-get update\nsudo apt-get install jenkins',
    advancedSetup: 'docker run -d -p 8080:8080 -v jenkins_home:/var/jenkins_home -v /var/run/docker.sock:/var/run/docker.sock jenkins/jenkins:latest\njava -jar jenkins-cli.jar -s http://localhost:8080 groovy = < script.groovy',
    commonCommands: [
      { command: 'systemctl start jenkins', description: 'Start the Jenkins service' },
      { command: 'systemctl stop jenkins', description: 'Stop the Jenkins service' },
      { command: 'tail -f /var/log/jenkins/jenkins.log', description: 'View Jenkins logs in real-time' },
      { command: 'jenkins-cli -s <url> get-job <job_name>', description: 'Get job configuration via CLI' },
      { command: 'jenkins-cli -s <url> build <job_name>', description: 'Trigger a job build remotely' },
      { command: 'jenkins-cli -s <url> list-jobs', description: 'List all jobs on Jenkins server' },
      { command: 'curl -X POST http://localhost:8080/job/test/build', description: 'Trigger build via REST API' },
      { command: 'Jenkins.instance.pluginManager.plugins.each{println it}', description: 'List installed plugins via Groovy' }
    ],
    useCases: [
      'Continuous integration and code quality checks',
      'Automated testing and code coverage analysis',
      'Continuous deployment pipelines',
      'Build automation and artifact management',
      'Scheduled jobs and cron-like tasks',
      'Infrastructure provisioning and configuration',
      'Release management and version control',
      'Multi-branch pipeline for feature branches'
    ],
    labs: [
      { title: 'Set Up a Basic Jenkins Job', description: 'Create a freestyle job with SCM integration and build triggers' },
      { title: 'Create a Continuous Integration Pipeline', description: 'Build a declarative pipeline with multiple stages and parallel execution' },
      { title: 'Integrate with Version Control', description: 'Configure webhook-triggered builds from Git repositories' },
      { title: 'Advanced Pipeline with Deployment', description: 'Create multi-environment pipelines with approval gates and deployments' }
    ],
    bestPractices: [
      'Use declarative pipeline syntax for better readability',
      'Implement proper security with role-based access control',
      'Store credentials securely using Jenkins credential store',
      'Keep Jenkins and plugins regularly updated',
      'Monitor Jenkins health and disk usage',
      'Archive build artifacts and test reports',
      'Use agent labels for build distribution',
      'Implement distributed builds for high load scenarios'
    ],
    relatedTools: ['Git', 'Docker', 'Kubernetes', 'GitLab'],
    difficulty: 'intermediate',
    icon: '🔨',
    version: '2.426.0',
    releaseDate: '2024'
  },
  {
    id: 'aws',
    name: 'Amazon Web Services',
    category: 'Cloud Platform',
    description: 'Comprehensive cloud services platform for computing, storage, and networking',
    longDescription: 'Amazon Web Services offers reliable, scalable, and inexpensive cloud computing services. Pay only for what you use with no upfront costs. Access 200+ cloud services globally.',
    advantages: [
      'Most comprehensive cloud services (200+)',
      'Global infrastructure with 33+ regions',
      'Mature security and compliance standards',
      'Extensive documentation and community',
      'Enterprise-grade reliability and uptime',
      'Advanced networking and content delivery',
      'Excellent scaling capabilities',
      'Rich ecosystem of third-party integrations'
    ],
    disadvantages: [
      'Complex and confusing pricing model',
      'Large learning curve for different services',
      'Vendor lock-in concerns',
      'Requires strong security practices',
      'High costs without proper resource management',
      'Too many service options can be overwhelming'
    ],
    documentationUrl: 'https://docs.aws.amazon.com',
    setupGuide: 'pip install awscli\naws configure\nenter your AWS Access Key ID and Secret Access Key',
    basicSetup: 'aws ec2 describe-instances\naws s3 ls\naws s3 cp myfile.txt s3://mybucket/',
    advancedSetup: 'aws cloudformation create-stack --stack-name mystack --template-body file://template.yaml\naws iam create-user --user-name devops\naws ec2 run-instances --image-id ami-12345 --count 1 --instance-type t2.micro',
    commonCommands: [
      { command: 'aws ec2 describe-instances', description: 'List all EC2 instances in a region' },
      { command: 'aws ec2 run-instances --image-id ami-123 --instance-type t2.micro', description: 'Launch a new EC2 instance' },
      { command: 'aws s3 ls', description: 'List all S3 buckets' },
      { command: 'aws s3 cp file.txt s3://bucket/path/', description: 'Copy file to S3 bucket' },
      { command: 'aws rds describe-db-instances', description: 'List all RDS database instances' },
      { command: 'aws cloudformation describe-stacks', description: 'List all CloudFormation stacks' },
      { command: 'aws iam list-users', description: 'List all IAM users' },
      { command: 'aws logs describe-log-groups', description: 'List all CloudWatch log groups' }
    ],
    useCases: [
      'Web application hosting and scalability',
      'Machine learning and AI model training',
      'Data analytics and big data processing',
      'Mobile app backends and APIs',
      'Disaster recovery and business continuity',
      'IoT device management and connectivity',
      'Content delivery and media streaming',
      'Enterprise application deployment'
    ],
    labs: [
      { title: 'Launch an EC2 Instance', description: 'Create and configure a virtual machine on AWS with security groups' },
      { title: 'Work with S3 Buckets', description: 'Create storage buckets, manage objects, and configure access policies' },
      { title: 'Set Up RDS Databases', description: 'Launch a managed database instance with backups and monitoring' },
      { title: 'Infrastructure as Code with CloudFormation', description: 'Create complete infrastructure stacks using templates' }
    ],
    bestPractices: [
      'Use IAM roles instead of access keys for EC2 instances',
      'Enable MFA for root account access',
      'Set up CloudTrail for audit logging',
      'Use VPC security groups to restrict access',
      'Enable encryption for data at rest and in transit',
      'Monitor costs with AWS Cost Explorer',
      'Implement auto-scaling for high availability',
      'Use CloudFront for content distribution'
    ],
    relatedTools: ['Terraform', 'Docker', 'Jenkins', 'Prometheus'],
    difficulty: 'intermediate',
    icon: '☁️',
    version: 'Latest',
    releaseDate: '2024'
  },
  {
    id: 'prometheus',
    name: 'Prometheus',
    category: 'Monitoring',
    description: 'Open-source monitoring and alerting platform',
    longDescription: 'Prometheus is an open-source monitoring system and time series database designed for reliability and efficiency at scale. It scrapes metrics from targets at specified intervals.',
    advantages: [
      'Pull-based metric collection model',
      'Built-in alerting capabilities with Alertmanager',
      'Time-series database optimized for metrics',
      'Excellent for cloud-native applications',
      'Service discovery for automatic target detection',
      'Powerful query language (PromQL)',
      'Multi-dimensional data model',
      'No external dependencies for basic setup'
    ],
    disadvantages: [
      'Limited long-term storage capabilities',
      'Steeper learning curve than some alternatives',
      'Requires careful configuration for scaling',
      'Data retention and disk space considerations',
      'Single-server not designed for clustering',
      'Pull-based model needs network access'
    ],
    documentationUrl: 'https://prometheus.io/docs',
    setupGuide: 'wget https://github.com/prometheus/prometheus/releases/download/v2.30.3/prometheus-2.30.3.linux-amd64.tar.gz\ntar xvfz prometheus-2.30.3.linux-amd64.tar.gz\ncd prometheus-2.30.3.linux-amd64',
    basicSetup: './prometheus --config.file=prometheus.yml\ncurl http://localhost:9090\nadd scrape_configs to prometheus.yml',
    advancedSetup: 'docker run -d --name prometheus -p 9090:9090 -v $(pwd)/prometheus.yml:/etc/prometheus/prometheus.yml prom/prometheus\ndocker run -d --name alertmanager -p 9093:9093 prom/alertmanager\ncurl -X POST http://localhost:9090/-/reload',
    commonCommands: [
      { command: 'curl http://localhost:9090/api/v1/targets', description: 'List all scrape targets and their status' },
      { command: 'curl http://localhost:9090/api/v1/query?query=up', description: 'Execute instant PromQL query via API' },
      { command: 'curl http://localhost:9090/metrics', description: 'Get Prometheus self-monitoring metrics' },
      { command: 'curl -X POST http://localhost:9090/-/reload', description: 'Reload configuration without restarting' },
      { command: 'promtool check config prometheus.yml', description: 'Validate Prometheus configuration file' },
      { command: 'promtool query instant <query>', description: 'Run instant query from command line' },
      { command: 'amtool alert', description: 'View active alerts via Alertmanager CLI' },
      { command: 'curl http://localhost:9100/metrics', description: 'Scrape metrics from Node Exporter' }
    ],
    useCases: [
      'Infrastructure and application monitoring',
      'Performance metrics collection and storage',
      'Alert rule definition and notification',
      'Kubernetes cluster monitoring',
      'Custom application metric tracking',
      'SLO and SLI tracking',
      'Capacity planning and trend analysis',
      'Incident response and root cause analysis'
    ],
    labs: [
      { title: 'Set Up Prometheus Monitoring', description: 'Install Prometheus and configure it to scrape local application metrics' },
      { title: 'Create Custom Alerts', description: 'Write alert rules and integrate with Alertmanager for notifications' },
      { title: 'Query Metrics with PromQL', description: 'Learn PromQL syntax and execute complex metric queries' },
      { title: 'Monitor Kubernetes Cluster', description: 'Deploy Prometheus in Kubernetes and monitor cluster metrics' }
    ],
    bestPractices: [
      'Use service discovery for dynamic target detection',
      'Set appropriate scrape intervals (15-30s typical)',
      'Use recording rules for frequently used queries',
      'Implement retention policies based on disk space',
      'Use Alertmanager for intelligent alert routing',
      'Create meaningful alert rules with clear thresholds',
      'Monitor Prometheus itself (meta-monitoring)',
      'Use remote storage for long-term data retention'
    ],
    relatedTools: ['Grafana', 'Alertmanager', 'Kubernetes', 'Node Exporter'],
    difficulty: 'intermediate',
    icon: '📊',
    version: '2.52.0',
    releaseDate: '2024'
  },
  {
    id: 'grafana',
    name: 'Grafana',
    category: 'Visualization',
    description: 'Data visualization and monitoring platform',
    longDescription: 'Grafana is an open-source platform for monitoring and observability that helps you visualize metrics from your systems and applications. Create beautiful dashboards and share them across teams.',
    advantages: [
      'Beautiful and intuitive dashboard creation',
      'Multi-source data support (Prometheus, Grafana Loki, etc)',
      'Flexible alerting options with multiple channels',
      'Active community with extensive plugins',
      'Built-in authentication and authorization',
      'Templating and dashboard variable support',
      'Panel type variety for different visualizations',
      'User-friendly UI for non-technical users'
    ],
    disadvantages: [
      'Configuration can be complex for advanced features',
      'Performance issues with very large datasets',
      'Learning curve for advanced features',
      'Requires proper data source setup',
      'Alert rules need careful threshold setting',
      'Memory usage can grow with many dashboards'
    ],
    documentationUrl: 'https://grafana.com/docs',
    setupGuide: 'docker run -d -p 3000:3000 --name=grafana grafana/grafana\naccess http://localhost:3000 with admin/admin',
    basicSetup: 'docker run -d -e GF_SECURITY_ADMIN_PASSWORD=admin123 -p 3000:3000 grafana/grafana\nConnect Prometheus as data source\nCreate simple time series panel',
    advancedSetup: 'helm install grafana grafana/grafana -n monitoring\nkubectl port-forward svc/grafana 3000:80 -n monitoring\nSet up provisioning with dashboards and data sources',
    commonCommands: [
      { command: 'curl -X GET http://localhost:3000/api/datasources', description: 'List all configured data sources' },
      { command: 'curl -X POST http://localhost:3000/api/datasources -d @datasource.json', description: 'Add a new data source via API' },
      { command: 'curl http://localhost:3000/api/dashboards/uid/abc123', description: 'Get dashboard metadata and structure' },
      { command: 'curl -X POST http://localhost:3000/api/alerts', description: 'Create alert rule via API' },
      { command: 'curl http://localhost:3000/api/users', description: 'List all users in Grafana' },
      { command: 'curl http://localhost:3000/api/org', description: 'Get current organization information' },
      { command: 'curl -X GET http://localhost:3000/api/plugins', description: 'List installed plugins' },
      { command: 'docker exec grafana grafana-cli plugins install grafana-piechart-panel', description: 'Install plugin via CLI' }
    ],
    useCases: [
      'Real-time infrastructure monitoring dashboards',
      'Application performance monitoring visualization',
      'Business metrics and KPI tracking',
      'Log aggregation and analysis',
      'Cost and capacity planning analytics',
      'Multi-tenant monitoring for managed services',
      'Incident response and postmortem dashboards',
      'Executive reporting and SLA tracking'
    ],
    labs: [
      { title: 'Create Your First Dashboard', description: 'Build a dashboard with multiple panels from different data sources' },
      { title: 'Connect Data Sources', description: 'Configure Prometheus, Grafana Loki, and custom APIs as data sources' },
      { title: 'Set Up Alerts and Notifications', description: 'Create alert rules and configure notification channels (email, Slack, etc)' },
      { title: 'Advanced Dashboard Features', description: 'Use templating, variables, and dashboard linking for dynamic dashboards' }
    ],
    bestPractices: [
      'Organize dashboards by team or component',
      'Use consistent naming conventions for metrics',
      'Create reusable templates and variables',
      'Set meaningful alert thresholds with proper margins',
      'Implement dashboard versioning and documentation',
      'Use datasource permissions for access control',
      'Optimize dashboard loading with appropriate refresh rates',
      'Create runbooks linked to alert dashboards'
    ],
    relatedTools: ['Prometheus', 'Grafana Loki', 'Elasticsearch', 'InfluxDB'],
    difficulty: 'beginner',
    icon: '📈',
    version: '10.4.0',
    releaseDate: '2024'
  },
  {
    id: 'ansible',
    name: 'Ansible',
    category: 'Configuration Management',
    description: 'Simple automation language for IT orchestration',
    longDescription: 'Ansible is a simple, agentless automation platform that can help you with configuration management, application deployment, and task automation. Use human-readable YAML playbooks.',
    advantages: [
      'Simple YAML syntax, low learning curve',
      'Agentless architecture, only needs SSH',
      'Great for infrastructure automation and orchestration',
      'Idempotent operations for safe re-runs',
      'Large ecosystem of community roles',
      'No additional software needed on targets',
      'Easy debugging with verbose output',
      'Push-based model for clear control flow'
    ],
    disadvantages: [
      'Performance slower than some alternatives',
      'Limited orchestration capabilities compared to Terraform',
      'Requires careful playbook design for larger projects',
      'Variable precedence and scope can be confusing',
      'Limited native error handling mechanisms',
      'Scaling to thousands of servers challenging'
    ],
    documentationUrl: 'https://docs.ansible.com',
    setupGuide: 'pip install ansible\nansible-playbook --version\necho "[hosts]\nlocalhost" > hosts',
    basicSetup: 'echo "localhost ansible_connection=local" > hosts\nansible-playbook -i hosts playbook.yml\nansible all -i hosts -m ping',
    advancedSetup: 'ansible-vault create secrets.yml\nansible-playbook playbook.yml --vault-password-file ~/.vault_pass\nansible-inventory -i hosts --list\nansible-pull -U <repo_url> -d /tmp/ansible',
    commonCommands: [
      { command: 'ansible-playbook -i hosts playbook.yml', description: 'Run a playbook against hosts defined in inventory' },
      { command: 'ansible all -i hosts -m command -a "uptime"', description: 'Run ad-hoc command on all hosts' },
      { command: 'ansible-inventory -i hosts --list --yaml', description: 'View inventory in YAML format' },
      { command: 'ansible-playbook playbook.yml --tags deploy', description: 'Run only tasks with specific tags' },
      { command: 'ansible-playbook playbook.yml --check', description: 'Dry-run to preview changes without applying' },
      { command: 'ansible-vault encrypt secrets.yml', description: 'Encrypt sensitive data in files' },
      { command: 'ansible-galaxy install -r requirements.yml', description: 'Install roles from Ansible Galaxy' },
      { command: 'ansible-playbook playbook.yml -vvv', description: 'Run with maximum verbosity for debugging' }
    ],
    useCases: [
      'Configuration management across multiple servers',
      'Application deployment and updates',
      'Infrastructure provisioning and orchestration',
      'Network device configuration',
      'System patching and security hardening',
      'Cloud infrastructure setup (AWS, Azure, GCP)',
      'Database migration and management',
      'Disaster recovery and failover automation'
    ],
    labs: [
      { title: 'Write Your First Ansible Playbook', description: 'Create a simple playbook with multiple tasks for system configuration' },
      { title: 'Configure Multiple Servers', description: 'Use inventory groups and variables to manage configurations across servers' },
      { title: 'Deploy Applications with Ansible', description: 'Deploy applications with Ansible roles and templating' },
      { title: 'Advanced Playbook Features', description: 'Master handlers, blocks, error handling, and conditional execution' }
    ],
    bestPractices: [
      'Use roles for code organization and reusability',
      'Organize playbooks in clear directory structure',
      'Use variables and group_vars for configuration',
      'Implement proper error handling with blocks',
      'Version control all playbooks and roles',
      'Test playbooks in development before production',
      'Use vault for sensitive data encryption',
      'Implement idempotent tasks for safe re-runs'
    ],
    relatedTools: ['Terraform', 'Docker', 'Kubernetes', 'Jenkins'],
    difficulty: 'intermediate',
    icon: '🤖',
    version: '2.16.0',
    releaseDate: '2024'
  },
  {
    id: 'gitlab',
    name: 'GitLab',
    category: 'DevOps Platform',
    description: 'Complete DevOps platform with CI/CD, SCM, and more',
    longDescription: 'GitLab is a complete DevOps platform, delivered as a single application that brings together all the tools needed to successfully manage, plan, create, verify, package, release, configure, monitor, and secure software.',
    advantages: [
      'Complete DevOps platform in one application',
      'Integrated CI/CD pipeline with runners',
      'Excellent security scanning and SAST/DAST',
      'Free tier with generous limits',
      'Built-in container registry',
      'Comprehensive wiki and documentation features',
      'Advanced permission and access control',
      'Import functionality from GitHub and Bitbucket'
    ],
    disadvantages: [
      'Can be resource-intensive to self-host',
      'UI can feel overwhelming with many features',
      'Requires significant configuration for optimization',
      'Community smaller than GitHub',
      'Learning curve for advanced features',
      'Upgrade process can be complex'
    ],
    documentationUrl: 'https://docs.gitlab.com',
    setupGuide: 'curl https://packages.gitlab.com/install/repositories/gitlab/gitlab-ee/script.deb.sh | sudo bash\nsudo apt-get install gitlab-ee',
    basicSetup: 'docker run -d --name gitlab -p 80:80 -p 443:443 gitlab/gitlab-ee:latest\ngitlab-rails console\nProject.create(name: "myproject")',
    advancedSetup: 'docker-compose up -d\ngitlab-runner register\ngitlab-runner start\ngitlab-ctl reconfigure',
    commonCommands: [
      { command: 'gitlab-ctl status', description: 'Check status of GitLab services' },
      { command: 'gitlab-ctl reconfigure', description: 'Reconfigure GitLab after configuration changes' },
      { command: 'gitlab-ctl tail', description: 'Tail all service logs in real-time' },
      { command: 'gitlab-runner register', description: 'Register a new CI runner' },
      { command: 'gitlab-runner start', description: 'Start the GitLab runner service' },
      { command: 'curl --header "PRIVATE-TOKEN: token" http://localhost/api/v4/projects', description: 'List projects via API' },
      { command: 'git clone https://gitlab.com/user/project.git', description: 'Clone repository from GitLab' },
      { command: 'git push -u origin feature-branch', description: 'Push branch to create merge request' }
    ],
    useCases: [
      'Complete software development lifecycle management',
      'Continuous integration and deployment pipelines',
      'Code review and collaborative development',
      'Security scanning and vulnerability management',
      'Release management and artifact repository',
      'Infrastructure as Code execution via CI/CD',
      'Agile project planning and issue tracking',
      'On-premises DevOps platform for regulated industries'
    ],
    labs: [
      { title: 'Set Up a GitLab Project', description: 'Create a project, configure repository settings, and set up team access' },
      { title: 'Create a CI/CD Pipeline', description: 'Write .gitlab-ci.yml and configure runners for automated builds and tests' },
      { title: 'Implement Security Scanning', description: 'Enable SAST, DAST, and dependency scanning in CI pipeline' },
      { title: 'Merge Requests and Code Review', description: 'Use merge requests with reviews, approvals, and automated checks' }
    ],
    bestPractices: [
      'Set up protected branches for main development',
      'Require code review and approvals for merges',
      'Implement merge request templates for consistency',
      'Use CI/CD pipelines for automated testing and deployment',
      'Configure security scanning in pipeline',
      'Set up backup strategy for self-hosted GitLab',
      'Use Docker and Kubernetes runners for scalability',
      'Monitor GitLab performance and resource usage'
    ],
    relatedTools: ['Git', 'Docker', 'Kubernetes', 'Jenkins'],
    difficulty: 'intermediate',
    icon: '🦊',
    version: '16.7.0',
    releaseDate: '2024'
  },
  {
    id: 'helm',
    name: 'Helm',
    category: 'Package Manager',
    description: 'Package manager for Kubernetes applications',
    longDescription: 'Helm helps you define, install, and upgrade even the most complex Kubernetes applications with ease. Charts are easy to create, version, share, and publish. Think of it as apt/yum for Kubernetes.',
    advantages: [
      'Simplifies Kubernetes deployments significantly',
      'Package reusability with charts and templates',
      'Excellent for templating with variables',
      'Large ecosystem of pre-built charts (Helm Hub)',
      'Version control and release management',
      'Rollback capabilities for failed deployments',
      'Dependency management between charts',
      'Environment-specific configurations with values'
    ],
    disadvantages: [
      'Additional layer of complexity on top of Kubernetes',
      'Requires Kubernetes knowledge and understanding',
      'Chart quality and maintenance varies',
      'Version management can be complex',
      'Security considerations with chart validation',
      'Learning curve for creating custom charts'
    ],
    documentationUrl: 'https://helm.sh/docs',
    setupGuide: 'curl https://raw.githubusercontent.com/helm/helm/main/scripts/get-helm-3 | bash\nhelm version',
    basicSetup: 'helm repo add bitnami https://charts.bitnami.com/bitnami\nhelm repo update\nhelm search repo nginx\nhelm install myapp bitnami/nginx',
    advancedSetup: 'helm create mychart\nhelm template mychart --values prod-values.yaml\nhelm lint mychart\nhelm package mychart\nhelm chart push mychart-1.0.0.tgz oci://registry.example.com',
    commonCommands: [
      { command: 'helm repo add <name> <url>', description: 'Add a Helm chart repository' },
      { command: 'helm search repo <keyword>', description: 'Search for charts in added repositories' },
      { command: 'helm install <name> <chart>', description: 'Install a chart and create a release' },
      { command: 'helm upgrade <name> <chart>', description: 'Upgrade an existing release' },
      { command: 'helm rollback <name>', description: 'Rollback release to previous version' },
      { command: 'helm list', description: 'List all releases in current namespace' },
      { command: 'helm uninstall <name>', description: 'Uninstall a release and delete resources' },
      { command: 'helm get values <release_name>', description: 'Get all values used in deployed release' }
    ],
    useCases: [
      'Easy Kubernetes application deployment',
      'Package management and version control',
      'Multi-environment deployments with different configs',
      'Complex application stacks with multiple services',
      'Shared application templates across teams',
      'GitOps-based application management',
      'Microservices management and deployment',
      'Third-party application integration'
    ],
    labs: [
      { title: 'Deploy Your First Helm Chart', description: 'Install a pre-built chart from Helm Hub and verify deployment' },
      { title: 'Create a Custom Helm Chart', description: 'Build a Helm chart for your application with templates and values' },
      { title: 'Manage Application Upgrades', description: 'Upgrade releases and perform rollbacks on version conflicts' },
      { title: 'Advanced Chart Development', description: 'Create complex charts with hooks, dependencies, and conditional logic' }
    ],
    bestPractices: [
      'Use specific chart versions in production',
      'Validate charts with helm lint before deploying',
      'Organize values files by environment',
      'Use semantic versioning for chart versions',
      'Test charts in development before production',
      'Implement hooks for deployment lifecycle',
      'Document chart usage and customization options',
      'Keep charts in version control'
    ],
    relatedTools: ['Kubernetes', 'Docker', 'GitLab', 'Prometheus'],
    difficulty: 'advanced',
    icon: '⛵',
    version: '3.14.0',
    releaseDate: '2024'
  },
  {
    id: 'nginx',
    name: 'NGINX',
    category: 'Web Server',
    description: 'High-performance web server and reverse proxy',
    longDescription: 'NGINX is a free, open-source, high-performance HTTP server and reverse proxy, as well as an IMAP/POP3 proxy server. Known for its speed, scalability, and reliability.',
    advantages: [
      'Lightweight and extremely fast',
      'Excellent reverse proxy capabilities',
      'Low memory and resource usage',
      'Highly reliable and stable',
      'Asynchronous event-driven architecture',
      'Load balancing capabilities',
      'SSL/TLS termination support',
      'URL rewriting and conditional logic'
    ],
    disadvantages: [
      'Configuration can be less intuitive than some tools',
      'Limited GUI tools for management',
      'Requires command-line knowledge',
      'Module compilation requires rebuilding',
      'Steeper learning curve for advanced configs',
      'Dynamic modules support is limited'
    ],
    documentationUrl: 'https://nginx.org/en/docs',
    setupGuide: 'sudo apt-get update\nsudo apt-get install nginx\nsudo systemctl start nginx',
    basicSetup: 'sudo systemctl start nginx\nsudo systemctl enable nginx\nsudo systemctl status nginx\ncurl http://localhost',
    advancedSetup: 'docker run -d -p 80:80 -p 443:443 -v $(pwd)/nginx.conf:/etc/nginx/nginx.conf nginx:latest\nnginx -s reload\nnginx -T',
    commonCommands: [
      { command: 'sudo systemctl start nginx', description: 'Start the NGINX service' },
      { command: 'sudo systemctl stop nginx', description: 'Stop the NGINX service' },
      { command: 'sudo systemctl restart nginx', description: 'Restart NGINX service' },
      { command: 'nginx -s reload', description: 'Reload NGINX configuration without downtime' },
      { command: 'nginx -T', description: 'Test NGINX configuration for syntax errors' },
      { command: 'sudo tail -f /var/log/nginx/access.log', description: 'View real-time access logs' },
      { command: 'sudo tail -f /var/log/nginx/error.log', description: 'View real-time error logs' },
      { command: 'curl -I http://localhost', description: 'Test NGINX response headers' }
    ],
    useCases: [
      'High-traffic web application serving',
      'Reverse proxy for backend services',
      'Load balancing across multiple servers',
      'API gateway and request routing',
      'SSL/TLS termination',
      'Static content delivery',
      'Caching and compression',
      'Rate limiting and DDoS protection'
    ],
    labs: [
      { title: 'Install and Configure NGINX', description: 'Install NGINX and create basic server configuration' },
      { title: 'Set Up Reverse Proxy', description: 'Configure NGINX to proxy requests to backend applications' },
      { title: 'Configure SSL/TLS Certificates', description: 'Enable HTTPS with Let\'s Encrypt certificates and security headers' },
      { title: 'Load Balancing and Advanced Routing', description: 'Configure upstream servers and advanced routing rules' }
    ],
    bestPractices: [
      'Use separate server blocks for different domains',
      'Always test configuration with nginx -T before reloading',
      'Use meaningful variable names in configuration',
      'Implement proper logging strategy',
      'Enable gzip compression for text content',
      'Configure proper error pages and redirects',
      'Use try_files for clean URL handling',
      'Implement security headers (HSTS, CSP, X-Frame-Options)'
    ],
    relatedTools: ['Docker', 'Kubernetes', 'AWS', 'Let\'s Encrypt'],
    difficulty: 'beginner',
    icon: '🚀',
    version: '1.25.0',
    releaseDate: '2024'
  },
  {
    id: 'chef',
    name: 'Chef',
    category: 'Configuration Management',
    description: 'Infrastructure automation platform for configuration management',
    longDescription: 'Chef is a powerful automation platform that transforms infrastructure into code. With Chef, you can express your infrastructure policies as code, automate policy enforcement across your infrastructure, and safely scale infrastructure across multiple cloud platforms.',
    advantages: [
      'Powerful Ruby-based DSL for infrastructure code',
      'Master-agent architecture for scalability',
      'Extensive recipe and cookbook ecosystem',
      'Strong compliance and security capabilities',
      'Multi-cloud support across AWS, Azure, GCP',
      'Enterprise-grade support available',
      'Testing frameworks for infrastructure code',
      'Good integration with CI/CD pipelines'
    ],
    disadvantages: [
      'Steep learning curve for Ruby DSL',
      'Complex setup and configuration',
      'Requires master server management',
      'Higher resource consumption than competitors',
      'Smaller community than Ansible',
      'Premium features require paid license'
    ],
    documentationUrl: 'https://docs.chef.io',
    setupGuide: 'wget https://packages.chef.io/files/stable/chef-server/15.3.1/ubuntu/20.04/chef-server-core_15.3.1-1_amd64.deb\nsudo dpkg -i chef-server-core_15.3.1-1_amd64.deb\nsudo chef-server-ctl reconfigure',
    basicSetup: 'chef generate cookbook my_cookbook\nchef generate recipe my_cookbook::default\nkitchen init\nkitchen test',
    advancedSetup: 'chef-client -r "recipe[cookbook::recipe]"\nberks install\nberks upload\nknife cookbook upload mycookbook\nknife ssh "name:*" "sudo chef-client"',
    commonCommands: [
      { command: 'chef-client', description: 'Run Chef client to apply configuration' },
      { command: 'knife cookbook upload <cookbook>', description: 'Upload cookbook to Chef server' },
      { command: 'knife node list', description: 'List all nodes managed by Chef' },
      { command: 'knife ssh <query> <command>', description: 'Execute command on nodes matching query' },
      { command: 'berks install', description: 'Install cookbook dependencies from Berksfile' },
      { command: 'kitchen test', description: 'Test cookbook with Test Kitchen' },
      { command: 'chef generate cookbook <name>', description: 'Generate new cookbook structure' },
      { command: 'chef-server-ctl user-create <user> <password>', description: 'Create new Chef server user' }
    ],
    useCases: [
      'Enterprise infrastructure configuration management',
      'Multi-cloud infrastructure automation',
      'Compliance and policy enforcement',
      'Application deployment and updates',
      'Infrastructure testing and validation',
      'Disaster recovery automation',
      'Configuration drift detection',
      'Large-scale infrastructure management'
    ],
    labs: [
      { title: 'Create Your First Cookbook', description: 'Generate and structure a basic Chef cookbook with recipes' },
      { title: 'Test Kitchen Development', description: 'Use Test Kitchen to develop and test cookbooks locally' },
      { title: 'Chef Server Setup', description: 'Install and configure Chef server with nodes' },
      { title: 'Advanced Cookbook Patterns', description: 'Master Chef patterns like custom resources and testing' }
    ],
    bestPractices: [
      'Use Test Kitchen for cookbook development and validation',
      'Version control all cookbooks and policies',
      'Implement role-based access control',
      'Use data bags for sensitive configuration',
      'Test recipes before deploying to production',
      'Monitor compliance with Chef Compliance',
      'Implement idempotency in all recipes',
      'Use Chef policies for environment management'
    ],
    relatedTools: ['Ansible', 'Puppet', 'Terraform', 'Kubernetes'],
    difficulty: 'advanced',
    icon: '👨‍🍳',
    version: '17.10.0',
    releaseDate: '2024'
  },
  {
    id: 'puppet',
    name: 'Puppet',
    category: 'Configuration Management',
    description: 'Infrastructure as code platform for configuration management',
    longDescription: 'Puppet is an open-source configuration management platform that allows you to define your infrastructure using declarative code. It automatically enforces the desired state of your systems across your infrastructure.',
    advantages: [
      'Declarative language makes intent clear',
      'Agent-based and agentless models available',
      'Strong community and rich module library',
      'Excellent for large-scale deployments',
      'Configuration drift detection',
      'Strong reporting and analytics',
      'Cross-platform support',
      'Mature ecosystem with many integrations'
    ],
    disadvantages: [
      'Steeper learning curve than some tools',
      'Ruby-based syntax can be complex',
      'Agent management overhead',
      'Enterprise features are expensive',
      'Smaller community than Ansible',
      'Resource-intensive for large deployments'
    ],
    documentationUrl: 'https://puppet.com/docs',
    setupGuide: 'wget https://apt.puppet.com/puppet-release-focal.deb\nsudo dpkg -i puppet-release-focal.deb\nsudo apt-get update\nsudo apt-get install puppetserver',
    basicSetup: 'puppet module install puppetlabs-apache\npuppet apply -e "class { \'apache\': }"',
    advancedSetup: 'puppetserver ca setup\npuppet agent -t --server=puppet.example.com\npuppet resource service httpd ensure=running\npuppet apply --debug manifest.pp',
    commonCommands: [
      { command: 'puppet agent -t', description: 'Run Puppet agent to apply configuration' },
      { command: 'puppet apply manifest.pp', description: 'Apply local Puppet manifest file' },
      { command: 'puppet module install <module>', description: 'Install Puppet module from Forge' },
      { command: 'puppet resource <type> <name>', description: 'Query or modify system resources' },
      { command: 'puppetserver ca list', description: 'List certificate requests on Puppet server' },
      { command: 'puppet parser validate manifest.pp', description: 'Validate Puppet manifest syntax' },
      { command: 'facter', description: 'Display system facts collected by Puppet' },
      { command: 'puppet describe <type>', description: 'Display resource type documentation' }
    ],
    useCases: [
      'Enterprise infrastructure configuration',
      'Configuration management at scale',
      'Compliance and policy enforcement',
      'Infrastructure state management',
      'Multi-OS environment management',
      'Continuous configuration automation',
      'Security and hardening automation',
      'Cloud infrastructure provisioning'
    ],
    labs: [
      { title: 'Write Your First Puppet Manifest', description: 'Create a Puppet manifest to configure system resources' },
      { title: 'Use Puppet Modules from Forge', description: 'Download and apply pre-built modules for common tasks' },
      { title: 'Set Up Puppet Server', description: 'Configure Puppet server and connect agent nodes' },
      { title: 'Advanced Puppet Features', description: 'Master custom resources, hiera data, and testing' }
    ],
    bestPractices: [
      'Use Hiera for data management',
      'Organize code with modules and roles',
      'Test manifests before production deployment',
      'Use version control for all Puppet code',
      'Implement resource ordering and dependencies',
      'Monitor puppet agent runs and failures',
      'Use Puppet profiles for application stacks',
      'Implement code review for manifest changes'
    ],
    relatedTools: ['Chef', 'Ansible', 'Terraform', 'Kubernetes'],
    difficulty: 'advanced',
    icon: '🐍',
    version: '7.27.0',
    releaseDate: '2024'
  },
  {
    id: 'nagios',
    name: 'Nagios',
    category: 'Monitoring',
    description: 'Open-source monitoring and alerting system for infrastructure',
    longDescription: 'Nagios is an open-source monitoring system that watches your entire infrastructure and applications, alerting you when things go wrong and recovering automatically when things are fixed. Monitor servers, switches, applications, and services.',
    advantages: [
      'Mature and stable monitoring platform',
      'Highly configurable and extensible',
      'Large plugin ecosystem available',
      'Low system resource requirements',
      'Distributed monitoring architecture',
      'Custom checks and scripts support',
      'Event handling and remediation',
      'No licensing costs for open source version'
    ],
    disadvantages: [
      'Configuration can be complex',
      'Web UI is dated compared to modern tools',
      'Steeper learning curve for setup',
      'Limited real-time data visualization',
      'Smaller community than Prometheus',
      'Requires manual configuration for most tasks'
    ],
    documentationUrl: 'https://nagios.com/documentation',
    setupGuide: 'sudo apt-get install nagios4 nagios4-doc\nsudo a2enmod cgi\nsudo systemctl restart apache2\nsudo htpasswd /etc/nagios4/htpasswd.users nagiosadmin',
    basicSetup: 'sudo systemctl start nagios4\nsudo systemctl enable nagios4\nvim /etc/nagios4/objects/localhost.cfg\nsudo nagios -v /etc/nagios4/nagios.cfg',
    advancedSetup: 'cp /usr/lib/nagios/plugins/check_http /usr/local/nagios/libexec/check_custom\necho "define host { host_name server1 address 192.168.1.10 }" >> objects/hosts.cfg\n/usr/local/nagios/bin/nagios -v /usr/local/nagios/etc/nagios.cfg',
    commonCommands: [
      { command: 'systemctl start nagios4', description: 'Start Nagios service' },
      { command: 'sudo nagios -v /etc/nagios4/nagios.cfg', description: 'Verify Nagios configuration syntax' },
      { command: 'sudo systemctl reload nagios4', description: 'Reload Nagios configuration without restarting' },
      { command: 'check_tcp -H hostname -p 3306', description: 'Check TCP port connectivity' },
      { command: 'check_disk -w 20% -c 10%', description: 'Check disk space usage' },
      { command: 'check_procs -w 100 -c 200', description: 'Check number of running processes' },
      { command: 'check_http -H example.com', description: 'Check HTTP service availability' },
      { command: 'check_ntp_time -H ntp.server.com', description: 'Check NTP time synchronization' }
    ],
    useCases: [
      'Infrastructure and network monitoring',
      'Application and service monitoring',
      'System resource monitoring (CPU, memory, disk)',
      'Website and API uptime monitoring',
      'Alert notification and escalation',
      'Historical trend analysis',
      'Distributed monitoring across locations',
      'Custom monitoring for specialized systems'
    ],
    labs: [
      { title: 'Install and Configure Nagios', description: 'Set up Nagios server and basic monitoring configuration' },
      { title: 'Monitor Hosts and Services', description: 'Add hosts and services to monitor with custom checks' },
      { title: 'Create Custom Monitoring Scripts', description: 'Write custom check plugins for specialized monitoring' },
      { title: 'Set Up Alerts and Notifications', description: 'Configure alert rules and notification channels' }
    ],
    bestPractices: [
      'Use NRPE for secure remote monitoring',
      'Organize configuration in object definitions',
      'Set appropriate check intervals and timeouts',
      'Configure contact groups for notifications',
      'Use service templates for consistency',
      'Monitor monitoring system itself (meta-monitoring)',
      'Archive performance data for trending',
      'Test checks before adding to production'
    ],
    relatedTools: ['Prometheus', 'Grafana', 'Ansible', 'Kubernetes'],
    difficulty: 'intermediate',
    icon: '🛡️',
    version: '4.5.0',
    releaseDate: '2024'
  }
];

export const categories = Array.from(new Set(tools.map(t => t.category)));
