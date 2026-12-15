import { ACTIVE_THEME } from '../themes/active-theme';
import { formatBannerDate, formatLongDate } from '../utils/wedding-datetime';

const HUSBAND_NAME = 'Alex';
const WIFE_NAME = 'Sam';

const CEREMONY_START = '2026-12-29T17:00:00-05:00';
const PARTY_START = '2026-12-29T19:00:00-05:00';
const VALS_START = '2026-12-29T21:00:00-05:00';
const CONFIRMATION_DEADLINE = '2026-11-20T23:59:59-05:00';

const CEREMONY_PLACE = 'Parroquia de San Judas Tadeo';
const PARTY_PLACE = 'Hacienda Santa Fe';

/** Entrada: 'letter' abre una carta al hacer clic; 'heart' usa el loader del corazón. */
export type EntranceAnimation = 'heart' | 'letter';

function entranceAnimation(): EntranceAnimation {
  return 'letter';
}

function mapsQuery(place: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;
}

export const WEDDING_INFO = {
  entrance: entranceAnimation(),

  credits: {
    line: 'Desarrollado por AdCarryStudios 🚀',
  },

  couple: {
    husbandName: HUSBAND_NAME,
    wifeName: WIFE_NAME,
  },

  confirmation: {
    deadline: CONFIRMATION_DEADLINE,
    deadlineLabel: formatLongDate(CONFIRMATION_DEADLINE),
  },

  dates: {
    bannerDate: formatBannerDate(CEREMONY_START),
    weddingDate: CEREMONY_START,
  },

  quote: {
    text: '“Hoy, es un día muy importante, quiero compartir con las personas que llevo en el corazón”',
  },

  events: {
    ceremony: {
      title: 'Ceremonia Religiosa',
      place: CEREMONY_PLACE,
      startsAt: CEREMONY_START,
      mapsUrl: mapsQuery(CEREMONY_PLACE),
    },
    party: {
      title: 'Recepción',
      place: PARTY_PLACE,
      startsAt: PARTY_START,
      mapsUrl: mapsQuery(PARTY_PLACE),
    },
    vals: {
      title: 'Vals',
      place: '',
      startsAt: VALS_START,
      mapsUrl: '',
    },
  },

  music: {
    url: ACTIVE_THEME.assets.music,
    volume: 0.3,
    loop: true,
  },

  assets: {
    bannerImage: ACTIVE_THEME.assets.bannerImage,
  },

  animations: ACTIVE_THEME.animations,

  sections: {
    gifts: {
      title: 'Tu presencia es suficiente',
      description: '“Pero si deseas obsequiar algo especial, puedes hacerlo con un sobre el día del evento”',
    },
  },
};
