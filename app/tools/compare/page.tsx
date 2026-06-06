'use client';

import { useState } from 'react';
import Link from 'next/link';
import { tools } from '@/lib/tools-data';
import { workflowArchitectures, toolIntegrations } from '@/lib/tool-workflows';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/navbar';

export default function CompareToolsPage() {
  const [selectedTools, setSelectedTools] = useState<string[]>([]);
  const [selectedArchitecture, setSelectedArchitecture] = useState<string>('');

  const toggleTool = (toolId: string) => {
    setSelectedTools(prev =>
      prev.includes(toolId)
        ? prev.filter(id => id !== toolId)
        : [...prev, toolId]
    );
  };

  const selectedToolNames = selectedTools
    .map(id => tools.find(t => t.id === id)?.name)
    .filter(Boolean) as string[];

  const relevantIntegrations = toolIntegrations.filter(
    integration =>
      selectedTools.includes(tools.find(t => t.name === integration.tool1)?.id || '') &&
      selectedTools.includes(tools.find(t => t.name === integration.tool2)?.id || '')
  );

  const relevantArchitectures = workflowArchitectures.filter(arch =>
    arch.tools.some(tool => selectedToolNames.includes(tool))
  );

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20 pb-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-5xl font-bold text-foreground mb-4 text-balance">
              Tool Comparison & <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Workflow Builder</span>
            </h1>
            <p className="text-lg text-foreground/70 max-w-3xl">
              Select multiple DevOps tools to see how they integrate together, view workflow architectures, and understand data flow between tools.
            </p>
          </div>

          {/* Tool Selection Grid */}
          <Card className="bg-card border-border p-8 mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6">Select Tools to Compare</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {tools.map(tool => (
                <button
                  key={tool.id}
                  onClick={() => toggleTool(tool.id)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    selectedTools.includes(tool.id)
                      ? 'border-primary bg-primary/10'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <div className="text-3xl mb-2">{tool.icon}</div>
                  <div className="text-sm font-semibold text-foreground">{tool.name}</div>
                  <div className="text-xs text-foreground/60">{tool.category}</div>
                </button>
              ))}
            </div>
          </Card>

          {selectedTools.length > 0 && (
            <>
              {/* Comparison Table */}
              <Card className="bg-card border-border p-8 mb-12">
                <h2 className="text-2xl font-bold text-foreground mb-6">Tool Comparison Matrix</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-4 px-4 font-bold text-foreground">Property</th>
                        {selectedToolNames.map(toolName => (
                          <th key={toolName} className="text-left py-4 px-4 font-bold text-foreground">
                            {toolName}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-border/50">
                        <td className="py-4 px-4 font-semibold text-foreground/80">Category</td>
                        {selectedTools.map(id => {
                          const tool = tools.find(t => t.id === id);
                          return (
                            <td key={id} className="py-4 px-4 text-foreground/70">
                              {tool?.category}
                            </td>
                          );
                        })}
                      </tr>
                      <tr className="border-b border-border/50">
                        <td className="py-4 px-4 font-semibold text-foreground/80">Difficulty</td>
                        {selectedTools.map(id => {
                          const tool = tools.find(t => t.id === id);
                          return (
                            <td key={id} className="py-4 px-4 text-foreground/70">
                              <span className={`px-2 py-1 rounded text-xs font-semibold ${
                                tool?.difficulty === 'beginner' ? 'bg-green-500/20 text-green-400' :
                                tool?.difficulty === 'intermediate' ? 'bg-yellow-500/20 text-yellow-400' :
                                'bg-red-500/20 text-red-400'
                              }`}>
                                {tool?.difficulty}
                              </span>
                            </td>
                          );
                        })}
                      </tr>
                      <tr className="border-b border-border/50">
                        <td className="py-4 px-4 font-semibold text-foreground/80">Key Advantage</td>
                        {selectedTools.map(id => {
                          const tool = tools.find(t => t.id === id);
                          return (
                            <td key={id} className="py-4 px-4 text-foreground/70 text-xs">
                              {tool?.advantages[0]}
                            </td>
                          );
                        })}
                      </tr>
                      <tr>
                        <td className="py-4 px-4 font-semibold text-foreground/80">View Details</td>
                        {selectedTools.map(id => {
                          const tool = tools.find(t => t.id === id);
                          return (
                            <td key={id} className="py-4 px-4">
                              <Link href={`/tools/${id}`}>
                                <Button variant="outline" size="sm">Learn More</Button>
                              </Link>
                            </td>
                          );
                        })}
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Card>

              {/* Tool Integrations */}
              {relevantIntegrations.length > 0 && (
                <Card className="bg-card border-border p-8 mb-12">
                  <h2 className="text-2xl font-bold text-foreground mb-6">Tool Integrations</h2>
                  <div className="space-y-6">
                    {relevantIntegrations.map((integration, index) => (
                      <div key={index} className="p-6 bg-muted/50 rounded-lg border border-border">
                        <h3 className="text-lg font-bold text-foreground mb-3">
                          {integration.tool1} ↔ {integration.tool2}
                        </h3>
                        <p className="text-foreground/80 mb-3">{integration.integrationDescription}</p>
                        <div className="bg-background rounded p-3 mb-4 font-mono text-sm text-primary">
                          {integration.dataFlow}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {integration.bestFor.map((use, i) => (
                            <span key={i} className="bg-primary/20 text-primary px-3 py-1 rounded-full text-xs font-semibold">
                              {use}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              )}

              {/* Workflow Architectures */}
              {relevantArchitectures.length > 0 && (
                <Card className="bg-card border-border p-8 mb-12">
                  <h2 className="text-2xl font-bold text-foreground mb-6">Recommended Workflow Architectures</h2>
                  <div className="grid lg:grid-cols-2 gap-6">
                    {relevantArchitectures.map(arch => (
                      <div key={arch.id} className="p-6 bg-muted/50 rounded-lg border border-border">
                        <h3 className="text-lg font-bold text-foreground mb-2">{arch.name}</h3>
                        <p className="text-sm text-foreground/70 mb-4">{arch.description}</p>
                        <div className="bg-background rounded p-3 font-mono text-xs text-primary mb-4 overflow-x-auto">
                          {arch.diagram}
                        </div>
                        <div className="mb-4">
                          <p className="text-xs font-bold text-foreground/80 mb-2">Steps:</p>
                          <ol className="text-xs text-foreground/70 space-y-1 list-decimal list-inside">
                            {arch.steps.map((step, i) => (
                              <li key={i}>{step.name}</li>
                            ))}
                          </ol>
                        </div>
                        <div className="flex flex-wrap gap-1 mb-4">
                          {arch.tools.map(tool => (
                            <span key={tool} className="bg-secondary/20 text-secondary px-2 py-1 rounded text-xs font-semibold">
                              {tool}
                            </span>
                          ))}
                        </div>
                        <Link href={`/tools/${tools.find(t => t.name === arch.tools[0])?.id}`}>
                          <Button variant="outline" size="sm">Explore Architecture</Button>
                        </Link>
                      </div>
                    ))}
                  </div>
                </Card>
              )}

              {/* Clear Selection */}
              <div className="flex justify-center">
                <Button
                  onClick={() => setSelectedTools([])}
                  variant="outline"
                  size="lg"
                >
                  Clear Selection
                </Button>
              </div>
            </>
          )}

          {selectedTools.length === 0 && (
            <div className="text-center py-20">
              <p className="text-xl text-foreground/60 mb-8">
                Select at least 2 tools above to see integrations and recommended workflows
              </p>
              <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
                {workflowArchitectures.map(arch => (
                  <Card key={arch.id} className="bg-card border-border p-6 hover:border-primary transition-smooth">
                    <h3 className="font-bold text-foreground mb-2">{arch.name}</h3>
                    <p className="text-sm text-foreground/70 mb-4">{arch.description}</p>
                    <div className="flex flex-wrap gap-1 mb-4">
                      {arch.tools.slice(0, 3).map(tool => (
                        <span key={tool} className="bg-primary/20 text-primary px-2 py-1 rounded text-xs">
                          {tool}
                        </span>
                      ))}
                    </div>
                    <Button
                      onClick={() => {
                        const toolIds = arch.tools
                          .map(name => tools.find(t => t.name === name)?.id)
                          .filter(Boolean) as string[];
                        setSelectedTools(toolIds.slice(0, 4));
                      }}
                      variant="outline"
                      size="sm"
                    >
                      Explore
                    </Button>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
