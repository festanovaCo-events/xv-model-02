import { Component } from '@angular/core';
import { MODEL_INFO } from '../../../../constants/model-info';

@Component({
  selector: 'app-error-status',
  standalone: true,
  templateUrl: './error-status.component.html',
})
export class ErrorStatusComponent {
  readonly content = MODEL_INFO.rsvp.responded.error;
}
