// Every image the home page uses, in one place. Files live in public/images/.
const dir = `${import.meta.env.BASE_URL.replace(/\/$/, '')}/images/`;

export const images = {
  ogImage: dir + 'og-image.png',
  webclip: dir + 'webclip.png',
  hero: dir + 'hero.avif',
  hero500: dir + 'hero-500.avif',
  bomfruit: dir + 'bomfruit.svg',
  hackney: dir + 'hackney-afz.avif',
  hackney500: dir + 'hackney-afz-500.avif',
  ace: dir + 'ace.avif',
  ace500: dir + 'ace-500.avif',
  eduvik: dir + 'eduvik.avif',
  eduvik500: dir + 'eduvik-500.avif',
  mbrella: dir + 'mbrella.svg',
  ptntpwr: dir + 'ptntpwr.avif',
};
