import express from 'express';
import prisma from '../../prismaClient.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const todos = await prisma.todo.findMany({
    where: {
      userId: req.userId,
    },
    orderBy: {
      id: 'desc',
    },
  });

  res.json(todos);
});

router.post('/', async (req, res) => {
  const { task } = req.body;

  if (typeof task !== 'string' || task.trim() === '') {
    return res.status(400).json({ message: 'Task is required' });
  }

  const todo = await prisma.todo.create({
    data: {
      task: task.trim(),
      userId: req.userId,
    },
  });

  res.status(201).json(todo);
});

router.put('/:id', async (req, res) => {
  const { completed } = req.body;
  const id = Number(req.params.id);

  if (!Number.isInteger(id)) {
    return res.status(400).json({ message: 'Invalid todo id' });
  }

  const updated = await prisma.todo.updateMany({
    where: {
      id,
      userId: req.userId,
    },
    data: {
      completed: !!completed,
    },
  });

  if (updated.count === 0) {
    return res.status(404).json({ message: 'Todo not found' });
  }

  res.json({ message: 'Todo updated successfully' });
});

router.delete('/:id', async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id)) {
    return res.status(400).json({ message: 'Invalid todo id' });
  }

  const deleted = await prisma.todo.deleteMany({
    where: {
      id,
      userId: req.userId,
    },
  });

  if (deleted.count === 0) {
    return res.status(404).json({ message: 'Todo not found' });
  }

  res.json({ message: 'Todo deleted successfully' });
});

export default router;
