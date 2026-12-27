import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';

export const ADMIN_COOKIE_NAME = 'admin_token';

export function getCookieOptions() {
  const isProd = process.env.NODE_ENV === 'production';
  return {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? 'strict' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    path: '/',
  };
}

export async function requireAdmin(req, res, next) {
  try {
    const token = req.cookies?.[ADMIN_COOKIE_NAME];
    if (!token) {
      return res.status(401).json({ error: 'Authentication required.' });
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new Error('JWT_SECRET is not configured.');
    }

    const decoded = jwt.verify(token, secret);
    if (!decoded?.sub || decoded.role !== 'admin') {
      return res.status(401).json({ error: 'Invalid authentication token.' });
    }

    const admin = await Admin.findById(decoded.sub).select('-passwordHash');
    if (!admin) {
      return res.status(401).json({ error: 'Admin account not found.' });
    }

    req.admin = admin;
    next();
  } catch (err) {
    if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Session expired or invalid.' });
    }
    next(err);
  }
}
