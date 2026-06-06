'use client';

import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/navbar';

export default function ResourcesPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20 pb-20 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-16">
            <h1 className="text-5xl font-bold text-foreground mb-4 text-balance">
              Learning <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Resources</span>
            </h1>
            <p className="text-lg text-foreground/70 max-w-3xl">
              Comprehensive guides, FAQs, glossaries, and references to help you master DevOps.
            </p>
          </div>

          {/* Main Resources Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {/* Complete Guide */}
            <Link href="/guide">
              <Card className="bg-card border-border p-8 hover:border-primary transition-smooth cursor-pointer h-full">
                <div className="text-5xl mb-4">📖</div>
                <h2 className="text-2xl font-bold text-foreground mb-3">Complete DevOps Guide</h2>
                <p className="text-foreground/80 mb-6">
                  Comprehensive documentation for all 15 DevOps tools. Setup guides, commands, use cases, best practices, and labs for each tool.
                </p>
                <div className="flex items-center gap-2 text-primary font-semibold">
                  Read Guide <span>→</span>
                </div>
              </Card>
            </Link>

            {/* Frequently Asked Questions */}
            <Link href="/resources/faq">
              <Card className="bg-card border-border p-8 hover:border-primary transition-smooth cursor-pointer h-full">
                <div className="text-5xl mb-4">❓</div>
                <h2 className="text-2xl font-bold text-foreground mb-3">Frequently Asked Questions</h2>
                <p className="text-foreground/80 mb-6">
                  Answers to 20+ common questions about DevOps, CI/CD, containers, Kubernetes, infrastructure, and monitoring. Organized by category.
                </p>
                <div className="flex items-center gap-2 text-primary font-semibold">
                  Browse FAQ <span>→</span>
                </div>
              </Card>
            </Link>

            {/* Glossary */}
            <Link href="/resources/glossary">
              <Card className="bg-card border-border p-8 hover:border-primary transition-smooth cursor-pointer h-full">
                <div className="text-5xl mb-4">📚</div>
                <h2 className="text-2xl font-bold text-foreground mb-3">DevOps Glossary</h2>
                <p className="text-foreground/80 mb-6">
                  Essential terminology and concepts explained. 35+ terms covering CI/CD, containers, orchestration, infrastructure, security, and operations.
                </p>
                <div className="flex items-center gap-2 text-primary font-semibold">
                  View Glossary <span>→</span>
                </div>
              </Card>
            </Link>

            {/* Learning Paths */}
            <Link href="/learning-paths">
              <Card className="bg-card border-border p-8 hover:border-primary transition-smooth cursor-pointer h-full">
                <div className="text-5xl mb-4">🛤️</div>
                <h2 className="text-2xl font-bold text-foreground mb-3">Structured Learning Paths</h2>
                <p className="text-foreground/80 mb-6">
                  Progressive learning journeys from beginner to advanced. 10 complete paths covering real-world DevOps scenarios with step-by-step progression.
                </p>
                <div className="flex items-center gap-2 text-primary font-semibold">
                  Explore Paths <span>→</span>
                </div>
              </Card>
            </Link>

            {/* Tool Comparison */}
            <Link href="/tools/compare">
              <Card className="bg-card border-border p-8 hover:border-primary transition-smooth cursor-pointer h-full">
                <div className="text-5xl mb-4">⚖️</div>
                <h2 className="text-2xl font-bold text-foreground mb-3">Tool Comparison & Workflows</h2>
                <p className="text-foreground/80 mb-6">
                  Compare multiple DevOps tools side-by-side. See how tools integrate, view workflow architectures, and understand data flow between systems.
                </p>
                <div className="flex items-center gap-2 text-primary font-semibold">
                  Compare Tools <span>→</span>
                </div>
              </Card>
            </Link>

            {/* Hands-On Projects */}
            <Link href="/projects">
              <Card className="bg-card border-border p-8 hover:border-primary transition-smooth cursor-pointer h-full">
                <div className="text-5xl mb-4">🚀</div>
                <h2 className="text-2xl font-bold text-foreground mb-3">Hands-On Projects</h2>
                <p className="text-foreground/80 mb-6">
                  Build real DevOps projects. 5 complete projects with step-by-step guides: Git, Docker, Terraform, Monitoring, and complete CI/CD pipelines.
                </p>
                <div className="flex items-center gap-2 text-primary font-semibold">
                  Start Project <span>→</span>
                </div>
              </Card>
            </Link>

            {/* Best Practices */}
            <Link href="/resources/best-practices">
              <Card className="bg-card border-border p-8 hover:border-primary transition-smooth cursor-pointer h-full">
                <div className="text-5xl mb-4">⭐</div>
                <h2 className="text-2xl font-bold text-foreground mb-3">Best Practices</h2>
                <p className="text-foreground/80 mb-6">
                  Industry-proven patterns and standards. 8 practice categories covering version control, CI/CD, containers, infrastructure, security, and operations.
                </p>
                <div className="flex items-center gap-2 text-primary font-semibold">
                  View Practices <span>→</span>
                </div>
              </Card>
            </Link>

            {/* Case Studies */}
            <Link href="/resources/case-studies">
              <Card className="bg-card border-border p-8 hover:border-primary transition-smooth cursor-pointer h-full">
                <div className="text-5xl mb-4">🏆</div>
                <h2 className="text-2xl font-bold text-foreground mb-3">Case Studies</h2>
                <p className="text-foreground/80 mb-6">
                  Real-world examples from companies at scale. 6+ case studies from Netflix, Amazon, Uber, Spotify, Google, and Airbnb showing their DevOps journey.
                </p>
                <div className="flex items-center gap-2 text-primary font-semibold">
                  Read Case Studies <span>→</span>
                </div>
              </Card>
            </Link>

            {/* Analytics */}
            <Link href="/analytics">
              <Card className="bg-card border-border p-8 hover:border-primary transition-smooth cursor-pointer h-full">
                <div className="text-5xl mb-4">📊</div>
                <h2 className="text-2xl font-bold text-foreground mb-3">Analytics & Statistics</h2>
                <p className="text-foreground/80 mb-6">
                  Platform overview with comprehensive statistics. See tools breakdown, project distribution, content metrics, and learning insights.
                </p>
                <div className="flex items-center gap-2 text-primary font-semibold">
                  View Analytics <span>→</span>
                </div>
              </Card>
            </Link>
          </div>

          {/* Quick Stats Section */}
          <section className="mb-16 bg-card/50 rounded-lg border border-border p-12">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">What You'll Learn</h2>
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">15+</div>
                <p className="text-foreground/80">DevOps Tools Covered</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">35+</div>
                <p className="text-foreground/80">Glossary Terms</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">20+</div>
                <p className="text-foreground/80">FAQ Answers</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">10+</div>
                <p className="text-foreground/80">Learning Paths</p>
              </div>
            </div>
          </section>

          {/* Content Categories */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-8">Content by Category</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="bg-card border-border p-6">
                <h3 className="text-xl font-bold text-foreground mb-4">Getting Started</h3>
                <ul className="space-y-2 text-foreground/80">
                  <li>✓ What is DevOps?</li>
                  <li>✓ DevOps Lifecycle</li>
                  <li>✓ Core Concepts</li>
                  <li>✓ Beginner Learning Paths</li>
                  <li>✓ First Steps Guide</li>
                </ul>
              </Card>

              <Card className="bg-card border-border p-6">
                <h3 className="text-xl font-bold text-foreground mb-4">Core Technologies</h3>
                <ul className="space-y-2 text-foreground/80">
                  <li>✓ Version Control (Git)</li>
                  <li>✓ CI/CD Pipelines</li>
                  <li>✓ Containerization</li>
                  <li>✓ Orchestration</li>
                  <li>✓ Infrastructure as Code</li>
                </ul>
              </Card>

              <Card className="bg-card border-border p-6">
                <h3 className="text-xl font-bold text-foreground mb-4">Advanced Topics</h3>
                <ul className="space-y-2 text-foreground/80">
                  <li>✓ Microservices</li>
                  <li>✓ GitOps</li>
                  <li>✓ Security (DevSecOps)</li>
                  <li>✓ Monitoring & Observability</li>
                  <li>✓ Enterprise Architecture</li>
                </ul>
              </Card>
            </div>
          </section>

          {/* CTA Section */}
          <section className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg border border-border p-12 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Master DevOps?</h2>
            <p className="text-lg text-foreground/80 mb-8 max-w-2xl mx-auto">
              Choose your starting point: explore tools, follow a learning path, read guides, or dive into hands-on projects.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Button asChild size="lg">
                <Link href="/learning-paths">Start Learning Path</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/guide">Read Complete Guide</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/tools">Explore Tools</Link>
              </Button>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
