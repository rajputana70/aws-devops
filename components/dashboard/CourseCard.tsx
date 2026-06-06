'use client';

import { motion } from 'framer-motion';
import { Course } from '@/lib/db';

interface CourseCardProps {
  course: Course;
  progress?: number;
  isEnrolled?: boolean;
  onEnroll?: (courseId: string) => void;
  delay?: number;
}

const levelColors = {
  Beginner: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  Intermediate: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  Advanced: 'bg-red-500/20 text-red-400 border-red-500/30',
};

export function CourseCard({ course, progress = 0, isEnrolled = false, onEnroll, delay = 0 }: CourseCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      whileHover={{ y: -5 }}
      className="relative group"
    >
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#B600A8] to-[#7621B0] rounded-xl blur opacity-0 group-hover:opacity-20 transition-opacity" />

      {/* Card */}
      <div className="relative bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-6 hover:border-[#B600A8]/50 transition-all h-full flex flex-col">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-[#D7E2EA] mb-2">{course.title}</h3>
            <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full border ${levelColors[course.level]}`}>
              {course.level}
            </span>
          </div>
        </div>

        <p className="text-[#8B92A8] text-sm mb-4 flex-1">{course.description}</p>

        <div className="space-y-3">
          {/* Course stats */}
          <div className="flex gap-4 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-[#B600A8] font-semibold">{course.modules}</span>
              <span className="text-[#8B92A8]">Modules</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#B600A8] font-semibold">{course.projects}</span>
              <span className="text-[#8B92A8]">Projects</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#8B92A8]">{course.duration}</span>
            </div>
          </div>

          {/* Progress bar */}
          {isEnrolled && progress > 0 && (
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-[#8B92A8]">Progress</span>
                <span className="text-[#B600A8] font-semibold">{progress}%</span>
              </div>
              <div className="w-full h-2 bg-[#2A2A2A] rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.5 }}
                  className="h-full bg-gradient-to-r from-[#B600A8] to-[#7621B0]"
                />
              </div>
            </div>
          )}

          {/* Action button */}
          {isEnrolled ? (
            <button className="w-full py-2 bg-[#2A2A2A] text-[#B600A8] rounded-lg text-sm font-medium hover:bg-[#B600A8]/10 transition-colors">
              Continue Learning
            </button>
          ) : (
            <button
              onClick={() => onEnroll?.(course.id)}
              className="w-full py-2 bg-gradient-to-r from-[#B600A8] to-[#7621B0] text-white rounded-lg text-sm font-medium hover:shadow-lg hover:shadow-[#B600A8]/50 transition-all"
            >
              Enroll Now
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
