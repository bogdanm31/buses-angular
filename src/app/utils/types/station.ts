import { BusDetails } from "./bus";

export type Stop = {
  id: string;
  name: string;
};

export type StopWithBuses = Stop & {
  buses: BusDetails[]
};

export type Station = {
  id: string;
  name: string;
};

export type StationWithStops = Station & {
  stops: Stop[]
};