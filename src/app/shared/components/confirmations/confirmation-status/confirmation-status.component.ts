import { Component, Input } from '@angular/core';
import { MODEL_INFO } from '../../../../constants/model-info';
import type { InvitationInfoResponse } from '../../../interfaces/invitation.interface';
import {
  confirmedGuestNamesFromInvitation,
  formatGuestIndex,
} from '../../../utils/invitation-guests';

@Component({
  selector: 'app-confirmation-status',
  standalone: true,
  templateUrl: './confirmation-status.component.html',
})
export class ConfirmationStatusComponent {
  @Input() invitationData: InvitationInfoResponse | null = null;

  readonly content = MODEL_INFO.rsvp.responded.confirmed;

  get confirmedGuestNames(): string[] {
    return confirmedGuestNamesFromInvitation(this.invitationData);
  }

  guestIndex(value: number): string {
    return formatGuestIndex(value);
  }
}
