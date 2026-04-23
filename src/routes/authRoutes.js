import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import prisma from '../../prismaClient.js';

const router = express.Router();

const authRouteDocs = {
  message: 'Authentication routes',
  routes: [
    {
      method: 'POST',
      path: '/auth/register',
      body: {
        username: 'string',
        password: 'string',
      },
      description: 'Create a user and return a JWT token',
    },
    {
      method: 'POST',
      path: '/auth/login',
      body: {
        username: 'string',
        password: 'string',
      },
      description: 'Log in and return a JWT token',
    },
  ],
};

router.get('/', (req, res) => {
  res.json(authRouteDocs);
});

router.get('/register', (req, res) => {
  res.json({
    message: 'Use POST /auth/register to create an account',
    body: {
      username: 'string',
      password: 'string',
    },
  });
});

router.get('/login', (req, res) => {
  res.json({
    message: 'Use POST /auth/login to log in',
    body: {
      username: 'string',
      password: 'string',
    },
  });
});

router.post('/register', async (req, res) => {
  const { username, password } = req.body;

  if (typeof username !== 'string' || username.trim() === '' || typeof password !== 'string' || password.trim() === '') {
    return res.status(400).json({ message: 'Username and password are required' });
  }

  try {
    const hashedPassword = bcrypt.hashSync(password, 8);
    const user = await prisma.user.create({
      data: {
        username: username.trim(),
        password: hashedPassword,
      },
    });

    await prisma.todo.create({
      data: {
        task: 'hello :) add your todo list here',
        userId: user.id,
      },
    });

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '24h' });
    res.json({ token });
  } catch (error) {
    console.error('Error during registration:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  if (typeof username !== 'string' || username.trim() === '' || typeof password !== 'string' || password.trim() === '') {
    return res.status(400).json({ message: 'Username and password are required' });
  }

  try {
    const user = await prisma.user.findUnique({
      where: {
        username: username.trim(),
      },
    });

    if (!user) {
      return res.status(400).json({ message: 'Invalid username' });
    }

    const passwordVerified = bcrypt.compareSync(password, user.password);
    if (!passwordVerified) {
      return res.status(401).json({ message: 'Invalid password' });
    }

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '24h' });
    res.json({ token });
  } catch (error) {
    console.error('Error during login:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;
