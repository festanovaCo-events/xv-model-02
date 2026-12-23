import { WEDDING_INFO } from '../../shared/constants/identity/wedding.constant';

export const MODEL_02_ASSETS = {
  portrait: WEDDING_INFO.assets.bannerImage,
  flourish: 'assets/images/florals/flourish.png',
  photos: {
    seated: 'assets/images/ximena-seated.jpg',
    standing: 'assets/images/ximena-standing.jpg',
  },
} as const;
