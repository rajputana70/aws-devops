'use client';

import { motion } from 'framer-motion';
import { Copy, Download, Terminal } from 'lucide-react';
import { useState } from 'react';

export default function DockerPage() {
  const [copied, setCopied] = useState('');

  const commands = [
    { label: 'Run a container', cmd: 'docker run -it ubuntu:20.04 /bin/bash' },
    { label: 'Build an image', cmd: 'docker build -t myimage:1.0 .' },
    { label: 'List containers', cmd: 'docker ps -a' },
    { label: 'List images', cmd: 'docker images' },
    { label: 'Stop container', cmd: 'docker stop <container-id>' },
    { label: 'Remove container', cmd: 'docker rm <container-id>' },
    { label: 'View logs', cmd: 'docker logs <container-id>' },
    { label: 'Execute command', cmd: 'docker exec -it <container-id> /bin/bash' },
  ];

  const copyToClipboard = (cmd: string, label: string) => {
    navigator.clipboard.writeText(cmd);
    setCopied(label);
    setTimeout(() => setCopied(''), 2000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="py-20 px-6 lg:px-8 border-b border-border"
      >
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-4">Docker</h1>
          <p className="text-xl text-muted-foreground mb-6">
            Containerization platform for building, shipping, and running applications in containers.
          </p>
          <div className="flex gap-4">
            <button className="px-6 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg font-semibold transition-colors flex items-center gap-2">
              <Download size={18} />
              Install Docker
            </button>
            <button className="px-6 py-2 border border-border rounded-lg hover:bg-card transition-colors">
              View Documentation
            </button>
          </div>
        </div>
      </motion.div>

      {/* Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="py-12 px-6 lg:px-8 border-b border-border"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">What is Docker?</h2>
          <p className="text-foreground/80 leading-relaxed mb-4">
            Docker is a containerization platform that packages your application and all its dependencies into a standardized unit called a container. Containers are lightweight, portable, and ensure consistency across different environments.
          </p>
          <p className="text-foreground/80 leading-relaxed">
            Unlike virtual machines, containers share the host OS kernel, making them more efficient. Docker uses images as blueprints and containers as running instances of those images.
          </p>
        </div>
      </motion.div>

      {/* Architecture */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="py-12 px-6 lg:px-8 border-b border-border"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Docker Architecture</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card/50 border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-3">Docker Client</h3>
              <p className="text-sm text-muted-foreground">Command-line interface to interact with Docker daemon. Used to build, run, and manage containers.</p>
            </div>
            <div className="bg-card/50 border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-3">Docker Daemon</h3>
              <p className="text-sm text-muted-foreground">Background service that manages containers, images, volumes, and networks.</p>
            </div>
            <div className="bg-card/50 border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-3">Docker Registry</h3>
              <p className="text-sm text-muted-foreground">Repository of Docker images. Docker Hub is the default public registry.</p>
            </div>
            <div className="bg-card/50 border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-3">Dockerfile</h3>
              <p className="text-sm text-muted-foreground">Text file containing instructions to build a Docker image automatically.</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Commands */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="py-12 px-6 lg:px-8 border-b border-border"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Essential Docker Commands</h2>
          <div className="space-y-3">
            {commands.map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ x: 4 }}
                className="bg-card/50 border border-border rounded-lg p-4 hover:border-primary/50 transition-colors"
              >
                <p className="text-sm font-semibold mb-2">{item.label}</p>
                <div className="flex items-center justify-between bg-black/50 rounded p-3 font-mono text-sm text-green-300">
                  <code>{item.cmd}</code>
                  <button
                    onClick={() => copyToClipboard(item.cmd, item.label)}
                    className="ml-2 p-1 hover:bg-white/10 rounded transition-colors"
                  >
                    <Copy size={16} />
                  </button>
                </div>
                {copied === item.label && <p className="text-xs text-green-500 mt-2">Copied!</p>}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Dockerfile Example */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="py-12 px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Sample Dockerfile</h2>
          <div className="bg-black/50 border border-border rounded-lg p-6 overflow-x-auto">
            <pre className="text-sm text-green-300 font-mono">{`FROM ubuntu:20.04

# Set working directory
WORKDIR /app

# Install dependencies
RUN apt-get update && apt-get install -y \\
    python3 \\
    pip

# Copy application files
COPY . .

# Install Python dependencies
RUN pip install -r requirements.txt

# Expose port
EXPOSE 8000

# Run application
CMD ["python3", "app.py"]`}</pre>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
