'use client';

import Link from 'next/link';
import { tools } from '@/lib/tools-data';
import { developmentScenarios } from '@/lib/tool-workflows';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/navbar';

export default function LearningPathsPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20 pb-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-16">
            <h1 className="text-5xl font-bold text-foreground mb-4 text-balance">
              Structured <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Learning Paths</span>
            </h1>
            <p className="text-lg text-foreground/70 max-w-3xl">
              Choose a learning path based on your skill level and goals. Each path includes recommended tools, estimated duration, and step-by-step progression.
            </p>
          </div>

          {/* Learning Scenarios */}
          <div className="space-y-8">
            {developmentScenarios.map((scenario, index) => (
              <Card key={scenario.id} className="bg-card border-border p-8 hover:border-primary transition-smooth">
                <div className="grid lg:grid-cols-3 gap-8">
                  {/* Left Content */}
                  <div className="lg:col-span-2">
                    <div className="flex items-center gap-4 mb-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        scenario.level === 'beginner' ? 'bg-green-500/20 text-green-400' :
                        scenario.level === 'intermediate' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-red-500/20 text-red-400'
                      }`}>
                        {scenario.level.toUpperCase()}
                      </span>
                      <span className="text-sm text-foreground/60">{scenario.estimatedDuration}</span>
                    </div>
                    
                    <h2 className="text-2xl font-bold text-foreground mb-3">{scenario.title}</h2>
                    <p className="text-foreground/80 mb-6">{scenario.description}</p>

                    {/* Learning Path */}
                    <div className="mb-6">
                      <h3 className="text-lg font-bold text-foreground mb-4">Learning Progression</h3>
                      <div className="space-y-3">
                        {scenario.learningPath.map((step, stepIndex) => (
                          <div key={stepIndex} className="flex gap-4">
                            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 text-primary font-bold text-sm flex-shrink-0">
                              {stepIndex + 1}
                            </div>
                            <div className="pt-1">
                              <p className="text-foreground/80">{step}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Sidebar - Tools */}
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-4">Tools Covered</h3>
                    <div className="space-y-3">
                      {scenario.tools.map(toolName => {
                        const tool = tools.find(t => t.name === toolName);
                        return (
                          <div key={toolName} className="p-4 bg-muted/50 rounded-lg border border-border hover:border-primary transition-smooth">
                            <div className="flex items-start gap-3">
                              <span className="text-2xl">{tool?.icon}</span>
                              <div className="flex-1">
                                <Link href={`/tools/${tool?.id}`}>
                                  <p className="font-semibold text-foreground hover:text-primary transition">{toolName}</p>
                                </Link>
                                <p className="text-xs text-foreground/60">{tool?.category}</p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* CTA Button */}
                    <Button asChild className="w-full mt-6" size="lg">
                      <Link href={`/learning-paths/${scenario.id}`}>
                        Start Learning
                      </Link>
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Tips Section */}
          <div className="mt-20 pt-20 border-t border-border">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Tips for Success</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="bg-card border-border p-6">
                <div className="text-4xl mb-4">💡</div>
                <h3 className="text-lg font-bold text-foreground mb-3">Learn by Doing</h3>
                <p className="text-foreground/70">Hands-on projects and labs are the best way to learn DevOps. Apply concepts immediately after learning theory.</p>
              </Card>
              <Card className="bg-card border-border p-6">
                <div className="text-4xl mb-4">🔄</div>
                <h3 className="text-lg font-bold text-foreground mb-3">Practice Regularly</h3>
                <p className="text-foreground/70">DevOps skills improve with consistent practice. Set up local environments and experiment with different tools daily.</p>
              </Card>
              <Card className="bg-card border-border p-6">
                <div className="text-4xl mb-4">🤝</div>
                <h3 className="text-lg font-bold text-foreground mb-3">Connect Concepts</h3>
                <p className="text-foreground/70">Understanding how tools work together is crucial. Use the tool comparison feature to see integrations and workflows.</p>
              </Card>
            </div>
          </div>

          {/* Prerequisites Section */}
          <div className="mt-16 p-8 bg-muted/50 rounded-lg border border-border">
            <h3 className="text-2xl font-bold text-foreground mb-4">Prerequisites by Level</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h4 className="text-lg font-bold text-green-400 mb-3">Beginner</h4>
                <ul className="space-y-2 text-foreground/70 text-sm">
                  <li>• Linux command line basics</li>
                  <li>• Git fundamentals</li>
                  <li>• Basic shell scripting</li>
                  <li>• Understanding of networking basics</li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-bold text-yellow-400 mb-3">Intermediate</h4>
                <ul className="space-y-2 text-foreground/70 text-sm">
                  <li>• Advanced Linux/Unix</li>
                  <li>• Git workflows and branching</li>
                  <li>• Container concepts</li>
                  <li>• Python or Bash scripting</li>
                  <li>• Networking and DNS knowledge</li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-bold text-red-400 mb-3">Advanced</h4>
                <ul className="space-y-2 text-foreground/70 text-sm">
                  <li>• Deep Linux expertise</li>
                  <li>• Strong programming skills</li>
                  <li>• Cloud platform knowledge</li>
                  <li>• Architecture design experience</li>
                  <li>• Security best practices</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
