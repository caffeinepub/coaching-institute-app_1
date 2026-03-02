export type UserRole = "admin" | "student";

export interface LiveClass {
  id: string;
  title: string;
  subject: string;
  description: string;
  meetingLink: string;
  scheduledDate: string; // ISO string
  durationMinutes: number;
  isLiveNow: boolean;
  createdBy: string;
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctOptionIndex: number;
}

export interface OnlineTest {
  id: string;
  title: string;
  subject: string;
  description: string;
  timeLimitMinutes: number;
  questions: Question[];
  status: "draft" | "published" | "closed";
  createdBy: string;
  createdAt: string; // ISO string
}

export interface TestAttempt {
  id: string;
  testId: string;
  studentId: string;
  studentName: string;
  answers: number[];
  score: number;
  totalQuestions: number;
  submittedAt: string; // ISO string
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  password: string;
  grade?: string;
  phone?: string;
  enrollmentDate?: string;
  subjects?: string[];
}

export interface Note {
  id: string;
  title: string;
  subject: string;
  description: string;
  uploadDate: string;
  uploadedBy: string;
  pages: number;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  postedDate: string;
  priority: "high" | "medium" | "low";
  postedBy: string;
}

export interface TimetableEntry {
  id: string;
  subject: string;
  teacher: string;
  day: string;
  startTime: string;
  endTime: string;
  room: string;
}

export const SUBJECTS = [
  "Math",
  "Science",
  "English",
  "History",
  "Physics",
  "Chemistry",
  "Biology",
] as const;

export type Subject = (typeof SUBJECTS)[number];

export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
export type Day = (typeof DAYS)[number];

export const ADMIN_USER: User = {
  id: "admin1",
  name: "Dr. Rajesh Kumar",
  email: "admin@institute.com",
  role: "admin",
  password: "admin123",
};

export const STUDENTS: User[] = [
  {
    id: "s1",
    name: "Priya Sharma",
    email: "priya@student.com",
    role: "student",
    password: "student123",
    grade: "10th",
    phone: "9876543210",
    enrollmentDate: "2024-06-01",
    subjects: ["Math", "Science", "English"],
  },
  {
    id: "s2",
    name: "Arjun Mehta",
    email: "arjun@student.com",
    role: "student",
    password: "student123",
    grade: "11th",
    phone: "9876543211",
    enrollmentDate: "2024-06-15",
    subjects: ["Math", "Physics", "Chemistry"],
  },
  {
    id: "s3",
    name: "Ananya Singh",
    email: "ananya@student.com",
    role: "student",
    password: "student123",
    grade: "10th",
    phone: "9876543212",
    enrollmentDate: "2024-07-01",
    subjects: ["English", "History", "Science"],
  },
  {
    id: "s4",
    name: "Rohit Patel",
    email: "rohit@student.com",
    role: "student",
    password: "student123",
    grade: "12th",
    phone: "9876543213",
    enrollmentDate: "2024-05-20",
    subjects: ["Physics", "Math", "Chemistry"],
  },
  {
    id: "s5",
    name: "Sneha Nair",
    email: "sneha@student.com",
    role: "student",
    password: "student123",
    grade: "11th",
    phone: "9876543214",
    enrollmentDate: "2024-08-01",
    subjects: ["Biology", "Chemistry", "English"],
  },
];

export const NOTES: Note[] = [
  {
    id: "n1",
    title: "Quadratic Equations - Complete Guide",
    subject: "Math",
    description:
      "Comprehensive notes covering factorization, completing the square, quadratic formula, and real-world applications with solved examples.",
    uploadDate: "2025-01-10",
    uploadedBy: "Dr. Rajesh Kumar",
    pages: 24,
  },
  {
    id: "n2",
    title: "Trigonometry Fundamentals",
    subject: "Math",
    description:
      "Detailed coverage of sin, cos, tan ratios, unit circle, identities, and solving trigonometric equations with practice problems.",
    uploadDate: "2025-01-15",
    uploadedBy: "Dr. Rajesh Kumar",
    pages: 32,
  },
  {
    id: "n3",
    title: "Calculus: Limits & Derivatives",
    subject: "Math",
    description:
      "Introduction to differential calculus covering limits, continuity, and derivatives with applications in physics and engineering.",
    uploadDate: "2025-02-01",
    uploadedBy: "Dr. Rajesh Kumar",
    pages: 40,
  },
  {
    id: "n4",
    title: "Newton's Laws of Motion",
    subject: "Physics",
    description:
      "In-depth study of Newton's three laws with experiments, force diagrams, friction, and application in everyday scenarios.",
    uploadDate: "2025-01-08",
    uploadedBy: "Dr. Rajesh Kumar",
    pages: 28,
  },
  {
    id: "n5",
    title: "Electromagnetic Induction",
    subject: "Physics",
    description:
      "Faraday's law, Lenz's law, mutual and self-inductance, transformers and generators explained with circuit diagrams.",
    uploadDate: "2025-01-22",
    uploadedBy: "Dr. Rajesh Kumar",
    pages: 36,
  },
  {
    id: "n6",
    title: "Periodic Table & Chemical Bonding",
    subject: "Chemistry",
    description:
      "Modern periodic table trends, ionic bonding, covalent bonding, VSEPR theory, and molecular geometry with visual aids.",
    uploadDate: "2025-01-12",
    uploadedBy: "Dr. Rajesh Kumar",
    pages: 30,
  },
  {
    id: "n7",
    title: "Organic Chemistry: Hydrocarbons",
    subject: "Chemistry",
    description:
      "Alkanes, alkenes, alkynes - naming, properties, reactions including addition, substitution and elimination reactions.",
    uploadDate: "2025-01-28",
    uploadedBy: "Dr. Rajesh Kumar",
    pages: 42,
  },
  {
    id: "n8",
    title: "Cell Biology & Organelles",
    subject: "Biology",
    description:
      "Detailed study of eukaryotic and prokaryotic cells, organelle functions, cell cycle, mitosis and meiosis with diagrams.",
    uploadDate: "2025-01-05",
    uploadedBy: "Dr. Rajesh Kumar",
    pages: 26,
  },
  {
    id: "n9",
    title: "Genetics & Heredity",
    subject: "Biology",
    description:
      "Mendel's laws, monohybrid and dihybrid crosses, codominance, sex-linked traits, and introduction to DNA structure.",
    uploadDate: "2025-02-05",
    uploadedBy: "Dr. Rajesh Kumar",
    pages: 34,
  },
  {
    id: "n10",
    title: "Literary Devices & Analysis",
    subject: "English",
    description:
      "Comprehensive guide to metaphor, simile, alliteration, personification, irony and how to analyse prose and poetry.",
    uploadDate: "2025-01-18",
    uploadedBy: "Dr. Rajesh Kumar",
    pages: 20,
  },
  {
    id: "n11",
    title: "Essay Writing Masterclass",
    subject: "English",
    description:
      "Step-by-step approach to writing argumentative, descriptive and narrative essays with sample essays and marking rubric.",
    uploadDate: "2025-02-10",
    uploadedBy: "Dr. Rajesh Kumar",
    pages: 22,
  },
  {
    id: "n12",
    title: "World War II: Causes & Consequences",
    subject: "History",
    description:
      "Timeline of WWII from 1939-1945, key battles, political leaders, Holocaust, atomic bombing, and post-war world order.",
    uploadDate: "2025-01-20",
    uploadedBy: "Dr. Rajesh Kumar",
    pages: 38,
  },
  {
    id: "n13",
    title: "Indian Independence Movement",
    subject: "History",
    description:
      "From 1857 revolt to 1947 independence - key leaders, events, Non-Cooperation Movement, Quit India Movement and Partition.",
    uploadDate: "2025-02-03",
    uploadedBy: "Dr. Rajesh Kumar",
    pages: 44,
  },
  {
    id: "n14",
    title: "Ecosystems & Environmental Science",
    subject: "Science",
    description:
      "Food chains, food webs, ecological pyramids, nutrient cycles, biodiversity, conservation and climate change impacts.",
    uploadDate: "2025-01-25",
    uploadedBy: "Dr. Rajesh Kumar",
    pages: 28,
  },
  {
    id: "n15",
    title: "Matter & Its Properties",
    subject: "Science",
    description:
      "States of matter, physical and chemical changes, solutions, mixtures, acids, bases and salts with practical experiments.",
    uploadDate: "2025-02-08",
    uploadedBy: "Dr. Rajesh Kumar",
    pages: 32,
  },
  {
    id: "n16",
    title: "Coordinate Geometry",
    subject: "Math",
    description:
      "Distance formula, section formula, midpoint, slope of lines, equations of lines in various forms with graph problems.",
    uploadDate: "2025-02-12",
    uploadedBy: "Dr. Rajesh Kumar",
    pages: 26,
  },
  {
    id: "n17",
    title: "Thermodynamics Basics",
    subject: "Physics",
    description:
      "Laws of thermodynamics, internal energy, heat, work, specific heat capacity, calorimetry and heat transfer mechanisms.",
    uploadDate: "2025-02-15",
    uploadedBy: "Dr. Rajesh Kumar",
    pages: 30,
  },
];

export const ANNOUNCEMENTS: Announcement[] = [
  {
    id: "a1",
    title: "Annual Examination Schedule Released",
    content:
      "The annual examinations will commence from March 15, 2025. All students are required to download their admit cards from the institute portal. Exam fees must be paid by February 28, 2025. No late submissions will be accepted.",
    postedDate: "2025-02-10",
    priority: "high",
    postedBy: "Dr. Rajesh Kumar",
  },
  {
    id: "a2",
    title: "Science Exhibition - Register by Feb 25",
    content:
      "Excellence Coaching Institute is organizing its Annual Science Exhibition on March 5, 2025. Students from all grades are encouraged to participate. Registration forms available at the front desk. Maximum 3 students per project.",
    postedDate: "2025-02-08",
    priority: "medium",
    postedBy: "Dr. Rajesh Kumar",
  },
  {
    id: "a3",
    title: "Holiday Notice: Holi Festival",
    content:
      "The institute will remain closed on March 14, 2025 (Friday) on account of Holi festival. Classes scheduled for this day will be compensated on Saturday, March 15. Regular schedule resumes March 17.",
    postedDate: "2025-02-05",
    priority: "low",
    postedBy: "Dr. Rajesh Kumar",
  },
  {
    id: "a4",
    title: "New Batch Starting for 12th Grade Chemistry",
    content:
      "A new intensive batch for 12th Grade Chemistry (Organic Chemistry focus) will begin from February 20, 2025. Timings: Monday & Wednesday, 5:00 PM - 7:00 PM. Limited seats available - contact admin to register.",
    postedDate: "2025-02-01",
    priority: "medium",
    postedBy: "Dr. Rajesh Kumar",
  },
  {
    id: "a5",
    title: "Parent-Teacher Meeting - February 22",
    content:
      "The bi-annual Parent-Teacher Meeting is scheduled for February 22, 2025 from 10:00 AM to 2:00 PM. All parents are requested to attend. Progress reports will be distributed. Please RSVP by February 18.",
    postedDate: "2025-01-28",
    priority: "high",
    postedBy: "Dr. Rajesh Kumar",
  },
];

export const TIMETABLE: TimetableEntry[] = [
  // Monday
  {
    id: "t1",
    subject: "Math",
    teacher: "Dr. Rajesh Kumar",
    day: "Mon",
    startTime: "09:00",
    endTime: "10:00",
    room: "A101",
  },
  {
    id: "t2",
    subject: "Physics",
    teacher: "Prof. Meena Iyer",
    day: "Mon",
    startTime: "10:15",
    endTime: "11:15",
    room: "B205",
  },
  {
    id: "t3",
    subject: "English",
    teacher: "Ms. Divya Nair",
    day: "Mon",
    startTime: "11:30",
    endTime: "12:30",
    room: "C301",
  },
  {
    id: "t4",
    subject: "Chemistry",
    teacher: "Dr. Suresh Rao",
    day: "Mon",
    startTime: "14:00",
    endTime: "15:00",
    room: "Lab-1",
  },
  {
    id: "t5",
    subject: "History",
    teacher: "Mr. Anil Gupta",
    day: "Mon",
    startTime: "15:15",
    endTime: "16:15",
    room: "A102",
  },
  {
    id: "t6",
    subject: "Biology",
    teacher: "Dr. Priti Sharma",
    day: "Mon",
    startTime: "16:30",
    endTime: "17:30",
    room: "Lab-2",
  },
  // Tuesday
  {
    id: "t7",
    subject: "Science",
    teacher: "Prof. Meena Iyer",
    day: "Tue",
    startTime: "09:00",
    endTime: "10:00",
    room: "B206",
  },
  {
    id: "t8",
    subject: "Math",
    teacher: "Dr. Rajesh Kumar",
    day: "Tue",
    startTime: "10:15",
    endTime: "11:15",
    room: "A101",
  },
  {
    id: "t9",
    subject: "Chemistry",
    teacher: "Dr. Suresh Rao",
    day: "Tue",
    startTime: "11:30",
    endTime: "12:30",
    room: "Lab-1",
  },
  {
    id: "t10",
    subject: "English",
    teacher: "Ms. Divya Nair",
    day: "Tue",
    startTime: "14:00",
    endTime: "15:00",
    room: "C301",
  },
  {
    id: "t11",
    subject: "Physics",
    teacher: "Prof. Meena Iyer",
    day: "Tue",
    startTime: "15:15",
    endTime: "16:15",
    room: "B205",
  },
  {
    id: "t12",
    subject: "Biology",
    teacher: "Dr. Priti Sharma",
    day: "Tue",
    startTime: "16:30",
    endTime: "17:30",
    room: "Lab-2",
  },
  // Wednesday
  {
    id: "t13",
    subject: "History",
    teacher: "Mr. Anil Gupta",
    day: "Wed",
    startTime: "09:00",
    endTime: "10:00",
    room: "A102",
  },
  {
    id: "t14",
    subject: "Math",
    teacher: "Dr. Rajesh Kumar",
    day: "Wed",
    startTime: "10:15",
    endTime: "11:15",
    room: "A101",
  },
  {
    id: "t15",
    subject: "Science",
    teacher: "Prof. Meena Iyer",
    day: "Wed",
    startTime: "11:30",
    endTime: "12:30",
    room: "B206",
  },
  {
    id: "t16",
    subject: "English",
    teacher: "Ms. Divya Nair",
    day: "Wed",
    startTime: "14:00",
    endTime: "15:00",
    room: "C301",
  },
  {
    id: "t17",
    subject: "Chemistry",
    teacher: "Dr. Suresh Rao",
    day: "Wed",
    startTime: "15:15",
    endTime: "16:15",
    room: "Lab-1",
  },
  {
    id: "t18",
    subject: "Physics",
    teacher: "Prof. Meena Iyer",
    day: "Wed",
    startTime: "16:30",
    endTime: "17:30",
    room: "B205",
  },
  // Thursday
  {
    id: "t19",
    subject: "Biology",
    teacher: "Dr. Priti Sharma",
    day: "Thu",
    startTime: "09:00",
    endTime: "10:00",
    room: "Lab-2",
  },
  {
    id: "t20",
    subject: "Math",
    teacher: "Dr. Rajesh Kumar",
    day: "Thu",
    startTime: "10:15",
    endTime: "11:15",
    room: "A101",
  },
  {
    id: "t21",
    subject: "History",
    teacher: "Mr. Anil Gupta",
    day: "Thu",
    startTime: "11:30",
    endTime: "12:30",
    room: "A102",
  },
  {
    id: "t22",
    subject: "Science",
    teacher: "Prof. Meena Iyer",
    day: "Thu",
    startTime: "14:00",
    endTime: "15:00",
    room: "B206",
  },
  {
    id: "t23",
    subject: "Chemistry",
    teacher: "Dr. Suresh Rao",
    day: "Thu",
    startTime: "15:15",
    endTime: "16:15",
    room: "Lab-1",
  },
  {
    id: "t24",
    subject: "English",
    teacher: "Ms. Divya Nair",
    day: "Thu",
    startTime: "16:30",
    endTime: "17:30",
    room: "C301",
  },
  // Friday
  {
    id: "t25",
    subject: "Physics",
    teacher: "Prof. Meena Iyer",
    day: "Fri",
    startTime: "09:00",
    endTime: "10:00",
    room: "B205",
  },
  {
    id: "t26",
    subject: "Math",
    teacher: "Dr. Rajesh Kumar",
    day: "Fri",
    startTime: "10:15",
    endTime: "11:15",
    room: "A101",
  },
  {
    id: "t27",
    subject: "English",
    teacher: "Ms. Divya Nair",
    day: "Fri",
    startTime: "11:30",
    endTime: "12:30",
    room: "C301",
  },
  {
    id: "t28",
    subject: "Biology",
    teacher: "Dr. Priti Sharma",
    day: "Fri",
    startTime: "14:00",
    endTime: "15:00",
    room: "Lab-2",
  },
  {
    id: "t29",
    subject: "History",
    teacher: "Mr. Anil Gupta",
    day: "Fri",
    startTime: "15:15",
    endTime: "16:15",
    room: "A102",
  },
  {
    id: "t30",
    subject: "Science",
    teacher: "Prof. Meena Iyer",
    day: "Fri",
    startTime: "16:30",
    endTime: "17:30",
    room: "B206",
  },
  // Saturday
  {
    id: "t31",
    subject: "Math",
    teacher: "Dr. Rajesh Kumar",
    day: "Sat",
    startTime: "09:00",
    endTime: "10:30",
    room: "A101",
  },
  {
    id: "t32",
    subject: "Chemistry",
    teacher: "Dr. Suresh Rao",
    day: "Sat",
    startTime: "10:45",
    endTime: "12:15",
    room: "Lab-1",
  },
  {
    id: "t33",
    subject: "Physics",
    teacher: "Prof. Meena Iyer",
    day: "Sat",
    startTime: "13:00",
    endTime: "14:30",
    room: "B205",
  },
  {
    id: "t34",
    subject: "Biology",
    teacher: "Dr. Priti Sharma",
    day: "Sat",
    startTime: "14:45",
    endTime: "16:15",
    room: "Lab-2",
  },
];

export const ALL_USERS: User[] = [ADMIN_USER, ...STUDENTS];

// ── Live Classes seed data ──────────────────────────────────────
const now = Date.now();
const TWO_HOURS = 2 * 60 * 60 * 1000;
const ONE_DAY = 24 * 60 * 60 * 1000;
const THREE_DAYS = 3 * ONE_DAY;

export const LIVE_CLASSES: LiveClass[] = [
  {
    id: "lc1",
    title: "Maths Doubt Clearing Session",
    subject: "Math",
    description:
      "Live interactive session to clear all doubts on Calculus and Trigonometry. Bring your toughest questions!",
    meetingLink: "https://meet.google.com/abc-defg-hij",
    scheduledDate: new Date(now - 30 * 60 * 1000).toISOString(),
    durationMinutes: 90,
    isLiveNow: true,
    createdBy: "Dr. Rajesh Kumar",
  },
  {
    id: "lc2",
    title: "Physics Live Session",
    subject: "Physics",
    description:
      "Comprehensive live lecture covering Newton's Laws, Thermodynamics, and Optics with real-world examples.",
    meetingLink: "https://zoom.us/j/123456789",
    scheduledDate: new Date(now + TWO_HOURS).toISOString(),
    durationMinutes: 60,
    isLiveNow: false,
    createdBy: "Dr. Rajesh Kumar",
  },
  {
    id: "lc3",
    title: "Chemistry Revision Class",
    subject: "Chemistry",
    description:
      "Intensive revision of Organic Chemistry — reactions, mechanisms, and periodic table trends. Perfect exam prep!",
    meetingLink: "https://meet.google.com/xyz-uvwx-yz1",
    scheduledDate: new Date(now + ONE_DAY).toISOString(),
    durationMinutes: 75,
    isLiveNow: false,
    createdBy: "Dr. Rajesh Kumar",
  },
  {
    id: "lc4",
    title: "Biology - Genetics Deep Dive",
    subject: "Biology",
    description:
      "In-depth live class on Mendelian genetics, DNA replication and mutation. Interactive Q&A throughout.",
    meetingLink: "https://teams.microsoft.com/l/meetup/abc123",
    scheduledDate: new Date(now + THREE_DAYS).toISOString(),
    durationMinutes: 60,
    isLiveNow: false,
    createdBy: "Dr. Rajesh Kumar",
  },
];

// ── Online Tests seed data ──────────────────────────────────────
export const ONLINE_TESTS: OnlineTest[] = [
  {
    id: "test1",
    title: "Physics MCQ Test",
    subject: "Physics",
    description:
      "Test your understanding of Newton's Laws, Optics, and Thermodynamics with this 5-question MCQ test.",
    timeLimitMinutes: 20,
    status: "published",
    createdBy: "Dr. Rajesh Kumar",
    createdAt: new Date(now - 5 * ONE_DAY).toISOString(),
    questions: [
      {
        id: "q1",
        text: "Which of Newton's laws states that an object at rest stays at rest unless acted upon by an external force?",
        options: [
          "Newton's Second Law",
          "Newton's Third Law",
          "Newton's First Law",
          "Law of Gravitation",
        ],
        correctOptionIndex: 2,
      },
      {
        id: "q2",
        text: "What is the SI unit of force?",
        options: ["Joule", "Newton", "Pascal", "Watt"],
        correctOptionIndex: 1,
      },
      {
        id: "q3",
        text: "A ray of light bending when it passes from one medium to another is called:",
        options: ["Reflection", "Diffraction", "Refraction", "Dispersion"],
        correctOptionIndex: 2,
      },
      {
        id: "q4",
        text: "Which law of thermodynamics states that energy cannot be created or destroyed?",
        options: ["Zeroth Law", "First Law", "Second Law", "Third Law"],
        correctOptionIndex: 1,
      },
      {
        id: "q5",
        text: "The speed of light in a vacuum is approximately:",
        options: ["3 × 10⁶ m/s", "3 × 10⁸ m/s", "3 × 10¹⁰ m/s", "3 × 10⁴ m/s"],
        correctOptionIndex: 1,
      },
    ],
  },
  {
    id: "test2",
    title: "Chemistry Practice Test",
    subject: "Chemistry",
    description:
      "Practice your knowledge of the periodic table, chemical bonding, and organic chemistry reactions.",
    timeLimitMinutes: 15,
    status: "published",
    createdBy: "Dr. Rajesh Kumar",
    createdAt: new Date(now - 3 * ONE_DAY).toISOString(),
    questions: [
      {
        id: "q6",
        text: "How many elements are in the modern periodic table?",
        options: ["108", "112", "118", "124"],
        correctOptionIndex: 2,
      },
      {
        id: "q7",
        text: "What type of bond is formed by the sharing of electron pairs between atoms?",
        options: [
          "Ionic bond",
          "Covalent bond",
          "Metallic bond",
          "Hydrogen bond",
        ],
        correctOptionIndex: 1,
      },
      {
        id: "q8",
        text: "Which group in the periodic table contains the noble gases?",
        options: ["Group 1", "Group 7", "Group 17", "Group 18"],
        correctOptionIndex: 3,
      },
      {
        id: "q9",
        text: "The general formula for alkanes is:",
        options: ["CnH2n", "CnH2n+2", "CnH2n-2", "CnHn"],
        correctOptionIndex: 1,
      },
      {
        id: "q10",
        text: "Which of the following is an example of an exothermic reaction?",
        options: [
          "Photosynthesis",
          "Electrolysis of water",
          "Combustion of methane",
          "Dissolving ammonium nitrate",
        ],
        correctOptionIndex: 2,
      },
    ],
  },
  {
    id: "test3",
    title: "Mathematics Fundamentals",
    subject: "Math",
    description:
      "Test on quadratic equations, trigonometry, and coordinate geometry basics.",
    timeLimitMinutes: 25,
    status: "draft",
    createdBy: "Dr. Rajesh Kumar",
    createdAt: new Date(now - ONE_DAY).toISOString(),
    questions: [
      {
        id: "q11",
        text: "What are the roots of the equation x² - 5x + 6 = 0?",
        options: ["x = 2, 3", "x = -2, -3", "x = 1, 6", "x = -1, 6"],
        correctOptionIndex: 0,
      },
      {
        id: "q12",
        text: "sin²θ + cos²θ equals:",
        options: ["0", "2", "1", "sinθ cosθ"],
        correctOptionIndex: 2,
      },
      {
        id: "q13",
        text: "The distance between points (0,0) and (3,4) is:",
        options: ["3", "4", "5", "7"],
        correctOptionIndex: 2,
      },
    ],
  },
];

// ── Test Attempts seed data ──────────────────────────────────────
export const TEST_ATTEMPTS: TestAttempt[] = [
  {
    id: "ta1",
    testId: "test1",
    studentId: "s1",
    studentName: "Priya Sharma",
    answers: [2, 1, 2, 1, 1],
    score: 5,
    totalQuestions: 5,
    submittedAt: new Date(now - 2 * ONE_DAY).toISOString(),
  },
  {
    id: "ta2",
    testId: "test1",
    studentId: "s2",
    studentName: "Arjun Mehta",
    answers: [2, 1, 1, 1, 1],
    score: 4,
    totalQuestions: 5,
    submittedAt: new Date(now - 1 * ONE_DAY).toISOString(),
  },
  {
    id: "ta3",
    testId: "test2",
    studentId: "s1",
    studentName: "Priya Sharma",
    answers: [2, 1, 3, 1, 2],
    score: 5,
    totalQuestions: 5,
    submittedAt: new Date(now - ONE_DAY).toISOString(),
  },
];
