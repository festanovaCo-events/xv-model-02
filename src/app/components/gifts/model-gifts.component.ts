import { Component } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { Mail01Icon } from '@hugeicons/core-free-icons';
import { MODEL_INFO } from '../../constants/model-info';

@Component({
  selector: 'app-model-gifts',
  standalone: true,
  imports: [HugeiconsIconComponent],
  templateUrl: './model-gifts.component.html',
})
export class ModelGiftsComponent {
  readonly gifts = MODEL_INFO.gifts;
  readonly envelopeIcon = Mail01Icon;
}
