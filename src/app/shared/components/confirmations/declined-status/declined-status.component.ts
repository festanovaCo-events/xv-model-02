import { Component } from '@angular/core';
import { MODEL_INFO } from '../../../../constants/model-info';

@Component({
  selector: 'app-declined-status',
  standalone: true,
  templateUrl: './declined-status.component.html',
})
export class DeclinedStatusComponent {
  readonly content = MODEL_INFO.rsvp.responded.declined;
}
