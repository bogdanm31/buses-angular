import { Component, inject, OnInit, signal } from '@angular/core';
import { BusDetails } from '@/utils/types/bus';
import { BusesService } from '@/services/buses.service';
import { BusComponent } from '@/features/bus/bus.component';
import { Station } from '@/utils/types/station';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-stop',
  standalone: true,
  imports: [BusComponent],
  templateUrl: './stop.component.html',
  styleUrl: './stop.component.scss',
  providers: [BusesService]
})
export class StopComponent implements OnInit {
  private activatedRoute = inject(ActivatedRoute);
  stop = signal<Station>({
    id: '0',
    name: ''
  })
  buses = signal<BusDetails[]>([]);
  busesService = inject(BusesService)
  isLoading = signal<boolean>(false);

  ngOnInit(): void {
    this.isLoading.set(true);
    this.busesService
      .getStopBuses(this.activatedRoute.snapshot.params['id'])
      .subscribe(response => {
        const {
          id,
          name,
          buses
        } = response.data;
        this.stop.set({ id, name });
        this.buses.set(buses);
        this.isLoading.set(false);
      });
  }
}
