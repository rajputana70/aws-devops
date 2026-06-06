// Complete course content structure for all 11 AWS DevOps modules

export interface CourseModule {
  id: string;
  courseId: string;
  title: string;
  description: string;
  lessons: CourseLessonData[];
}

export interface CourseLessonData {
  id: string;
  title: string;
  description: string;
  duration: number;
  content: string;
  videoUrl?: string;
  resources: string[];
  exercises: Exercise[];
}

export interface Exercise {
  id: string;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  codeTemplate?: string;
}

// Course 1: Introduction to Cloud Computing & DevOps
export const introCloudModules: CourseModule[] = [
  {
    id: 'intro-cloud-mod-1',
    courseId: 'intro-cloud-devops',
    title: 'Cloud Computing Fundamentals',
    description: 'Learn the basics of cloud computing and core concepts',
    lessons: [
      {
        id: 'intro-cloud-les-1-1',
        title: 'What is Cloud Computing?',
        description: 'Introduction to cloud computing models and benefits',
        duration: 15,
        content: `Cloud computing is the delivery of computing services over the internet. It includes servers, storage, databases, and networking resources delivered on-demand with pay-as-you-go pricing.`,
        resources: ['cloud-basics.pdf', 'cloud-models-diagram.pdf'],
        exercises: [
          {
            id: 'ex-1',
            title: 'Identify Cloud Services',
            description: 'Match cloud services to their deployment models',
            difficulty: 'easy',
          },
        ],
      },
      {
        id: 'intro-cloud-les-1-2',
        title: 'Cloud Deployment Models',
        description: 'Public, Private, and Hybrid cloud models',
        duration: 20,
        content: `Public Cloud: Services offered over the internet to general public. Private Cloud: Cloud infrastructure for exclusive use by a single organization. Hybrid Cloud: Combination of public and private clouds.`,
        resources: ['deployment-models.pdf'],
        exercises: [
          {
            id: 'ex-2',
            title: 'Cloud Model Selection',
            description: 'Choose appropriate cloud model for scenarios',
            difficulty: 'medium',
          },
        ],
      },
    ],
  },
  {
    id: 'intro-cloud-mod-2',
    courseId: 'intro-cloud-devops',
    title: 'AWS Fundamentals',
    description: 'Introduction to AWS services and architecture',
    lessons: [
      {
        id: 'intro-cloud-les-2-1',
        title: 'AWS Core Services',
        description: 'EC2, S3, RDS, and other fundamental AWS services',
        duration: 25,
        content: `EC2 (Elastic Compute Cloud) provides virtual servers. S3 (Simple Storage Service) provides object storage. RDS (Relational Database Service) provides managed databases. VPC (Virtual Private Cloud) provides isolated network.`,
        resources: ['aws-services.pdf', 'aws-architecture.svg'],
        exercises: [
          {
            id: 'ex-3',
            title: 'AWS Service Selection',
            description: 'Choose right AWS service for use cases',
            difficulty: 'medium',
          },
        ],
      },
    ],
  },
  {
    id: 'intro-cloud-mod-3',
    courseId: 'intro-cloud-devops',
    title: 'DevOps Introduction',
    description: 'DevOps culture and practices',
    lessons: [
      {
        id: 'intro-cloud-les-3-1',
        title: 'What is DevOps?',
        description: 'Understanding DevOps culture and principles',
        duration: 20,
        content: `DevOps is a set of practices that combines software development and IT operations. It aims to shorten system development cycle and improve deployment frequency.`,
        resources: ['devops-principles.pdf'],
        exercises: [
          {
            id: 'ex-4',
            title: 'DevOps Benefits',
            description: 'Identify DevOps benefits for organizations',
            difficulty: 'easy',
          },
        ],
      },
    ],
  },
];

// Course 2: Linux Fundamentals
export const linuxModules: CourseModule[] = [
  {
    id: 'linux-mod-1',
    courseId: 'linux-fundamentals',
    title: 'Linux Basics',
    description: 'Getting started with Linux and command line',
    lessons: [
      {
        id: 'linux-les-1-1',
        title: 'Linux Installation and Setup',
        description: 'Install Linux and set up development environment',
        duration: 30,
        content: `Linux is a free and open-source operating system. Popular distributions include Ubuntu, CentOS, RHEL. Installation can be done on physical machine or virtual machine.`,
        resources: ['linux-install-guide.pdf'],
        exercises: [
          {
            id: 'linux-ex-1',
            title: 'Install Linux',
            description: 'Set up a Linux virtual machine',
            difficulty: 'medium',
          },
        ],
      },
      {
        id: 'linux-les-1-2',
        title: 'Linux File System',
        description: 'Understanding Linux directory structure',
        duration: 25,
        content: `Linux file system is hierarchical. Root directory is /. Important directories: /home, /etc, /var, /usr, /tmp. Use ls, cd, pwd commands for navigation.`,
        resources: ['linux-filesystem.pdf'],
        exercises: [
          {
            id: 'linux-ex-2',
            title: 'File System Navigation',
            description: 'Navigate through Linux file system using commands',
            difficulty: 'easy',
            codeTemplate: '# Navigate to /home directory\ncd /home\n# List files\nls -la',
          },
        ],
      },
    ],
  },
  {
    id: 'linux-mod-2',
    courseId: 'linux-fundamentals',
    title: 'Shell Scripting',
    description: 'Write powerful bash scripts',
    lessons: [
      {
        id: 'linux-les-2-1',
        title: 'Bash Scripting Basics',
        description: 'Write your first bash script',
        duration: 40,
        content: `Bash is a shell and command language. Scripts start with #!/bin/bash. Variables, loops, conditions can be used. Useful for automation.`,
        resources: ['bash-scripting.pdf'],
        exercises: [
          {
            id: 'linux-ex-3',
            title: 'Write a Bash Script',
            description: 'Create a script that lists files and counts them',
            difficulty: 'medium',
            codeTemplate: `#!/bin/bash\n\n# Count files in current directory\necho "Counting files..."\nfile_count=$(ls -1 | wc -l)\necho "Total files: $file_count"`,
          },
        ],
      },
    ],
  },
];

// Course 3: Git & GitHub
export const gitModules: CourseModule[] = [
  {
    id: 'git-mod-1',
    courseId: 'git-github',
    title: 'Git Basics',
    description: 'Learn Git version control fundamentals',
    lessons: [
      {
        id: 'git-les-1-1',
        title: 'Introduction to Git',
        description: 'What is Git and why use it',
        duration: 20,
        content: `Git is a distributed version control system. It tracks changes in source code. Benefits: history, collaboration, branching, merging.`,
        resources: ['git-basics.pdf'],
        exercises: [
          {
            id: 'git-ex-1',
            title: 'Git Configuration',
            description: 'Set up Git user configuration',
            difficulty: 'easy',
            codeTemplate: 'git config --global user.name "Your Name"\ngit config --global user.email "email@example.com"',
          },
        ],
      },
      {
        id: 'git-les-1-2',
        title: 'Git Workflow',
        description: 'Learn basic Git commands and workflow',
        duration: 30,
        content: `Basic workflow: Initialize repo (git init), add files (git add), commit (git commit), push to remote (git push). Understand staging area and commits.`,
        resources: ['git-workflow.pdf'],
        exercises: [
          {
            id: 'git-ex-2',
            title: 'Create and Commit',
            description: 'Initialize a repo and make your first commit',
            difficulty: 'easy',
            codeTemplate: 'git init\necho "Hello" > file.txt\ngit add file.txt\ngit commit -m "Initial commit"',
          },
        ],
      },
    ],
  },
];

// Docker Content
export const dockerModules: CourseModule[] = [
  {
    id: 'docker-mod-1',
    courseId: 'docker',
    title: 'Docker Fundamentals',
    description: 'Containerization basics with Docker',
    lessons: [
      {
        id: 'docker-les-1-1',
        title: 'What is Docker?',
        description: 'Understanding containerization',
        duration: 25,
        content: `Docker is a containerization platform. Containers are lightweight, isolated environments. Benefits: consistency, portability, efficiency.`,
        resources: ['docker-basics.pdf'],
        exercises: [
          {
            id: 'docker-ex-1',
            title: 'Install Docker',
            description: 'Install Docker on your system',
            difficulty: 'easy',
          },
        ],
      },
      {
        id: 'docker-les-1-2',
        title: 'Docker Images and Containers',
        description: 'Create and run Docker containers',
        duration: 35,
        content: `Image is a blueprint for containers. Containers are running instances. Use Dockerfile to define images. Commands: docker build, docker run, docker ps.`,
        resources: ['dockerfile-guide.pdf'],
        exercises: [
          {
            id: 'docker-ex-2',
            title: 'Run Your First Container',
            description: 'Run a Docker container and explore it',
            difficulty: 'easy',
            codeTemplate: 'docker run -it ubuntu:20.04 /bin/bash',
          },
        ],
      },
    ],
  },
];

// Kubernetes Content
export const kubernetesModules: CourseModule[] = [
  {
    id: 'k8s-mod-1',
    courseId: 'kubernetes-eks',
    title: 'Kubernetes Fundamentals',
    description: 'Container orchestration with Kubernetes',
    lessons: [
      {
        id: 'k8s-les-1-1',
        title: 'What is Kubernetes?',
        description: 'Introduction to Kubernetes orchestration',
        duration: 30,
        content: `Kubernetes is an open-source container orchestration platform. It automates deployment, scaling, and management of containerized applications.`,
        resources: ['k8s-basics.pdf', 'k8s-architecture.svg'],
        exercises: [
          {
            id: 'k8s-ex-1',
            title: 'Understand K8s Architecture',
            description: 'Learn about Pods, Services, and Deployments',
            difficulty: 'medium',
          },
        ],
      },
    ],
  },
];

// Terraform Content
export const terraformModules: CourseModule[] = [
  {
    id: 'tf-mod-1',
    courseId: 'terraform-cloudformation',
    title: 'Terraform Basics',
    description: 'Infrastructure as Code with Terraform',
    lessons: [
      {
        id: 'tf-les-1-1',
        title: 'Introduction to Terraform',
        description: 'What is Infrastructure as Code',
        duration: 25,
        content: `Terraform is an open-source IaC tool. It uses HCL (HashiCorp Configuration Language). Benefits: version control, reusability, consistency.`,
        resources: ['terraform-basics.pdf'],
        exercises: [
          {
            id: 'tf-ex-1',
            title: 'Write First Terraform Config',
            description: 'Create a simple Terraform configuration',
            difficulty: 'medium',
            codeTemplate: `terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = "us-east-1"
}

resource "aws_instance" "example" {
  ami           = "ami-0c55b159cbfafe1f0"
  instance_type = "t2.micro"
}`,
          },
        ],
      },
    ],
  },
];

// Jenkins Content
export const jenkinsModules: CourseModule[] = [
  {
    id: 'jenkins-mod-1',
    courseId: 'jenkins-ci',
    title: 'Jenkins Fundamentals',
    description: 'Continuous Integration with Jenkins',
    lessons: [
      {
        id: 'jenkins-les-1-1',
        title: 'What is Jenkins?',
        description: 'Introduction to Jenkins CI',
        duration: 20,
        content: `Jenkins is an open-source automation server. It automates building, testing, and deployment. Uses plugins for extended functionality.`,
        resources: ['jenkins-basics.pdf'],
        exercises: [
          {
            id: 'jenkins-ex-1',
            title: 'Install Jenkins',
            description: 'Install and configure Jenkins',
            difficulty: 'medium',
          },
        ],
      },
    ],
  },
];

// Ansible Content
export const ansibleModules: CourseModule[] = [
  {
    id: 'ansible-mod-1',
    courseId: 'ansible',
    title: 'Ansible Basics',
    description: 'Infrastructure automation with Ansible',
    lessons: [
      {
        id: 'ansible-les-1-1',
        title: 'Getting Started with Ansible',
        description: 'Automation for everyone',
        duration: 25,
        content: `Ansible is agentless automation tool. Uses YAML for playbooks. SSH for communication. No special software needed on target systems.`,
        resources: ['ansible-basics.pdf'],
        exercises: [
          {
            id: 'ansible-ex-1',
            title: 'Write First Playbook',
            description: 'Create a simple Ansible playbook',
            difficulty: 'medium',
            codeTemplate: `---
- name: Basic playbook
  hosts: all
  tasks:
    - name: Print message
      debug:
        msg: "Hello from Ansible"`,
          },
        ],
      },
    ],
  },
];

// Monitoring & Logging Content
export const monitoringModules: CourseModule[] = [
  {
    id: 'mon-mod-1',
    courseId: 'monitoring-logging',
    title: 'Monitoring Basics',
    description: 'Learn observability and monitoring',
    lessons: [
      {
        id: 'mon-les-1-1',
        title: 'Introduction to Monitoring',
        description: 'Why monitoring matters',
        duration: 20,
        content: `Monitoring is critical for production systems. Metrics, logs, and traces provide visibility. CloudWatch, Prometheus, ELK are popular tools.`,
        resources: ['monitoring-basics.pdf'],
        exercises: [
          {
            id: 'mon-ex-1',
            title: 'Set Up CloudWatch',
            description: 'Configure AWS CloudWatch monitoring',
            difficulty: 'medium',
          },
        ],
      },
    ],
  },
];

// Security & DevSecOps Content
export const securityModules: CourseModule[] = [
  {
    id: 'sec-mod-1',
    courseId: 'security-devsecops',
    title: 'Security Fundamentals',
    description: 'Security in DevOps practices',
    lessons: [
      {
        id: 'sec-les-1-1',
        title: 'DevSecOps Introduction',
        description: 'Integrating security in DevOps',
        duration: 25,
        content: `DevSecOps integrates security throughout DevOps lifecycle. Secure coding, vulnerability scanning, infrastructure security, monitoring.`,
        resources: ['devsecops-basics.pdf'],
        exercises: [
          {
            id: 'sec-ex-1',
            title: 'Security Best Practices',
            description: 'Identify security best practices',
            difficulty: 'medium',
          },
        ],
      },
    ],
  },
];

// CI/CD & Deployment Content
export const cicdModules: CourseModule[] = [
  {
    id: 'cicd-mod-1',
    courseId: 'cicd-deployment',
    title: 'CI/CD Pipelines',
    description: 'Building continuous integration and deployment pipelines',
    lessons: [
      {
        id: 'cicd-les-1-1',
        title: 'CI/CD Fundamentals',
        description: 'Continuous Integration and Deployment',
        duration: 30,
        content: `CI/CD automates building, testing, and deployment. Pipeline includes: compile, test, build, deploy stages. Reduces manual errors and time.`,
        resources: ['cicd-pipeline.pdf'],
        exercises: [
          {
            id: 'cicd-ex-1',
            title: 'Design a Pipeline',
            description: 'Design a CI/CD pipeline for a microservice',
            difficulty: 'hard',
          },
        ],
      },
    ],
  },
];

// Export all modules organized by course
export const allCourseModules = {
  'intro-cloud-devops': introCloudModules,
  'linux-fundamentals': linuxModules,
  'git-github': gitModules,
  'docker': dockerModules,
  'kubernetes-eks': kubernetesModules,
  'terraform-cloudformation': terraformModules,
  'jenkins-ci': jenkinsModules,
  'ansible': ansibleModules,
  'monitoring-logging': monitoringModules,
  'security-devsecops': securityModules,
  'cicd-deployment': cicdModules,
};
