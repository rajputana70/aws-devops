'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { allCourseModules } from '@/lib/course-content';
import { ChevronLeft, ChevronRight, Download, Bookmark, Volume2, Zap } from 'lucide-react';
import Link from 'next/link';

interface PageParams {
  courseId: string;
  moduleId: string;
  lessonId: string;
}

export default function LessonPage({ params }: { params: PageParams }) {
  const [completed, setCompleted] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);

  const modules = allCourseModules[params.courseId as keyof typeof allCourseModules] || [];
  const currentModule = modules.find((m) => m.id === params.moduleId);
  const currentLesson = currentModule?.lessons.find((l) => l.id === params.lessonId);

  if (!currentLesson || !currentModule) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-foreground">Lesson not found</p>
      </div>
    );
  }

  const moduleIndex = modules.findIndex((m) => m.id === params.moduleId);
  const lessonIndex = currentModule.lessons.findIndex((l) => l.id === params.lessonId);
  const prevLesson = lessonIndex > 0 ? currentModule.lessons[lessonIndex - 1] : null;
  const nextLesson = lessonIndex < currentModule.lessons.length - 1 ? currentModule.lessons[lessonIndex + 1] : null;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            {/* Video Player */}
            <div className="relative bg-black rounded-lg overflow-hidden mb-6 aspect-video flex items-center justify-center border border-border">
              <div className="text-center">
                <p className="text-muted-foreground mb-4">Video Player</p>
                <p className="text-sm text-muted-foreground">{currentLesson.duration} minutes</p>
              </div>
            </div>

            {/* Video Controls */}
            <div className="flex justify-between items-center mb-6 bg-card/50 backdrop-blur-sm border border-border rounded-lg p-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPlaybackSpeed(playbackSpeed === 2 ? 1 : playbackSpeed + 0.25)}
                  className="px-3 py-1 bg-primary/20 text-primary rounded hover:bg-primary/30 text-sm"
                >
                  {playbackSpeed}x
                </button>
                <button className="p-2 hover:bg-card rounded transition-colors">
                  <Volume2 size={18} />
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setBookmarked(!bookmarked)}
                  className={`p-2 rounded transition-colors ${
                    bookmarked ? 'bg-primary/20 text-primary' : 'hover:bg-card'
                  }`}
                >
                  <Bookmark size={18} fill={bookmarked ? 'currentColor' : 'none'} />
                </button>
                {currentLesson.resources && currentLesson.resources.length > 0 && (
                  <button className="p-2 hover:bg-card rounded transition-colors">
                    <Download size={18} />
                  </button>
                )}
              </div>
            </div>

            {/* Lesson Details */}
            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-6 mb-6">
              <h1 className="text-3xl font-bold mb-2">{currentLesson.title}</h1>
              <p className="text-muted-foreground mb-4">{currentLesson.description}</p>

              <p className="text-sm leading-relaxed text-foreground/80 mb-6">{currentLesson.content}</p>

              {/* Resources */}
              {currentLesson.resources && currentLesson.resources.length > 0 && (
                <div className="border-t border-border pt-4 mt-4">
                  <h3 className="font-semibold mb-3">Resources</h3>
                  <div className="space-y-2">
                    {currentLesson.resources.map((resource, i) => (
                      <button
                        key={i}
                        className="flex items-center gap-2 text-primary hover:underline text-sm"
                      >
                        <Download size={14} />
                        {resource}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Exercises */}
            {currentLesson.exercises && currentLesson.exercises.length > 0 && (
              <div className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-6 mb-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Zap size={20} className="text-yellow-500" />
                  Practice Exercises
                </h3>
                <div className="space-y-4">
                  {currentLesson.exercises.map((exercise, i) => (
                    <div key={i} className="bg-background/50 rounded-lg p-4 border border-border">
                      <h4 className="font-semibold mb-1">{exercise.title}</h4>
                      <p className="text-sm text-muted-foreground mb-2">{exercise.description}</p>
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-xs px-2 py-1 rounded ${
                            exercise.difficulty === 'easy'
                              ? 'bg-green-500/20 text-green-300'
                              : exercise.difficulty === 'medium'
                                ? 'bg-yellow-500/20 text-yellow-300'
                                : 'bg-red-500/20 text-red-300'
                          }`}
                        >
                          {exercise.difficulty}
                        </span>
                        <button className="text-xs text-primary hover:underline">Try Exercise</button>
                      </div>
                      {exercise.codeTemplate && (
                        <pre className="mt-3 bg-black/50 rounded p-3 text-xs overflow-auto max-h-32 text-green-300 font-mono">
                          {exercise.codeTemplate}
                        </pre>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Completion & Navigation */}
            <div className="flex gap-4">
              {prevLesson ? (
                <Link
                  href={`/dashboard/courses/${params.courseId}/modules/${params.moduleId}/lessons/${prevLesson.id}`}
                  className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-card transition-colors"
                >
                  <ChevronLeft size={16} />
                  Previous
                </Link>
              ) : (
                <button disabled className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg opacity-50 cursor-not-allowed">
                  <ChevronLeft size={16} />
                  Previous
                </button>
              )}

              <button
                onClick={() => setCompleted(!completed)}
                className={`flex-1 px-4 py-2 rounded-lg font-semibold transition-colors ${
                  completed
                    ? 'bg-green-600 hover:bg-green-700 text-white'
                    : 'bg-primary hover:bg-primary/90 text-white'
                }`}
              >
                {completed ? '✓ Completed' : 'Mark as Complete'}
              </button>

              {nextLesson ? (
                <Link
                  href={`/dashboard/courses/${params.courseId}/modules/${params.moduleId}/lessons/${nextLesson.id}`}
                  className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg transition-colors"
                >
                  Next
                  <ChevronRight size={16} />
                </Link>
              ) : (
                <button disabled className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg opacity-50 cursor-not-allowed">
                  Next
                  <ChevronRight size={16} />
                </button>
              )}
            </div>
          </motion.div>
        </div>

        {/* Sidebar - Lesson Navigation */}
        <div className="lg:col-span-1">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="sticky top-6 bg-card/50 backdrop-blur-sm border border-border rounded-lg p-4 max-h-96 overflow-y-auto"
          >
            <h3 className="font-bold mb-4">Course Content</h3>

            <div className="space-y-2">
              {currentModule.lessons.map((lesson, idx) => (
                <Link
                  key={lesson.id}
                  href={`/dashboard/courses/${params.courseId}/modules/${params.moduleId}/lessons/${lesson.id}`}
                >
                  <div
                    className={`p-2 rounded cursor-pointer text-sm transition-colors ${
                      lesson.id === params.lessonId
                        ? 'bg-primary/20 text-primary font-semibold'
                        : 'hover:bg-background/50 text-muted-foreground'
                    }`}
                  >
                    {idx + 1}. {lesson.title}
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
