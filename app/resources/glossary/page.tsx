'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Navbar } from '@/components/navbar';

interface Term {
  id: string;
  term: string;
  definition: string;
  category: string;
  relatedTerms?: string[];
  example?: string;
}

const glossaryTerms: Term[] = [
  {
    id: 'devops',
    term: 'DevOps',
    category: 'Concepts',
    definition: 'A set of practices that combines software development (Dev) and IT operations (Ops) to shorten development lifecycles and provide continuous delivery of applications.',
    example: 'A DevOps team uses Git, Jenkins, Docker, Kubernetes, and Prometheus to automate and monitor the entire application lifecycle.'
  },
  {
    id: 'ci',
    term: 'Continuous Integration (CI)',
    category: 'CI/CD',
    definition: 'The practice of automatically building, testing, and validating code changes multiple times per day. Developers commit code to a shared repository, triggering automated tests.',
    example: 'When a developer pushes code to Git, Jenkins automatically builds the application and runs unit tests.'
  },
  {
    id: 'cd',
    term: 'Continuous Delivery/Deployment (CD)',
    category: 'CI/CD',
    definition: 'Continuous Delivery: Code is automatically prepared for production release. Continuous Deployment: Code is automatically deployed to production without manual approval.',
    example: 'Code passes tests and is automatically deployed to production every commit using Kubernetes.'
  },
  {
    id: 'infrastructure-as-code',
    term: 'Infrastructure as Code (IaC)',
    category: 'Infrastructure',
    definition: 'Defining cloud infrastructure (servers, networks, databases) in code files that can be versioned, tested, and automated. Examples: Terraform, CloudFormation.',
    example: 'A Terraform file defines VPC, subnets, EC2 instances, and security groups that are automatically created and destroyed.'
  },
  {
    id: 'container',
    term: 'Container',
    category: 'Containerization',
    definition: 'A lightweight, standalone executable package containing application code, runtime, system tools, and dependencies. Containers are isolated but share the host OS kernel.',
    example: 'A Docker container packages a Node.js application with all dependencies, running identically on dev machine and production server.'
  },
  {
    id: 'docker-image',
    term: 'Docker Image',
    category: 'Containerization',
    definition: 'A read-only template for creating Docker containers. Built from a Dockerfile with layers of file system changes. Pushed to registries like Docker Hub.',
    example: 'A Docker image is built from Dockerfile, tagged as "myapp:1.0", and pushed to Docker Hub for distribution.'
  },
  {
    id: 'container-orchestration',
    term: 'Container Orchestration',
    category: 'Orchestration',
    definition: 'Automated management of containerized applications across multiple machines. Handles deployment, scaling, networking, and updates. Kubernetes is the industry standard.',
    example: 'Kubernetes automatically schedules Docker containers across a cluster of servers and scales them based on load.'
  },
  {
    id: 'kubernetes-pod',
    term: 'Pod',
    category: 'Kubernetes',
    definition: 'The smallest deployable unit in Kubernetes, typically containing one Docker container. Pods are ephemeral and managed by Deployments or StatefulSets.',
    example: 'A Pod runs a single Nginx container. If it crashes, Kubernetes automatically creates a replacement Pod.'
  },
  {
    id: 'deployment',
    term: 'Deployment',
    category: 'Kubernetes',
    definition: 'A Kubernetes object that manages Pods and ReplicaSets, ensuring desired number of replicas are running. Enables rolling updates and rollbacks.',
    example: 'A Deployment specifies 3 replicas of an app. If a Pod fails, Kubernetes automatically creates a new one.'
  },
  {
    id: 'microservices',
    term: 'Microservices',
    category: 'Architecture',
    definition: 'An architecture style breaking applications into small, independent services that communicate via APIs. Each service is deployable independently.',
    example: 'An e-commerce app has separate microservices for users, products, orders, and payments, each with its own database and deployment pipeline.'
  },
  {
    id: 'monolithic',
    term: 'Monolithic Architecture',
    category: 'Architecture',
    definition: 'A single, tightly-integrated application where all components are in one codebase and deployed as one unit. Simpler initially but harder to scale.',
    example: 'A traditional Rails or Django application where all features are in one codebase deployed together.'
  },
  {
    id: 'webhook',
    term: 'Webhook',
    category: 'Integration',
    definition: 'An automated HTTP callback triggered by specific events. Allows one system to notify another of changes in real-time without polling.',
    example: 'A Git webhook sends an HTTP POST to Jenkins when code is pushed, automatically triggering a build.'
  },
  {
    id: 'git-repository',
    term: 'Git Repository',
    category: 'Version Control',
    definition: 'A directory containing a project\'s complete version history and branching structure. Can be local or remote (hosted on GitHub, GitLab).',
    example: 'A Git repository stores an application\'s source code, allowing developers to clone, branch, commit, and merge changes.'
  },
  {
    id: 'branch',
    term: 'Git Branch',
    category: 'Version Control',
    definition: 'An independent line of development. The main branch is usually "main" or "master". Branches allow parallel development without affecting main code.',
    example: 'Developers create feature branches (feature/login) to develop features without affecting the main branch.'
  },
  {
    id: 'pull-request',
    term: 'Pull Request',
    category: 'Version Control',
    definition: 'A proposal to merge changes from one branch into another. Enables code review, discussion, and testing before merging. Central to collaborative development.',
    example: 'A developer creates a pull request to merge feature/login into main. Team reviews code, adds comments, and approves before merging.'
  },
  {
    id: 'artifact',
    term: 'Artifact',
    category: 'Build',
    definition: 'A compiled or packaged output from the build process. Examples: JAR files, Docker images, executables. Stored in artifact repositories.',
    example: 'Jenkins builds a Java application and produces a JAR artifact stored in Artifactory for deployment.'
  },
  {
    id: 'registry',
    term: 'Container Registry',
    category: 'Containerization',
    definition: 'A central repository for storing and distributing Docker images. Examples: Docker Hub, Amazon ECR, Google Container Registry.',
    example: 'A Docker image is pushed to Amazon ECR. Kubernetes pulls the image from ECR to deploy containers.'
  },
  {
    id: 'prometheus',
    term: 'Prometheus',
    category: 'Monitoring',
    definition: 'An open-source time-series database for metrics collection and storage. Scrapes metrics from targets, stores them, and allows querying with PromQL.',
    example: 'Prometheus scrapes CPU and memory metrics from 100 servers every 15 seconds, storing millions of data points.'
  },
  {
    id: 'metric',
    term: 'Metric',
    category: 'Monitoring',
    definition: 'A numeric measurement at a point in time. Examples: CPU usage, memory used, requests per second. Stored in time-series databases.',
    example: 'A metric shows CPU usage was 45% at 10:00am, 67% at 10:01am. Alerts fire if CPU exceeds 80%.'
  },
  {
    id: 'log',
    term: 'Log',
    category: 'Monitoring',
    definition: 'A text record of an event. Includes timestamp, severity, message. Stored in log aggregation systems like ELK Stack for searching and analysis.',
    example: 'A log entry: "[ERROR] Database connection failed at 10:23:45". Helps debug application issues.'
  },
  {
    id: 'sla',
    term: 'Service Level Agreement (SLA)',
    category: 'Operations',
    definition: 'A commitment to availability and performance metrics. Example: 99.9% uptime (9 hours downtime per year), <200ms response time.',
    example: 'Our SLA guarantees 99.99% uptime. If we fail, customers receive credits. Monitoring tracks SLA metrics.'
  },
  {
    id: 'mtbf',
    term: 'Mean Time Between Failures (MTBF)',
    category: 'Operations',
    definition: 'Average time between system failures. Higher MTBF means more reliable system. Tracked to measure system stability.',
    example: 'A service with MTBF of 30 days fails once every 30 days on average. Improvements increase MTBF.'
  },
  {
    id: 'mttr',
    term: 'Mean Time To Recovery (MTTR)',
    category: 'Operations',
    definition: 'Average time to recover from failure. Lower MTTR means faster recovery. DevOps automation reduces MTTR.',
    example: 'If a service goes down, Kubernetes auto-restarts it in 30 seconds. MTTR is 30 seconds.'
  },
  {
    id: 'declarative',
    term: 'Declarative Configuration',
    category: 'Infrastructure',
    definition: 'Defining desired end state without specifying steps. Kubernetes and Terraform are declarative. Opposite of imperative.',
    example: 'In Kubernetes, you declare "I want 3 running Pods". Kubernetes figures out how to achieve that state.'
  },
  {
    id: 'imperative',
    term: 'Imperative Configuration',
    category: 'Infrastructure',
    definition: 'Specifying exact steps to achieve a goal. Bash scripts and Ansible playbooks can be imperative. Less flexible than declarative.',
    example: 'A Bash script: "Create VM, install package, start service". Scripts must be re-run or modified for changes.'
  },
  {
    id: 'idempotent',
    term: 'Idempotent',
    category: 'Operations',
    definition: 'An operation that produces same result regardless of how many times it runs. Essential for automation and configuration management.',
    example: 'An Ansible task to install Nginx is idempotent. Running it once or 100 times produces same result: Nginx installed.'
  },
  {
    id: 'immutable',
    term: 'Immutable Infrastructure',
    category: 'Infrastructure',
    definition: 'Infrastructure that cannot be changed after creation. Changes require creating new infrastructure. Improves reliability and predictability.',
    example: 'Instead of updating a running server, create new Docker image, build new container, replace old one. Old one is discarded.'
  },
  {
    id: 'drift',
    term: 'Configuration Drift',
    category: 'Infrastructure',
    definition: 'When actual infrastructure diverges from desired configuration. Manual changes cause drift. IaC and Terraform detect and prevent drift.',
    example: 'Terraform declares 2GB RAM for server. Someone manually changes it to 1GB. Drift is detected; Terraform corrects it.'
  },
  {
    id: 'blue-green',
    term: 'Blue-Green Deployment',
    category: 'Deployment',
    definition: 'Running two identical production environments (Blue and Green). Deploy to inactive one, test, then switch traffic. Instant rollback if issues.',
    example: 'Blue environment handles production traffic. Green is updated and tested. Traffic switches to Green. If problems, switch back to Blue.'
  },
  {
    id: 'canary',
    term: 'Canary Release',
    category: 'Deployment',
    definition: 'Deploying to small percentage of users first to detect issues before full rollout. Gradually increase percentage if stable.',
    example: 'Deploy new version to 5% of users. Monitor for errors. If stable, increase to 25%, then 100%.'
  },
  {
    id: 'rollback',
    term: 'Rollback',
    category: 'Deployment',
    definition: 'Reverting to a previous version due to issues with new deployment. Kubernetes and Helm support rollbacks.',
    example: 'New version has bugs. Execute: kubectl rollout undo deployment/myapp. Reverts to previous version in seconds.'
  },
  {
    id: 'gitops',
    term: 'GitOps',
    category: 'DevOps',
    definition: 'Using Git as the single source of truth for infrastructure and application configuration. All changes go through Git pull requests.',
    example: 'Update Kubernetes manifests in Git. A webhook triggers GitOps controller (ArgoCD) to apply changes to cluster automatically.'
  },
  {
    id: 'secret',
    term: 'Secret',
    category: 'Security',
    definition: 'Sensitive data like passwords, API keys, database credentials. Should be encrypted, not stored in code or repositories.',
    example: 'Database password is stored in Kubernetes Secrets or Vault, not in application code or Git.'
  },
  {
    id: 'rls',
    term: 'Row Level Security (RLS)',
    category: 'Security',
    definition: 'Database security feature restricting rows based on user. Combined with RBAC for fine-grained access control.',
    example: 'In Kubernetes, RLS ensures users only see resources they have access to based on roles.'
  },
  {
    id: 'rbac',
    term: 'Role-Based Access Control (RBAC)',
    category: 'Security',
    definition: 'Controlling access based on user roles. Users get permissions through roles, not individual assignments.',
    example: 'Kubernetes RBAC: developer role has read/write to Pods, viewer role has read-only access.'
  }
];

export default function GlossaryPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(glossaryTerms.map(t => t.category)))].sort();
  
  const filteredTerms = glossaryTerms.filter(term => {
    const matchCategory = selectedCategory === 'All' || term.category === selectedCategory;
    const matchSearch = term.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       term.definition.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20 pb-20 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-5xl font-bold text-foreground mb-4 text-balance">
              DevOps <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Glossary</span>
            </h1>
            <p className="text-lg text-foreground/70">
              Essential terminology and concepts explained for DevOps professionals and learners.
            </p>
          </div>

          {/* Search */}
          <div className="mb-8">
            <input
              type="text"
              placeholder="Search terms..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-card border border-border text-foreground placeholder-foreground/50 focus:outline-none focus:border-primary"
            />
          </div>

          {/* Category Filter */}
          <div className="mb-12">
            <div className="flex flex-wrap gap-2">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg font-semibold text-sm transition ${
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

          {/* Terms Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {filteredTerms.map((term) => (
              <Card key={term.id} className="bg-card border-border p-6 hover:border-primary transition-smooth">
                <div className="mb-2">
                  <span className="text-xs font-bold px-2 py-1 rounded bg-primary/20 text-primary">
                    {term.category}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-3">{term.term}</h3>
                <p className="text-foreground/80 mb-4">{term.definition}</p>
                {term.example && (
                  <div className="pt-4 border-t border-border/50">
                    <p className="text-xs font-semibold text-foreground/60 mb-2">Example:</p>
                    <p className="text-sm text-foreground/70 italic">{term.example}</p>
                  </div>
                )}
                {term.relatedTerms && term.relatedTerms.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {term.relatedTerms.map(relatedTerm => (
                      <span key={relatedTerm} className="text-xs bg-secondary/20 text-secondary px-2 py-1 rounded">
                        {relatedTerm}
                      </span>
                    ))}
                  </div>
                )}
              </Card>
            ))}
          </div>

          {filteredTerms.length === 0 && (
            <div className="text-center py-12">
              <p className="text-lg text-foreground/70">No terms match your search.</p>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
