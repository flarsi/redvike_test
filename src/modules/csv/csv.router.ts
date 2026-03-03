import { Router, Request, Response } from 'express';
import multer from 'multer';
import { parseCsvBuffer } from './csv.service';
import { requireAuth } from '../auth/auth.middleware';

const upload = multer({ storage: multer.memoryStorage() });
const router = Router();

router.post('/parse', requireAuth, upload.single('file'), (req: Request, res: Response) => {
  if (!req.file) {
    res.status(400).json({ error: 'No file uploaded. Use "file" as the form field name.' });
    return;
  }

  const data = parseCsvBuffer(req.file.buffer);
  res.json(data);
});

export default router;
