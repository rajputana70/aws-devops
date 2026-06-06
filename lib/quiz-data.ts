export interface QuizData {
  id: string;
  lessonId: string;
  courseId: string;
  title: string;
  passingScore: number;
  timeLimit?: number;
  questions: QuestionData[];
}

export interface QuestionData {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

// Sample quizzes for different courses
export const quizzesData: QuizData[] = [
  {
    id: 'quiz-cloud-1',
    lessonId: 'intro-cloud-les-1-1',
    courseId: 'intro-cloud-devops',
    title: 'Cloud Computing Fundamentals Quiz',
    passingScore: 70,
    timeLimit: 15,
    questions: [
      {
        id: 'q1',
        question: 'What is cloud computing?',
        options: [
          'Storing data on physical servers',
          'Delivery of computing services over the internet',
          'Using only public networks',
          'Traditional data center management',
        ],
        correctAnswer: 1,
        explanation: 'Cloud computing is the delivery of computing services (servers, storage, databases, networking) over the internet with pay-as-you-go pricing.',
      },
      {
        id: 'q2',
        question: 'Which of the following is a deployment model?',
        options: [
          'SAAS model',
          'Public Cloud',
          'Network model',
          'Server model',
        ],
        correctAnswer: 1,
        explanation: 'Public Cloud is a deployment model. Other deployment models include Private Cloud and Hybrid Cloud.',
      },
      {
        id: 'q3',
        question: 'What is a key benefit of cloud computing?',
        options: [
          'Limited scalability',
          'High maintenance cost',
          'Pay-as-you-go pricing',
          'Fixed infrastructure',
        ],
        correctAnswer: 2,
        explanation: 'Pay-as-you-go pricing is a key benefit where you only pay for what you use, unlike traditional fixed infrastructure costs.',
      },
      {
        id: 'q4',
        question: 'Which cloud model is AWS?',
        options: [
          'Private Cloud',
          'Public Cloud',
          'On-premises',
          'Legacy system',
        ],
        correctAnswer: 1,
        explanation: 'AWS (Amazon Web Services) is a public cloud provider, offering services to the general public over the internet.',
      },
      {
        id: 'q5',
        question: 'What does IaaS stand for?',
        options: [
          'Infrastructure as a Software',
          'Infrastructure as a Service',
          'Internet as a Service',
          'Integration as a Service',
        ],
        correctAnswer: 1,
        explanation: 'IaaS stands for Infrastructure as a Service, which provides virtualized computing resources over the internet.',
      },
    ],
  },
  {
    id: 'quiz-linux-1',
    lessonId: 'linux-les-1-1',
    courseId: 'linux-fundamentals',
    title: 'Linux Basics Quiz',
    passingScore: 70,
    timeLimit: 20,
    questions: [
      {
        id: 'lq1',
        question: 'What is the root directory in Linux?',
        options: [
          '/home',
          '/root',
          '/',
          '/etc',
        ],
        correctAnswer: 2,
        explanation: 'The root directory is / (forward slash). All other directories are subdirectories of the root.',
      },
      {
        id: 'lq2',
        question: 'Which command lists files in Linux?',
        options: [
          'dir',
          'ls',
          'list',
          'show',
        ],
        correctAnswer: 1,
        explanation: 'The "ls" command lists files and directories in Linux. It shows file names, sizes, permissions, and other information.',
      },
      {
        id: 'lq3',
        question: 'What is the purpose of /home directory?',
        options: [
          'System configuration',
          'User home directories',
          'System binaries',
          'Device files',
        ],
        correctAnswer: 1,
        explanation: 'The /home directory contains user home directories where each user has their own personal directory.',
      },
      {
        id: 'lq4',
        question: 'Which directory contains system configuration files?',
        options: [
          '/home',
          '/var',
          '/etc',
          '/tmp',
        ],
        correctAnswer: 2,
        explanation: 'The /etc directory stores system configuration files and is critical for system operations.',
      },
    ],
  },
  {
    id: 'quiz-git-1',
    lessonId: 'git-les-1-1',
    courseId: 'git-github',
    title: 'Git Fundamentals Quiz',
    passingScore: 70,
    timeLimit: 15,
    questions: [
      {
        id: 'gq1',
        question: 'What is Git?',
        options: [
          'A web server',
          'A version control system',
          'A programming language',
          'A database',
        ],
        correctAnswer: 1,
        explanation: 'Git is a distributed version control system that tracks changes in source code during development.',
      },
      {
        id: 'gq2',
        question: 'Which command initializes a new Git repository?',
        options: [
          'git create',
          'git start',
          'git init',
          'git new',
        ],
        correctAnswer: 2,
        explanation: 'The "git init" command initializes a new Git repository in the current directory.',
      },
      {
        id: 'gq3',
        question: 'What is the staging area in Git?',
        options: [
          'The production server',
          'Where changes are reviewed before committing',
          'A backup location',
          'The remote repository',
        ],
        correctAnswer: 1,
        explanation: 'The staging area is where you prepare changes before committing them. Use "git add" to stage changes.',
      },
    ],
  },
  {
    id: 'quiz-docker-1',
    lessonId: 'docker-les-1-1',
    courseId: 'docker',
    title: 'Docker Fundamentals Quiz',
    passingScore: 70,
    timeLimit: 15,
    questions: [
      {
        id: 'dq1',
        question: 'What is a Docker image?',
        options: [
          'A running container',
          'A blueprint for creating containers',
          'A storage volume',
          'A network interface',
        ],
        correctAnswer: 1,
        explanation: 'A Docker image is a blueprint or template that contains all the necessary code, libraries, and dependencies to run an application.',
      },
      {
        id: 'dq2',
        question: 'What is the relationship between images and containers?',
        options: [
          'They are the same thing',
          'A container is a running instance of an image',
          'An image runs inside a container',
          'They are unrelated',
        ],
        correctAnswer: 1,
        explanation: 'A container is a running instance of a Docker image. An image is static (blueprint), while a container is dynamic (runtime).',
      },
      {
        id: 'dq3',
        question: 'Which file defines a Docker image?',
        options: [
          'Dockerignore',
          'docker-compose.yml',
          'Dockerfile',
          'Dockerconfig',
        ],
        correctAnswer: 2,
        explanation: 'A Dockerfile is a text file containing instructions to build a Docker image. It includes base image, dependencies, and commands.',
      },
    ],
  },
  {
    id: 'quiz-k8s-1',
    lessonId: 'k8s-les-1-1',
    courseId: 'kubernetes-eks',
    title: 'Kubernetes Fundamentals Quiz',
    passingScore: 70,
    timeLimit: 20,
    questions: [
      {
        id: 'kq1',
        question: 'What is Kubernetes?',
        options: [
          'A containerization tool',
          'A container orchestration platform',
          'A cloud storage service',
          'A CI/CD tool',
        ],
        correctAnswer: 1,
        explanation: 'Kubernetes (K8s) is an open-source container orchestration platform that automates deployment, scaling, and management of containerized applications.',
      },
      {
        id: 'kq2',
        question: 'What is a Pod in Kubernetes?',
        options: [
          'A cluster of nodes',
          'The smallest deployable unit',
          'A storage volume',
          'A network policy',
        ],
        correctAnswer: 1,
        explanation: 'A Pod is the smallest deployable unit in Kubernetes. It usually contains one container but can contain multiple containers.',
      },
      {
        id: 'kq3',
        question: 'What does EKS stand for?',
        options: [
          'Elastic Kubernetes Service',
          'Elastic Kubernetes Stack',
          'Elastic Key Service',
          'Elastic Kube Solution',
        ],
        correctAnswer: 0,
        explanation: 'EKS stands for Elastic Kubernetes Service, which is AWS managed Kubernetes service.',
      },
    ],
  },
];

// Helper function to get quiz by ID
export function getQuizById(quizId: string): QuizData | undefined {
  return quizzesData.find((q) => q.id === quizId);
}

// Helper function to get quizzes by lesson
export function getQuizzesByLesson(lessonId: string): QuizData[] {
  return quizzesData.filter((q) => q.lessonId === lessonId);
}

// Helper function to get quizzes by course
export function getQuizzesByCourse(courseId: string): QuizData[] {
  return quizzesData.filter((q) => q.courseId === courseId);
}
