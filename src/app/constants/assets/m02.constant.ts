import { WEDDING_INFO } from '../../shared/constants/identity/wedding.constant';

export const MODEL_02_ASSETS = {
  portrait: WEDDING_INFO.assets.bannerImage,
  flourish: 'assets/images/florals/flourish.png',
  photos: {
    roses: 'assets/images/roses.jpg',
    peonies: 'assets/images/peonies.jpg',
  },
} as const;
