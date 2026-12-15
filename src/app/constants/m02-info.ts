import { WEDDING_INFO } from '../shared/constants/wedding-info';
import type { CountdownUnit } from '../shared/utils/countdown';

export const MODEL_02_INFO = {
  hero: {
    name: 'Ximena',
    script: 'Mis',
    numeral: 'XV',
    portrait: WEDDING_INFO.assets.bannerImage,
    playLabel: 'Reproducir música',
    pauseLabel: 'Pausar música',
  },
  scene: {
    flourish: 'assets/images/florals/flourish.png',
  },
  entrance: {
    welcome: 'Bienvenida Ximena',
  },
  invitation: {
    blessing: 'Con la bendición de Dios\ny en compañía de mis padres:',
    parents: 'Maria González y Juan Pérez',
    honor: 'Tengo el honor de invitarlos a',
    mark: 'Mis XV años',
  },
  timeline: {
    locationLabel: 'Ver ubicación',
  },
  dressCode: {
    title: 'Código de Vestimenta',
    style: 'Formal',
    note: 'Se reserva color rosa exclusivo para la quinceañera',
  },
  moment: {
    lead: '¡Cada vez falta menos!',
    units: {
      days: 'Días',
      hours: 'Horas',
      minutes: 'Minutos',
      seconds: 'Segundos',
    } satisfies Record<CountdownUnit, string>,
    photos: {
      seated: 'assets/images/ximena-seated.jpg',
      standing: 'assets/images/ximena-standing.jpg',
    },
  },
  gifts: WEDDING_INFO.sections.gifts,
  rsvp: {
    signature: 'Ximena',
    signatureMark: 'Mis XV',
    buttonText: 'Confirmar',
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
