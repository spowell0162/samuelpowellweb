// Every image the home page uses, in one place.
// Images still marked REMOTE load from Webflow's CDN. Once a file is copied into
// public/images/, point its entry at `/images/<name>` instead.
const REMOTE = 'https://cdn.prod.website-files.com/6373c0192b14576840d33933/';

export const images = {
  ogImage: REMOTE + '69c6b5b00bdc8ddeb3a345cb_OpenGraph.png',
  webclip: REMOTE + '655f4cdf99b2babc5479b75b_Webclip.png',
  hero: REMOTE + '696e4b94151b0883b3b22756_IMG_20260119_150529.avif',
  hero500: REMOTE + '696e4b94151b0883b3b22756_IMG_20260119_150529-p-500.avif',
  bomfruit: REMOTE + '696118fe960b49383008ff47_Bomfruit.svg',
  hackney: REMOTE + '6adb8d530c14efc6fd504fdd_hackney-afz.avif',
  hackney500: REMOTE + '6adb8d530c14efc6fd504fdd_hackney-afz-p-500.avif',
  ace: REMOTE + '6a50d1e80a1d02ce8c5a5403_Ace.avif',
  ace500: REMOTE + '6a50d1e80a1d02ce8c5a5403_Ace-p-500.avif',
  eduvik: REMOTE + '696118fec3a7c0f08012b0bc_Eduvik.avif',
  eduvik500: REMOTE + '696118fec3a7c0f08012b0bc_Eduvik-p-500.avif',
  mbrella: REMOTE + '696118fe9fc4dc87d095ada2_mbrella.svg',
  ptntpwr: REMOTE + '6a50d1e831bb9d5400803b9e_ptntpwr.avif',
};
