import { Component } from '@angular/core';
import { WEDDING_INFO } from '../../../constants/wedding-info';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  readonly credit = WEDDING_INFO.credits.line;
}
