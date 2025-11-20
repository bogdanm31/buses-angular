import { RouterLink } from '@angular/router';
import { CardComponent } from '@/components/card/card.component';
import { Stop } from '@/utils/types/station';
import { Component, input } from '@angular/core';

@Component({
  selector: 'feature-stop',
  standalone: true,
  imports: [CardComponent, RouterLink],
  templateUrl: './stop.component.html',
  styleUrl: './stop.component.scss'
})
export class StopComponent {
  stop = input<Stop>({
    id: '',
    name: ''
  });
}