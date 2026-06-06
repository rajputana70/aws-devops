'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/navbar';

interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
  relatedTools?: string[];
}

const faqs: FAQ[] = [
  {
    id: 'devops-definition',
    category: 'General',
    question: 'What is DevOps and why is it important?',
    answer: 'DevOps is a set of practices that combines software development and IT operations to shorten the development lifecycle and provide continuous delivery. It is important because it improves collaboration, reduces time-to-market, increases quality, and enables faster feedback loops. DevOps emphasizes automation, monitoring, and measurement to achieve these goals.'
  },
  {
    id: 'devops-lifecycle',
    category: 'General',
    question: 'What are the key stages in a DevOps lifecycle?',
    answer: 'The DevOps lifecycle typically includes: (1) Plan - define requirements and design, (2) Code - write and version control code with Git, (3) Build - compile and create artifacts with Jenkins/GitLab CI, (4) Test - automated testing, (5) Release - prepare for deployment, (6) Deploy - push to production with Docker/Kubernetes, (7) Operate - manage and maintain systems, and (8) Monitor - track performance and issues with Prometheus/Grafana. This cycle is continuous and repeats.'
  },
  {
    id: 'git-vs-github',
    category: 'Version Control',
    question: 'What is the difference between Git and GitHub?',
    answer: 'Git is a distributed version control system that tracks changes in code files locally. GitHub is a web-based platform that hosts Git repositories and provides collaboration features like pull requests, code review, and issue tracking. You use Git commands locally, but push to and pull from GitHub. Other platforms include GitLab, Bitbucket, and Gitea that serve similar purposes.'
  },
  {
    id: 'docker-vs-vm',
    category: 'Containerization',
    question: 'How are Docker containers different from virtual machines?',
    answer: 'Docker containers are lightweight and share the host operating system kernel, making them faster to start and using fewer resources. Virtual machines include a full guest operating system, making them heavier but more isolated. Containers are ideal for microservices, CI/CD pipelines, and rapid deployment. VMs are better for running multiple different operating systems. Containers offer portability, while VMs offer stronger isolation.'
  },
  {
    id: 'kubernetes-purpose',
    category: 'Orchestration',
    question: 'What does Kubernetes do and when should I use it?',
    answer: 'Kubernetes is a container orchestration platform that automates deployment, scaling, and management of containerized applications. Use Kubernetes when you have: (1) Multiple microservices that need to be coordinated, (2) Need for automatic scaling based on load, (3) Requirement for high availability and self-healing, (4) Multi-node infrastructure. For simple single applications or small deployments, Docker Compose may be sufficient. Kubernetes is complex but powerful for enterprise applications.'
  },
  {
    id: 'terraform-ansible',
    category: 'Infrastructure Management',
    question: 'What is the difference between Terraform and Ansible?',
    answer: 'Terraform is an Infrastructure as Code tool that provisions cloud resources (servers, networks, storage) by defining desired state. Ansible is a configuration management tool that configures systems after they are created. Together: Terraform creates infrastructure on AWS/Azure/GCP, then Ansible configures the servers. Terraform is declarative and immutable, while Ansible is imperative and idempotent. Use Terraform first, then Ansible.'
  },
  {
    id: 'ci-cd-difference',
    category: 'CI/CD',
    question: 'What is the difference between CI and CD?',
    answer: 'CI (Continuous Integration) means automatically building, testing, and validating code changes multiple times daily using Jenkins/GitLab CI. CD (Continuous Delivery) means automatically preparing code for production release - artifacts are ready to deploy but require manual approval. CD (Continuous Deployment) automatically deploys to production without manual approval. Most organizations use CI + Continuous Delivery. Continuous Deployment is riskier but faster.'
  },
  {
    id: 'prometheus-setup',
    category: 'Monitoring',
    question: 'How do I set up Prometheus for monitoring?',
    answer: 'Steps: (1) Install Prometheus from prometheus.io, (2) Configure prometheus.yml with scrape targets (services to monitor), (3) Set up exporters on target systems (node_exporter for servers, custom exporters for apps), (4) Prometheus scrapes metrics via HTTP every 15 seconds by default, (5) Store time-series data locally, (6) Query with PromQL, (7) Create alerts with alerting rules, (8) Use Grafana to visualize data. Common metrics: CPU, memory, disk, request latency.'
  },
  {
    id: 'helm-kubernetes',
    category: 'Orchestration',
    question: 'What are Helm charts and why use them?',
    answer: 'Helm is a package manager for Kubernetes. Helm Charts are pre-configured Kubernetes YAML templates for applications. Benefits: (1) Reusable templates with variables (values.yaml), (2) Easy version management and rollbacks, (3) Dependency management, (4) Templating for multiple environments, (5) Helm Hub has thousands of ready-made charts. Example: Instead of writing complex YAML for Prometheus, use the community Prometheus Helm chart with custom values. Helm simplifies Kubernetes deployments.'
  },
  {
    id: 'jenkins-alternatives',
    category: 'CI/CD',
    question: 'What are alternatives to Jenkins for CI/CD?',
    answer: 'Popular Jenkins alternatives: (1) GitLab CI/CD - integrated with GitLab, excellent for beginners, (2) GitHub Actions - free for public repos, integrated with GitHub, (3) CircleCI - cloud-based, easy setup, (4) Travis CI - popular for open source, (5) Azure DevOps - Microsoft platform for full DevOps, (6) GitLab Runner - distributed CI for GitLab. Jenkins is most flexible and open-source but requires more setup. Choose based on your team size, budget, and infrastructure.'
  },
  {
    id: 'container-registry',
    category: 'Containerization',
    question: 'What is a container registry and which ones exist?',
    answer: 'A container registry stores Docker images for distribution. Types: (1) Docker Hub - free public registry, (2) Amazon ECR - AWS managed registry, (3) Google Container Registry - GCP registry, (4) Azure Container Registry - Microsoft registry, (5) GitLab Container Registry - built into GitLab, (6) Artifactory - universal artifact repository, (7) Nexus - open-source repository manager. You push images to registry after building, then pull on deployment systems. Use private registries for proprietary images.'
  },
  {
    id: 'microservices-monolith',
    category: 'Architecture',
    question: 'Should I use microservices or monolithic architecture?',
    answer: 'Monolith: Single codebase deployed as one unit. Pros: Simpler to develop/deploy initially, easier debugging. Cons: Harder to scale individual components, requires full redeployment for changes. Microservices: Multiple independent services. Pros: Scale individual services, deploy independently, use different technologies. Cons: Complex distributed systems, harder debugging, network latency. Start with monolith, migrate to microservices when you have enough scale/complexity. Use Kubernetes for microservices deployment.'
  },
  {
    id: 'infrastructure-as-code',
    category: 'Infrastructure Management',
    question: 'Why is Infrastructure as Code (IaC) important?',
    answer: 'IaC means defining infrastructure (servers, networks, databases) in code files like Terraform. Benefits: (1) Version control all infrastructure changes, (2) Reproducibility - create identical environments, (3) Automation - faster provisioning, (4) Documentation - code is documentation, (5) Cost control - easy to tear down unused resources, (6) Disaster recovery - recreate infrastructure quickly, (7) Multi-environment consistency. IaC is essential for cloud-native and DevOps practices.'
  },
  {
    id: 'security-devops',
    category: 'Security',
    question: 'How is security integrated into DevOps (DevSecOps)?',
    answer: 'DevSecOps integrates security throughout the entire DevOps lifecycle: (1) Code scanning - detect vulnerabilities in code, (2) Dependency scanning - find vulnerable packages, (3) SAST (Static Analysis) - analyze code before running, (4) Container scanning - scan Docker images for vulnerabilities, (5) DAST (Dynamic Analysis) - test running applications, (6) Infrastructure scanning - check cloud resources for misconfigurations, (7) Secrets management - store credentials securely. Tools: SonarQube, Snyk, Trivy, HashiCorp Vault.'
  },
  {
    id: 'metric-vs-log',
    category: 'Monitoring',
    question: 'What is the difference between metrics and logs?',
    answer: 'Metrics: Numeric measurements at points in time (CPU%, memory usage, request count). Stored in time-series databases. Prometheus is a metrics database. Good for trends, alerting, dashboards. Logs: Full text records of events (what happened, when, where). Stored in log aggregation systems. ELK Stack (Elasticsearch, Logbench, Kibana) is popular. Good for debugging, understanding root causes. Modern monitoring uses both: metrics for overview, logs for detailed investigation.'
  },
  {
    id: 'kubectl-basics',
    category: 'Orchestration',
    question: 'What are some basic kubectl commands?',
    answer: 'Essential kubectl commands: (1) kubectl get pods - list running pods, (2) kubectl describe pod <name> - get pod details, (3) kubectl logs <pod> - view pod logs, (4) kubectl apply -f deployment.yaml - deploy application, (5) kubectl delete pod <pod> - remove pod, (6) kubectl exec -it <pod> bash - get shell access, (7) kubectl port-forward <pod> 8080:8080 - access pod locally, (8) kubectl scale deployment <name> --replicas=3 - scale replicas, (9) kubectl rollout history deployment/<name> - see versions, (10) kubectl rollout undo deployment/<name> - rollback.'
  },
  {
    id: 'ansible-playbook',
    category: 'Configuration Management',
    question: 'What is an Ansible playbook and how do I write one?',
    answer: 'An Ansible playbook is a YAML file defining automated tasks. Structure: hosts (target servers), tasks (actions to perform), handlers (triggered tasks), variables (reusable values). Example: Install nginx, copy config file, start service. Key concepts: (1) Idempotent - running multiple times produces same result, (2) Agentless - uses SSH, no client installation, (3) Modules - reusable building blocks, (4) Roles - organized playbook structure. Playbooks are more complex than Chef/Puppet but easier to learn. Use Ansible for configuration management and application deployment.'
  },
  {
    id: 'rollback-strategy',
    category: 'Deployment',
    question: 'How do I rollback a failed deployment?',
    answer: 'Rollback strategies: (1) Blue-Green Deployment - run two identical production versions, switch traffic if new version fails, (2) Canary Release - deploy to small % of users first, (3) Rolling Update - gradually replace old pods with new ones, (4) Feature Flags - disable problematic features without redeploying. Tools: Kubernetes does rolling updates automatically, Helm can rollback releases, Jenkins can trigger previous builds. Practice: Monitor metrics closely after deployment, have a quick rollback process, test thoroughly before deploying.'
  },
  {
    id: 'terraform-state',
    category: 'Infrastructure Management',
    question: 'What is Terraform state and why does it matter?',
    answer: 'Terraform state is a file (terraform.tfstate) that tracks your infrastructure. It maps your HCL code to actual resources. Why important: (1) Know what resources exist, (2) Detect drift - changes outside Terraform, (3) Plan accurate changes, (4) Enable team collaboration. Issues: (1) State is sensitive - contains passwords/secrets, (2) Must be shared among team - use remote state (S3, Terraform Cloud), (3) Locking prevents concurrent changes. Best practice: Use remote state with locking, encrypt state files, never commit to Git, use Terraform Cloud for team access.'
  }
];

export default function FAQPage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(faqs.map(f => f.category)))];
  const filteredFAQs = selectedCategory === 'All' 
    ? faqs 
    : faqs.filter(f => f.category === selectedCategory);

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20 pb-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-5xl font-bold text-foreground mb-4 text-balance">
              Frequently Asked <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Questions</span>
            </h1>
            <p className="text-lg text-foreground/70">
              Find answers to common questions about DevOps tools, practices, and concepts.
            </p>
          </div>

          {/* Category Filter */}
          <div className="mb-8">
            <div className="flex flex-wrap gap-2">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg font-semibold transition ${
                    selectedCategory === category
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-card border border-border hover:border-primary'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* FAQ Items */}
          <div className="space-y-4">
            {filteredFAQs.map((faq) => (
              <Card
                key={faq.id}
                className="bg-card border-border overflow-hidden hover:border-primary transition-smooth cursor-pointer"
                onClick={() => setExpandedId(expandedId === faq.id ? null : faq.id)}
              >
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-xs font-bold px-2 py-1 rounded bg-primary/20 text-primary">
                          {faq.category}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-foreground">{faq.question}</h3>
                    </div>
                    <span className={`text-2xl text-foreground/50 flex-shrink-0 transition ${
                      expandedId === faq.id ? 'rotate-180' : ''
                    }`}>
                      ▼
                    </span>
                  </div>

                  {expandedId === faq.id && (
                    <div className="mt-6 pt-6 border-t border-border">
                      <p className="text-foreground/80 leading-relaxed">{faq.answer}</p>
                      {faq.relatedTools && faq.relatedTools.length > 0 && (
                        <div className="mt-4">
                          <p className="text-sm font-semibold text-foreground/70 mb-2">Related Tools:</p>
                          <div className="flex flex-wrap gap-2">
                            {faq.relatedTools.map(tool => (
                              <Link
                                key={tool}
                                href={`/tools?search=${tool}`}
                                className="text-xs bg-secondary/20 text-secondary px-3 py-1 rounded hover:bg-secondary/30 transition"
                              >
                                {tool}
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>

          {/* Helpful Links */}
          <div className="mt-16 p-8 rounded-lg bg-card border border-border">
            <h2 className="text-2xl font-bold text-foreground mb-6">Need More Help?</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <Link href="/guide">
                <Card className="bg-background border-border p-4 hover:border-primary transition-smooth cursor-pointer">
                  <h3 className="font-bold text-foreground mb-2">Complete Guide</h3>
                  <p className="text-sm text-foreground/70">Read comprehensive documentation for all tools</p>
                </Card>
              </Link>
              <Link href="/learning-paths">
                <Card className="bg-background border-border p-4 hover:border-primary transition-smooth cursor-pointer">
                  <h3 className="font-bold text-foreground mb-2">Learning Paths</h3>
                  <p className="text-sm text-foreground/70">Follow structured learning progressions</p>
                </Card>
              </Link>
              <Link href="/tools/compare">
                <Card className="bg-background border-border p-4 hover:border-primary transition-smooth cursor-pointer">
                  <h3 className="font-bold text-foreground mb-2">Tool Comparison</h3>
                  <p className="text-sm text-foreground/70">Compare multiple tools side by side</p>
                </Card>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
