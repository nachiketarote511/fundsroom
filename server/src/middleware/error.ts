import { ErrorRequestHandler } from 'express';
import { AppError } from '../utils/AppError';

type DatabaseError = Error & { code?: string; detail?: string; constraint?: string };

export const errorHandler: ErrorRequestHandler = (err: unknown, _req, res, _next) => {
  console.error(  'Request error:',
  err instanceof Error ? err.message : String(err)
);

  // Do not assume an error has any particular prototype or shape. Errors from
  // Express, Zod, PostgreSQL, and normal thrown values are all handled safely.
  if (err instanceof AppError) {
    return res.status(err.status).json({ success: false, message: err.message });
  }

  if (typeof err === 'object' && err !== null && Array.isArray((err as { issues?: unknown }).issues)) {
    const issues = (err as { issues: Array<{ message?: unknown }> }).issues;
    const message = issues.map((issue) => typeof issue?.message === 'string' ? issue.message : 'Invalid request').join(', ');
    return res.status(400).json({ success: false, message: message || 'Invalid request' });
  }

  const databaseError = (typeof err === 'object' && err !== null ? err : {}) as DatabaseError;
  if (databaseError.code === '23505') {
    return res.status(409).json({ success: false, message: 'A record with this value already exists' });
  }
  if (databaseError.code === '23503' || databaseError.code === '23514' || databaseError.code === '22P02') {
    return res.status(400).json({ success: false, message: databaseError.message || 'Invalid request data' });
  }

  const message = err instanceof Error && err.message ? err.message : 'Internal server error';
  return res.status(500).json({ success: false, message });
};
