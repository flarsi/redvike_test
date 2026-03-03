import express from 'express';
import swaggerUi from 'swagger-ui-express';
import reservationsRouter from './modules/reservations/reservations.router';
import csvRouter from './modules/csv/csv.router';
import authRouter from './modules/auth/auth.router';
import { errorHandler } from './middleware/error-handler';
import swaggerDocument from './swagger.json';

const app = express();

app.use(express.json());

app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/reservations', reservationsRouter);
app.use('/api/csv', csvRouter);
app.use('/api/auth', authRouter);

app.use(errorHandler);

export default app;
