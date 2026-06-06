'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/premium/SectionHeading';
import { GradientButton } from '@/components/premium/GradientButton';
import { GlassCard } from '@/components/premium/GlassCard';
import { AnimatedCounter } from '@/components/premium/AnimatedCounter';
import { Cloud, Zap, Target, Users, Award, CheckCircle } from 'lucide-react';

export default function PremiumLandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* HERO SECTION */}
      <section className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden">
        {/* Animated gradient background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-1/2 right-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-6">
              <span className="inline-block px-4 py-2 rounded-full bg-primary/20 text-primary text-sm font-semibold border border-primary/50">
                AWS + DevOps Bootcamp
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Become a <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">Job Ready</span> AWS + DevOps Engineer
            </h1>

            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Master AWS, Docker, Kubernetes, Terraform, Jenkins and Real Cloud Projects with Hands-on Training. Start your journey to becoming a professional DevOps engineer today.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <GradientButton variant="primary" size="lg">
                Start Learning
              </GradientButton>
              <GradientButton variant="outline" size="lg">
                Download Roadmap
              </GradientButton>
            </div>

            <div className="mt-10 flex items-center gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span>Hands-on Projects</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span>24/7 Support</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span>Job Placement</span>
              </div>
            </div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative w-full aspect-square rounded-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl border border-white/10 backdrop-blur"></div>

              {/* Floating tech badges */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute top-10 left-10 glass rounded-xl px-4 py-3 text-sm font-semibold"
              >
                AWS
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
                className="absolute top-1/3 right-10 glass rounded-xl px-4 py-3 text-sm font-semibold"
              >
                Docker
              </motion.div>

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                className="absolute bottom-1/3 left-1/4 glass rounded-xl px-4 py-3 text-sm font-semibold"
              >
                Kubernetes
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: 1.5 }}
                className="absolute bottom-10 right-1/4 glass rounded-xl px-4 py-3 text-sm font-semibold"
              >
                Terraform
              </motion.div>

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: 2 }}
                className="absolute top-1/2 right-10 glass rounded-xl px-4 py-3 text-sm font-semibold"
              >
                Jenkins
              </motion.div>

              {/* Center illustration placeholder */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <Cloud className="w-24 h-24 text-primary/40 mx-auto mb-4" />
                  <p className="text-muted-foreground text-sm">DevOps Dashboard</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TRUST/STATS SECTION */}
      <section className="py-20 px-4 bg-card/20 backdrop-blur">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            title="Trusted by Thousands"
            subtitle="Join thousands of students who have successfully launched their DevOps careers"
          />

          <div className="grid md:grid-cols-5 gap-6 mt-12">
            {[
              { value: 5000, label: 'Students', suffix: '+' },
              { value: 50, label: 'Real Projects', suffix: '+' },
              { value: 100, label: 'Labs', suffix: '+' },
              { value: 24, label: '/7 Support', suffix: '' },
              { value: 100, label: 'Job Ready', suffix: '%' },
            ].map((stat, i) => (
              <GlassCard key={i} delay={i * 0.1} hover={false}>
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold mb-2">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-muted-foreground">{stat.label}</p>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <SectionHeading
            title="Ready to Transform Your Career?"
            subtitle="Join our premium AWS + DevOps bootcamp and become job-ready in 6-12 months"
            accent="GET STARTED TODAY"
          />

          <div className="mt-10 flex flex-col sm:flex-row gap-6 justify-center">
            <GradientButton variant="primary" size="lg">
              Enroll Now
            </GradientButton>
            <GradientButton variant="outline" size="lg">
              Download Syllabus
            </GradientButton>
          </div>
        </div>
      </section>
    </div>
  );
}
