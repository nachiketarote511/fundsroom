import 'dotenv/config';
const required = (key: string, fallback?: string) => { const value = process.env[key] || fallback; if (!value) throw new Error(`Missing environment variable: ${key}`); return value; };
export const env = { databaseUrl: required('DATABASE_URL'), jwtSecret: required('JWT_SECRET'), port: Number(process.env.PORT || 4000), clientUrl: process.env.CLIENT_URL || 'http://localhost:5173' };
