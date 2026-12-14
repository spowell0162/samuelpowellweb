import { images } from './images';

export type Role = 'design' | 'development';

export const featuredWork: {
  title: string;
  url: string;
  image: string;
  srcset?: string;
  roles: Role[];
}[] = [
  { title: 'BOMFRUiT', url: 'https://www.bomfruit.ie/', image: images.bomfruit, roles: ['development'] },
  {
    title: 'Hackney AFZ',
    url: 'https://www.hackneyafz.co.uk/',
    image: images.hackney,
    srcset: `${images.hackney500} 500w, ${images.hackney} 600w`,
    roles: ['design', 'development'],
  },
  {
    title: 'Ace',
    url: 'https://ace.accountant/',
    image: images.ace,
    srcset: `${images.ace500} 500w, ${images.ace} 600w`,
    roles: ['development'],
  },
  {
    title: 'Eduvik',
    url: 'https://www.eduvik.com/',
    image: images.eduvik,
    srcset: `${images.eduvik500} 500w, ${images.eduvik} 600w`,
    roles: ['development'],
  },
  { title: 'Mbrella', url: 'https://www.mbrella.eu/', image: images.mbrella, roles: ['development'] },
  { title: 'ptntpwr', url: 'https://www.ptntpwr.com/', image: images.ptntpwr, roles: ['development'] },
];

export const stack = [
  'Figma', 'Webflow', 'Client-First', 'Relume', 'GSAP', 'Spline', 'Rive',
  'Finsweet', 'Make', 'Zapier', 'HTML', 'CSS', 'Javascript',
];

export const education = [
  { course: 'M.A. in Creative Music Technologies', college: 'Maynooth University', grade: '1:1' },
  { course: 'B.Sc. in Multimedia', college: 'Dublin City University', grade: '2:1' },
];

// Each inner array is one bullet list (the Webflow rich text had two lists per role).
export const workHistory: { title: string; company: string; placeTime: string; lists: string[][] }[] = [
  {
    title: 'Digital Designer and Developer',
    company: 'Freelance',
    placeTime: 'London, Feb 2026 - Present',
    lists: [
      [
        'Build and maintain responsive Webflow sites, applying UX/UI and accessibility best practices',
        'Build CMS and component-based systems that let designers and marketers update the site independently',
      ],
      [
        'Design interactions and animations for on-brand user experiences',
        'Run QA and cross-browser testing across delivered pages',
      ],
    ],
  },
  {
    title: 'Webflow Developer',
    company: 'Xace | Full-time',
    placeTime: 'London, Oct 2024 - Feb 2026',
    lists: [
      [
        'Built and maintained Webflow sites in-house, from CMS setup to launch',
        'Developed responsive, component-based builds using Client-First and design systems',
        'Managed 5-8 concurrent projects, coordinating timelines and cross-functional teams to meet deadlines',
      ],
      ['Ensured deliverables met GDPR and data protection standards'],
    ],
  },
  {
    title: 'Digital Designer & Developer',
    company: 'Freelance',
    placeTime: 'Lisbon, Jan 2023 - Oct 2024',
    lists: [
      ['Worked directly with clients to understand their needs and users, shaping site structure, copy, and UX'],
      [
        'Designed and built responsive Webflow sites from wireframe through to launch',
        'Implemented custom integrations and automated workflows',
        'Trained clients to manage and update their own sites post-launch',
      ],
    ],
  },
];

// Quote text is kept exactly as on the live site (including its quote marks).
export const testimonials: { paragraphs: string[]; name: string; company: string }[] = [
  {
    paragraphs: [
      '"From start to finish, Sam was superb. He understood exactly what I wanted, proactively put together a wireframe then designed and developed my company website. He then took me through how to edit/update it myself.',
      'Alongside his professional skills, he’s a really good guy and a pleasure to work with. I’ve had such positive feedback on my website & I wouldn’t hesitate to recommend Sam!!"',
    ],
    name: 'Sophie Rason',
    company: 'SR Consulting',
  },
  {
    paragraphs: [
      '"Sam did an amazing job creating a landing page for us. He understood the task at hand, asked the right questions, and made sure we were happy throughout the process. His creativity boosted the professionalism of our business. In terms of timing, he gave us an accurate estimate as to how long it would take, and delivered against that timeline.',
    ],
    name: 'Sri Karuppapillai',
    company: 'StratusHawk',
  },
  {
    paragraphs: [
      '"Sam did a brilliant job on our website, with quite a tight deadline and specific requirements. He was highly responsive and great to work with."',
    ],
    name: 'Katelyn Prendiville',
    company: 'SeedCulture',
  },
  {
    paragraphs: [
      '"Amazing experience. Samuel knows Webflow in and out, and is able to make changes and tweaks with very little difficulty. Has a great eye for design as well. Highly recommend!"',
    ],
    name: 'Tyler Koenig',
    company: 'Pro Stories',
  },
];

export const faqs: { question: string; answer: string }[] = [
  {
    question: 'Why should our team subcontract to you for Webflow builds?',
    answer:
      'I specialise in Webflow development, which means your team gets a dedicated expert rather than a generalist. I can take designs from Figma (or any other tool) and build them in Webflow with design-led precision, full responsiveness, custom code where needed, and clean CMS architecture, so your team can focus on what it does best.',
  },
  {
    question: 'Can you work with our existing design files and brand guidelines?',
    answer:
      "Absolutely. I'm used to slotting into established workflows and working from handoff files. I'll follow your structure, naming conventions, and brand rules, and keep communication tight so nothing gets lost in translation between design and build.",
  },
  {
    question: 'How do you handle CMS setup for client handovers?',
    answer:
      'I build CMS collections with the end client in mind — intuitive field naming, clear structure, and editor-friendly layouts so your clients can manage content confidently without needing ongoing support from your team.',
  },
  {
    question: 'What does the handover process look like?',
    answer:
      "You'll receive a fully tested, launch-ready site along with any documentation your team or the end client needs. I'm also happy to stay on for post-launch support or work on a retained basis if your agency has ongoing Webflow needs.",
  },
  {
    question: 'Do you work with clients directly, or only through agencies?',
    answer:
      "I work with both. If you're a business or individual looking to build a new website, I'm happy to work with you directly. I can also help with design if needed, whether that's refining an existing concept or starting from scratch, before bringing it to life in Webflow.",
  },
];

export const archive: { title: string; url: string; roles: Role[] }[] = [
  { title: 'The Ref Machine', url: 'https://www.therefmachine.com/', roles: ['design', 'development'] },
  { title: 'Leo Powell Portfolio', url: 'https://www.leopowell.ie/', roles: ['design', 'development'] },
  { title: 'Trust Matters', url: 'https://www.trustmatters.ie/', roles: ['development'] },
  { title: 'Haystack Consulting', url: 'https://www.haystack-consulting.com/', roles: ['development'] },
  { title: 'TalentBet', url: 'https://www.talentbet.com/', roles: ['development'] },
  { title: 'Josh Meany Portfolio', url: 'https://www.goodchapjosh.ie/', roles: ['design', 'development'] },
  { title: 'Sound Design Portfolio', url: 'https://samuel-powell-sound-design.web.app/', roles: ['design', 'development'] },
  { title: 'XDA.io', url: 'https://www.xda.io/', roles: ['development'] },
  { title: 'Xace Labs', url: 'https://www.xacelabs.com/', roles: ['development'] },
  { title: 'CharterHire', url: 'https://www.charterhire.io/', roles: ['development'] },
  { title: 'XDA Flow', url: 'https://www.xdaflow.com/', roles: ['development'] },
  { title: 'Halvey & Co', url: 'https://www.halveyandco.com/', roles: ['development'] },
  { title: 'Trendly', url: 'https://www.trendly.io/', roles: ['development'] },
  { title: 'Harl25', url: 'https://www.harl25.com/', roles: ['development'] },
  { title: 'Arctic Wave', url: 'https://www.arcticwave.io/', roles: ['development'] },
];

export const contactEmail = 'sam@samuelpowellweb.com';
export const linkedInUrl = 'https://www.linkedin.com/in/samuelpowell162/';
