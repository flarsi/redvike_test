import { Router, Request, Response } from 'express';
import { register, login } from './auth.service';

const router = Router();

router.post('/register', async (req: Request, res: Response) => {
  const { username, password } = req.body;

  if (!username || !password) {
    res.status(400).json({ error: 'Username and password are required' });
    return;
  }

  if (password.length < 6) {
    res.status(400).json({ error: 'Password must be at least 6 characters' });
    return;
  }

  try {
    const user = await register(username, password);
    res.status(201).json({ id: user.id, username: user.username });
  } catch (err: any) {
    if (err.code === '23505') {
      res.status(409).json({ error: 'Username already exists' });
      return;
    }
    throw err;
  }
});

router.post('/login', async (req: Request, res: Response) => {
  const { username, password } = req.body;

  if (!username || !password) {
    res.status(400).json({ error: 'Username and password are required' });
    return;
  }

  const token = await login(username, password);

  if (!token) {
    res.status(401).json({ error: 'Invalid username or password' });
    return;
  }

  res.json({ token });
});

export default router;
