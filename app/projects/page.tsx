'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { projects } from '@/lib/projects-data';

const projectTypes = [
  { value: 'all', label: 'All Projects' },
  { value: 'sample', label: 'Sample Projects' },
  { value: 'learning', label: 'Learning Projects' },
  { value: 'case-study', label: 'Case Studies' },
  { value: 'portfolio', label: 'Portfolio Projects' }
];

const difficulties = [
  { value: 'all', label: 'All Levels' },
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' }
];

export default function ProjectsPage() {
  const [selectedType, setSelectedType] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = projects.filter(project => {
    const matchType = selectedType === 'all' || project.type === selectedType;
    const matchDifficulty = selectedDifficulty === 'all' || project.difficulty === selectedDifficulty;
    const matchSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                       project.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchType && matchDifficulty && matchSearch;
  });

  const getTypeColor = (type: string) => {
    switch(type) {
      case 'sample': return 'text-primary';
      case 'learning': return 'text-secondary';
      case 'case-study': return 'text-accent';
      case 'portfolio': return 'text-green-400';
      default: return 'text-foreground';
    }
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
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-12 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 text-balance">
              DevOps <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">Projects</span>
            </h1>
            <p className="text-xl text-foreground/70 max-w-2xl text-balance">
              Hands-on projects to master DevOps tools and build real-world solutions
            </p>
          </div>

          {/* Search and Filters */}
          <div className="mb-8 space-y-4">
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 rounded bg-card border border-border text-foreground placeholder-foreground/50 focus:outline-none focus:border-primary transition"
            />
            
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-foreground/80 mb-2">Project Type</label>
                <div className="space-y-2">
                  {projectTypes.map(type => (
                    <button
                      key={type.value}
                      onClick={() => setSelectedType(type.value)}
                      className={`block w-full text-left px-4 py-2 rounded transition ${
                        selectedType === type.value
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-card border border-border text-foreground hover:border-primary'
                      }`}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground/80 mb-2">Difficulty Level</label>
                <div className="space-y-2">
                  {difficulties.map(diff => (
                    <button
                      key={diff.value}
                      onClick={() => setSelectedDifficulty(diff.value)}
                      className={`block w-full text-left px-4 py-2 rounded transition ${
                        selectedDifficulty === diff.value
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-card border border-border text-foreground hover:border-primary'
                      }`}
                    >
                      {diff.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Projects Grid */}
          {filteredProjects.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map(project => (
                <Link key={project.id} href={`/projects/${project.id}`}>
                  <Card className="bg-card border-border p-6 hover:border-primary transition-smooth cursor-pointer h-full flex flex-col">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className={`text-sm font-semibold mb-2 ${getTypeColor(project.type)}`}>
                          {project.type.replace('-', ' ').toUpperCase()}
                        </p>
                        <h3 className="font-bold text-lg text-foreground line-clamp-2 mb-2">{project.title}</h3>
                      </div>
                    </div>

                    <p className="text-sm text-foreground/70 mb-4 flex-grow line-clamp-3">{project.description}</p>

                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-2">
                        {project.tools.slice(0, 3).map(tool => (
                          <span key={tool} className="text-xs bg-secondary/20 text-secondary px-2 py-1 rounded">
                            {tool}
                          </span>
                        ))}
                        {project.tools.length > 3 && (
                          <span className="text-xs bg-muted text-foreground/60 px-2 py-1 rounded">
                            +{project.tools.length - 3}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-border">
                        <div className="flex gap-2">
                          <span className={`text-xs font-semibold px-2 py-1 rounded ${getDifficultyColor(project.difficulty)}`}>
                            {project.difficulty}
                          </span>
                          <span className="text-xs bg-muted text-foreground/60 px-2 py-1 rounded">
                            {project.duration}
                          </span>
                        </div>
                        <Button variant="outline" size="sm" asChild>
                          <span>View</span>
                        </Button>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-lg text-foreground/70">No projects found matching your criteria.</p>
              <Button 
                variant="outline" 
                onClick={() => {
                  setSelectedType('all');
                  setSelectedDifficulty('all');
                  setSearchQuery('');
                }}
                className="mt-4"
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
