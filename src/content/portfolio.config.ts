import type { PortfolioConfig } from '@/lib/portfolio';

/**
 * Portfolio settings: order of albums, covers, order of photos and titles.
 *
 * Albums and photos themselves come from photos-src/portfolio/ (run
 * `pnpm photos` after adding files). Everything below is optional: anything
 * not mentioned keeps its default.
 *
 * Defaults:
 * - albums go in the order of `order`, then the rest alphabetically;
 * - an album title is its folder name without a trailing number
 *   ("anastasiia1" → "Anastasiia"); in brands every word is capitalized and
 *   "-" becomes a space ("royale-chain" → "Royale Chain");
 * - photos go by file name, the cover is the first photo.
 *
 * Albums are named by their folder. If two groups have a folder with the same
 * name, write "group/folder", e.g. "catalogue/crouton".
 *
 * Example:
 *   albums: {
 *     'royale-chain': {
 *       title: 'Royale Chain',            // or { uk: '…', en: '…' }
 *       cover: 'DSC01234.jpg',            // file name from the album folder
 *       photos: ['DSC01240.jpg', 'DSC01234.jpg'], // these go first
 *       hidden: true,                     // hide the album from the site
 *     },
 *   },
 */
export const portfolioConfig: PortfolioConfig = {
  brands: {
    // Groups are the folders between the category and the albums.
    groups: {
      catalogue: { title: { uk: 'Каталог', en: 'Catalog' } },
      'lookbok-campaign': {
        title: { uk: 'Лукбук і кампейн', en: 'Lookbook & campaign' },
      },
    },
    groupOrder: ['catalogue', 'lookbok-campaign'],
    // Current order is alphabetical: move lines to reorder.
    order: [
      'peacedata',
      'peacedata1',
      'antytezys',
      'royale-chain',
      'fusion',
      'jjsquee',
      'hbm-studio-shoes',
      'kel',
      'zhilyova',
      '216boutique-shoes',
      'crouton1',
      'accesara',
      'kyrylenko-couture',
      'caustica',
      'mon-shou-access',
      'sekses-brand',
      'babyface',
      'oksana-mukha',
      'setcorset',
      'lafatale-atelier',
      'starchak',
      'eter-philosophy1',
      'caribis',
      'zhilyova1',
      'lique-jewelry',
      'crouton',
    ],
    albums: {
      caribis: { cover: 'DSC04231.jpg' },
      'eter-philosophy1': { cover: 'DSC07335.jpg' },
      crouton: { cover: 'DSC00515 копія.jpg' },
      crouton1: { cover: 'DSC03684 copy.jpg' },
      'mon-shou-access': { cover: 'DSC03758.jpg' },
      'lique-jewelry': { cover: 'DSC04129.jpg' },
      'lafatale-atelier': { cover: 'DSC02793.jpg' },
      zhilyova1: { cover: 'DSC06783.jpg' },
      zhilyova: { cover: 'DSC04551.jpg' },
      setcorset: { cover: 'DSC06712.jpg' },
      peacedata: { cover: 'DSC08695.jpg' },
      'hbm-studio-shoes': { cover: 'DSC07619.jpg' },
      peacedata1: { cover: 'DSC09990.jpg' },
      'sekses-brand': { cover: 'DSC04098.jpg' },
      'kyrylenko-couture': { cover: 'DSC03368.jpg' },
      fusion: { cover: 'DSC06851 copy.jpg' },
      jjsquee: { cover: 'DSC04823 copy.jpg' },
    },
  },
  tests: {
    // Current order is alphabetical: move lines to reorder.
    order: [
      'Sonya',
      'Ira',
      'Eliz',
      'Sofi',
      'Janet',
      'Yulia',
      'Vik',
      'Jane',
      'Angel',
      'Eve',
      'Ann',
    ],
    albums: {
      Eliz: { cover: 'DSC05296 copy.jpg' },
      Ira: { cover: 'DSC05527 копія(1).jpg' },
      Jane: { cover: 'DSC09320 copy.jpg' },
      Janet: { cover: 'DSC01645 copy.jpg' },
      Sonya: { cover: 'DSC05396 copy.jpg' },
      Sofi: { cover: 'DSC00267 copy(1).jpg' },
      Yulia: { cover: 'DSC02784 копія(1).jpg' },
      Angel: { cover: 'DSC00378.jpg' },
      Eve: { cover: 'DSC04743 копія(1).jpg' },
      Ann: { cover: 'DSC04863 copy(1).jpg' },
    },
  },
  personal: {
    // Current order is alphabetical: move lines to reorder.
    order: [
      'Anastasiia',
      'Daria',
      'Sofi',
      'Di',
      'Anastasiia1',
      'Tanya',
      'Kseniia',
      'Nik',
      'Margo',
      'Vitaliy',
      'Amina',
    ],
    albums: {
      Anastasiia1: { cover: 'DSC09767.jpg' },
      Kseniia: { cover: 'DSC00389 copy.jpg' },
      Amina: { cover: 'IMG_1412.jpg' },
      Margo: { cover: 'DSC05596 copy.jpg' },
      Nik: { cover: 'IMG_2988.jpg' },
      Daria: { cover: 'DSC05796 copy(1).jpg' },
      Sofi: { cover: 'DSC04262 copy.jpg' },
      Tanya: { cover: 'DSC08008 copy.jpg' },
      Vitaliy: { cover: 'DSC04535 copy(1).jpg' },
    },
  },
};
