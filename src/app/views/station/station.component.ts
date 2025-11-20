import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BusesService } from '@/services/buses.service';
import { Station, Stop } from '@/utils/types/station';
import { StopComponent } from '@/features/stop/stop.component';

@Component({
  selector: 'app-station',
  standalone: true,
  imports: [StopComponent],
  templateUrl: './station.component.html',
  styleUrl: './station.component.scss',
  providers: [BusesService]
})
export class StationComponent implements OnInit {
  private activatedRoute = inject(ActivatedRoute);
  busesService = inject(BusesService);
  station = signal<Station>({
    id: '0',
    name: ''
  });
  stops = signal<Stop[]>([]);

  ngOnInit() {
    this.busesService
      .getStationStops(this.activatedRoute.snapshot.params['id'])
      .subscribe(response => {
        const {
          id,
          name,
          stops
        } = response.data;
        this.station.set({ id, name });
        this.stops.set(stops);
      });
  }
}
