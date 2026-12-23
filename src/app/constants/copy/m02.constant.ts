import { WEDDING_INFO } from '../../shared/constants/identity/wedding.constant';
import type { CountdownUnit } from '../../shared/utils/countdown';

export const MODEL_02_INFO = {
  hero: {
    playLabel: 'Reproducir música',
    pauseLabel: 'Pausar música',
  },
  invitation: {
    blessing: 'Con la bendición de Dios\ny en compañía de mis padres:',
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
  },
  gifts: WEDDING_INFO.sections.gifts,
  rsvp: {
    signatureMark: 'Mis XV',
    buttonText: 'Confirmar',
  },
  guide: {
    title: 'No olvides confirmar tu asistencia',
    body: 'Tu confirmación nos ayuda a organizar todo. Solo te tomará un momento.',
    confirm: 'Confirmar asistencia',
    later: 'Más tarde',
  },
} as const;
