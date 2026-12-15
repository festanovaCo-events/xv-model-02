import { Component, DestroyRef, inject } from '@angular/core';
import { MODEL_02_INFO } from '../../constants/m02-info';
import { WEDDING_INFO } from '../../shared/constants/wedding-info';
import {
  COUNTDOWN_UNITS,
  CountdownParts,
  CountdownUnit,
  countdownParts,
} from '../../shared/utils/countdown';

@Component({
  selector: 'app-m02-moment',
  standalone: true,
  templateUrl: './m02-moment.component.html',
})
export class M02MomentComponent {
  readonly quote = WEDDING_INFO.quote.text;
  readonly moment = MODEL_02_INFO.moment;
  readonly flourish = MODEL_02_INFO.scene.flourish;
  readonly units = COUNTDOWN_UNITS;
  parts: CountdownParts = countdownParts(WEDDING_INFO.dates.weddingDate);

  constructor() {
    const timer = window.setInterval(() => {
      this.parts = countdownParts(WEDDING_INFO.dates.weddingDate);
    }, 1000);
    inject(DestroyRef).onDestroy(() => window.clearInterval(timer));
  }

  value(unit: CountdownUnit): string {
    return this.parts[unit];
  }

  label(unit: CountdownUnit): string {
    return this.moment.units[unit];
  }
}
