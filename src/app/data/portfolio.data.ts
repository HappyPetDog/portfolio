import { environment } from '../../environments/environment';
import type {
  ExperienceItem,
  Hobby,
  IdentityLabel,
  ImageAsset,
  NavLink,
  Project,
  ResumeConfig,
  Skill,
  SocialLink,
} from '../core/models/portfolio.models';

export const NAV_LINKS: readonly NavLink[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'hobbies', label: 'Hobbies' },
  { id: 'contact', label: 'Contact' },
];

export const PROFILE = {
  brand: 'YUKI.',
  name: 'Yuki',
} as const;

export const HERO = {
  availability: 'Available for opportunities',
  greeting: "Hi, I'm",
  name: 'Yuki',
  tagline:
    'A developer driven by curiosity, purpose, and a desire to make a difference.',
  primaryCta: { label: 'View my work', target: 'projects' },
  secondaryCta: { label: 'Get in touch', target: 'contact' },
  highlights: ['Software', 'Community', 'Purpose'],
  orbitNote: 'Building with purpose.',
  credentials: 'B.S. Computer Science, Cum Laude',
  image: {
    storagePath: 'profile/profile-photo.webp',
    fallback: 'assets/images/profile.webp',
    alt: 'Portrait of Yuki',
  } satisfies ImageAsset,
} as const;

export const ABOUT = {
  eyebrow: 'About me',
  heading: 'The person behind the',
  headingAccent: 'code.',
  description:
    "I'm a Computer Science graduate with a passion for building meaningful software, exploring new worlds, and growing together with others.",
  secondary:
    "You'll usually find me building something, playing a game, or staying active.",
  caption: 'A little slice of life, away from the keyboard.',
  image: {
    storagePath: 'about/about-photo.webp',
    fallback: 'assets/images/about.webp',
    alt: 'A candid photo of Yuki',
  } satisfies ImageAsset,
  labels: [
    { label: 'Developer', icon: 'code' },
    { label: 'Gamer', icon: 'gamepad' },
    { label: 'Athlete', icon: 'activity' },
    { label: 'Servant', icon: 'heart' },
  ] satisfies IdentityLabel[],
} as const;

export const SKILLS = {
  eyebrow: 'Skills & experience',
  heading: 'Skills I bring to the',
  headingAccent: 'table.',
  supporting:
    'A blend of technical expertise, practical experience, and a continuous drive to learn.',
  technicalTitle: 'Technical Skills',
  technicalDescription:
    'The tools I use to turn ideas into real products.',
  experienceTitle: 'Experience',
  experienceDescription:
    'The teams and late-night builds that shaped how I work.',
  learningNote:
    "Still learning — there's always one more tool to try.",
  items: [
    {
      name: 'TypeScript',
      icon: 'terminal',
      iconUrl: 'assets/icons/skills/typescript.svg',
      tone: 'peri',
    },
    {
      name: 'JavaScript',
      icon: 'code',
      iconUrl: 'assets/icons/skills/javascript.svg',
      tone: 'purple',
    },
    {
      name: 'Angular',
      icon: 'angular',
      iconUrl: 'assets/icons/skills/angular.svg',
      tone: 'coral',
    },
    {
      name: 'React',
      icon: 'react',
      iconUrl: 'assets/icons/skills/react.svg',
      tone: 'mint',
    },
    {
      name: 'Svelte',
      icon: 'atom',
      iconUrl: 'assets/icons/skills/svelte.svg',
      tone: 'sage',
    },
    {
      name: 'PHP',
      icon: 'layers',
      iconUrl: 'assets/icons/skills/php.svg',
      tone: 'gold',
    },
    {
      name: 'Python',
      icon: 'python',
      iconUrl: 'assets/icons/skills/python.svg',
      tone: 'gold',
    },
    {
      name: 'C',
      icon: 'cpu',
      iconUrl: 'assets/icons/skills/c.svg',
      tone: 'peri',
    },
    {
      name: 'Tailwind CSS',
      icon: 'sparkles',
      iconUrl: 'assets/icons/skills/tailwindcss.svg',
      tone: 'mint',
    },
    {
      name: 'HTML',
      icon: 'code',
      iconUrl: 'assets/icons/skills/html5.svg',
      tone: 'coral',
    },
    {
      name: 'CSS',
      icon: 'layers',
      iconUrl: 'assets/icons/skills/css3.svg',
      tone: 'peri',
    },
    {
      name: 'Firebase',
      icon: 'shield',
      iconUrl: 'assets/icons/skills/firebase.svg',
      tone: 'peri',
    },
    {
      name: 'MySQL',
      icon: 'layers',
      iconUrl: 'assets/icons/skills/mysql.svg',
      tone: 'gold',
    },
    {
      name: 'RxJS',
      icon: 'atom',
      iconUrl: 'assets/icons/skills/rxjs.svg',
      tone: 'purple',
    },
    { name: 'Computer Vision', icon: 'target', tone: 'coral' },
    { name: 'A/B Testing', icon: 'activity', tone: 'sage' },
    {
      name: 'YOLO',
      icon: 'target',
      tone: 'coral',
    },
    {
      name: 'HuggingFace',
      icon: 'sparkles',
      iconUrl: 'assets/icons/skills/huggingface.svg',
      tone: 'gold',
    },
    { name: 'ViTPose', icon: 'activity', tone: 'sage' },
    {
      name: 'Google Colab',
      icon: 'terminal',
      iconUrl: 'assets/icons/skills/googlecolab.svg',
      tone: 'peri',
    },
  ] satisfies Skill[],
  experience: [
    {
      company: 'Freelancer.com',
      role: 'Software Engineer',
      period: 'Aug 2025 – Dec 2026',
      location: 'Taguig',
      skills: [
        'Angular',
        'TypeScript',
        'PHP',
        'RxJS',
        'A/B Testing',
        'AI',
        'Incident Response',
      ],
      highlights: [
        'Shipped A/B tests across the homepage revamp and project creation flow, lifting quality projects, posted projects, hourly projects, AI descriptions, verified users, and messages by ~4–5% each.',
        'Identified a ~90% cut in monthly AI costs (~$1,500 → ~$150) through model benchmarking.',
        'Responded to critical production incidents, traced root causes, and wrote recovery scripts that restored affected data.',
        'Built Angular, TypeScript, and PHP features across project creation, AI-powered editing, reusable inputs, and animated transitions.',
        'Improved form interactions, keyboard navigation, and accessibility across core workflows.',
      ],
      logo: 'assets/images/company-freelancer.png',
      logoAlt: 'Freelancer.com logo',
    },
    {
      company: 'Pointwest',
      role: 'Lead Frontend Developer (Intern)',
      period: 'Jun 2025 – Jul 2025',
      location: 'Quezon City',
      skills: [
        'Figma',
        'Angular',
        'TypeScript',
        'HTML/CSS',
        'Accessibility',
      ],
      highlights: [
        'Led frontend development for an internal web app managing employee data, skills, and user profiles.',
        'Designed UI mockups in Figma and translated them into responsive, user-friendly interfaces.',
        'Implemented a searchable skills database with editable employee profiles.',
        'Built admin reporting tools for employee data.',
        'Shipped a one-click resume generator.',
        'Streamlined onboarding with automated email registration and account setup.',
      ],
      logo: 'assets/images/company-pointwest.png',
      logoAlt: 'Pointwest logo',
      logoTheme: 'dark',
    },
    {
      company: 'Freelancer.com',
      role: 'Software Engineer (Intern)',
      period: 'Jun 2024 – Aug 2024',
      location: 'Taguig',
      skills: [
        'Angular',
        'PHP',
        'Figma',
        'Accessibility',
        'Unit Testing',
        'Agile',
      ],
      highlights: [
        'Completed training on the development lifecycle, Angular/PHP stack, and Agile delivery.',
        'Revamped outdated pages and translated Figma mockups into responsive, accessible designs across devices.',
        'Built a dynamic skills counter with clear/undo controls for the job description field.',
        'Ran unit and usability tests, contributing to a 100% error-free deployment.',
        'Collaborated in daily stand-ups and weekly sprint reviews within an Agile team.',
        'Documented the skills counter feature to guide future developers.',
      ],
      logo: 'assets/images/company-freelancer.png',
      logoAlt: 'Freelancer.com logo',
    },
  ] satisfies ExperienceItem[],
} as const;

export const RESUME: ResumeConfig = {
  externalUrl: environment.links.resume || undefined,
  storagePath: 'resume/resume.pdf',
  fallbackUrl: 'assets/documents/resume.pdf',
};

export const PROJECTS = {
  eyebrow: 'Selected projects',
  heading: "Things I've",
  headingAccent: 'built.',
  supporting:
    'A mix of computer vision, student tools, and IoT side quests.',
  viewAllLabel: 'View all projects',
  viewAllUrl: environment.links.projects,
  items: [
    {
      id: 'bantai',
      title: 'BantAI',
      description:
        'A computer-vision lookout that spots car crashes in CCTV footage, gauges how serious they are, and emails responders when it matters.',
      details: [
        'YOLO locates vehicles frame by frame, and a severity score decides whether an incident is worth escalating, so ordinary traffic never reaches the inbox.',
        'Escalated incidents are emailed with a snapshot and severity reading, enough for a responder to judge the scene before opening the clip.',
        'Prototyped and trained in Google Colab first, then moved into the Flask app for inference.',
      ],
      tags: ['YOLO', 'Python', 'Google Colab'],
      repoUrl: 'https://github.com/HappyPetDog/bantai',
      thumbnail: {
        storagePath: 'projects/project-one.webp',
        fallback: 'assets/images/project-bantai.webp',
        alt: 'BantAI detecting a severe car crash in CCTV footage',
      },
    },
    {
      id: 'shoplifting-detection',
      title: 'Shoplifting Detection',
      description:
        'A pose-estimation pipeline that flags shoplifting in CCTV footage by reading each person’s movement, presented at the 25th Philippine Computing Science Congress.',
      details: [
        'Detects people with YOLO first, then runs ViTPose on each person so the model reads body keypoints instead of faces or products.',
        'The keypoint sequences are what separate browsing from concealment: reach, pocket and body orientation matter more than a single suspicious object.',
        'Written in Python, trained in Google Colab, and presented at the 25th Philippine Computing Science Congress in May 2025.',
      ],
      tags: ['YOLO', 'ViTPose', 'Python', 'Google Colab'],
      status: 'Research project · May 2025',
      thumbnail: {
        storagePath: 'projects/project-four.webp',
        fallback: 'assets/images/project-shoplifting.webp',
        alt: 'Pose-estimation keypoints overlaid on a shoplifting incident in CCTV footage',
      },
    },
    {
      id: 'courseminder',
      title: 'CourseMinder',
      description:
        'A student-friendly dashboard that turns course progress and pass/fail trends into clear visuals, so planning the next semester feels less like guesswork.',
      details: [
        'Built for two audiences at once: students get a curriculum overview, semester planning, grade entry and live GWA and standing, while faculty get course-demand and pass/fail analytics.',
        'A UP Diliman CS 191/192 software engineering capstone built using Svelte for the frontend and Firebase for data.',
        'The curriculum is modelled as structured course data (prerequisites, units and standing rules), so the planner computes what a student is eligible to take next semester.',
      ],
      tags: ['Svelte', 'Tailwind CSS', 'Firebase'],
      repoUrl: 'https://github.com/violessi/courseminder',
      thumbnail: {
        storagePath: 'projects/project-two.webp',
        fallback: 'assets/images/project-courseminder.webp',
        alt: 'CourseMinder dashboard showing classes, course progress, and standing',
      },
    },
    {
      id: 'teddycare',
      title: 'TeddyCare',
      description:
        'An IoT baby monitor for busy parents: cry detection, lullaby playback, and a heartbeat simulator, all wrapped in a React dashboard.',
      details: [
        'An Arduino device streams sensor readings to Firebase, and a React dashboard reads them back as a live baby monitor.',
        'Three behaviours sit on the device: cry detection raises an alert, lullabies play on request, and a heartbeat simulator supplies the steady sound parents use for comfort.',
        'Readings and playback commands move through Firebase as realtime events, so the Arduino loop and React dashboard stay in sync without a polling layer.',
      ],
      tags: ['IoT', 'Arduino', 'Firebase', 'React'],
      repoUrl: 'https://github.com/ry4nd/bearwithme',
      thumbnail: {
        storagePath: 'projects/project-three.webp',
        fallback: 'assets/images/project-teddycare.webp',
        alt: 'TeddyCare landing page with a teddy bear mascot',
      },
    },
  ] as Project[],
} as const;

export const HOBBIES = {
  eyebrow: 'Outside the IDE',
  heading: 'More than just',
  headingAccent: 'code.',
  supporting: 'A peek into the hobbies that keep me going.',
  items: [
    {
      id: 'beyblade-x',
      name: 'Beyblade X',
      description:
        "Mostly a collector since I haven't joined a tournament yet — but if I did, my deck would be Aero Pegasus 3-60R, Wizard Rod 1-60H, and Meteor Dragoon 7-70L. (Yes, I'm a meta slave.)",
      image: 'assets/images/hobby-beyblade-x.png',
      imageFit: 'cover',
      tone: 'peri',
    },
    {
      id: 'magic-the-gathering',
      name: 'Magic: The Gathering',
      description:
        "I'm mainly a Commander player and have been playing for {duration}. My main commander is Ashling, the Limitless (Bracket 3), and my secondary is Hakbal of the Surging Soul (Bracket 1/2).",
      durationStart: '2026-10-08',
      image: 'assets/images/hobby-magic-the-gathering.png',
      imageFit: 'contain',
      tone: 'sage',
    },
    {
      id: 'genshin-impact',
      name: 'Genshin Impact',
      description:
        "F2P since version 1.0 and a Nefer main. I keep playing for the lore (so goated) and the open-world exploration it gives.",
      image: 'assets/images/hobby-genshin-impact.webp',
      imageFit: 'cover',
      tone: 'purple',
    },
    {
      id: 'table-tennis',
      name: 'Table Tennis',
      description:
        "I'm still a beginner. My setup is DHS Neo Hurricane 3 for my forehand, Yinhe Mercury 2 for my backhand, and Yinhe Uranus 2 for my blade.",
      image: 'assets/images/hobby-table-tennis.webp',
      imageFit: 'cover',
      tone: 'coral',
    },
  ] satisfies Hobby[],
} as const;

export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    label: 'GitHub',
    description: 'Explore my repositories',
    href: environment.links.github,
    icon: 'github',
  },
  {
    label: 'LinkedIn',
    description: "Let's connect professionally",
    href: environment.links.linkedin,
    icon: 'linkedin',
  },
  {
    label: 'Email',
    description: environment.links.email,
    href: `mailto:${environment.links.email}`,
    icon: 'mail',
  },
];

export const CONTACT = {
  eyebrow: 'Contact',
  heading: "Let's make something",
  headingAccent: 'meaningful.',
  supporting: 'Have a project, opportunity, or just want to say hi?',
  buttonLabel: 'Get in touch',
  buttonHref: `mailto:${environment.links.email}`,
  note: 'The fastest way to reach me is by email.',
  footerTagline: 'Made with care, curiosity, and a little bit of code.',
} as const;
