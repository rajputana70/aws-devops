import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary"></div>
            <span className="font-bold text-lg text-foreground">DevOps Hub</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/tools" className="text-foreground/80 hover:text-foreground transition">Tools</Link>
            <Link href="/roadmap" className="text-foreground/80 hover:text-foreground transition">Roadmap</Link>
            <Button asChild variant="outline" size="sm">
              <Link href="/tools">Get Started</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 text-center">
        <div className="max-w-3xl mx-auto animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            Master Modern <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">DevOps</span>
          </h1>
          <p className="text-xl text-foreground/70 mb-8 text-balance">
            Comprehensive learning platform for DevOps tools, technologies, and best practices. From version control to orchestration, learn everything you need.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button asChild size="lg">
              <Link href="/tools">Explore Tools</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/tools/compare">Compare Tools</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/roadmap">Learning Roadmap</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-card/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center animate-fade-in">Why DevOps Hub?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-card border-border p-6 animate-slide-in-up hover:border-primary transition-smooth" style={{ animationDelay: '0.1s' }}>
              <div className="text-3xl mb-4">📚</div>
              <h3 className="font-bold text-lg text-foreground mb-3">Comprehensive Learning</h3>
              <p className="text-foreground/70">In-depth guides, setup instructions, and practical labs for each tool.</p>
            </Card>
            <Card className="bg-card border-border p-6 animate-slide-in-up hover:border-primary transition-smooth" style={{ animationDelay: '0.2s' }}>
              <div className="text-3xl mb-4">🎯</div>
              <h3 className="font-bold text-lg text-foreground mb-3">Structured Roadmap</h3>
              <p className="text-foreground/70">Follow a curated learning path from beginner to advanced DevOps expert.</p>
            </Card>
            <Card className="bg-card border-border p-6 animate-slide-in-up hover:border-primary transition-smooth" style={{ animationDelay: '0.3s' }}>
              <div className="text-3xl mb-4">⚡</div>
              <h3 className="font-bold text-lg text-foreground mb-3">Quick Reference</h3>
              <p className="text-foreground/70">Fast access to documentation links and setup guides for each tool.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Tools Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Featured Tools</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {['Git', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins', 'AWS', 'Prometheus', 'Ansible'].map((tool) => (
              <Card key={tool} className="bg-card border-border p-6 hover:border-primary transition cursor-pointer">
                <div className="text-4xl mb-3">✨</div>
                <h3 className="font-bold text-foreground">{tool}</h3>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-20 px-4 bg-card/50">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4 text-center">Hands-On Projects</h2>
            <p className="text-lg text-foreground/70 text-center max-w-2xl mx-auto">Learn by doing with our curated projects covering sample implementations, learning progressions, real industry case studies, and portfolio-building projects.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link href="/projects?type=sample">
              <Card className="bg-card border-border p-6 hover:border-primary transition-smooth cursor-pointer h-full flex flex-col">
                <div className="text-4xl mb-3">🔨</div>
                <h3 className="font-bold text-lg text-foreground mb-2">Sample Projects</h3>
                <p className="text-foreground/70 text-sm flex-grow">Real-world implementations showing how to use each tool effectively</p>
              </Card>
            </Link>
            <Link href="/projects?type=learning">
              <Card className="bg-card border-border p-6 hover:border-primary transition-smooth cursor-pointer h-full flex flex-col">
                <div className="text-4xl mb-3">📚</div>
                <h3 className="font-bold text-lg text-foreground mb-2">Learning Projects</h3>
                <p className="text-foreground/70 text-sm flex-grow">Progressive projects from beginner to advanced with increasing complexity</p>
              </Card>
            </Link>
            <Link href="/projects?type=case-study">
              <Card className="bg-card border-border p-6 hover:border-primary transition-smooth cursor-pointer h-full flex flex-col">
                <div className="text-4xl mb-3">🏢</div>
                <h3 className="font-bold text-lg text-foreground mb-2">Case Studies</h3>
                <p className="text-foreground/70 text-sm flex-grow">Real industry examples showing DevOps at scale from leading companies</p>
              </Card>
            </Link>
            <Link href="/projects?type=portfolio">
              <Card className="bg-card border-border p-6 hover:border-primary transition-smooth cursor-pointer h-full flex flex-col">
                <div className="text-4xl mb-3">⭐</div>
                <h3 className="font-bold text-lg text-foreground mb-2">Portfolio Projects</h3>
                <p className="text-foreground/70 text-sm flex-grow">Showcase projects to build and add to your professional portfolio</p>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Workflow Architectures Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4 text-center">Common DevOps Workflows</h2>
            <p className="text-lg text-foreground/70 text-center max-w-2xl mx-auto">See how tools work together in real-world scenarios and architectures.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Link href="/tools/compare?workflow=ci-cd-pipeline">
              <Card className="bg-card border-border p-6 hover:border-primary transition-smooth cursor-pointer h-full">
                <h3 className="font-bold text-lg text-foreground mb-3">Complete CI/CD Pipeline</h3>
                <p className="text-foreground/70 text-sm mb-4">Git → Jenkins → Docker → Kubernetes → Prometheus → Grafana</p>
                <p className="text-xs text-foreground/60">Build, test, containerize, deploy, and monitor automatically</p>
              </Card>
            </Link>
            <Link href="/tools/compare?workflow=infrastructure-as-code">
              <Card className="bg-card border-border p-6 hover:border-primary transition-smooth cursor-pointer h-full">
                <h3 className="font-bold text-lg text-foreground mb-3">Infrastructure as Code</h3>
                <p className="text-foreground/70 text-sm mb-4">Git → Terraform → AWS → Ansible</p>
                <p className="text-xs text-foreground/60">Provision and configure infrastructure programmatically</p>
              </Card>
            </Link>
            <Link href="/tools/compare?workflow=enterprise-monitoring">
              <Card className="bg-card border-border p-6 hover:border-primary transition-smooth cursor-pointer h-full">
                <h3 className="font-bold text-lg text-foreground mb-3">Enterprise Monitoring</h3>
                <p className="text-foreground/70 text-sm mb-4">Prometheus → Grafana → AlertManager → Nagios</p>
                <p className="text-xs text-foreground/60">Comprehensive monitoring, visualization, and alerting</p>
              </Card>
            </Link>
            <Link href="/tools/compare?workflow=configuration-management">
              <Card className="bg-card border-border p-6 hover:border-primary transition-smooth cursor-pointer h-full">
                <h3 className="font-bold text-lg text-foreground mb-3">Configuration Management</h3>
                <p className="text-foreground/70 text-sm mb-4">Git → Ansible/Chef/Puppet → Target Servers</p>
                <p className="text-xs text-foreground/60">Automate server configuration and compliance</p>
              </Card>
            </Link>
          </div>
          <div className="text-center">
            <Button asChild size="lg">
              <Link href="/tools/compare">Explore All Workflows</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Comprehensive Resources Section */}
      <section className="py-20 px-4 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Everything You Need to Learn DevOps</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Link href="/guide">
              <Card className="bg-card border-border p-6 hover:border-primary transition-smooth cursor-pointer h-full">
                <div className="text-4xl mb-3">📖</div>
                <h3 className="font-bold text-lg text-foreground mb-2">Complete Guide</h3>
                <p className="text-foreground/70 text-sm">15 tools with full setup, commands, use cases, and best practices</p>
              </Card>
            </Link>
            <Link href="/tutorials">
              <Card className="bg-card border-border p-6 hover:border-primary transition-smooth cursor-pointer h-full">
                <div className="text-4xl mb-3">🎓</div>
                <h3 className="font-bold text-lg text-foreground mb-2">Step-by-Step Tutorials</h3>
                <p className="text-foreground/70 text-sm">10+ structured tutorials from beginner to advanced</p>
              </Card>
            </Link>
            <Link href="/learning-paths">
              <Card className="bg-card border-border p-6 hover:border-primary transition-smooth cursor-pointer h-full">
                <div className="text-4xl mb-3">🛤️</div>
                <h3 className="font-bold text-lg text-foreground mb-2">Learning Paths</h3>
                <p className="text-foreground/70 text-sm">10 complete paths with progression from beginner to enterprise</p>
              </Card>
            </Link>
            <Link href="/resources/cheat-sheets">
              <Card className="bg-card border-border p-6 hover:border-primary transition-smooth cursor-pointer h-full">
                <div className="text-4xl mb-3">📋</div>
                <h3 className="font-bold text-lg text-foreground mb-2">Cheat Sheets</h3>
                <p className="text-foreground/70 text-sm">Quick reference for Git, Docker, Kubernetes, Terraform, and more</p>
              </Card>
            </Link>
            <Link href="/tools/compare">
              <Card className="bg-card border-border p-6 hover:border-primary transition-smooth cursor-pointer h-full">
                <div className="text-4xl mb-3">⚖️</div>
                <h3 className="font-bold text-lg text-foreground mb-2">Tool Comparison</h3>
                <p className="text-foreground/70 text-sm">Compare multiple tools and see how they integrate together</p>
              </Card>
            </Link>
            <Link href="/projects">
              <Card className="bg-card border-border p-6 hover:border-primary transition-smooth cursor-pointer h-full">
                <div className="text-4xl mb-3">🚀</div>
                <h3 className="font-bold text-lg text-foreground mb-2">Hands-On Projects</h3>
                <p className="text-foreground/70 text-sm">5 real projects from simple to enterprise-scale</p>
              </Card>
            </Link>
            <Link href="/resources/best-practices">
              <Card className="bg-card border-border p-6 hover:border-primary transition-smooth cursor-pointer h-full">
                <div className="text-4xl mb-3">⭐</div>
                <h3 className="font-bold text-lg text-foreground mb-2">Best Practices</h3>
                <p className="text-foreground/70 text-sm">8 categories of industry-proven patterns and standards</p>
              </Card>
            </Link>
            <Link href="/resources/case-studies">
              <Card className="bg-card border-border p-6 hover:border-primary transition-smooth cursor-pointer h-full">
                <div className="text-4xl mb-3">🏆</div>
                <h3 className="font-bold text-lg text-foreground mb-2">Case Studies</h3>
                <p className="text-foreground/70 text-sm">Real examples from Netflix, Amazon, Uber, Spotify, and more</p>
              </Card>
            </Link>
          </div>
          <div className="text-center">
            <Button asChild size="lg" className="bg-primary">
              <Link href="/resources">View All Resources</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-card/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-6">Ready to Master DevOps?</h2>
          <p className="text-lg text-foreground/70 mb-8">Choose your learning style: read guides, follow tutorials, join structured paths, or build projects.</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button asChild size="lg">
              <Link href="/learning-paths">Start Learning Path</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/tutorials">Follow Tutorials</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/projects">Build Projects</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4 text-center text-foreground/50">
        <p>DevOps Hub © 2024. A comprehensive learning platform for modern DevOps.</p>
      </footer>
    </main>
  );
}
