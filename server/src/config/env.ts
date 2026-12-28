import dotenv from 'dotenv';

dotenv.config();

const parseAllowedEmails = (raw?: string): string[] =>
  (raw || '')
    .split(',')
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);

export const ENV = {
  PORT: process.env.PORT ? parseInt(process.env.PORT, 10) : 3001,
  NODE_ENV: process.env.NODE_ENV || 'development',
  CLIENT_URL: process.env.CLIENT_URL || 'http://localhost:5173',
  DATABASE_URL: process.env.DATABASE_URL || '',
  GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID || '',
  JWT_SECRET: process.env.JWT_SECRET || '',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '30d',
  ALLOWED_EMAILS: parseAllowedEmails(process.env.ALLOWED_EMAILS),
};
