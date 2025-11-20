import { RouterLink } from '@angular/router';
import { CardComponent } from '@/components/card/card.component';
import { Station } from '@/utils/types/station';
import { Component, input } from '@angular/core';

@Component({
  selector: 'feature-station',
  standalone: true,
  imports: [CardComponent, RouterLink],
  templateUrl: './station.component.html',
  styleUrl: './station.component.scss'
})
export class StationComponent {
  station = input<Station>({
    id: '',
    name: ''
  });
}
