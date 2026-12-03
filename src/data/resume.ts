import resumePreview from '../assets/resume/preview.png';

/** Content from the resume PDF (public/resume.pdf). */

export const summary =
  'A UI/UX Designer with 5+ years of experience in enterprise UX. I bridge user needs and business goals to create meaningful, intuitive digital experiences. I turn everyday problems into thoughtful solutions — and my secret weapon? A deep passion for visual design.';

export const experience = [
  {
    role: 'Lead UI/UX Designer',
    company: 'Soliton Technologies',
    start: 'June 2023',
    end: 'Present',
  },
  {
    role: 'Senior UI/UX Designer',
    company: 'Soliton Technologies',
    start: 'June 2021',
    end: 'June 2023',
  },
  {
    role: 'Junior UI/UX Designer',
    company: 'Soliton Technologies',
    start: 'October 2020',
    end: 'June 2021',
  },
] as const;

export const responsibilities = [
  'Designing solutions that align with project objectives and priorities for F100 clients through user research, stakeholder collaboration and understanding of the business needs and goals.',
  'Owned ideation, wireframing, interaction design, visual design and prototyping for over 15 projects, collaborating with cross-functional teams and stakeholders.',
  'Cross-functional teamwork with Product Owners (clients), Project Managers, Tech Leads, Developers, Quality Assurance, Sales, Marketing and the Leadership Team.',
  'Leading a young and energetic team of six designers by guiding project execution, reviewing and critiquing designs, and providing growth pathways for their professional development.',
  'Leading a horizontal design team, supporting multiple projects by managing requests, allocating designers and handling immediate needs. I also recruit new team members and serve as a design advocate across the organisation.',
] as const;

export const recognition = ['Star Employee of the Month'] as const;

export const education = [
  {
    degree: 'Electrical & Electronics Engineering',
    school: 'Sri Ramakrishna Engineering College',
    start: '2015',
    end: '2019',
  },
] as const;

export const skills = {
  Design: ['UI/UX Design', 'Visual Design', 'Digital Design', 'Design Mentorship'],
  Tools: ['Figma', 'Sketch', 'Framer', 'Illustrator (basics)', 'After Effects (basics)'],
  'Soft Skills': [
    'Problem Solving',
    'Effective Collaboration',
    'Cross-functional Teamwork',
    'Basic Team Management',
  ],
  Languages: ['English', 'Tamil', 'A little bit of Hindi'],
} as const;

export const resumePreviewImage = {
  src: resumePreview,
  alt: 'Preview of the first page of the resume',
} as const;
