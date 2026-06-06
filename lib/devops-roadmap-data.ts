export interface RoadmapNode {
  id: string;
  title: string;
  description?: string;
  type: 'recommended' | 'alternative' | 'optional';
  category: string;
  children?: RoadmapNode[];
}

export const devopsRoadmapData: RoadmapNode[] = [
  {
    id: 'programming',
    title: 'Learn a Programming Language',
    description: 'Choose at least one language for scripting and automation',
    category: 'Foundation',
    type: 'recommended',
    children: [
      { id: 'python', title: 'Python', type: 'recommended', category: 'Language' },
      { id: 'ruby', title: 'Ruby', type: 'alternative', category: 'Language' },
      { id: 'go', title: 'Go', type: 'alternative', category: 'Language' },
      { id: 'rust', title: 'Rust', type: 'alternative', category: 'Language' },
      { id: 'nodejs', title: 'JavaScript / Node.js', type: 'alternative', category: 'Language' },
    ]
  },
  {
    id: 'os',
    title: 'Operating System',
    description: 'Master Linux-based systems',
    category: 'Foundation',
    type: 'recommended',
    children: [
      { id: 'linux', title: 'Linux', type: 'recommended', category: 'OS' },
      { id: 'ubuntu', title: 'Ubuntu / Debian', type: 'recommended', category: 'OS Distribution' },
      { id: 'rhel', title: 'RHEL / Derivatives', type: 'recommended', category: 'OS Distribution' },
      { id: 'suse', title: 'SUSE Linux', type: 'alternative', category: 'OS Distribution' },
      { id: 'freebsd', title: 'FreeBSD', type: 'alternative', category: 'OS' },
      { id: 'windows', title: 'Windows', type: 'optional', category: 'OS' },
    ]
  },
  {
    id: 'terminal',
    title: 'Terminal Knowledge',
    description: 'Master command-line tools and scripting',
    category: 'Foundation',
    type: 'recommended',
    children: [
      { id: 'bash', title: 'Bash', type: 'recommended', category: 'Shell' },
      { id: 'powershell', title: 'PowerShell', type: 'alternative', category: 'Shell' },
      { id: 'vim', title: 'Vim / Nano / Emacs', type: 'recommended', category: 'Editor' },
      { id: 'process-monitoring', title: 'Process Monitoring', type: 'recommended', category: 'Tools' },
      { id: 'perf-monitoring', title: 'Performance Monitoring', type: 'recommended', category: 'Tools' },
      { id: 'networking-tools', title: 'Networking Tools', type: 'recommended', category: 'Tools' },
      { id: 'text-manipulation', title: 'Text Manipulation', type: 'recommended', category: 'Tools' },
      { id: 'scripting', title: 'Scripting', type: 'recommended', category: 'Skills' },
    ]
  },
  {
    id: 'vcs',
    title: 'Version Control Systems',
    description: 'Essential for code management and collaboration',
    category: 'Intermediate',
    type: 'recommended',
    children: [
      { id: 'git', title: 'Git', type: 'recommended', category: 'VCS' },
      { id: 'github', title: 'GitHub', type: 'recommended', category: 'VCS Hosting' },
      { id: 'gitlab', title: 'GitLab', type: 'alternative', category: 'VCS Hosting' },
      { id: 'bitbucket', title: 'Bitbucket', type: 'alternative', category: 'VCS Hosting' },
    ]
  },
  {
    id: 'networking',
    title: 'Networking & Protocols',
    description: 'Understand network fundamentals',
    category: 'Intermediate',
    type: 'recommended',
    children: [
      { id: 'osi-model', title: 'OSI Model', type: 'recommended', category: 'Concepts' },
      { id: 'dns', title: 'DNS', type: 'recommended', category: 'Protocols' },
      { id: 'http-https', title: 'HTTP/HTTPS', type: 'recommended', category: 'Protocols' },
      { id: 'ssh', title: 'SSH', type: 'recommended', category: 'Protocols' },
      { id: 'ssl-tls', title: 'SSL/TLS', type: 'recommended', category: 'Protocols' },
      { id: 'smtp', title: 'SMTP/IMAP/POP3', type: 'optional', category: 'Email Protocols' },
      { id: 'ftp', title: 'FTP/SFTP', type: 'optional', category: 'Protocols' },
    ]
  },
  {
    id: 'webserver',
    title: 'Web Server',
    description: 'Learn web server configuration and management',
    category: 'Intermediate',
    type: 'recommended',
    children: [
      { id: 'nginx', title: 'Nginx', type: 'recommended', category: 'Web Server' },
      { id: 'apache', title: 'Apache', type: 'recommended', category: 'Web Server' },
      { id: 'tomcat', title: 'Tomcat', type: 'alternative', category: 'Web Server' },
      { id: 'caddy', title: 'Caddy', type: 'alternative', category: 'Web Server' },
      { id: 'iis', title: 'IIS', type: 'optional', category: 'Web Server' },
    ]
  },
  {
    id: 'caching',
    title: 'Caching Server',
    description: 'Improve application performance',
    category: 'Intermediate',
    type: 'recommended',
    children: [
      { id: 'redis', title: 'Redis', type: 'recommended', category: 'Cache' },
      { id: 'memcached', title: 'Memcached', type: 'alternative', category: 'Cache' },
    ]
  },
  {
    id: 'proxy',
    title: 'Proxy & Load Balancing',
    description: 'Handle traffic distribution',
    category: 'Intermediate',
    type: 'recommended',
    children: [
      { id: 'reverse-proxy', title: 'Reverse Proxy', type: 'recommended', category: 'Proxy' },
      { id: 'forward-proxy', title: 'Forward Proxy', type: 'optional', category: 'Proxy' },
      { id: 'load-balancer', title: 'Load Balancer', type: 'recommended', category: 'Proxy' },
      { id: 'firewall', title: 'Firewall', type: 'recommended', category: 'Security' },
    ]
  },
  {
    id: 'containers',
    title: 'Containers',
    description: 'Containerize applications for consistency',
    category: 'Intermediate',
    type: 'recommended',
    children: [
      { id: 'docker', title: 'Docker', type: 'recommended', category: 'Container' },
      { id: 'lxc', title: 'LXC', type: 'alternative', category: 'Container' },
    ]
  },
  {
    id: 'orchestration',
    title: 'Container Orchestration',
    description: 'Scale and manage containers',
    category: 'Advanced',
    type: 'recommended',
    children: [
      { id: 'kubernetes', title: 'Kubernetes', type: 'recommended', category: 'Orchestration' },
      { id: 'eks', title: 'AWS EKS', type: 'recommended', category: 'Managed K8s' },
      { id: 'gke', title: 'GCP GKE', type: 'alternative', category: 'Managed K8s' },
      { id: 'aks', title: 'Azure AKS', type: 'alternative', category: 'Managed K8s' },
      { id: 'ecs', title: 'AWS ECS / Fargate', type: 'alternative', category: 'Container Service' },
      { id: 'docker-swarm', title: 'Docker Swarm', type: 'optional', category: 'Orchestration' },
    ]
  },
  {
    id: 'cloud',
    title: 'Cloud Providers',
    description: 'Choose and master a cloud platform',
    category: 'Advanced',
    type: 'recommended',
    children: [
      { id: 'aws', title: 'AWS', type: 'recommended', category: 'Cloud' },
      { id: 'gcp', title: 'Google Cloud', type: 'alternative', category: 'Cloud' },
      { id: 'azure', title: 'Azure', type: 'alternative', category: 'Cloud' },
      { id: 'digitalocean', title: 'DigitalOcean', type: 'optional', category: 'Cloud' },
      { id: 'alibaba', title: 'Alibaba Cloud', type: 'optional', category: 'Cloud' },
    ]
  },
  {
    id: 'iac',
    title: 'Infrastructure as Code',
    description: 'Automate infrastructure provisioning',
    category: 'Advanced',
    type: 'recommended',
    children: [
      { id: 'terraform', title: 'Terraform', type: 'recommended', category: 'IaC' },
      { id: 'cloudformation', title: 'CloudFormation', type: 'alternative', category: 'IaC' },
      { id: 'cdk', title: 'AWS CDK', type: 'alternative', category: 'IaC' },
      { id: 'pulumi', title: 'Pulumi', type: 'alternative', category: 'IaC' },
    ]
  },
  {
    id: 'config-mgmt',
    title: 'Configuration Management',
    description: 'Automate server configuration',
    category: 'Advanced',
    type: 'recommended',
    children: [
      { id: 'ansible', title: 'Ansible', type: 'recommended', category: 'Config Mgmt' },
      { id: 'chef', title: 'Chef', type: 'alternative', category: 'Config Mgmt' },
      { id: 'puppet', title: 'Puppet', type: 'alternative', category: 'Config Mgmt' },
    ]
  },
  {
    id: 'cicd',
    title: 'CI / CD Tools',
    description: 'Automate testing and deployment',
    category: 'Advanced',
    type: 'recommended',
    children: [
      { id: 'jenkins', title: 'Jenkins', type: 'recommended', category: 'CI/CD' },
      { id: 'github-actions', title: 'GitHub Actions', type: 'recommended', category: 'CI/CD' },
      { id: 'gitlab-ci', title: 'GitLab CI', type: 'alternative', category: 'CI/CD' },
      { id: 'circleci', title: 'CircleCI', type: 'alternative', category: 'CI/CD' },
      { id: 'teamcity', title: 'TeamCity', type: 'alternative', category: 'CI/CD' },
    ]
  },
  {
    id: 'monitoring',
    title: 'Infrastructure Monitoring',
    description: 'Monitor system health and performance',
    category: 'Advanced',
    type: 'recommended',
    children: [
      { id: 'prometheus', title: 'Prometheus', type: 'recommended', category: 'Monitoring' },
      { id: 'grafana', title: 'Grafana', type: 'recommended', category: 'Visualization' },
      { id: 'datadog', title: 'Datadog', type: 'alternative', category: 'Monitoring' },
      { id: 'zabbix', title: 'Zabbix', type: 'alternative', category: 'Monitoring' },
      { id: 'newrelic', title: 'New Relic', type: 'optional', category: 'APM' },
    ]
  },
  {
    id: 'logging',
    title: 'Logs Management',
    description: 'Centralize and analyze logs',
    category: 'Advanced',
    type: 'recommended',
    children: [
      { id: 'elk', title: 'Elastic Stack', type: 'recommended', category: 'Logging' },
      { id: 'loki', title: 'Loki', type: 'alternative', category: 'Logging' },
      { id: 'splunk', title: 'Splunk', type: 'alternative', category: 'Logging' },
      { id: 'graylog', title: 'Graylog', type: 'optional', category: 'Logging' },
    ]
  },
  {
    id: 'secrets',
    title: 'Secret Management',
    description: 'Secure credentials and sensitive data',
    category: 'Advanced',
    type: 'recommended',
    children: [
      { id: 'vault', title: 'Vault', type: 'recommended', category: 'Secrets' },
      { id: 'sealed-secrets', title: 'Sealed Secrets', type: 'alternative', category: 'Secrets' },
      { id: 'sops', title: 'SOPS', type: 'alternative', category: 'Secrets' },
    ]
  },
  {
    id: 'gitops',
    title: 'GitOps',
    description: 'Git-driven infrastructure and deployment',
    category: 'Advanced',
    type: 'recommended',
    children: [
      { id: 'argocd', title: 'ArgoCD', type: 'recommended', category: 'GitOps' },
      { id: 'fluxcd', title: 'FluxCD', type: 'alternative', category: 'GitOps' },
    ]
  },
  {
    id: 'service-mesh',
    title: 'Service Mesh',
    description: 'Manage service-to-service communication',
    category: 'Advanced',
    type: 'optional',
    children: [
      { id: 'istio', title: 'Istio', type: 'recommended', category: 'Service Mesh' },
      { id: 'consul', title: 'Consul', type: 'alternative', category: 'Service Mesh' },
      { id: 'linkerd', title: 'Linkerd', type: 'alternative', category: 'Service Mesh' },
    ]
  },
  {
    id: 'serverless',
    title: 'Serverless',
    description: 'Event-driven computing',
    category: 'Advanced',
    type: 'optional',
    children: [
      { id: 'lambda', title: 'AWS Lambda', type: 'recommended', category: 'Serverless' },
      { id: 'gcp-functions', title: 'GCP Functions', type: 'alternative', category: 'Serverless' },
      { id: 'azure-functions', title: 'Azure Functions', type: 'alternative', category: 'Serverless' },
      { id: 'vercel', title: 'Vercel', type: 'optional', category: 'Edge Computing' },
    ]
  },
];

export const getRoadmapNodeColor = (type: 'recommended' | 'alternative' | 'optional'): string => {
  switch (type) {
    case 'recommended':
      return '#B600A8'; // Magenta
    case 'alternative':
      return '#7621B0'; // Purple
    case 'optional':
      return '#D7E2EA'; // Light gray
    default:
      return '#2A2A2A'; // Default gray
  }
};
