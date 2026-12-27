import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';
import {
  ADMIN_COOKIE_NAME,
  getCookieOptions,
  requireAdmin,
} from '../middleware/auth.js';
import { validateLogin } from '../utils/validators.js';

const router = Router();

// Public login endpoint (no public registration endpoint by design)
router.post('/login', async (req, res, next) => {
  try {
    const { errors, email, password } = validateLogin(req.body);
    if (errors.length) {
      return res.status(400).json({ error: errors.join(' ') });
    }

    const admin = await Admin.findOne({ email }).select('+passwordHash');
    if (!admin) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const matches = await bcrypt.compare(password, admin.passwordHash);
    if (!matches) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new Error('JWT_SECRET is not configured.');
    }

    const token = jwt.sign(
      { sub: String(admin._id), role: admin.role },
      secret,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    admin.lastLoginAt = new Date();
    await admin.save();

    res.cookie(ADMIN_COOKIE_NAME, token, getCookieOptions());
    res.json({
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        lastLoginAt: admin.lastLoginAt,
      },
    });
  } catch (err) {
    next(err);
  }
});

router.post('/logout', (req, res) => {
  res.clearCookie(ADMIN_COOKIE_NAME, {
    ...getCookieOptions(),
    maxAge: 0,
  });
  res.json({ message: 'Logged out successfully.' });
});

router.get('/me', requireAdmin, (req, res) => {
  res.json({
    admin: {
      id: req.admin._id,
      name: req.admin.name,
      email: req.admin.email,
      role: req.admin.role,
      lastLoginAt: req.admin.lastLoginAt,
    },
  });
});

export default router;
