import { Component } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import Mail01Icon from '@hugeicons/core-free-icons/Mail01Icon';
import { MODEL_02_INFO } from '../../constants/copy/m02.constant';

@Component({
  selector: 'app-m02-gifts',
  standalone: true,
  imports: [HugeiconsIconComponent],
  templateUrl: './m02-gifts.component.html',
})
export class M02GiftsComponent {
  readonly gifts = MODEL_02_INFO.gifts;
  readonly envelopeIcon = Mail01Icon;
}
