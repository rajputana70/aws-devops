import { tools } from '@/lib/tools-data';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return tools.map((tool) => ({
    id: tool.id,
  }));
}

export default async function ToolDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const tool = tools.find(t => t.id === id);

  if (!tool) {
    notFound();
  }

  const difficultyColors = {
    beginner: 'text-green-400',
    intermediate: 'text-yellow-400',
    advanced: 'text-red-400',
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-20 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <Link href="/tools" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-8">
            <span>←</span> Back to Tools
          </Link>

          {/* Hero Section */}
          <div className="mb-12">
            <div className="flex items-start gap-6 mb-6">
              <div className="text-6xl">{tool.icon}</div>
              <div className="flex-1">
                <h1 className="text-4xl font-bold text-foreground mb-2">{tool.name}</h1>
                <div className="flex gap-3 flex-wrap">
                  <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium">
                    {tool.category}
                  </span>
                  <span className={`px-3 py-1 rounded-full bg-muted text-sm font-medium ${difficultyColors[tool.difficulty]}`}>
                    {tool.difficulty.charAt(0).toUpperCase() + tool.difficulty.slice(1)}
                  </span>
                </div>
              </div>
            </div>
            <p className="text-lg text-foreground/80">{tool.longDescription}</p>
          </div>

          {/* Quick Links */}
          <div className="grid md:grid-cols-2 gap-4 mb-12">
            <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
              <a href={tool.documentationUrl} target="_blank" rel="noopener noreferrer">
                View Documentation →
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={tool.documentationUrl} target="_blank" rel="noopener noreferrer">
                Visit Official Website →
              </a>
            </Button>
          </div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Column */}
            <div className="space-y-8">
              {/* Advantages */}
              <Card className="bg-card border-border p-6">
                <h2 className="text-2xl font-bold text-foreground mb-4">Advantages</h2>
                <ul className="space-y-3">
                  {tool.advantages.map((advantage, index) => (
                    <li key={index} className="flex gap-3">
                      <span className="text-primary font-bold min-w-fit">✓</span>
                      <span className="text-foreground/80">{advantage}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              {/* Setup Guide */}
              <Card className="bg-card border-border p-6">
                <h2 className="text-2xl font-bold text-foreground mb-4">Quick Setup Guide</h2>
                <div className="bg-muted rounded p-4 font-mono text-sm text-foreground/80 overflow-x-auto">
                  {tool.setupGuide.split('\n').map((line, index) => (
                    <div key={index}>{line}</div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Right Column */}
            <div className="space-y-8">
              {/* Disadvantages */}
              <Card className="bg-card border-border p-6">
                <h2 className="text-2xl font-bold text-foreground mb-4">Disadvantages</h2>
                <ul className="space-y-3">
                  {tool.disadvantages.map((disadvantage, index) => (
                    <li key={index} className="flex gap-3">
                      <span className="text-accent font-bold min-w-fit">⚠</span>
                      <span className="text-foreground/80">{disadvantage}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              {/* Labs */}
              <Card className="bg-card border-border p-6">
                <h2 className="text-2xl font-bold text-foreground mb-4">Hands-On Labs</h2>
                <ul className="space-y-3">
                  {tool.labs.map((lab, index) => (
                    <li key={index} className="pb-3" style={{ borderBottom: index < tool.labs.length - 1 ? '1px solid var(--border)' : 'none' }}>
                      <p className="font-semibold text-foreground text-sm">→ {typeof lab === 'string' ? lab : lab.title}</p>
                      {typeof lab !== 'string' && <p className="text-xs text-foreground/60 mt-1">{lab.description}</p>}
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>

          {/* Common Commands Section */}
          <div className="mt-12 pt-12 border-t border-border">
            <h2 className="text-2xl font-bold text-foreground mb-6">Common Commands</h2>
            <div className="grid lg:grid-cols-2 gap-6">
              {tool.commonCommands?.map((cmd, index) => (
                <Card key={index} className="bg-card border-border p-4">
                  <div className="bg-muted rounded p-3 font-mono text-sm text-primary mb-3 overflow-x-auto">
                    {cmd.command}
                  </div>
                  <p className="text-sm text-foreground/80">{cmd.description}</p>
                </Card>
              ))}
            </div>
          </div>

          {/* Use Cases Section */}
          <div className="mt-12 pt-12 border-t border-border">
            <h2 className="text-2xl font-bold text-foreground mb-6">Real-World Use Cases</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {tool.useCases?.map((useCase, index) => (
                <div key={index} className="flex gap-3 p-3 bg-card/50 rounded border border-border/50">
                  <span className="text-primary font-bold text-lg">•</span>
                  <span className="text-foreground/80">{useCase}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Setup Guides Section */}
          <div className="mt-12 pt-12 border-t border-border">
            <h2 className="text-2xl font-bold text-foreground mb-6">Setup Guides</h2>
            <div className="grid lg:grid-cols-2 gap-6">
              <Card className="bg-card border-border p-6">
                <h3 className="text-lg font-bold text-foreground mb-3">Basic Setup</h3>
                <div className="bg-muted rounded p-4 font-mono text-sm text-foreground/80 overflow-x-auto space-y-1">
                  {tool.basicSetup?.split('\n').map((line, index) => (
                    <div key={index}>{line}</div>
                  ))}
                </div>
              </Card>
              <Card className="bg-card border-border p-6">
                <h3 className="text-lg font-bold text-foreground mb-3">Advanced Setup</h3>
                <div className="bg-muted rounded p-4 font-mono text-sm text-foreground/80 overflow-x-auto space-y-1">
                  {tool.advancedSetup?.split('\n').map((line, index) => (
                    <div key={index}>{line}</div>
                  ))}
                </div>
              </Card>
            </div>
          </div>

          {/* Best Practices Section */}
          <div className="mt-12 pt-12 border-t border-border">
            <h2 className="text-2xl font-bold text-foreground mb-6">Best Practices</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {tool.bestPractices?.map((practice, index) => (
                <div key={index} className="flex gap-3 p-3 bg-secondary/10 rounded border border-secondary/20">
                  <span className="text-secondary font-bold text-lg">✓</span>
                  <span className="text-foreground/80">{practice}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Related Tools Section */}
          <div className="mt-16 pt-12 border-t border-border">
            <h2 className="text-2xl font-bold text-foreground mb-6">Related Tools</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {tool.relatedTools && tool.relatedTools.length > 0
                ? tool.relatedTools
                    .map(toolName => tools.find(t => t.name === toolName))
                    .filter(Boolean)
                    .slice(0, 4)
                    .map(relatedTool => (
                      <Link key={relatedTool?.id} href={`/tools/${relatedTool?.id}`}>
                        <Card className="bg-card border-border p-4 hover:border-primary transition-smooth cursor-pointer h-full">
                          <div className="text-3xl mb-2">{relatedTool?.icon}</div>
                          <h3 className="font-bold text-foreground text-sm">{relatedTool?.name}</h3>
                          <p className="text-xs text-foreground/60 mt-1">{relatedTool?.category}</p>
                        </Card>
                      </Link>
                    ))
                : tools
                    .filter(t => t.category === tool.category && t.id !== tool.id)
                    .slice(0, 4)
                    .map(relatedTool => (
                      <Link key={relatedTool.id} href={`/tools/${relatedTool.id}`}>
                        <Card className="bg-card border-border p-4 hover:border-primary transition-smooth cursor-pointer h-full">
                          <div className="text-3xl mb-2">{relatedTool.icon}</div>
                          <h3 className="font-bold text-foreground text-sm">{relatedTool.name}</h3>
                          <p className="text-xs text-foreground/60 mt-1">{relatedTool.category}</p>
                        </Card>
                      </Link>
                    ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
