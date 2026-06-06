import bcryptjs from 'bcryptjs';

export interface User {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  enrolledCourses: string[];
  certificates: string[];
  progress: Record<string, number>;
  createdAt: number;
  updatedAt: number;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  modules: number;
  projects: number;
  instructor: string;
  image?: string;
}

export interface Module {
  id: string;
  courseId: string;
  title: string;
  description: string;
  order: number;
  lessons: string[];
}

export interface Lesson {
  id: string;
  moduleId: string;
  courseId: string;
  title: string;
  description: string;
  videoUrl?: string;
  duration: number; // in minutes
  order: number;
  content: string;
  resources?: string[];
  exercises?: string[];
}

export interface Quiz {
  id: string;
  lessonId: string;
  courseId: string;
  title: string;
  questions: QuizQuestion[];
  passingScore: number;
  timeLimit?: number; // in minutes
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Certificate {
  id: string;
  userId: string;
  courseId: string;
  issueDate: number;
  expiryDate?: number;
  verificationCode: string;
}

export interface LessonProgress {
  userId: string;
  lessonId: string;
  courseId: string;
  completed: boolean;
  watchedDuration: number; // in seconds
  completedAt?: number;
}

export interface QuizResult {
  userId: string;
  quizId: string;
  courseId: string;
  score: number;
  totalScore: number;
  passed: boolean;
  completedAt: number;
  answers: number[];
}

export interface StudentProgress {
  userId: string;
  courseId: string;
  completedModules: number;
  completedProjects: number;
  lastAccessed: number;
  certificateEarned: boolean;
  enrollmentDate: number;
  completionDate?: number;
  quizzesCompleted: number;
  overallProgress: number; // percentage
}

export interface UserActivity {
  id: string;
  userId: string;
  courseId: string;
  lessonId?: string;
  action: 'lesson_started' | 'lesson_completed' | 'quiz_attempted' | 'quiz_passed' | 'course_enrolled' | 'course_completed';
  timestamp: number;
}

export interface Subscription {
  userId: string;
  plan: 'free' | 'premium' | 'enterprise';
  startDate: number;
  endDate?: number;
  features: string[];
}

// Mock in-memory database
const mockUsers = new Map<string, User>();
const mockProgress = new Map<string, StudentProgress>();
const mockModules = new Map<string, Module>();
const mockLessons = new Map<string, Lesson>();
const mockQuizzes = new Map<string, Quiz>();
const mockCertificates = new Map<string, Certificate>();
const mockLessonProgress = new Map<string, LessonProgress>();
const mockQuizResults = new Map<string, QuizResult>();
const mockActivities = new Map<string, UserActivity>();
const mockSubscriptions = new Map<string, Subscription>();

// Sample courses data - 11 AWS DevOps courses
export const COURSES: Course[] = [
  {
    id: 'intro-cloud-devops',
    title: 'Introduction to Cloud Computing & DevOps',
    description: 'Master the fundamentals of cloud computing, DevOps culture, and CI/CD principles.',
    duration: '3 weeks',
    level: 'Beginner',
    modules: 8,
    projects: 2,
    instructor: 'Akash Singh',
  },
  {
    id: 'linux-fundamentals',
    title: 'Linux Fundamentals',
    description: 'Deep dive into Linux OS, command line, system administration, and shell scripting.',
    duration: '4 weeks',
    level: 'Beginner',
    modules: 10,
    projects: 3,
    instructor: 'Rajesh Kumar',
  },
  {
    id: 'git-github',
    title: 'Git & GitHub',
    description: 'Learn Git workflows, GitHub collaboration, branching strategies, and version control.',
    duration: '2 weeks',
    level: 'Beginner',
    modules: 6,
    projects: 2,
    instructor: 'Priya Sharma',
  },
  {
    id: 'terraform-cloudformation',
    title: 'Terraform & CloudFormation',
    description: 'Master Infrastructure as Code with Terraform and AWS CloudFormation.',
    duration: '4 weeks',
    level: 'Intermediate',
    modules: 9,
    projects: 3,
    instructor: 'Neha Gupta',
  },
  {
    id: 'jenkins-ci',
    title: 'Jenkins & CI',
    description: 'Build continuous integration pipelines with Jenkins and learn best practices.',
    duration: '3 weeks',
    level: 'Intermediate',
    modules: 8,
    projects: 2,
    instructor: 'Arjun Singh',
  },
  {
    id: 'cicd-deployment',
    title: 'CI/CD & Deployment',
    description: 'Advanced CI/CD patterns, deployment strategies, and automated testing.',
    duration: '4 weeks',
    level: 'Intermediate',
    modules: 9,
    projects: 3,
    instructor: 'Vikram Patel',
  },
  {
    id: 'docker',
    title: 'Docker',
    description: 'Master containerization with Docker, create images, manage containers.',
    duration: '3 weeks',
    level: 'Intermediate',
    modules: 8,
    projects: 2,
    instructor: 'Vikram Patel',
  },
  {
    id: 'kubernetes-eks',
    title: 'Kubernetes & EKS',
    description: 'Learn Kubernetes orchestration and AWS EKS for production deployments.',
    duration: '5 weeks',
    level: 'Advanced',
    modules: 11,
    projects: 4,
    instructor: 'Vikram Patel',
  },
  {
    id: 'ansible',
    title: 'Ansible',
    description: 'Automate infrastructure with Ansible, manage servers at scale.',
    duration: '3 weeks',
    level: 'Intermediate',
    modules: 7,
    projects: 2,
    instructor: 'Rajesh Kumar',
  },
  {
    id: 'monitoring-logging',
    title: 'Monitoring & Logging',
    description: 'Learn CloudWatch, ELK stack, Prometheus, and Grafana for observability.',
    duration: '3 weeks',
    level: 'Intermediate',
    modules: 8,
    projects: 2,
    instructor: 'Akash Singh',
  },
  {
    id: 'security-devsecops',
    title: 'Security & DevSecOps',
    description: 'Implement security best practices, vulnerability scanning, and secure deployments.',
    duration: '4 weeks',
    level: 'Advanced',
    modules: 9,
    projects: 3,
    instructor: 'Akash Singh',
  },
];

export async function createUser(email: string, name: string, password: string): Promise<User> {
  // Check if user exists
  const existing = Array.from(mockUsers.values()).find((u) => u.email === email);
  if (existing) {
    throw new Error('User already exists');
  }

  // Hash password
  const passwordHash = await bcryptjs.hash(password, 10);

  // Create user
  const user: User = {
    id: `user_${Date.now()}_${Math.random().toString(36).slice(2)}`,
    email,
    name,
    passwordHash,
    enrolledCourses: [],
    certificates: [],
    progress: {},
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };

  mockUsers.set(user.id, user);
  return user;
}

export async function getUserByEmail(email: string): Promise<User | null> {
  const user = Array.from(mockUsers.values()).find((u) => u.email === email);
  return user || null;
}

export async function getUserById(userId: string): Promise<User | null> {
  return mockUsers.get(userId) || null;
}

export async function verifyPassword(password: string, passwordHash: string): Promise<boolean> {
  return bcryptjs.compare(password, passwordHash);
}

export async function enrollCourse(userId: string, courseId: string): Promise<void> {
  const user = mockUsers.get(userId);
  if (!user) throw new Error('User not found');

  if (!user.enrolledCourses.includes(courseId)) {
    user.enrolledCourses.push(courseId);
    user.updatedAt = Date.now();
  }

  // Initialize progress
  const progressKey = `${userId}_${courseId}`;
  if (!mockProgress.has(progressKey)) {
    mockProgress.set(progressKey, {
      userId,
      courseId,
      completedModules: 0,
      completedProjects: 0,
      lastAccessed: Date.now(),
      certificateEarned: false,
    });
  }
}

export async function getEnrolledCourses(userId: string): Promise<Course[]> {
  const user = mockUsers.get(userId);
  if (!user) return [];

  return COURSES.filter((c) => user.enrolledCourses.includes(c.id));
}

export async function getCourseProgress(userId: string, courseId: string): Promise<StudentProgress | null> {
  const key = `${userId}_${courseId}`;
  return mockProgress.get(key) || null;
}

export async function updateCourseProgress(
  userId: string,
  courseId: string,
  completedModules: number,
  completedProjects: number
): Promise<void> {
  const key = `${userId}_${courseId}`;
  const progress = mockProgress.get(key);
  if (!progress) throw new Error('Progress record not found');

  progress.completedModules = completedModules;
  progress.completedProjects = completedProjects;
  progress.lastAccessed = Date.now();

  const course = COURSES.find((c) => c.id === courseId);
  if (course && completedModules === course.modules && completedProjects === course.projects) {
    progress.certificateEarned = true;
  }
}

export async function getUserProgress(userId: string): Promise<StudentProgress[]> {
  const user = mockUsers.get(userId);
  if (!user) return [];

  const userProgress: StudentProgress[] = [];
  mockProgress.forEach((progress) => {
    if (progress.userId === userId) {
      userProgress.push(progress);
    }
  });

  return userProgress;
}

// Module functions
export async function getModulesByCourse(courseId: string): Promise<Module[]> {
  const modules: Module[] = [];
  mockModules.forEach((mod) => {
    if (mod.courseId === courseId) modules.push(mod);
  });
  return modules.sort((a, b) => a.order - b.order);
}

export async function createModule(courseId: string, title: string, description: string, order: number): Promise<Module> {
  const module: Module = {
    id: `mod_${Date.now()}_${Math.random().toString(36).slice(2)}`,
    courseId,
    title,
    description,
    order,
    lessons: [],
  };
  mockModules.set(module.id, module);
  return module;
}

// Lesson functions
export async function getLessonsByModule(moduleId: string): Promise<Lesson[]> {
  const lessons: Lesson[] = [];
  mockLessons.forEach((lesson) => {
    if (lesson.moduleId === moduleId) lessons.push(lesson);
  });
  return lessons.sort((a, b) => a.order - b.order);
}

export async function createLesson(
  moduleId: string,
  courseId: string,
  title: string,
  description: string,
  duration: number,
  order: number,
  content: string
): Promise<Lesson> {
  const lesson: Lesson = {
    id: `lesson_${Date.now()}_${Math.random().toString(36).slice(2)}`,
    moduleId,
    courseId,
    title,
    description,
    duration,
    order,
    content,
    resources: [],
    exercises: [],
  };
  mockLessons.set(lesson.id, lesson);
  return lesson;
}

export async function getLesson(lessonId: string): Promise<Lesson | null> {
  return mockLessons.get(lessonId) || null;
}

// Quiz functions
export async function createQuiz(
  lessonId: string,
  courseId: string,
  title: string,
  questions: QuizQuestion[],
  passingScore: number
): Promise<Quiz> {
  const quiz: Quiz = {
    id: `quiz_${Date.now()}_${Math.random().toString(36).slice(2)}`,
    lessonId,
    courseId,
    title,
    questions,
    passingScore,
  };
  mockQuizzes.set(quiz.id, quiz);
  return quiz;
}

export async function getQuiz(quizId: string): Promise<Quiz | null> {
  return mockQuizzes.get(quizId) || null;
}

export async function submitQuiz(userId: string, quizId: string, answers: number[]): Promise<QuizResult> {
  const quiz = mockQuizzes.get(quizId);
  if (!quiz) throw new Error('Quiz not found');

  let score = 0;
  answers.forEach((answer, index) => {
    if (index < quiz.questions.length && answer === quiz.questions[index].correctAnswer) {
      score++;
    }
  });

  const totalScore = quiz.questions.length;
  const passed = (score / totalScore) * 100 >= quiz.passingScore;

  const result: QuizResult = {
    userId,
    quizId,
    courseId: quiz.courseId,
    score,
    totalScore,
    passed,
    completedAt: Date.now(),
    answers,
  };

  const key = `${userId}_${quizId}_${Date.now()}`;
  mockQuizResults.set(key, result);

  // Log activity
  await logActivity(userId, quiz.courseId, undefined, passed ? 'quiz_passed' : 'quiz_attempted');

  return result;
}

// Lesson progress
export async function markLessonComplete(userId: string, lessonId: string): Promise<LessonProgress> {
  const lesson = mockLessons.get(lessonId);
  if (!lesson) throw new Error('Lesson not found');

  const key = `${userId}_${lessonId}`;
  const progress: LessonProgress = {
    userId,
    lessonId,
    courseId: lesson.courseId,
    completed: true,
    watchedDuration: 0,
    completedAt: Date.now(),
  };

  mockLessonProgress.set(key, progress);

  // Log activity
  await logActivity(userId, lesson.courseId, lessonId, 'lesson_completed');

  return progress;
}

// Certificate functions
export async function generateCertificate(userId: string, courseId: string): Promise<Certificate> {
  const cert: Certificate = {
    id: `cert_${Date.now()}_${Math.random().toString(36).slice(2)}`,
    userId,
    courseId,
    issueDate: Date.now(),
    verificationCode: `CERT-${Date.now()}-${Math.random().toString(36).slice(2).toUpperCase()}`,
  };

  mockCertificates.set(cert.id, cert);

  const user = mockUsers.get(userId);
  if (user) {
    user.certificates.push(cert.id);
  }

  return cert;
}

export async function getCertificatesByUser(userId: string): Promise<Certificate[]> {
  const certs: Certificate[] = [];
  mockCertificates.forEach((cert) => {
    if (cert.userId === userId) certs.push(cert);
  });
  return certs;
}

// Activity logging
export async function logActivity(
  userId: string,
  courseId: string,
  lessonId: string | undefined,
  action: UserActivity['action']
): Promise<UserActivity> {
  const activity: UserActivity = {
    id: `activity_${Date.now()}_${Math.random().toString(36).slice(2)}`,
    userId,
    courseId,
    lessonId,
    action,
    timestamp: Date.now(),
  };

  mockActivities.set(activity.id, activity);
  return activity;
}

export async function getUserActivities(userId: string, limit: number = 10): Promise<UserActivity[]> {
  const activities: UserActivity[] = [];
  mockActivities.forEach((act) => {
    if (act.userId === userId) activities.push(act);
  });
  return activities.sort((a, b) => b.timestamp - a.timestamp).slice(0, limit);
}

// Subscription
export async function setSubscription(userId: string, plan: 'free' | 'premium' | 'enterprise'): Promise<Subscription> {
  const endDate = plan === 'free' ? undefined : Date.now() + 365 * 24 * 60 * 60 * 1000;

  const sub: Subscription = {
    userId,
    plan,
    startDate: Date.now(),
    endDate,
    features:
      plan === 'free'
        ? ['access-free-courses']
        : plan === 'premium'
          ? ['access-all-courses', 'download-resources', 'certificates', 'ad-free']
          : ['access-all-courses', 'download-resources', 'certificates', 'ad-free', 'priority-support', 'live-sessions'],
  };

  mockSubscriptions.set(userId, sub);
  return sub;
}

export async function getSubscription(userId: string): Promise<Subscription | null> {
  return mockSubscriptions.get(userId) || null;
}
