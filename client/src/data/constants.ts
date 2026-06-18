export const WORKSHOP = {
  title: 'AI & Robotics Summer Workshop',
  subtitle: 'Where Young Minds Build the Future',
  description:
    'An immersive 4-week online journey into artificial intelligence and robotics — designed for curious kids who love to explore, create, and innovate.',
  ageGroup: '8–14 Years',
  duration: '4 Weeks',
  mode: 'Online',
  fee: '₹2,999',
  startDate: '15 July 2026',
} as const;

export const WORKSHOP_DETAILS = [
  { id: 'age', label: 'Age Group', value: WORKSHOP.ageGroup, icon: 'age' as const },
  { id: 'duration', label: 'Duration', value: WORKSHOP.duration, icon: 'duration' as const },
  { id: 'mode', label: 'Mode', value: WORKSHOP.mode, icon: 'mode' as const },
  { id: 'fee', label: 'Fee', value: WORKSHOP.fee, icon: 'fee' as const },
  { id: 'date', label: 'Start Date', value: WORKSHOP.startDate, icon: 'date' as const },
];

export const LEARNING_OUTCOMES = [
  {
    id: 'ai',
    title: 'Introduction to AI Concepts',
    description: 'Discover how machines learn, think, and make decisions in everyday life.',
    icon: '🧠',
  },
  {
    id: 'robotics',
    title: 'Robotics Fundamentals',
    description: 'Learn how robots sense, move, and interact with the world around them.',
    icon: '🤖',
  },
  {
    id: 'problem-solving',
    title: 'Problem-Solving Skills',
    description: 'Tackle real-world challenges with creative and structured approaches.',
    icon: '💡',
  },
  {
    id: 'logic',
    title: 'Logical Thinking & Coding Basics',
    description: 'Build a strong foundation in programming logic and computational thinking.',
    icon: '⚡',
  },
  {
    id: 'projects',
    title: 'Build Mini AI & Robotics Projects',
    description: 'Create hands-on projects like chatbots, line-following bots, and more.',
    icon: '🚀',
  },
  {
    id: 'teamwork',
    title: 'Team Collaboration Skills',
    description: 'Work in teams, share ideas, and learn the power of collective innovation.',
    icon: '🤝',
  },
];

export const FAQ_ITEMS = [
  {
    id: 'faq-1',
    question: 'Who is this workshop designed for?',
    answer:
      'This workshop is designed for children aged 8 to 14 years who are curious about technology, science, and building things. No prior coding experience is required — we start from the basics and grow together.',
  },
  {
    id: 'faq-2',
    question: 'What do students need for the online sessions?',
    answer:
      'A laptop or desktop with a stable internet connection, a webcam, and a quiet space to learn. We recommend Chrome or Firefox browsers. All software and tools used are free and easy to install with our guided setup.',
  },
  {
    id: 'faq-3',
    question: 'How are the classes conducted?',
    answer:
      'Classes are live and interactive via video conferencing. Each session includes hands-on activities, live demos, Q&A, and project work. Recordings are available for students who miss a session.',
  },
  {
    id: 'faq-4',
    question: 'What is the class schedule?',
    answer:
      'The workshop runs for 4 weeks with 3 sessions per week (90 minutes each). Exact timings will be shared after enrollment, with options for morning and evening batches to suit different time zones.',
  },
  {
    id: 'faq-5',
    question: 'Is there a certificate upon completion?',
    answer:
      'Yes! Every student who completes the workshop and their final project receives a digital certificate of completion, showcasing their AI and robotics skills.',
  },
  {
    id: 'faq-6',
    question: 'What is the refund policy?',
    answer:
      'Full refunds are available up to 7 days before the workshop start date. After that, partial refunds may be considered on a case-by-case basis. Contact us for any enrollment concerns.',
  },
];

export const NAV_LINKS = [
  { label: 'Details', href: 'details' },
  { label: 'Outcomes', href: 'outcomes' },
  { label: 'FAQ', href: 'faq' },
  { label: 'Enroll', href: 'register' },
];
