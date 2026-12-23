import { Component, DestroyRef, inject } from '@angular/core';
import { MODEL_02_ASSETS } from '../../constants/assets/m02.constant';
import { MODEL_02_INFO } from '../../constants/copy/m02.constant';
import { WEDDING_INFO } from '../../shared/constants/identity/wedding.constant';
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
  readonly assets = MODEL_02_ASSETS;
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
