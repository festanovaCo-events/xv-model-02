import { Component } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { MODEL_INFO } from '../../constants/model-info';
import { DRESS_CODE_ICON, timelineIcon } from '../../shared/constants/timeline-icons';
import { buildInvitationTimeline } from '../../shared/utils/invitation-timeline';

@Component({
  selector: 'app-model-events',
  standalone: true,
  imports: [HugeiconsIconComponent],
  templateUrl: './model-events.component.html',
})
export class ModelEventsComponent {
  readonly stops = buildInvitationTimeline();
  readonly locationLabel = MODEL_INFO.timeline.locationLabel;
  readonly dressCode = MODEL_INFO.dressCode;
  readonly dressIcon = DRESS_CODE_ICON;
  readonly iconFor = timelineIcon;
}
