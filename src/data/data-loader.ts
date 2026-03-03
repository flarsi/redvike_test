import fs from 'fs';
import path from 'path';
import { parseCsvToJson } from '../utils/csv-parser.utils';

export interface Amenity {
  id: number;
  name: string;
}

export interface Reservation {
  id: number;
  amenityId: number;
  userId: number;
  startTime: number;
  endTime: number;
  date: number;
}

interface AmenityRaw {
  id: string;
  name: string;
}

interface ReservationRaw {
  id: string;
  amenity_id: string;
  user_id: string;
  start_time: string;
  end_time: string;
  date: string;
}

function loadFile(filename: string): string {
  return fs.readFileSync(path.join(__dirname, filename), 'utf-8');
}

export function loadAmenities(): Amenity[] {
  const raw = parseCsvToJson<AmenityRaw>(loadFile('amenity.csv'), ';');
  return raw.map((row) => ({
    id: parseInt(row.id, 10),
    name: row.name,
  }));
}

export function loadReservations(): Reservation[] {
  const raw = parseCsvToJson<ReservationRaw>(loadFile('reservations.csv'), ';');
  return raw.map((row) => ({
    id: parseInt(row.id, 10),
    amenityId: parseInt(row.amenity_id, 10),
    userId: parseInt(row.user_id, 10),
    startTime: parseInt(row.start_time, 10),
    endTime: parseInt(row.end_time, 10),
    date: parseInt(row.date, 10),
  }));
}

let amenities: Amenity[] | null = null;
let reservations: Reservation[] | null = null;

export function getAmenities(): Amenity[] {
  if (!amenities) {
    amenities = loadAmenities();
  }
  return amenities;
}

export function getReservations(): Reservation[] {
  if (!reservations) {
    reservations = loadReservations();
  }
  return reservations;
}
