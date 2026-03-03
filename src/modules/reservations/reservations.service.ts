import { getAmenities, getReservations } from '../../data/data-loader';
import {
  ReservationResponse,
  UserReservationsGrouped,
  UserReservationResponse,
} from './reservations.types';

function formatMinutesToHHMM(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
}

export function getReservationsByAmenityAndDate(
  amenityId: number,
  date: number,
): ReservationResponse[] {
  const amenities = getAmenities();
  const reservations = getReservations();

  const amenity = amenities.find((a) => a.id === amenityId);
  if (!amenity) {
    return [];
  }

  return reservations
    .filter((r) => r.amenityId === amenityId && r.date === date)
    .sort((a, b) => a.startTime - b.startTime)
    .map((r) => ({
      reservationId: r.id,
      userId: r.userId,
      startTime: formatMinutesToHHMM(r.startTime),
      duration: r.endTime - r.startTime,
      amenityName: amenity.name,
    }));
}

export function getReservationsByUserId(
  userId: number,
): UserReservationsGrouped {
  const amenities = getAmenities();
  const reservations = getReservations();

  const amenityMap = new Map(amenities.map((a) => [a.id, a.name]));

  const userReservations = reservations
    .filter((r) => r.userId === userId)
    .sort((a, b) => a.date - b.date || a.startTime - b.startTime);

  const grouped: UserReservationsGrouped = {};

  for (const r of userReservations) {
    const dateKey = new Date(r.date).toISOString().split('T')[0];

    if (!grouped[dateKey]) {
      grouped[dateKey] = [];
    }

    const reservation: UserReservationResponse = {
      reservationId: r.id,
      amenityId: r.amenityId,
      amenityName: amenityMap.get(r.amenityId) || 'Unknown',
      startTime: formatMinutesToHHMM(r.startTime),
      endTime: formatMinutesToHHMM(r.endTime),
      duration: r.endTime - r.startTime,
    };

    grouped[dateKey].push(reservation);
  }

  return grouped;
}
