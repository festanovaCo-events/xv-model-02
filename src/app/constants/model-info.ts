import { WEDDING_INFO } from '../shared/constants/wedding-info';
import { ACTIVE_THEME } from '../shared/themes/active-theme';

export const MODEL_INFO = {
  hero: {
    title: WEDDING_INFO.couple.fullName,
    date: WEDDING_INFO.dates.bannerDate,
    quote: WEDDING_INFO.quote.text,
  },
  decoration: ACTIVE_THEME.assets.decoration,
  gifts: WEDDING_INFO.sections.gifts,
  rsvp: {
    title: 'Confirmación',
    text: 'Confirma tu asistencia antes del',
    buttonText: 'Confirmar asistencia',
    responded: {
      confirmed: {
        kicker: 'Gracias',
        title: 'Ya confirmaste tu asistencia',
        text: 'Estamos emocionados de celebrar contigo este día especial.',
        guestsLabel: 'Invitados confirmados',
      },
      declined: {
        kicker: 'Respuesta recibida',
        title: 'Has confirmado que no asistirás',
        text: 'Lamentamos que no puedas acompañarnos. ¡Esperamos verte en otra ocasión especial!',
      },
      error: {
        kicker: 'Aviso',
        title: 'Algo salió mal',
        text: 'No pudimos cargar tu información de invitación en este momento.',
        hint: 'Intenta recargar la página o contacta al organizador del evento.',
      },
    },
  },
  guide: {
    title: 'No olvides confirmar tu asistencia',
    body: 'Tu confirmación nos ayuda a organizar todo. Solo te tomará un momento.',
    confirm: 'Confirmar asistencia',
    later: 'Más tarde',
  },
};
