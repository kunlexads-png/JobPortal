import { User, Company, Job, Notification, Application } from '../types';

export const INITIAL_CATEGORIES = [
  'Software Development',
  'Design & Creative',
  'Product Management',
  'Marketing & Sales',
  'DevOps & Security',
  'Data Science & Analytics',
  'Customer Success'
];

export const INITIAL_COMPANIES: Company[] = [
  {
    id: 'stripe-id',
    name: 'Stripe',
    logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&h=100&fit=crop&crop=faces&q=80',
    description: 'Stripe is a financial infrastructure platform for the internet. Millions of companies—from the world’s largest enterprises to the most ambitious startups—use Stripe to accept payments, grow their revenue, and accelerate new business opportunities.',
    industry: 'Financial Technology',
    size: '1,000 - 5,000 employees',
    website: 'https://stripe.com',
    location: 'San Francisco, CA (Remote Friendly)',
    rating: 4.8,
    reviews: [
      {
        id: 'r1',
        userName: 'Former Engineer',
        rating: 5,
        comment: 'Incredible engineering culture, very smart peers, and world-class design systems.',
        createdAt: '2026-04-12'
      },
      {
        id: 'r2',
        userName: 'Current Designer',
        rating: 4.5,
        comment: 'Great work-life balance, high autonomy, but scaling pains sometimes affect communication.',
        createdAt: '2026-05-18'
      }
    ],
    foundedYear: '2010'
  },
  {
    id: 'google-id',
    name: 'Google',
    logo: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=100&h=100&fit=crop&crop=faces&q=80',
    description: 'Our mission is to organize the world’s information and make it universally accessible and useful. Google is a global leader in technology, cloud computing, search engines, online advertising, and AI.',
    industry: 'Technology',
    size: '10,000+ employees',
    website: 'https://google.com',
    location: 'Mountain View, CA',
    rating: 4.6,
    reviews: [
      {
        id: 'g1',
        userName: 'Staff SWE',
        rating: 5,
        comment: 'Top-tier compensation and benefits, incredibly interesting engineering problems at scale.',
        createdAt: '2026-03-01'
      }
    ],
    foundedYear: '1998'
  },
  {
    id: 'vercel-id',
    name: 'Vercel',
    logo: 'https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?w=100&h=100&fit=crop&crop=faces&q=80',
    description: 'Vercel provides the developer experience and infrastructure to build, deploy, and scale the modern web. Vercel enables developers to host websites and web applications that deploy instantly and scale automatically.',
    industry: 'Developer Tools',
    size: '250 - 500 employees',
    website: 'https://vercel.com',
    location: 'New York, NY (Fully Remote)',
    rating: 4.9,
    reviews: [
      {
        id: 'v1',
        userName: 'Senior Frontend dev',
        rating: 5,
        comment: 'Fast-paced, high impact. If you love building developer tools, there is no better place.',
        createdAt: '2026-06-20'
      }
    ],
    foundedYear: '2015'
  },
  {
    id: 'linear-id',
    name: 'Linear',
    logo: 'https://images.unsplash.com/photo-1618005198143-d36630f948bf?w=100&h=100&fit=crop&crop=faces&q=80',
    description: 'Linear helps software teams streamline projects, sprints, tasks, and bug tracking. It’s built for high-performance teams and is loved for its speed, design, and keyboard-first interface.',
    industry: 'Software / Productivity',
    size: '50 - 100 employees',
    website: 'https://linear.app',
    location: 'Remote (Global)',
    rating: 4.9,
    reviews: [
      {
        id: 'l1',
        userName: 'Lead UI Designer',
        rating: 5,
        comment: 'Extremely high standard of design and craft. Absolute dream job for builders.',
        createdAt: '2026-01-15'
      }
    ],
    foundedYear: '2019'
  }
];

export const INITIAL_JOBS: Job[] = [
  {
    id: 'job-1',
    title: 'Senior Frontend Engineer (React/TS)',
    companyId: 'stripe-id',
    companyName: 'Stripe',
    companyLogo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&h=100&fit=crop&crop=faces&q=80',
    salaryMin: 140000,
    salaryMax: 185000,
    location: 'San Francisco, CA (Remote Eligible)',
    category: 'Software Development',
    employmentType: 'Full-time',
    experienceLevel: 'Senior Level',
    description: 'We are looking for a Senior Frontend Engineer to build beautiful, intuitive financial dashboards. You will work closely with product, design, and infrastructure teams to design, build, and deploy high-performance merchant-facing interfaces used by millions of businesses globally.',
    responsibilities: [
      'Design, write, and maintain highly reusable and accessible React components using Tailwind CSS.',
      'Optimize complex state management and telemetry flows to ensure smooth visual performance.',
      'Collaborate closely with UI/UX designers to refine the Stripe design language.',
      'Mentor other engineers and introduce engineering best practices across teams.'
    ],
    requirements: [
      '5+ years of production experience in frontend development, with 3+ years focused on React and TypeScript.',
      'Strong expertise in layout-level and utility CSS, specifically Tailwind or similar styling systems.',
      'Deep knowledge of web standards, DOM, performance optimization, and web accessibility (WAI-ARIA).',
      'Solid understanding of frontend testing frameworks like Jest, Vitest, and Playwright.'
    ],
    benefits: [
      'Competitive equity package with annual refreshers.',
      'Unlimited Paid Time Off (PTO) with a recommended minimum of 20 days.',
      'Full comprehensive health, dental, and vision insurance.',
      'Home office stipend ($1,500) and high-end workstation setups provided.'
    ],
    skillsRequired: ['React', 'TypeScript', 'Tailwind CSS', 'Zustand', 'Vite', 'GraphQL'],
    postedAt: '2026-06-30',
    expiresAt: '2026-08-30',
    status: 'active',
    viewsCount: 154,
    applicantsCount: 12
  },
  {
    id: 'job-2',
    title: 'Lead UI/UX Designer',
    companyId: 'linear-id',
    companyName: 'Linear',
    companyLogo: 'https://images.unsplash.com/photo-1618005198143-d36630f948bf?w=100&h=100&fit=crop&crop=faces&q=80',
    salaryMin: 130000,
    salaryMax: 170000,
    location: 'Remote (Worldwide)',
    category: 'Design & Creative',
    employmentType: 'Full-time',
    experienceLevel: 'Lead / Executive',
    description: 'At Linear, we strive to build the best product management tool in the world. As a Lead UI/UX Designer, you will shape the future visual language, patterns, and interaction paradigms of our applications. You have an elite sense of typography, spacing, keyboard-shortcuts, and performance constraints.',
    responsibilities: [
      'Own the design and UX of major software verticals inside Linear (Sprints, Roadmap, Git integrations).',
      'Refine the keyboard-first ergonomics and responsive layout schemes across desktop and web.',
      'Work alongside core engineering to craft high-fidelity mockups, vector animations, and production assets.',
      'Maintain, expand, and document the open-source and internal Linear design tokens.'
    ],
    requirements: [
      '6+ years of UI/UX design experience in high-growth SaaS, productivity, or developer-facing products.',
      'An exceptional portfolio showcasing master-level typography, grid layouts, and meticulous attention to craft.',
      'Proficiency in Figma, vector editing, and rapid prototyping workflows.',
      'Basic understanding of React/CSS layout models to coordinate handoffs efficiently with engineers.'
    ],
    benefits: [
      'Remote-first equity structures with generous relocation packages.',
      'Bi-annual global retreats for team bonding (fully paid).',
      'Latest Apple laptops and fully loaded work-from-home office setups.',
      'Generous learning and mental-health stipends.'
    ],
    skillsRequired: ['Product Design', 'Figma', 'Typography', 'Interaction Design', 'Design Systems'],
    postedAt: '2026-07-01',
    expiresAt: '2026-09-01',
    status: 'active',
    viewsCount: 210,
    applicantsCount: 24
  },
  {
    id: 'job-3',
    title: 'Cloud DevOps Specialist',
    companyId: 'stripe-id',
    companyName: 'Stripe',
    companyLogo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&h=100&fit=crop&crop=faces&q=80',
    salaryMin: 150000,
    salaryMax: 200000,
    location: 'Seattle, WA (Hybrid)',
    category: 'DevOps & Security',
    employmentType: 'Full-time',
    experienceLevel: 'Senior Level',
    description: 'We are seeking a senior DevOps Engineer to build, scale, and secure our high-availability AWS and Kubernetes environments. You will ensure compliance with PCI-DSS guidelines, scale our container deployment engines, and improve CI/CD times.',
    responsibilities: [
      'Manage multi-region Kubernetes clusters serving millions of high-throughput API endpoints.',
      'Develop automated CI/CD tooling to optimize safe progressive rollouts and canary analysis.',
      'Architect, test, and maintain disaster-recovery environments in AWS.',
      'Collaborate with security engineers to harden network boundaries and credentials.'
    ],
    requirements: [
      '5+ years experience in platform engineering, systems admin, or SRE roles.',
      'Expert level hands-on knowledge of AWS cloud structures, Terraform, and Kubernetes.',
      'Strong programming skills in Python, Go, or Bash.',
      'Experience managing secure CI/CD pipelines (GitHub Actions, GitLab CI).'
    ],
    benefits: [
      'Stellar premium retirement match program (401k).',
      'Daily premium catered lunch in the office.',
      'Comprehensive wellness and massage therapy sessions in-office.',
      'Unlimited transit pass and cycle-to-work subsidies.'
    ],
    skillsRequired: ['Kubernetes', 'Terraform', 'AWS', 'Docker', 'CI/CD', 'Go'],
    postedAt: '2026-07-02',
    expiresAt: '2026-09-15',
    status: 'active',
    viewsCount: 92,
    applicantsCount: 5
  },
  {
    id: 'job-4',
    title: 'Technical Product Manager',
    companyId: 'google-id',
    companyName: 'Google',
    companyLogo: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=100&h=100&fit=crop&crop=faces&q=80',
    salaryMin: 160000,
    salaryMax: 220000,
    location: 'Mountain View, CA',
    category: 'Product Management',
    employmentType: 'Full-time',
    experienceLevel: 'Senior Level',
    description: 'Google’s Developer Infrastructure team builds tools that empower engineers around the globe. As a Technical Product Manager for our Cloud developer SDKs and AI coding assist APIs, you will drive roadmap decisions that define how software is built in the cloud era.',
    responsibilities: [
      'Define the long-term vision, roadmap, and pricing for developer developer tool integrations.',
      'Synthesize customer feedback from top tech firms, open-source communities, and internal staff.',
      'Coordinate and align with complex engineering, DevRel, and legal compliance teams.',
      'Author highly technical spec sheets and APIs standard manuals.'
    ],
    requirements: [
      'Bachelor’s degree in Computer Science, engineering, or related technical field.',
      '4+ years product management experience, preferably dealing with APIs, developer platforms, or Cloud SDKs.',
      'Exceptional written communication skills to articulate technical priorities to business leaders.',
      'Familiarity with modern AI model architectures and API integrations.'
    ],
    benefits: [
      'Top tier industry standard healthcare and family plan support.',
      'On-campus gyms, medical center, free shuttle services.',
      'Generous parenting leaves and family expansion stipends.',
      'Google match investment schemes and stock bonuses.'
    ],
    skillsRequired: ['Product Roadmap', 'APIs', 'Cloud Computing', 'Technical Writing', 'Developer Relations'],
    postedAt: '2026-07-03',
    expiresAt: '2026-10-01',
    status: 'active',
    viewsCount: 310,
    applicantsCount: 18
  },
  {
    id: 'job-5',
    title: 'Junior Frontend Dev (Internship)',
    companyId: 'vercel-id',
    companyName: 'Vercel',
    companyLogo: 'https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?w=100&h=100&fit=crop&crop=faces&q=80',
    salaryMin: 60000,
    salaryMax: 85000,
    location: 'Remote (US/Canada)',
    category: 'Software Development',
    employmentType: 'Internship',
    experienceLevel: 'Entry Level',
    description: 'We are looking for an ambitious, eager-to-learn Junior Developer to join our core Open Source team at Vercel for a 6-month internship. You will collaborate on Next.js, Turbo, and v0 repositories, help debug community issues, and draft helpful documentation updates.',
    responsibilities: [
      'Write documentation, test suites, and sample applications demonstrating modern frontend features.',
      'Help fix small bugs, visual issues, and styling inconsistencies in open source repositories.',
      'Participate in team-wide planning sessions, peer code reviews, and UI audits.',
      'Create and catalog helpful starter templates.'
    ],
    requirements: [
      'Working knowledge of HTML, CSS, JavaScript, and React basics.',
      'Basic experience with git, pull-request workflows, and GitHub.',
      'Strong communication skills and passion for modern frontend developer workflows.',
      'Prior contributions to open source projects are highly valued but not strictly required.'
    ],
    benefits: [
      'Paid internship with a competitive salary and monthly equipment allowances.',
      'Dedicated senior-level engineer mentor with weekly 1-on-1s.',
      'Flexible working hours and remote setups.',
      'High potential for full-time conversion offer upon completion.'
    ],
    skillsRequired: ['React', 'Next.js', 'JavaScript', 'CSS', 'GitHub'],
    postedAt: '2026-07-04',
    expiresAt: '2026-08-30',
    status: 'active',
    viewsCount: 420,
    applicantsCount: 56
  }
];

export const INITIAL_USERS: User[] = [
  {
    id: 'seeker-1',
    email: 'seeker@example.com',
    name: 'John Doe',
    role: 'seeker',
    isVerified: true,
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=faces&q=80',
    profile: {
      title: 'Senior React Developer',
      bio: 'Eager Frontend Developer with over 4 years of professional experience building web applications. Highly proficient in React, TypeScript, and modern CSS frameworks like Tailwind. Passionate about performance tuning and beautiful interactive animations.',
      skills: ['React', 'TypeScript', 'Tailwind CSS', 'Zustand', 'Vite', 'HTML', 'CSS', 'Next.js', 'GitHub'],
      resumeUrl: '#',
      resumeFileName: 'John_Doe_React_Resume.pdf',
      coverLetter: 'Dear Hiring Team,\n\nI am thrilled to express my interest in joining your team. With my background in craft-level frontend engineering and a solid track record of React optimization, I believe I can deliver premium experiences for your users from day one.\n\nThank you for considering my application.',
      portfolioUrl: 'https://johndoe.dev',
      githubUrl: 'https://github.com/johndoe',
      linkedinUrl: 'https://linkedin.com/in/johndoe',
      education: [
        {
          id: 'edu-1',
          school: 'University of California, Berkeley',
          degree: 'Bachelor of Science',
          fieldOfStudy: 'Computer Science',
          startYear: '2018',
          endYear: '2022'
        }
      ],
      experience: [
        {
          id: 'exp-1',
          company: 'SaaSify Inc.',
          position: 'Frontend Engineer',
          startDate: '2022-06',
          endDate: 'Present',
          current: true,
          description: 'Architected and built merchant administration panels using React, Vite, and Tailwind CSS. Decreased bundle sizes by 32% using code-splitting and dynamic imports. Improved Web Vitals score from 68 to 94 across critical user pages.'
        }
      ],
      certifications: ['AWS Certified Cloud Practitioner', 'Google UX Design Professional Certificate']
    }
  },
  {
    id: 'employer-1',
    email: 'employer@example.com',
    name: 'Jane Smith',
    role: 'employer',
    isVerified: true,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=faces&q=80',
    companyId: 'stripe-id'
  },
  {
    id: 'admin-1',
    email: 'admin@example.com',
    name: 'Alex Carter',
    role: 'admin',
    isVerified: true,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=faces&q=80'
  }
];

export const INITIAL_APPLICATIONS: Application[] = [
  {
    id: 'app-1',
    jobId: 'job-1',
    jobTitle: 'Senior Frontend Engineer (React/TS)',
    companyId: 'stripe-id',
    companyName: 'Stripe',
    seekerId: 'seeker-1',
    seekerName: 'John Doe',
    seekerEmail: 'seeker@example.com',
    seekerTitle: 'Senior React Developer',
    status: 'interview_scheduled',
    resumeUrl: '#',
    resumeFileName: 'John_Doe_React_Resume.pdf',
    coverLetter: 'Dear Hiring Team at Stripe,\n\nI am thrilled to express my interest in joining Stripe. Your pay infrastructure has empowered me and my products for years, and I want to contribute to that excellence.',
    appliedAt: '2026-07-02',
    interview: {
      id: 'int-1',
      date: '2026-07-10',
      time: '14:00',
      method: 'video',
      notes: 'Technical panel interview covering React, state machines, and system design.',
      joinUrl: 'https://meet.google.com/abc-defg-hij'
    }
  }
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'not-1',
    userId: 'seeker-1',
    title: 'Interview Scheduled',
    message: 'Jane Smith from Stripe has scheduled a Technical Interview for Senior Frontend Engineer on 2026-07-10 at 14:00.',
    type: 'interview',
    read: false,
    createdAt: '2026-07-02T16:30:00.000Z'
  },
  {
    id: 'not-2',
    userId: 'seeker-1',
    title: 'Application Received',
    message: 'Your application for Senior Frontend Engineer (React/TS) at Stripe has been successfully submitted.',
    type: 'application',
    read: true,
    createdAt: '2026-07-02T10:15:00.000Z'
  },
  {
    id: 'not-3',
    userId: 'employer-1',
    title: 'New Applicant Alert',
    message: 'John Doe applied for Senior Frontend Engineer (React/TS).',
    type: 'application',
    read: false,
    createdAt: '2026-07-02T10:15:00.000Z'
  }
];
