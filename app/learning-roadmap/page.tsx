'use client';

import { motion } from 'framer-motion';
import { CheckCircle, Circle, Lock, ArrowRight, Trophy, Zap } from 'lucide-react';
import Link from 'next/link';

interface RoadmapNode {
  id: string;
  title: string;
  description: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  completed: boolean;
  locked: boolean;
  prerequisites: string[];
  course: string;
  path: string;
}

const roadmapData: RoadmapNode[] = [
  {
    id: 'cloud-basics',
    title: 'Cloud Fundamentals',
    description: 'Introduction to cloud computing and AWS',
    level: 'beginner',
    completed: true,
    locked: false,
    prerequisites: [],
    course: 'intro-cloud-devops',
    path: '/dashboard/courses/intro-cloud-devops',
  },
  {
    id: 'linux-basics',
    title: 'Linux Fundamentals',
    description: 'Master Linux OS, command line, and scripting',
    level: 'beginner',
    completed: true,
    locked: false,
    prerequisites: [],
    course: 'linux-fundamentals',
    path: '/dashboard/courses/linux-fundamentals',
  },
  {
    id: 'git-mastery',
    title: 'Git & GitHub',
    description: 'Version control and collaboration',
    level: 'beginner',
    completed: false,
    locked: false,
    prerequisites: ['linux-basics'],
    course: 'git-github',
    path: '/dashboard/courses/git-github',
  },
  {
    id: 'docker-mastery',
    title: 'Docker',
    description: 'Containerization and image management',
    level: 'intermediate',
    completed: false,
    locked: false,
    prerequisites: ['linux-basics'],
    course: 'docker',
    path: '/dashboard/courses/docker',
  },
  {
    id: 'terraform-iac',
    title: 'Terraform & IaC',
    description: 'Infrastructure as Code and automation',
    level: 'intermediate',
    completed: false,
    locked: false,
    prerequisites: ['cloud-basics'],
    course: 'terraform-cloudformation',
    path: '/dashboard/courses/terraform-cloudformation',
  },
  {
    id: 'jenkins-ci',
    title: 'Jenkins & CI',
    description: 'Continuous Integration pipelines',
    level: 'intermediate',
    completed: false,
    locked: false,
    prerequisites: ['git-mastery'],
    course: 'jenkins-ci',
    path: '/dashboard/courses/jenkins-ci',
  },
  {
    id: 'kubernetes',
    title: 'Kubernetes & EKS',
    description: 'Container orchestration at scale',
    level: 'advanced',
    completed: false,
    locked: false,
    prerequisites: ['docker-mastery'],
    course: 'kubernetes-eks',
    path: '/dashboard/courses/kubernetes-eks',
  },
  {
    id: 'cicd-advanced',
    title: 'Advanced CI/CD',
    description: 'Complex deployment pipelines and strategies',
    level: 'advanced',
    completed: false,
    locked: true,
    prerequisites: ['jenkins-ci', 'terraform-iac'],
    course: 'cicd-deployment',
    path: '/dashboard/courses/cicd-deployment',
  },
  {
    id: 'ansible',
    title: 'Ansible',
    description: 'Configuration management and automation',
    level: 'intermediate',
    completed: false,
    locked: false,
    prerequisites: ['linux-basics'],
    course: 'ansible',
    path: '/dashboard/courses/ansible',
  },
  {
    id: 'monitoring',
    title: 'Monitoring & Logging',
    description: 'Observability and system monitoring',
    level: 'intermediate',
    completed: false,
    locked: false,
    prerequisites: ['cloud-basics'],
    course: 'monitoring-logging',
    path: '/dashboard/courses/monitoring-logging',
  },
  {
    id: 'devsecops',
    title: 'Security & DevSecOps',
    description: 'Security practices and compliance',
    level: 'advanced',
    completed: false,
    locked: true,
    prerequisites: ['cicd-advanced', 'kubernetes'],
    course: 'security-devsecops',
    path: '/dashboard/courses/security-devsecops',
  },
];

const getLevelColor = (level: 'beginner' | 'intermediate' | 'advanced') => {
  switch (level) {
    case 'beginner':
      return 'from-green-500 to-emerald-500';
    case 'intermediate':
      return 'from-blue-500 to-cyan-500';
    case 'advanced':
      return 'from-purple-500 to-pink-500';
  }
};

export default function LearningRoadmapPage() {
  const completedCount = roadmapData.filter((n) => n.completed).length;
  const totalCount = roadmapData.length;
  const progressPercentage = (completedCount / totalCount) * 100;

  const beginnerPath = roadmapData.filter((n) => n.level === 'beginner');
  const intermediateePath = roadmapData.filter((n) => n.level === 'intermediate');
  const advancedPath = roadmapData.filter((n) => n.level === 'advanced');

  const RoadmapCard = ({ node, index }: { node: RoadmapNode; index: number }) => {
    const gradient = getLevelColor(node.level);

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05 }}
      >
        <Link href={node.locked ? '#' : node.path}>
          <div
            className={`relative group cursor-pointer ${
              node.locked ? 'opacity-50 cursor-not-allowed' : 'hover:border-primary/50'
            }`}
          >
            {/* Background gradient */}
            <div className={`absolute inset-0 bg-gradient-to-r ${gradient} opacity-0 group-hover:opacity-10 rounded-lg transition-opacity`} />

            {/* Card */}
            <div className="relative bg-card/50 border border-border rounded-lg p-6 transition-all">
              {/* Completion Status */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  {node.completed ? (
                    <CheckCircle className="text-green-500" size={24} />
                  ) : node.locked ? (
                    <Lock className="text-muted-foreground" size={24} />
                  ) : (
                    <Circle className="text-muted-foreground group-hover:text-primary transition-colors" size={24} />
                  )}
                </div>
                <span
                  className={`text-xs px-3 py-1 rounded-full font-semibold ${
                    node.level === 'beginner'
                      ? 'bg-green-500/20 text-green-300'
                      : node.level === 'intermediate'
                        ? 'bg-blue-500/20 text-blue-300'
                        : 'bg-purple-500/20 text-purple-300'
                  }`}
                >
                  {node.level}
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="text-lg font-semibold mb-2">{node.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{node.description}</p>

              {/* Prerequisites */}
              {node.prerequisites.length > 0 && (
                <div className="text-xs text-muted-foreground mb-4 pb-4 border-t border-border pt-4">
                  <p className="font-semibold mb-2">Prerequisites:</p>
                  <div className="flex flex-wrap gap-2">
                    {node.prerequisites.map((prereq) => {
                      const prereqNode = roadmapData.find((n) => n.id === prereq);
                      return (
                        <span key={prereq} className="bg-background/50 rounded px-2 py-1">
                          {prereqNode?.title}
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Action */}
              {!node.locked && (
                <button className={`w-full py-2 rounded text-sm font-semibold transition-colors ${
                  node.completed
                    ? 'bg-green-500/20 text-green-300 hover:bg-green-500/30'
                    : 'bg-primary/20 text-primary hover:bg-primary/30'
                }`}>
                  {node.completed ? '✓ Completed' : 'Start Learning'}
                </button>
              )}
            </div>
          </div>
        </Link>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="py-16 px-6 lg:px-8 border-b border-border text-center"
      >
        <h1 className="text-5xl font-bold mb-4">DevOps Learning Roadmap</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
          Master AWS DevOps from beginner to advanced. Follow the structured learning path with prerequisites and milestones.
        </p>

        {/* Progress */}
        <div className="inline-flex flex-col items-center gap-4 bg-card/50 border border-border rounded-lg p-8">
          <div className="flex items-center gap-3">
            <Zap className="text-yellow-500" size={24} />
            <div>
              <p className="text-lg font-semibold">
                {completedCount} / {totalCount} Courses Completed
              </p>
              <p className="text-sm text-muted-foreground">Keep up the momentum!</p>
            </div>
          </div>
          <div className="w-80 bg-background rounded-full h-3">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercentage}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="bg-gradient-to-r from-primary to-secondary h-full rounded-full"
            />
          </div>
          <p className="text-xs text-muted-foreground">{Math.round(progressPercentage)}% Complete</p>
        </div>
      </motion.div>

      {/* Beginner Path */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="py-12 px-6 lg:px-8 border-b border-border"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-green-500" />
            Beginner Level
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {beginnerPath.map((node, i) => (
              <RoadmapCard key={node.id} node={node} index={i} />
            ))}
          </div>
        </div>
      </motion.section>

      {/* Intermediate Path */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="py-12 px-6 lg:px-8 border-b border-border"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-blue-500" />
            Intermediate Level
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {intermediateePath.map((node, i) => (
              <RoadmapCard key={node.id} node={node} index={i} />
            ))}
          </div>
        </div>
      </motion.section>

      {/* Advanced Path */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="py-12 px-6 lg:px-8 border-b border-border"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-purple-500" />
            Advanced Level
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {advancedPath.map((node, i) => (
              <RoadmapCard key={node.id} node={node} index={i} />
            ))}
          </div>
        </div>
      </motion.section>

      {/* Milestones & Achievements */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="py-12 px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <Trophy size={32} className="text-yellow-500" />
            Milestones & Achievements
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Cloud Apprentice', desc: 'Complete all beginner courses', icon: '☁️' },
              { title: 'Container Master', desc: 'Master Docker & Kubernetes', icon: '🐳' },
              { title: 'DevOps Engineer', desc: 'Complete advanced path', icon: '⚙️' },
            ].map((milestone, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.02 }}
                className="bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/30 rounded-lg p-6 text-center"
              >
                <div className="text-4xl mb-3">{milestone.icon}</div>
                <h3 className="text-lg font-semibold mb-2">{milestone.title}</h3>
                <p className="text-sm text-muted-foreground">{milestone.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
    </div>
  );
}
