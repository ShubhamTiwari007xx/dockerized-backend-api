import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import authenticateToken from '../middlewares/authMiddleware.js';
import authRoutes from './routes/authRoutes.js';
import todoRoutes from './routes/todoRoutes.js';

const app = express();
const port = Number(process.env.PORT) || 3000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const routeDocs = {
  message: 'Todo API is running',
  routes: [
    {
      method: 'GET',
      path: '/',
      description: 'Show API route information',
    },
    {
      method: 'GET',
      path: '/auth',
      description: 'Show authentication route information',
    },
    {
      method: 'GET',
      path: '/auth/register',
      description: 'Show how to call the register endpoint',
    },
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
      method: 'GET',
      path: '/auth/login',
      description: 'Show how to call the login endpoint',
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
    {
      method: 'GET',
      path: '/todos',
      headers: {
        Authorization: 'Bearer <token>',
      },
      description: 'List the authenticated user todos',
    },
    {
      method: 'POST',
      path: '/todos',
      headers: {
        Authorization: 'Bearer <token>',
      },
      body: {
        task: 'string',
      },
      description: 'Create a todo for the authenticated user',
    },
    {
      method: 'PUT',
      path: '/todos/:id',
      headers: {
        Authorization: 'Bearer <token>',
      },
      body: {
        completed: 'boolean',
      },
      description: 'Update a todo completion status',
    },
    {
      method: 'DELETE',
      path: '/todos/:id',
      headers: {
        Authorization: 'Bearer <token>',
      },
      description: 'Delete a todo',
    },
  ],
};

app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

app.get('/api', (req, res) => {
  res.json(routeDocs);
});

app.use('/auth', authRoutes);
app.use('/todos', authenticateToken, todoRoutes);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
