import { Component, DestroyRef, inject } from '@angular/core';
import { MODEL_INFO } from '../../constants/model-info';
import { WEDDING_INFO } from '../../shared/constants/wedding-info';
import {
  COUNTDOWN_UNITS,
  CountdownParts,
  CountdownUnit,
  countdownParts,
} from '../../shared/utils/countdown';

@Component({
  selector: 'app-model-moment',
  standalone: true,
  templateUrl: './model-moment.component.html',
})
export class ModelMomentComponent {
  readonly quote = WEDDING_INFO.quote.text;
  readonly moment = MODEL_INFO.moment;
  readonly flourish = MODEL_INFO.scene.flourish;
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
