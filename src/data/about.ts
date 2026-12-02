import designWorkspace from '../assets/about/design-workspace.jpg';
import gamingSetup from '../assets/about/gaming-setup.jpg';
import travelDesert from '../assets/about/travel-desert.jpeg';
import travelLake from '../assets/about/travel-lake.jpeg';
import travelPangong from '../assets/about/travel-pangong.jpeg';
import digitalArt from '../assets/about/digital-art.png';
import gamingPlaystation from '../assets/about/gaming-playstation.jpeg';
import animeNaruto from '../assets/about/anime-naruto.png';
import animeOnePiece from '../assets/about/anime-one-piece.jpg';

export const stats = [
  { value: '5+', label: 'Years of Experience' },
  { value: '10+', label: 'Satisfied Clients' },
  { value: '3+', label: 'Industries' },
  { value: 'Infinite', label: 'Cups of Coffee' },
] as const;

export const story = {
  title: 'Engineer to a Designer!',
  body: 'I started my career as a software engineer, but soon realised it was not my cup of tea. Meanwhile, it got me hooked on design. At first, I was drawn to enhancing aesthetics, but my desire to delve deeper led me to pursue a comprehensive understanding of design. Fortunately, I had experienced seniors to provide valuable guidance along the way.',
} as const;

/** "Present day, I…" */
export const presentDay = [
  {
    title: 'Craft UI/UX',
    description:
      'Design UIs for evaluation and system integration software for the semiconductor industry.',
  },
  {
    title: 'Lead a young and energetic team of 8',
    description:
      'Guide a dynamic and enthusiastic team of young talents in creating an awesome experience.',
  },
  {
    title: 'Collaborate with stakeholders',
    description:
      'Engage with stakeholders to design solutions for complex engineering challenges and innovate for enhanced problem-solving.',
  },
  {
    title: 'Design graphics',
    description:
      'I occasionally design posters, logos and newsletters, and craft basic promotional videos.',
  },
] as const;

/** "Besides designing, I…" */
export const hobbies = ['Do digital art', 'Watch anime', 'Travel', 'Play video games'] as const;

/** Decorative images used near the top of the About page. */
export const aboutImages = [
  { src: designWorkspace, alt: 'Designer workspace with colour swatches and a logo on screen' },
  { src: gamingSetup, alt: 'Game console with controllers and headset under neon lighting' },
] as const;

/** Personal photo gallery for the "Besides designing" section. */
export const gallery = [
  { src: travelDesert, alt: 'Kabil leaning on an SUV in the desert', tag: 'Travel' },
  { src: travelLake, alt: 'Kabil on a wooden dock by a mountain lake', tag: 'Travel' },
  { src: travelPangong, alt: 'Kabil standing in the clear water of Pangong Lake', tag: 'Travel' },
  {
    src: digitalArt,
    alt: 'Digital painting of a glowing deer in a purple mountain valley',
    tag: 'Digital art',
  },
  { src: gamingPlaystation, alt: 'Kabil holding a PlayStation 5', tag: 'Video games' },
  { src: animeNaruto, alt: 'Naruto fan art', tag: 'Anime' },
  { src: animeOnePiece, alt: 'One Piece logo', tag: 'Anime' },
] as const;
