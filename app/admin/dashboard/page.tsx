'use client';

import { motion } from 'framer-motion';
import { COURSES } from '@/lib/db';
import { BarChart3, Users, BookOpen, Award, TrendingUp, Settings } from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboard() {
  // Mock analytics data
  const stats = [
    { label: 'Total Courses', value: COURSES.length, icon: BookOpen, change: '+2 this month' },
    { label: 'Active Students', value: '1,234', icon: Users, change: '+156 this week' },
    { label: 'Certificates Issued', value: '456', icon: Award, change: '+45 this month' },
    { label: 'Avg Completion', value: '78%', icon: TrendingUp, change: '+5% improvement' },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="border-b border-border py-8 px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold">Admin Dashboard</h1>
              <p className="text-muted-foreground mt-2">Manage courses, students, and platform analytics</p>
            </div>
            <button className="p-3 rounded-lg border border-border hover:bg-card transition-colors">
              <Settings size={20} />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="py-12 px-6 lg:px-8 border-b border-border">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-card/50 border border-border rounded-lg p-6 hover:border-primary/50 transition-colors"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 rounded-lg bg-primary/20 text-primary">
                      <Icon size={24} />
                    </div>
                    <p className="text-xs text-green-400">{stat.change}</p>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold">{stat.value}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Course Management */}
      <div className="py-12 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">Course Management</h2>
            <Link
              href="/admin/courses/create"
              className="px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg font-semibold transition-colors"
            >
              Create Course
            </Link>
          </div>

          <div className="space-y-4">
            {COURSES.map((course, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-card/50 border border-border rounded-lg p-6 hover:border-primary/50 transition-colors"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold">{course.title}</h3>
                    <p className="text-sm text-muted-foreground">{course.description}</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="px-3 py-1 text-sm bg-primary/20 text-primary rounded hover:bg-primary/30 transition-colors">
                      Edit
                    </button>
                    <button className="px-3 py-1 text-sm border border-border rounded hover:bg-card transition-colors">
                      Manage
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Level</p>
                    <p className="font-semibold">{course.level}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Modules</p>
                    <p className="font-semibold">{course.modules}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Projects</p>
                    <p className="font-semibold">{course.projects}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Duration</p>
                    <p className="font-semibold">{course.duration}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Students</p>
                    <p className="font-semibold">324</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Student Management Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="py-12 px-6 lg:px-8 border-t border-border"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">Recent Student Activity</h2>
            <Link href="/admin/students" className="text-primary hover:underline">
              View All Students
            </Link>
          </div>

          <div className="bg-card/50 border border-border rounded-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-border flex gap-4 text-sm font-semibold text-muted-foreground">
              <div className="flex-1">Student Name</div>
              <div className="flex-1">Course</div>
              <div className="flex-1">Progress</div>
              <div className="flex-1">Last Activity</div>
            </div>

            <div className="divide-y divide-border">
              {[
                { name: 'John Doe', course: 'Kubernetes & EKS', progress: 85, activity: '2 hours ago' },
                { name: 'Sarah Smith', course: 'Docker', progress: 60, activity: '5 hours ago' },
                { name: 'Mike Johnson', course: 'Terraform & IaC', progress: 45, activity: '1 day ago' },
                { name: 'Emily Chen', course: 'Jenkins & CI', progress: 92, activity: '30 mins ago' },
                { name: 'Alex Brown', course: 'Linux Fundamentals', progress: 30, activity: '3 days ago' },
              ].map((student, i) => (
                <div key={i} className="px-6 py-4 flex gap-4 text-sm hover:bg-background/50 transition-colors">
                  <div className="flex-1 font-medium">{student.name}</div>
                  <div className="flex-1 text-muted-foreground">{student.course}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-background rounded-full h-2">
                        <div
                          className="bg-primary h-full rounded-full transition-all"
                          style={{ width: `${student.progress}%` }}
                        />
                      </div>
                      <span className="text-xs font-semibold w-8">{student.progress}%</span>
                    </div>
                  </div>
                  <div className="flex-1 text-muted-foreground">{student.activity}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Analytics Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="py-12 px-6 lg:px-8 border-t border-border"
      >
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Platform Analytics</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Course Popularity */}
            <div className="bg-card/50 border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <BarChart3 size={20} />
                Most Popular Courses
              </h3>
              <div className="space-y-4">
                {[
                  { name: 'Kubernetes & EKS', students: 456 },
                  { name: 'Docker', students: 423 },
                  { name: 'Jenkins & CI', students: 389 },
                  { name: 'Terraform & IaC', students: 356 },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <p className="text-sm font-medium">{item.name}</p>
                    <div className="flex items-center gap-2">
                      <div className="w-32 bg-background rounded-full h-2">
                        <div
                          className="bg-primary h-full rounded-full"
                          style={{ width: `${(item.students / 456) * 100}%` }}
                        />
                      </div>
                      <span className="text-xs font-semibold text-muted-foreground">{item.students}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Completion Statistics */}
            <div className="bg-card/50 border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4">Completion Statistics</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Overall Completion Rate</p>
                  <div className="w-full bg-background rounded-full h-3">
                    <div className="bg-gradient-to-r from-primary to-secondary h-full rounded-full" style={{ width: '78%' }} />
                  </div>
                  <p className="text-lg font-bold mt-2">78%</p>
                </div>
                <div className="pt-4 border-t border-border">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground mb-1">Completed</p>
                      <p className="text-2xl font-bold">456</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground mb-1">In Progress</p>
                      <p className="text-2xl font-bold">234</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
