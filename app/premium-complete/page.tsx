'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Download, Star, TrendingUp, Award, Users } from 'lucide-react'
import { SectionHeading } from '@/components/premium/SectionHeading'
import { GradientButton } from '@/components/premium/GradientButton'
import { GlassCard } from '@/components/premium/GlassCard'
import { AnimatedCounter } from '@/components/premium/AnimatedCounter'
import { FloatingTerminal } from '@/components/premium/FloatingTerminal'
import { DevOpsVisualization } from '@/components/premium/DevOpsVisualization'
import { ToolsEcosystem } from '@/components/premium/ToolsEcosystem'

export default function PremiumComplete() {
  return (
    <div className="bg-background text-foreground min-h-screen overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 md:px-8">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-transparent"></div>
        </div>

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

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-full min-h-96"
          >
            <FloatingTerminal
              command="kubectl get pods"
              output={[
                'NAME                     READY   STATUS',
                'nginx-deployment-12345   1/1     Running',
                'postgres-db-7890        1/1     Running',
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
            Learn the complete DevOps workflow: version control with Git, automated testing with Jenkins, containerization with Docker, orchestration with Kubernetes, and deployment on AWS.
          </p>
        </div>
      </section>

      {/* Tools Ecosystem Section */}
      <section className="py-20 px-4 md:px-8 bg-gradient-to-b from-background via-secondary/5 to-background">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            title="Integrated DevOps Ecosystem"
            subtitle="Master how all tools work together in modern cloud infrastructure"
          />

          <div className="mt-12 bg-black/20 backdrop-blur border border-primary/20 rounded-2xl p-12">
            <ToolsEcosystem />
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {[
              { title: 'Version Control', desc: 'Git & GitHub for code management' },
              { title: 'CI/CD Pipeline', desc: 'Jenkins & automated testing' },
              { title: 'Containerization', desc: 'Docker & image management' },
              { title: 'Orchestration', desc: 'Kubernetes & scaling' },
              { title: 'Infrastructure', desc: 'Terraform & AWS resources' },
              { title: 'Monitoring', desc: 'Prometheus & logs analytics' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard delay={0} hover={true}>
                  <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Student Outcomes Section */}
      <section className="py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            title="Career Growth & Outcomes"
            subtitle="Real results from real students"
          />

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {[
              {
                icon: TrendingUp,
                title: 'Average Salary Increase',
                value: '+45%',
                desc: 'Within 6 months of completing training',
              },
              {
                icon: Award,
                title: 'Job Placement Rate',
                value: '92%',
                desc: 'Students placed in DevOps roles',
              },
              {
                icon: Users,
                title: 'Career Support',
                value: 'Lifetime',
                desc: 'Access to job board and networking',
              },
            ].map((item, i) => {
              const IconComponent = item.icon
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.15 }}
                >
                  <GlassCard delay={0} hover={true}>
                    <div className="space-y-4">
                      <IconComponent className="w-8 h-8 text-primary" />
                      <h3 className="text-2xl font-bold text-foreground">{item.value}</h3>
                      <p className="font-semibold text-foreground">{item.title}</p>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </GlassCard>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 md:px-8 bg-gradient-to-b from-background to-background/50">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            title="What Students Say"
            subtitle="Real feedback from our learning community"
          />

          <div className="grid md:grid-cols-3 gap-6 mt-12 overflow-hidden">
            {[
              {
                name: 'Rahul Sharma',
                role: 'DevOps Engineer at TechCorp',
                avatar: '🧑‍💼',
                text: 'This bootcamp transformed my career. I went from basic AWS knowledge to deploying production Kubernetes clusters in 3 months.',
                rating: 5,
              },
              {
                name: 'Priya Patel',
                role: 'Cloud Architect at CloudScale',
                avatar: '👩‍💼',
                text: 'The hands-on projects were game-changing. I could immediately apply what I learned to my job and saw 40% productivity improvement.',
                rating: 5,
              },
              {
                name: 'Ahmed Hassan',
                role: 'Infrastructure Engineer at DevFlow',
                avatar: '🧑‍💻',
                text: 'The community support is outstanding. Any question I had was answered quickly by instructors and peers. Best learning experience ever!',
                rating: 5,
              },
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard delay={0} hover={true}>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="text-3xl">{testimonial.avatar}</div>
                      <div>
                        <p className="font-bold text-foreground">{testimonial.name}</p>
                        <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground italic">{testimonial.text}</p>
                    <div className="flex gap-1">
                      {Array(testimonial.rating)
                        .fill(null)
                        .map((_, j) => (
                          <Star key={j} className="w-4 h-4 fill-primary text-primary" />
                        ))}
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Paths Section */}
      <section className="py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            title="Choose Your Learning Path"
            subtitle="Structured curriculum from beginner to advanced"
          />

          <div className="space-y-6 mt-12">
            {[
              {
                path: 'Beginner',
                duration: '8 weeks',
                modules: 'Cloud Basics, Linux, Git',
                price: '$299',
              },
              {
                path: 'Professional',
                duration: '16 weeks',
                modules: 'Docker, Kubernetes, CI/CD, Terraform',
                price: '$599',
                featured: true,
              },
              {
                path: 'Enterprise',
                duration: '24 weeks',
                modules: 'Advanced K8s, GitOps, Security, Monitoring',
                price: '$999',
              },
            ].map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard delay={0} hover={true}>
                  <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-bold text-foreground">{plan.path}</h3>
                        {plan.featured && (
                          <span className="text-xs font-bold px-3 py-1 bg-primary/20 text-primary rounded-full">
                            Most Popular
                          </span>
                        )}
                      </div>
                      <p className="text-muted-foreground text-sm mb-3">{plan.modules}</p>
                      <p className="text-sm text-muted-foreground">{plan.duration}</p>
                    </div>
                    <div className="flex flex-col items-end gap-4">
                      <div className="text-3xl font-bold text-primary">{plan.price}</div>
                      <GradientButton
                        variant={plan.featured ? 'primary' : 'outline'}
                        size="sm"
                      >
                        Enroll Now
                        <ArrowRight className="w-4 h-4" />
                      </GradientButton>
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
            title="Start Your Cloud & DevOps Journey Today"
            subtitle="Join 5000+ engineers transforming their careers with production-grade DevOps skills"
          />

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <GradientButton variant="primary" size="lg">
              Enroll Now
              <ArrowRight className="w-4 h-4" />
            </GradientButton>
            <GradientButton variant="secondary" size="lg">
              <Download className="w-4 h-4" />
              Download Free Syllabus
            </GradientButton>
          </div>

          <p className="text-muted-foreground max-w-2xl mx-auto">
            Limited time offer: Get 30% off all plans this month. No credit card required. Cancel anytime.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 md:px-8 border-t border-border/20">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-foreground mb-4">CloudOps Academy</h3>
              <p className="text-sm text-muted-foreground">Master DevOps and cloud engineering</p>
            </div>
            {[
              { title: 'Courses', links: ['Beginner', 'Professional', 'Enterprise'] },
              { title: 'Community', links: ['Discord', 'Forum', 'Events'] },
              { title: 'Resources', links: ['Docs', 'Blog', 'FAQ'] },
            ].map((column, i) => (
              <div key={i}>
                <h4 className="font-semibold text-foreground mb-4">{column.title}</h4>
                <ul className="space-y-2">
                  {column.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm text-muted-foreground hover:text-primary">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-border/20 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2026 CloudOps Academy. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
