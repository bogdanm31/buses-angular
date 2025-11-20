import { Component, inject, OnInit, signal } from '@angular/core';
import { BusesService } from '@/services/buses.service';
import { StationComponent } from '@/features/station/station.component';
import { Station } from '@/utils/types/station';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [StationComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  providers: [BusesService]
})
export class HomeComponent implements OnInit {
  stations = signal<Station[]>([]);
  busesService = inject(BusesService);
  isLoading = signal<boolean>(false);

  ngOnInit(): void {
    this.isLoading.set(true);
    this.busesService
      .getStations()
      .subscribe(response => {
        this.stations.set(response.data);
        this.isLoading.set(false);
      });
  }
}
