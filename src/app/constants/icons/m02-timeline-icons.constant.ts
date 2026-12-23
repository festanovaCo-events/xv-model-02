import type { IconSvgObject } from '@hugeicons/angular';
import {
  ChurchIcon,
  Dress01Icon,
  DrinkIcon,
  MusicNote02Icon,
} from '@hugeicons/core-free-icons';
import type { TimelineIcon } from '../../shared/utils/invitation-timeline';

const TIMELINE_ICONS: Record<TimelineIcon, IconSvgObject> = {
  church: ChurchIcon,
  toast: DrinkIcon,
  dance: MusicNote02Icon,
};

export const DRESS_CODE_ICON = Dress01Icon;

export function timelineIcon(icon: TimelineIcon): IconSvgObject {
  return TIMELINE_ICONS[icon];
}
