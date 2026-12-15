import { Component } from '@angular/core';
import { MODEL_02_INFO } from '../../../../constants/m02-info';

@Component({
  selector: 'app-error-status',
  standalone: true,
  templateUrl: './error-status.component.html',
})
export class ErrorStatusComponent {
  readonly content = MODEL_02_INFO.rsvp.responded.error;
}
