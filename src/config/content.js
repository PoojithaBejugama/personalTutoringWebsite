// All site copy lives here. Edit text, rates, and links in this file only.
export const content = {
  brand: {
    name: 'Poojitha STEM Tutoring',
    short: 'Poojitha',
    tagline: 'Find the gap. Fix it. Make it stick.',
  },

  hero: {
    label: 'Grade 9-12 Math & Physics',
    title: 'Find the gap. Fix it. Make it stick.',
    subtitle:
      'One-on-one Math and Physics tutoring for Ontario high school students. Online or in person across Durham Region, with a clear plan for every student.',
    credential: 'Taught by a University of Toronto graduate student',
    ctaPrimary: 'Book a free 15-min trial',
    ctaSecondary: 'See subjects',
    facts: ['Grades 9-12', 'Ontario curriculum', 'Online + in person', 'Free 15-min trial'],
  },

  steps: {
    label: 'How it works',
    title: 'A simple plan, from the first session',
    list: [
      {
        title: 'Free 15-minute trial',
        description: 'Tell me the course, the teacher’s style, and where things feel stuck. No pressure and no commitment.',
      },
      {
        title: 'Find the gap',
        description: 'We locate the exact skill where understanding broke, whether it is last year’s algebra or this unit’s vectors.',
      },
      {
        title: 'Fix it and practise',
        description: 'Step-by-step teaching, then targeted practice and test prep until the method sticks without help.',
      },
    ],
  },

  subjects: {
    label: 'Subjects',
    title: 'Math and Physics, aligned to Ontario courses',
    subtitle: 'Pick your course or ask if yours is not listed.',
    list: [
      {
        name: 'Math',
        grades: 'Grades 9-12',
        courses: ['MPM1D', 'MPM2D', 'MCR3U', 'MHF4U', 'MCV4U'],
        description: 'Algebra, functions, trigonometry, advanced functions, calculus and vectors.',
      },
      {
        name: 'Physics',
        grades: 'Grades 11-12',
        courses: ['SPH3U', 'SPH4U'],
        description: 'Kinematics, forces, energy, waves, electricity, magnetism and modern physics.',
      },
      {
        name: 'Chemistry',
        grades: 'Grades 11-12',
        courses: ['SCH3U', 'SCH4U'],
        description: 'Ask about availability for your course.',
      },
    ],
  },

  about: {
    label: 'About',
    title: 'Hi, I’m Poojitha',
    description:
      'I’m a University of Toronto graduate student with a Computer Engineering degree, and I tutor Ontario high school Math and Physics. I teach the way I wish I had been taught: calm, clear, and focused on why a method works so students can use it on any question.',
    languages: 'Languages: English, Telugu and Hindi',
    values: [
      {
        title: 'Patient and clear',
        description: 'Students can ask anything and make mistakes in sessions. That is how understanding gets built.',
      },
      {
        title: 'Structured',
        description: 'Each session has a goal, and we keep track of what is fixed and what comes next.',
      },
      {
        title: 'Built for tests',
        description: 'Practice that matches how Ontario courses are assessed, including unit tests and exams.',
      },
    ],
  },

  pricing: {
    show: true,
    label: 'Rates',
    title: 'Simple, transparent rates',
    subtitle: 'Your first 15 minutes are free.',
    plans: [
      {
        name: 'Online',
        price: '$25',
        period: 'per hour',
        description: 'Live one-on-one over video, with a shared digital whiteboard.',
      },
      {
        name: 'In person',
        price: '$35',
        period: 'per hour',
        description: 'At your home or a local library in Durham Region. Rate can vary with distance.',
      },
    ],
  },

  faq: {
    label: 'FAQ',
    title: 'Common questions',
    list: [
      {
        q: 'What happens in the free trial?',
        a: 'A 15-minute chat about the course and where your teen is stuck, plus one quick example so you can see how I teach. There is no obligation.',
      },
      {
        q: 'Where do you tutor in person?',
        a: 'Across Durham Region, including Ajax, Pickering, Whitby and Oshawa. Message me if you are nearby but not sure.',
      },
      {
        q: 'Which courses do you cover?',
        a: 'Ontario Math from Grade 9 to Grade 12 (MPM1D, MPM2D, MCR3U, MHF4U, MCV4U) and Physics (SPH3U, SPH4U). Chemistry is available on request.',
      },
      {
        q: 'How do online sessions work?',
        a: 'We meet on video and work on a shared whiteboard, so your teen sees every step. You will get the meeting link after booking.',
      },
      {
        q: 'Do you help before tests and exams?',
        a: 'Yes. We can plan sessions around unit tests and exam dates, with practice questions that match the course.',
      },
    ],
  },

  booking: {
    label: 'Book',
    title: 'Book your free 15-minute trial',
    subtitle: 'Pick a time that works. If nothing fits, send a message below.',
  },

  contact: {
    label: 'Contact',
    title: 'Send a message',
    subtitle: 'Tell me the course and what is going on. I will reply as soon as I can.',
    // Set VITE_CONTACT_EMAIL in .env.local and in your hosting provider's environment settings.
    email: import.meta.env.VITE_CONTACT_EMAIL || 'tutor@example.com',
  },

  instagram: {
    label: 'Instagram',
    title: 'Free study tips on Instagram',
    subtitle: 'Quick Math and Physics lessons, exam tips and notes for parents.',
    username: 'poojitha.stem.tutor',
    // Paste post or reel links here to embed them on the site.
    posts: [
      // 'https://www.instagram.com/p/XXXXXXXXXXX/',
    ],
  },

  nav: {
    links: [
      { name: 'Subjects', href: '#subjects' },
      { name: 'About', href: '#about' },
      { name: 'Rates', href: '#pricing' },
      { name: 'FAQ', href: '#faq' },
      { name: 'Contact', href: '#contact' },
    ],
  },
};
