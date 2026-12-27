import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { connectDB } from '../config/db.js';
import Admin from '../models/Admin.js';

async function seedAdmin() {
  const email = String(process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const password = String(process.env.ADMIN_PASSWORD || '');
  const name = String(process.env.ADMIN_NAME || 'Site Admin').trim();

  if (!email || !password) {
    console.error(
      'ERROR: ADMIN_EMAIL and ADMIN_PASSWORD must be set in backend/.env before running seed:admin.'
    );
    process.exit(1);
  }

  if (password.length < 8) {
    console.error('ERROR: ADMIN_PASSWORD must be at least 8 characters long.');
    process.exit(1);
  }

  await connectDB();

  const existing = await Admin.findOne({ email });
  const passwordHash = await bcrypt.hash(password, 12);

  if (existing) {
    existing.name = name;
    existing.passwordHash = passwordHash;
    await existing.save();
    console.log(`Updated existing admin account: ${email}`);
  } else {
    await Admin.create({ name, email, passwordHash, role: 'admin' });
    console.log(`Created admin account: ${email}`);
  }

  await mongoose.disconnect();
}

seedAdmin().catch((err) => {
  console.error('seed:admin failed:', err.message);
  process.exit(1);
});
