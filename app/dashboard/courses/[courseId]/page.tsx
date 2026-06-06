'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { COURSES } from '@/lib/db';
import { allCourseModules } from '@/lib/course-content';
import { ChevronRight, Play, Book, Clock, Award } from 'lucide-react';

export default function CourseDetailsPage({ params }: { params: { courseId: string } }) {
  const [course, setCourse] = useState(COURSES.find((c) => c.id === params.courseId));
  const [modules, setModules] = useState(allCourseModules[params.courseId as keyof typeof allCourseModules] || []);

  if (!course) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <p>Course not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative py-12 px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <button className="text-sm text-muted-foreground hover:text-foreground">Courses</button>
            <ChevronRight size={16} />
            <span className="text-sm">{course.title}</span>
          </div>

          <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
          <p className="text-xl text-muted-foreground mb-8">{course.description}</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-4">
              <p className="text-sm text-muted-foreground">Duration</p>
              <p className="text-lg font-semibold flex items-center gap-2">
                <Clock size={16} />
                {course.duration}
              </p>
            </div>
            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-4">
              <p className="text-sm text-muted-foreground">Level</p>
              <p className="text-lg font-semibold">{course.level}</p>
            </div>
            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-4">
              <p className="text-sm text-muted-foreground">Modules</p>
              <p className="text-lg font-semibold flex items-center gap-2">
                <Book size={16} />
                {course.modules}
              </p>
            </div>
            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-4">
              <p className="text-sm text-muted-foreground">Projects</p>
              <p className="text-lg font-semibold flex items-center gap-2">
                <Award size={16} />
                {course.projects}
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Modules Section */}
      <div className="py-12 px-6 lg:px-8 border-t border-border">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-8">Course Curriculum</h2>

          <div className="space-y-4">
            {modules.map((module, moduleIndex) => (
              <motion.div
                key={module.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: moduleIndex * 0.1 }}
                className="bg-card/50 backdrop-blur-sm border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-colors"
              >
                <div className="p-6">
                  <h3 className="text-lg font-semibold mb-2">Module {moduleIndex + 1}: {module.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{module.description}</p>

                  <div className="space-y-2">
                    {module.lessons.map((lesson, lessonIndex) => (
                      <Link
                        key={lesson.id}
                        href={`/dashboard/courses/${params.courseId}/modules/${module.id}/lessons/${lesson.id}`}
                      >
                        <motion.div
                          whileHover={{ x: 4 }}
                          className="flex items-center gap-3 p-3 rounded-lg bg-background/50 hover:bg-primary/10 transition-colors cursor-pointer"
                        >
                          <Play size={16} className="text-primary flex-shrink-0" />
                          <div className="flex-1">
                            <p className="text-sm font-medium">{lesson.title}</p>
                            <p className="text-xs text-muted-foreground">{lesson.duration} min</p>
                          </div>
                          <ChevronRight size={16} className="text-muted-foreground" />
                        </motion.div>
                      </Link>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
