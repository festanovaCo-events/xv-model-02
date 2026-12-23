import { Component } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { MODEL_02_INFO } from '../../constants/copy/m02.constant';
import { DRESS_CODE_ICON, timelineIcon } from '../../constants/icons/m02-timeline-icons.constant';
import { buildInvitationTimeline } from '../../shared/utils/invitation-timeline';

@Component({
  selector: 'app-m02-events',
  standalone: true,
  imports: [HugeiconsIconComponent],
  templateUrl: './m02-events.component.html',
})
export class M02EventsComponent {
  readonly stops = buildInvitationTimeline();
  readonly locationLabel = MODEL_02_INFO.timeline.locationLabel;
  readonly dressCode = MODEL_02_INFO.dressCode;
  readonly dressIcon = DRESS_CODE_ICON;
  readonly iconFor = timelineIcon;
}
