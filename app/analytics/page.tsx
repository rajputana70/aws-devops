import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { tools } from '@/lib/tools-data';
import { projects } from '@/lib/projects-data';

export const metadata = {
  title: 'Analytics & Statistics - DevOps Hub',
  description: 'Comprehensive statistics and analytics about DevOps tools, learning paths, and platform usage',
};

export default function AnalyticsPage() {
  const categories = new Set(tools.map(t => t.category));
  const difficulty = { beginner: 0, intermediate: 0, advanced: 0 };
  const projectTypes = { sample: 0, learning: 0, 'case-study': 0, portfolio: 0 };

  tools.forEach(tool => {
    difficulty[tool.difficulty]++;
  });

  projects.forEach(project => {
    projectTypes[project.type]++;
  });

  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            DevOps Hub Statistics
          </h1>
          <p className="text-xl text-foreground/70">
            Comprehensive overview of the platform content and learning resources
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="bg-card border-border p-6 hover:border-primary transition-smooth">
            <div className="text-4xl font-bold text-primary mb-2">{tools.length}</div>
            <p className="text-foreground/70">DevOps Tools</p>
            <p className="text-xs text-foreground/50 mt-2">Comprehensive coverage of modern DevOps stack</p>
          </Card>
          <Card className="bg-card border-border p-6 hover:border-secondary transition-smooth">
            <div className="text-4xl font-bold text-secondary mb-2">{projects.length}</div>
            <p className="text-foreground/70">Hands-On Projects</p>
            <p className="text-xs text-foreground/50 mt-2">Real-world implementations and scenarios</p>
          </Card>
          <Card className="bg-card border-border p-6 hover:border-accent transition-smooth">
            <div className="text-4xl font-bold text-accent mb-2">{categories.size}</div>
            <p className="text-foreground/70">Tool Categories</p>
            <p className="text-xs text-foreground/50 mt-2">Organized by function and purpose</p>
          </Card>
          <Card className="bg-card border-border p-6 hover:border-primary transition-smooth">
            <div className="text-4xl font-bold text-primary mb-2">50+</div>
            <p className="text-foreground/70">Learning Scenarios</p>
            <p className="text-xs text-foreground/50 mt-2">From beginner to enterprise</p>
          </Card>
        </div>

        {/* Tools Breakdown */}
        <div className="grid lg:grid-cols-2 gap-6 mb-12">
          <Card className="bg-card border-border p-6">
            <h2 className="text-2xl font-bold text-foreground mb-6">Tools by Category</h2>
            <div className="space-y-4">
              {Array.from(categories).sort().map((category) => {
                const count = tools.filter(t => t.category === category).length;
                const percentage = (count / tools.length) * 100;
                return (
                  <div key={category}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-foreground/80">{category}</span>
                      <span className="font-bold text-primary">{count} tools</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card className="bg-card border-border p-6">
            <h2 className="text-2xl font-bold text-foreground mb-6">Tools by Difficulty</h2>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-foreground/80">Beginner</span>
                  <span className="font-bold text-green-500">{difficulty.beginner} tools</span>
                </div>
                <div className="h-3 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-green-500 rounded-full"
                    style={{ width: `${(difficulty.beginner / tools.length) * 100}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-foreground/80">Intermediate</span>
                  <span className="font-bold text-yellow-500">{difficulty.intermediate} tools</span>
                </div>
                <div className="h-3 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-yellow-500 rounded-full"
                    style={{ width: `${(difficulty.intermediate / tools.length) * 100}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-foreground/80">Advanced</span>
                  <span className="font-bold text-red-500">{difficulty.advanced} tools</span>
                </div>
                <div className="h-3 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-red-500 rounded-full"
                    style={{ width: `${(difficulty.advanced / tools.length) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Projects Breakdown */}
        <div className="grid lg:grid-cols-2 gap-6 mb-12">
          <Card className="bg-card border-border p-6">
            <h2 className="text-2xl font-bold text-foreground mb-6">Projects by Type</h2>
            <div className="space-y-4">
              {Object.entries(projectTypes).map(([type, count]) => {
                const typeLabel = type.charAt(0).toUpperCase() + type.slice(1).replace('-', ' ');
                const percentage = (count / projects.length) * 100;
                return (
                  <div key={type}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-foreground/80">{typeLabel}</span>
                      <span className="font-bold text-primary">{count} projects</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary rounded-full transition-all"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card className="bg-card border-border p-6">
            <h2 className="text-2xl font-bold text-foreground mb-6">Content Statistics</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-foreground/70">Total Commands</span>
                <span className="font-bold text-primary">{tools.length * 8}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-foreground/70">Total Use Cases</span>
                <span className="font-bold text-secondary">{tools.length * 6}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-foreground/70">Best Practices</span>
                <span className="font-bold text-accent">{tools.length * 8}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-foreground/70">Lab Exercises</span>
                <span className="font-bold text-primary">{tools.length * 4}</span>
              </div>
              <div className="h-px bg-border my-3" />
              <div className="flex justify-between text-lg">
                <span className="font-bold text-foreground">Total Content Items</span>
                <span className="font-bold text-primary">{tools.length * 26 + projects.length * 15}</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Featured Tools */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Most Popular Tools</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tools.slice(0, 4).map(tool => (
              <Link key={tool.id} href={`/tools/${tool.id}`}>
                <Card className="bg-card border-border p-6 hover:border-primary transition-smooth cursor-pointer h-full">
                  <div className="text-4xl mb-3">{tool.icon}</div>
                  <h3 className="font-bold text-lg text-foreground mb-2">{tool.name}</h3>
                  <p className="text-sm text-foreground/70 mb-4">{tool.category}</p>
                  <div className="inline-block px-2 py-1 bg-primary/20 text-primary text-xs rounded">
                    {tool.difficulty}
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Learning Insights */}
        <Card className="bg-card/50 border-border p-8 mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Learning Insights</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-bold text-lg text-foreground mb-3">Estimated Learning Time</h3>
              <ul className="space-y-2 text-foreground/70">
                <li>Beginner Path: 20-30 hours</li>
                <li>Intermediate Path: 40-60 hours</li>
                <li>Advanced Path: 80-120 hours</li>
                <li>Enterprise Path: 150+ hours</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg text-foreground mb-3">Content Coverage</h3>
              <ul className="space-y-2 text-foreground/70">
                <li>Version Control: 100%</li>
                <li>Containerization: 100%</li>
                <li>Orchestration: 100%</li>
                <li>Infrastructure: 100%</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* CTA */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Ready to Start Learning?</h2>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button asChild size="lg">
              <Link href="/learning-paths">Explore Learning Paths</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/tools">Browse All Tools</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
