export interface ReservationResponse {
  reservationId: number;
  userId: number;
  startTime: string;
  duration: number;
  amenityName: string;
}

export interface UserReservationResponse {
  reservationId: number;
  amenityId: number;
  amenityName: string;
  startTime: string;
  endTime: string;
  duration: number;
}

export interface UserReservationsGrouped {
  [date: string]: UserReservationResponse[];
}
