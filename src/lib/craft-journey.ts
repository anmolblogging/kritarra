import { campaign } from './imagery';

export type JourneyImage = {
  src: string;
  srcSet: string;
  width: number;
  height: number;
  alt: string;
};

export type JourneyChapter = {
  id: string;
  number: string;
  title: string;
  description: string;
  image: JourneyImage;
  imagePosition: string;
  backgroundImage?: JourneyImage;
  ctaLabel?: string;
  ctaHref?: string;
};

const image = (name: string, alt: string): JourneyImage => ({
  src: `/images/craft-journey/${name}-1440.webp`,
  srcSet: `/images/craft-journey/${name}-720.webp 720w, /images/craft-journey/${name}-1440.webp 1440w`,
  width: 1440,
  height: 960,
  alt,
});

export const craftJourneyBackground: JourneyImage = campaign.DRE3aGHDKCw;

export const craftJourneyChapters: readonly JourneyChapter[] = [
  {
    id: 'design', number: '01', title: 'Design',
    description: 'A piece begins with an idea and a conversation. Proportion, personality and the way a jewel will be worn become the starting points for a design that feels personal.',
    image: image('design', 'Jewellery design consultation with a hand-drawn ring sketch and gemstone tray'),
    imagePosition: '50% 50%',
  },
  {
    id: 'materials', number: '02', title: 'Materials',
    description: 'Colour, light and character shape the choices to come. Gemstones and precious metals are considered together, finding a balance between the natural beauty of a stone and the design around it.',
    image: image('materials', 'Close-up of a step-cut emerald held in tweezers above a gemstone parcel tray'),
    imagePosition: '50% 50%',
  },
  {
    id: 'sketch', number: '03', title: 'Sketch',
    description: 'Pencil meets paper. Lines explore the setting, the silhouette and the space around each stone, turning a feeling into a design that can be shaped by hand.',
    image: image('sketch', 'Jewellery designer sketching an emerald ring elevation in graphite on cotton paper'),
    imagePosition: '50% 52%',
  },
  {
    id: 'mould', number: '04', title: 'Mould',
    description: 'The drawing takes on dimension. A wax model gives form to the proportions and fine details, creating a pattern from which the metal setting can take shape.',
    image: image('mould', 'Goldsmith carving a green jeweller’s wax ring model at a wooden bench peg'),
    imagePosition: '50% 50%',
  },
  {
    id: 'cast', number: '05', title: 'Cast',
    description: 'The model gives way to metal. Casting captures the structure of the design in gold, ready for the careful refining and assembly that follow.',
    image: image('cast', 'Green jeweller’s wax ring model beside raw cast silver-white and 18k yellow gold ring mountings on a wooden bench peg'),
    imagePosition: '50% 50%',
  },
  {
    id: 'weld', number: '06', title: 'Weld',
    description: 'Separate elements are brought together with precisely controlled heat. Each connection is carefully finished, giving the piece its strength, continuity and final silhouette.',
    image: image('weld', 'Macro view of a glowing 18k gold ring band heated by a micro-torch flame over a soldering brick'),
    imagePosition: '50% 52%',
  },
  {
    id: 'set', number: '07', title: 'Set',
    description: 'Each stone finds its place. The setting is worked around the gemstone with small, deliberate adjustments, holding it securely while allowing its colour and light to come through.',
    image: image('setting', 'Stone setter folding 18k gold prongs around an emerald in a steel ball vise'),
    imagePosition: '50% 52%',
  },
  {
    id: 'polish', number: '08', title: 'Polish',
    description: 'The final touch reveals the details. Careful polishing brings depth and lustre to the gold, completing the journey from a first idea to a jewel ready to be worn.',
    image: image('polish-wheel', 'Goldsmith finishing an 18k gold emerald ring against a stitched cotton polishing wheel'),
    imagePosition: '50% 50%',
    ctaLabel: 'Begin your story', ctaHref: '/contact/',
  },
];
