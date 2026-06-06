'use client';

import Link from 'next/link';
import { tools } from '@/lib/tools-data';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/navbar';
import { useState } from 'react';

export default function GuidePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = Array.from(new Set(tools.map(t => t.category)));
  
  const filteredTools = selectedCategory === 'all' 
    ? tools 
    : tools.filter(t => t.category === selectedCategory);

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20 pb-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-16">
            <h1 className="text-5xl font-bold text-foreground mb-4 text-balance">
              Complete DevOps <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Technology Guide</span>
            </h1>
            <p className="text-lg text-foreground/70 max-w-3xl">
              A comprehensive reference for every DevOps tool. Learn setup procedures, common commands, use cases, best practices, and real-world applications.
            </p>
          </div>

          {/* Category Filter */}
          <div className="mb-12">
            <h2 className="text-lg font-bold text-foreground mb-4">Filter by Category</h2>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-4 py-2 rounded-lg font-semibold transition ${
                  selectedCategory === 'all'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-card border border-border hover:border-primary'
                }`}
              >
                All Tools ({tools.length})
              </button>
              {categories.map(category => {
                const count = tools.filter(t => t.category === category).length;
                return (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-lg font-semibold transition ${
                      selectedCategory === category
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-card border border-border hover:border-primary'
                    }`}
                  >
                    {category} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tools Grid */}
          <div className="space-y-8">
            {filteredTools.map((tool, index) => (
              <Card key={tool.id} className="bg-card border-border p-8 hover:border-primary transition-smooth">
                <div className="grid lg:grid-cols-4 gap-8">
                  {/* Main Content */}
                  <div className="lg:col-span-3">
                    <div className="flex items-start gap-4 mb-6">
                      <div className="text-5xl">{tool.icon}</div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h2 className="text-3xl font-bold text-foreground">{tool.name}</h2>
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                            tool.difficulty === 'beginner' ? 'bg-green-500/20 text-green-400' :
                            tool.difficulty === 'intermediate' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-red-500/20 text-red-400'
                          }`}>
                            {tool.difficulty}
                          </span>
                        </div>
                        <p className="text-foreground/70 mb-2">{tool.description}</p>
                        <p className="text-sm text-foreground/60">Category: {tool.category} | Version: {tool.version}</p>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-foreground/80 mb-6 leading-relaxed">{tool.longDescription}</p>

                    {/* Quick Facts */}
                    <div className="grid md:grid-cols-2 gap-4 mb-8 p-4 bg-muted/50 rounded-lg border border-border">
                      <div>
                        <p className="text-sm font-bold text-foreground/80 mb-2">Documentation</p>
                        <a href={tool.documentationUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                          Official Docs →
                        </a>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-foreground/80 mb-2">Latest Version</p>
                        <p className="text-foreground/70">{tool.version} ({tool.releaseDate})</p>
                      </div>
                    </div>

                    {/* Key Features */}
                    <div className="mb-8">
                      <h3 className="text-lg font-bold text-foreground mb-4">Key Advantages</h3>
                      <ul className="grid md:grid-cols-2 gap-3">
                        {tool.advantages.slice(0, 6).map((advantage, i) => (
                          <li key={i} className="flex gap-2">
                            <span className="text-primary font-bold">✓</span>
                            <span className="text-foreground/80">{advantage}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Setup Guide Preview */}
                    <div className="mb-8">
                      <h3 className="text-lg font-bold text-foreground mb-3">Quick Setup</h3>
                      <div className="bg-background rounded p-4 font-mono text-sm text-foreground/80 overflow-x-auto mb-4">
                        {tool.basicSetup.split('\n').slice(0, 3).map((line, i) => (
                          <div key={i}>{line}</div>
                        ))}
                      </div>
                      <Button asChild variant="outline">
                        <Link href={`/tools/${tool.id}`}>View Full Setup Guide</Link>
                      </Button>
                    </div>
                  </div>

                  {/* Sidebar */}
                  <div className="space-y-6">
                    {/* Common Use Cases */}
                    <div>
                      <h3 className="font-bold text-foreground mb-3">Top Use Cases</h3>
                      <ul className="space-y-2">
                        {tool.useCases.slice(0, 4).map((useCase, i) => (
                          <li key={i} className="text-sm text-foreground/70 flex gap-2">
                            <span className="text-secondary">→</span>
                            <span>{useCase}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Commands */}
                    <div>
                      <h3 className="font-bold text-foreground mb-3">Common Commands</h3>
                      <div className="space-y-2 max-h-64 overflow-y-auto">
                        {tool.commonCommands.slice(0, 5).map((cmd, i) => (
                          <div key={i} className="text-xs bg-background rounded p-2">
                            <p className="text-primary font-mono">{cmd.command}</p>
                            <p className="text-foreground/60">{cmd.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Related Tools */}
                    <div>
                      <h3 className="font-bold text-foreground mb-3">Works With</h3>
                      <div className="flex flex-wrap gap-2">
                        {tool.relatedTools.map(related => (
                          <span key={related} className="bg-secondary/20 text-secondary px-2 py-1 rounded text-xs font-semibold">
                            {related}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="space-y-2 pt-4 border-t border-border">
                      <Button asChild className="w-full">
                        <Link href={`/tools/${tool.id}`}>Learn in Depth</Link>
                      </Button>
                      <Button asChild variant="outline" className="w-full">
                        <Link href={`/tools/compare?tools=${tool.id}`}>Compare</Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Footer Note */}
          <div className="mt-20 pt-20 border-t border-border text-center">
            <p className="text-foreground/70 mb-4">
              Total tools available: {tools.length}
            </p>
            <Button asChild size="lg">
              <Link href="/tools/compare">Compare Tools</Link>
            </Button>
          </div>
        </div>
      </main>
    </>
  );
}
