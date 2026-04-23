import jwt from 'jsonwebtoken';
import prisma from '../prismaClient.js';

const authenticateToken = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  const token = authHeader?.startsWith('Bearer ')
    ? authHeader.slice(7)
    : authHeader;

  if (!token) {
    return res.status(401).json({ message: 'Access token is missing' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = Number(decoded.id);

    if (!Number.isInteger(userId)) {
      return res.status(403).json({ message: 'Invalid access token' });
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true },
    });

    if (!user) {
      return res.status(401).json({ message: 'Session expired. Please log in again.' });
    }

    req.userId = userId;
    next();
  } catch {
    return res.status(403).json({ message: 'Invalid access token' });
  }
};

export default authenticateToken;
