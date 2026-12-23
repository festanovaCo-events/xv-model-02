import { WEDDING_INFO } from '../constants/identity/wedding.constant';
import { formatModelTime } from './wedding-datetime';

export type TimelineIcon = 'church' | 'toast' | 'dance';

export interface TimelineStop {
  icon: TimelineIcon;
  time: string;
  title: string;
  place: string;
  mapsUrl: string;
}

export function buildInvitationTimeline(): TimelineStop[] {
  const { ceremony, party, vals } = WEDDING_INFO.events;
  return [
    stop('church', ceremony),
    stop('toast', party),
    stop('dance', vals),
  ];
}

function stop(
  icon: TimelineIcon,
  event: { startsAt: string; title: string; place: string; mapsUrl: string },
): TimelineStop {
  return {
    icon,
    time: formatModelTime(event.startsAt),
    title: event.title,
    place: event.place,
    mapsUrl: event.mapsUrl,
  };
}
