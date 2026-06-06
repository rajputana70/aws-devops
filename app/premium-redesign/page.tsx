'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Download, PlayCircle } from 'lucide-react'
import { SectionHeading } from '@/components/premium/SectionHeading'
import { GradientButton } from '@/components/premium/GradientButton'
import { GlassCard } from '@/components/premium/GlassCard'
import { AnimatedCounter } from '@/components/premium/AnimatedCounter'
import { FloatingTerminal } from '@/components/premium/FloatingTerminal'
import { DevOpsVisualization } from '@/components/premium/DevOpsVisualization'

export default function PremiumRedesign() {
  return (
    <div className="bg-background text-foreground min-h-screen overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 md:px-8">
        {/* Animated background grid */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-transparent"></div>
        </div>

        {/* Floating elements */}
        <motion.div
          className="absolute top-20 right-10 w-96 h-96 rounded-full bg-primary/10 blur-3xl"
          animate={{ y: [0, 40, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-secondary/10 blur-3xl"
          animate={{ y: [0, -40, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
        />

        <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h1 className="text-6xl md:text-7xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
                  Build • Deploy
                </span>
                <br />
                <span className="bg-gradient-to-r from-secondary via-primary to-secondary bg-clip-text text-transparent">
                  Scale • Automate
                </span>
              </h1>

              <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                Master AWS & DevOps with real cloud infrastructure, Kubernetes deployments, CI/CD pipelines, and production-grade projects.
              </p>
            </div>

            {/* Trust signals */}
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                Hands-on Real Projects
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-secondary"></div>
                24/7 Community Support
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                Job Ready Training
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <GradientButton variant="primary" size="lg">
                Start Learning
                <ArrowRight className="w-4 h-4" />
              </GradientButton>
              <GradientButton variant="outline" size="lg">
                <Download className="w-4 h-4" />
                Download Roadmap
              </GradientButton>
            </div>
          </motion.div>

          {/* Right: Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-full min-h-96"
          >
            {/* Floating command snippets */}
            <FloatingTerminal
              command="kubectl get pods"
              output={[
                'NAME                     READY   STATUS',
                'nginx-deployment-12345   1/1     Running',
                'postgres-db-7890        1/1     Running',
                'redis-cache-4567        1/1     Running',
              ]}
              delay={0.3}
              position="top-right"
            />

            <FloatingTerminal
              command="docker ps"
              output={[
                'CONTAINER ID   IMAGE            STATUS',
                'abc123def      nginx:latest     Up 2 hours',
                'xyz789def      postgres:15      Up 1 hour',
              ]}
              delay={0.5}
              position="bottom-left"
            />

            <FloatingTerminal
              command="terraform apply"
              output={[
                '✓ aws_instance.web: Creation complete',
                '✓ aws_rds_instance.db: Creation complete',
                'Apply complete! Resources: 5 added.',
              ]}
              delay={0.7}
              position="bottom-right"
            />

            {/* Tech badges */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48"
            >
              {['AWS', 'Docker', 'K8s', 'Terraform', 'Jenkins'].map((tech, i) => (
                <motion.div
                  key={tech}
                  className="absolute w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center text-xs font-bold"
                  style={{
                    left: `calc(50% + ${Math.cos((i * 2 * Math.PI) / 5) * 80}px)`,
                    top: `calc(50% + ${Math.sin((i * 2 * Math.PI) / 5) * 80}px)`,
                  }}
                  whileHover={{ scale: 1.2 }}
                >
                  {tech}
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Trust Stats Section */}
      <section className="py-20 px-4 md:px-8 bg-gradient-to-b from-background to-background/50">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            title="Trusted by Industry Leaders"
            subtitle="Join thousands of engineers mastering cloud infrastructure"
          />

          <div className="grid md:grid-cols-5 gap-6 mt-12">
            {[
              { value: 5000, label: 'Students', suffix: '+' },
              { value: 50, label: 'Projects', suffix: '+' },
              { value: 100, label: 'Labs', suffix: '+' },
              { value: 24, label: '/7 Support', suffix: '' },
              { value: 100, label: 'Job Ready', suffix: '%' },
            ].map((stat, i) => (
              <GlassCard key={i} delay={i * 0.1} hover={true}>
                <div className="text-center py-4">
                  <div className="text-4xl md:text-5xl font-bold mb-2 text-primary">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-muted-foreground text-sm">{stat.label}</p>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* DevOps Pipeline Section */}
      <section className="py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            title="Real DevOps Engineering"
            subtitle="Experience the complete CI/CD pipeline from code to production"
          />

          <div className="mt-12 bg-black/20 backdrop-blur border border-primary/20 rounded-2xl p-12">
            <DevOpsVisualization />
          </div>

          <p className="text-center text-muted-foreground mt-8 max-w-2xl mx-auto">
            Learn the complete DevOps workflow: version control with Git, automated testing and building with Jenkins, containerization with Docker, orchestration with Kubernetes, and deployment on AWS cloud infrastructure.
          </p>
        </div>
      </section>

      {/* Roadmap Section */}
      <section className="py-20 px-4 md:px-8 bg-gradient-to-b from-background via-primary/5 to-background">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            title="Your Learning Journey"
            subtitle="Master DevOps through structured modules and real projects"
          />

          <div className="space-y-6 mt-12">
            {[
              {
                module: 'Module 1',
                title: 'Cloud & DevOps Fundamentals',
                topics: 'DevOps principles, Cloud computing, Infrastructure',
                duration: '2 weeks',
                difficulty: 'Beginner',
                projects: 3,
              },
              {
                module: 'Module 2',
                title: 'Linux & Shell Scripting',
                topics: 'Linux OS, Terminal, Shell scripting, Commands',
                duration: '3 weeks',
                difficulty: 'Beginner',
                projects: 4,
              },
              {
                module: 'Module 3',
                title: 'Git & Version Control',
                topics: 'Git basics, GitHub, Branching, Merging',
                duration: '2 weeks',
                difficulty: 'Beginner',
                projects: 3,
              },
              {
                module: 'Module 4',
                title: 'Infrastructure as Code (Terraform)',
                topics: 'Terraform, AWS resources, IaC practices',
                duration: '4 weeks',
                difficulty: 'Intermediate',
                projects: 5,
              },
              {
                module: 'Module 5',
                title: 'CI/CD with Jenkins',
                topics: 'Jenkins pipeline, Automation, Testing',
                duration: '3 weeks',
                difficulty: 'Intermediate',
                projects: 4,
              },
              {
                module: 'Module 6',
                title: 'Docker Containerization',
                topics: 'Docker images, Containers, Registries',
                duration: '3 weeks',
                difficulty: 'Intermediate',
                projects: 5,
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <GlassCard delay={0} hover={true}>
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-xs font-bold px-3 py-1 bg-primary/20 text-primary rounded-full">
                          {item.module}
                        </span>
                        <span className="text-xs font-semibold px-3 py-1 bg-secondary/20 text-secondary rounded-full">
                          {item.difficulty}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-foreground mb-2">{item.title}</h3>
                      <p className="text-sm text-muted-foreground mb-3">{item.topics}</p>
                      <div className="flex items-center gap-6 text-xs text-muted-foreground">
                        <span>Duration: {item.duration}</span>
                        <span>{item.projects} Projects</span>
                      </div>
                    </div>
                    <motion.div
                      className="ml-4 p-3 bg-primary/10 rounded-lg"
                      whileHover={{ scale: 1.1, backgroundColor: 'rgba(182, 0, 168, 0.2)' }}
                    >
                      <ArrowRight className="w-5 h-5 text-primary" />
                    </motion.div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Showcase Section */}
      <section className="py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            title="Real-World Projects"
            subtitle="Build production-grade applications and deployments"
          />

          <div className="grid md:grid-cols-2 gap-6 mt-12">
            {[
              {
                title: 'CI/CD Pipeline Setup',
                desc: 'Build a complete GitHub to AWS deployment pipeline with Jenkins',
                tools: ['Jenkins', 'GitHub', 'Docker', 'AWS EC2'],
                difficulty: 'Intermediate',
              },
              {
                title: 'Kubernetes Deployment',
                desc: 'Deploy microservices on Kubernetes cluster with auto-scaling',
                tools: ['Kubernetes', 'Docker', 'Helm', 'AWS EKS'],
                difficulty: 'Advanced',
              },
              {
                title: 'Terraform AWS Infrastructure',
                desc: 'Create scalable AWS infrastructure using Infrastructure as Code',
                tools: ['Terraform', 'AWS', 'VPC', 'RDS'],
                difficulty: 'Intermediate',
              },
              {
                title: 'Multi-Region Deployment',
                desc: 'Deploy applications across multiple AWS regions for high availability',
                tools: ['AWS', 'CloudFormation', 'Route53', 'S3'],
                difficulty: 'Advanced',
              },
            ].map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
              >
                <GlassCard delay={0} hover={true}>
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <h3 className="text-xl font-bold text-foreground">{project.title}</h3>
                      <span className="text-xs font-bold px-3 py-1 bg-secondary/20 text-secondary rounded-full whitespace-nowrap ml-2">
                        {project.difficulty}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{project.desc}</p>
                    <div className="flex flex-wrap gap-2 pt-4">
                      {project.tools.map((tool) => (
                        <span key={tool} className="text-xs px-2 py-1 bg-primary/10 text-primary rounded">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-4 md:px-8 relative overflow-hidden">
        <motion.div
          className="absolute inset-0 opacity-30"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        >
          <div className="absolute inset-0 bg-gradient-conic from-primary via-secondary to-primary blur-3xl"></div>
        </motion.div>

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
          <SectionHeading
            title="Start Your Cloud & DevOps Journey"
            subtitle="Join engineers transforming their careers with production-grade DevOps skills"
          />

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <GradientButton variant="primary" size="lg">
              Enroll Now
              <ArrowRight className="w-4 h-4" />
            </GradientButton>
            <GradientButton variant="secondary" size="lg">
              <Download className="w-4 h-4" />
              Download Syllabus
            </GradientButton>
          </div>
        </div>
      </section>
    </div>
  )
}
