'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { StatsWidget } from '@/components/dashboard/StatsWidget';
import { CourseCard } from '@/components/dashboard/CourseCard';
import { COURSES } from '@/lib/db';
import { motion } from 'framer-motion';
import { BookOpen, Trophy, TrendingUp, Clock } from 'lucide-react';

interface Progress {
  userId: string;
  courseId: string;
  completedModules: number;
  completedProjects: number;
  lastAccessed: number;
  certificateEarned: boolean;
}

export default function DashboardHome() {
  const { user } = useAuth();
  const [enrolledCourses, setEnrolledCourses] = useState<string[]>([]);
  const [progress, setProgress] = useState<Progress[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch enrolled courses
        const profileRes = await fetch('/api/user/profile');
        if (profileRes.ok) {
          const profileData = await profileRes.json();
          setEnrolledCourses(profileData.user.enrolledCourses || []);
        }

        // Fetch progress
        const progressRes = await fetch('/api/user/progress');
        if (progressRes.ok) {
          const progressData = await progressRes.json();
          setProgress(progressData.progress || []);
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleEnroll = async (courseId: string) => {
    try {
      const response = await fetch('/api/user/enroll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseId }),
      });

      if (response.ok) {
        const data = await response.json();
        setEnrolledCourses(data.courses.map((c: any) => c.id));
      }
    } catch (error) {
      console.error('Enrollment failed:', error);
    }
  };

  const calculateStats = () => {
    const totalCourses = enrolledCourses.length;
    const completedCourses = progress.filter((p) => p.certificateEarned).length;
    const totalProgress = progress.reduce((sum, p) => {
      const course = COURSES.find((c) => c.id === p.courseId);
      if (!course) return sum;
      return sum + (p.completedModules / course.modules) * 100;
    }, 0);
    const avgProgress = totalCourses > 0 ? Math.round(totalProgress / totalCourses) : 0;

    return { totalCourses, completedCourses, avgProgress };
  };

  const stats = calculateStats();

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl font-bold text-[#D7E2EA] mb-2">Welcome to Your Dashboard</h1>
        <p className="text-[#8B92A8]">Track your progress and continue learning</p>
      </motion.div>

      {/* Stats grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
      >
        <StatsWidget
          icon={<BookOpen size={24} />}
          label="Enrolled Courses"
          value={stats.totalCourses}
          subtext={`${enrolledCourses.length} courses in progress`}
          color="magenta"
          delay={0}
        />
        <StatsWidget
          icon={<Trophy size={24} />}
          label="Certificates Earned"
          value={stats.completedCourses}
          subtext={`${stats.completedCourses} completed`}
          color="purple"
          delay={0.1}
        />
        <StatsWidget
          icon={<TrendingUp size={24} />}
          label="Overall Progress"
          value={`${stats.avgProgress}%`}
          subtext="Keep learning"
          color="blue"
          delay={0.2}
        />
        <StatsWidget
          icon={<Clock size={24} />}
          label="Learning Streak"
          value="12 days"
          subtext="Keep it going!"
          delay={0.3}
        />
      </motion.div>

      {/* Courses section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <h2 className="text-2xl font-bold text-[#D7E2EA] mb-6">Your Enrolled Courses</h2>
        {enrolledCourses.length === 0 ? (
          <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-12 text-center">
            <BookOpen size={48} className="mx-auto text-[#8B92A8] mb-4" />
            <p className="text-[#8B92A8] mb-4">No courses enrolled yet</p>
            <p className="text-[#8B92A8] text-sm">Explore available courses below and start learning today</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COURSES.filter((c) => enrolledCourses.includes(c.id)).map((course, index) => {
              const courseProgress = progress.find((p) => p.courseId === course.id);
              const progressPercent = courseProgress
                ? Math.round((courseProgress.completedModules / course.modules) * 100)
                : 0;

              return (
                <CourseCard
                  key={course.id}
                  course={course}
                  isEnrolled={true}
                  progress={progressPercent}
                  delay={0.3 + index * 0.1}
                />
              );
            })}
          </div>
        )}
      </motion.div>

      {/* Available courses */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <h2 className="text-2xl font-bold text-[#D7E2EA] mb-6">Available Courses</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COURSES.filter((c) => !enrolledCourses.includes(c.id)).map((course, index) => (
            <CourseCard
              key={course.id}
              course={course}
              isEnrolled={false}
              onEnroll={handleEnroll}
              delay={0.4 + index * 0.1}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
