import { Component } from '@angular/core';
import { MODEL_02_INFO } from '../../../../constants/m02-info';

@Component({
  selector: 'app-declined-status',
  standalone: true,
  templateUrl: './declined-status.component.html',
})
export class DeclinedStatusComponent {
  readonly content = MODEL_02_INFO.rsvp.responded.declined;
}
