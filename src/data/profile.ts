import logo from '../assets/brand/logo.svg';
import portrait from '../assets/profile/portrait.png';
import portraitBw from '../assets/profile/portrait-bw.png';

/** Core identity, contact details and social links, used across the whole site. */
export const profile = {
  name: 'Kabilyogesh Tamilselvan',
  shortName: 'Kabilyogesh',
  role: 'UI/UX Designer',
  yearsOfExperience: '5+',
  /** e.g. "UI UX Designer, with 5+ years of experience." */
  headline: 'UI/UX Designer with 5+ years of experience',
  openToWork: true,
  tagline: 'Bridging UX & Business.',
  intro:
    'I bridge user needs and business goals to create meaningful, intuitive digital experiences. I turn everyday problems into thoughtful solutions — and my secret weapon? A deep passion for visual design.',
  email: 'kabilyogeshtamilselvan@gmail.com',
  domain: 'kabil.design',
  /** Served from public/resume.pdf */
  resumeUrl: '/resume.pdf',
  images: {
    logo: { src: logo, alt: 'Kabil' },
    portrait: { src: portrait, alt: 'Kabilyogesh smiling, outdoors' },
    portraitBw: { src: portraitBw, alt: 'Black and white photo of Kabilyogesh in sunglasses' },
  },
  cta: {
    primary: "Let's Talk",
    contactHeading: "Let's Work Together!",
  },
} as const;

export const socials = [
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/kabilyogesh-tamilselvan-10431016b/',
  },
  { name: 'Dribbble', url: 'https://dribbble.com/k_y__' },
  { name: 'Instagram', url: 'https://www.instagram.com/_k_abil/' },
  { name: 'Medium', url: 'https://medium.com/@kabilyogeshtamilselvan' },
] as const;
