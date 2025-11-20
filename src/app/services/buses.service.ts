import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Station, StationWithStops, StopWithBuses } from '@/utils/types/station';

@Injectable()
export class BusesService {
  apiUrl = 'http://localhost:3332';
  http = inject(HttpClient);

  getStations() {
    return this.http.get<{ data: Station[] }>(`${this.apiUrl}/stations`);
  }

  getStationStops(stationId: string) {
    return this.http.get<{ data: StationWithStops }>(`${this.apiUrl}/stations/${stationId}`);
  }

  getStopBuses(stopId: string) {
    return this.http.get<{ data: StopWithBuses }>(`${this.apiUrl}/stops/${stopId}`);
  }
}
