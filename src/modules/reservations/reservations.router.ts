import { Router, Request, Response } from 'express';
import {
  getReservationsByAmenityAndDate,
  getReservationsByUserId,
} from './reservations.service';

const router = Router();

router.get('/', (req: Request, res: Response) => {
  const amenityId = Number(req.query.amenityId);
  const date = Number(req.query.date);

  if (isNaN(amenityId) || isNaN(date)) {
    res.status(400).json({ error: 'amenityId and date query parameters are required and must be numbers' });
    return;
  }

  const reservations = getReservationsByAmenityAndDate(amenityId, date);
  res.json(reservations);
});

router.get('/users/:userId', (req: Request, res: Response) => {
  const userId = Number(req.params.userId);

  if (isNaN(userId)) {
    res.status(400).json({ error: 'userId must be a number' });
    return;
  }

  const reservations = getReservationsByUserId(userId);
  res.json(reservations);
});

export default router;
