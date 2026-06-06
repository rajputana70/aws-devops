import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { projects } from '@/lib/projects-data';
import { notFound } from 'next/navigation';

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = projects.find(p => p.id === id);

  if (!project) {
    notFound();
  }

  const getTypeLabel = (type: string) => {
    return type.replace('-', ' ').toUpperCase();
  };

  const getDifficultyColor = (difficulty: string) => {
    switch(difficulty) {
      case 'beginner': return 'bg-green-900/30 text-green-300';
      case 'intermediate': return 'bg-yellow-900/30 text-yellow-300';
      case 'advanced': return 'bg-red-900/30 text-red-300';
      default: return 'bg-muted text-foreground';
    }
  };

  return (
    <main>
      <Navbar />
      <div className="pt-20 pb-12 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8 animate-fade-in">
            <Link href="/projects" className="text-primary hover:text-primary/80 transition mb-4 inline-block">
              ← Back to Projects
            </Link>
            
            <div className="flex gap-3 mb-4">
              <span className="text-sm font-semibold bg-primary/20 text-primary px-3 py-1 rounded">
                {getTypeLabel(project.type)}
              </span>
              <span className={`text-sm font-semibold px-3 py-1 rounded ${getDifficultyColor(project.difficulty)}`}>
                {project.difficulty.charAt(0).toUpperCase() + project.difficulty.slice(1)}
              </span>
              <span className="text-sm font-semibold bg-secondary/20 text-secondary px-3 py-1 rounded">
                {project.duration}
              </span>
            </div>

            <h1 className="text-5xl font-bold text-foreground mb-4 text-balance">{project.title}</h1>
            <p className="text-xl text-foreground/70 text-balance">{project.description}</p>
          </div>

          {/* Project Info Cards */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {/* Tools */}
            <Card className="bg-card border-border p-6">
              <h2 className="text-lg font-bold text-foreground mb-4">Tools Used</h2>
              <div className="flex flex-wrap gap-2">
                {project.tools.map(tool => (
                  <Link
                    key={tool}
                    href={`/tools?search=${tool}`}
                    className="text-sm bg-secondary/20 text-secondary px-3 py-1 rounded hover:bg-secondary/30 transition"
                  >
                    {tool}
                  </Link>
                ))}
              </div>
            </Card>

            {/* Duration */}
            <Card className="bg-card border-border p-6">
              <h2 className="text-lg font-bold text-foreground mb-4">Duration</h2>
              <p className="text-foreground/80">{project.duration}</p>
            </Card>
          </div>

          {/* Learning Objectives */}
          <Card className="bg-card border-border p-6 mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">Learning Objectives</h2>
            <ul className="space-y-3">
              {project.learningObjectives.map((objective, index) => (
                <li key={index} className="flex gap-3 text-foreground/80">
                  <span className="text-primary font-bold mt-1">✓</span>
                  <span>{objective}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Prerequisites */}
          <Card className="bg-card border-border p-6 mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">Prerequisites</h2>
            <ul className="space-y-3">
              {project.prerequisites.map((prerequisite, index) => (
                <li key={index} className="flex gap-3 text-foreground/80">
                  <span className="text-secondary font-bold mt-1">→</span>
                  <span>{prerequisite}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Step-by-Step Guide */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6">Step-by-Step Guide</h2>
            <div className="space-y-6">
              {project.steps.map((step, index) => (
                <Card key={index} className="bg-card border-border p-6">
                  <div className="flex gap-4 mb-4">
                    <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm flex-shrink-0">
                      {index + 1}
                    </div>
                    <div className="flex-grow">
                      <h3 className="text-lg font-bold text-foreground mb-2">{step.title}</h3>
                      <p className="text-foreground/80 mb-4">{step.description}</p>

                      {/* Commands */}
                      {step.commands && step.commands.length > 0 && (
                        <div className="mb-4">
                          <p className="text-sm font-semibold text-foreground/70 mb-2">Commands:</p>
                          <div className="bg-muted rounded p-4 font-mono text-sm text-foreground/80 space-y-1 overflow-x-auto">
                            {step.commands.map((cmd, i) => (
                              <div key={i}>{cmd}</div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Config File */}
                      {step.configFile && step.configContent && (
                        <div className="mb-4">
                          <p className="text-sm font-semibold text-foreground/70 mb-2">File: {step.configFile}</p>
                          <div className="bg-muted rounded p-4 font-mono text-xs text-foreground/80 overflow-x-auto whitespace-pre-wrap break-words">
                            {step.configContent}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Skills Gained */}
          <Card className="bg-card border-border p-6 mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">Skills Gained</h2>
            <ul className="space-y-3">
              {project.skillsGained.map((skill, index) => (
                <li key={index} className="flex gap-3 text-foreground/80">
                  <span className="text-accent font-bold mt-1">★</span>
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Resources */}
          {project.resources && project.resources.length > 0 && (
            <Card className="bg-card border-border p-6 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">Resources</h2>
              <ul className="space-y-3">
                {project.resources.map((resource, index) => (
                  <li key={index}>
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-primary/80 transition font-semibold"
                    >
                      {resource.title} →
                    </a>
                  </li>
                ))}
              </ul>
            </Card>
          )}

          {/* GitHub and CTA */}
          <div className="flex gap-4 mb-12">
            {project.githubUrl && (
              <Button asChild>
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  View on GitHub
                </a>
              </Button>
            )}
            <Button asChild variant="outline">
              <Link href="/projects">Back to Projects</Link>
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
