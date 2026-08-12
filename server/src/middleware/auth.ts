import { NextFunction, Request, Response } from 'express'; 
import jwt from 'jsonwebtoken'; import { env } from '../config/env'; 
import { AuthUser, Role, TokenPayload } from '../types'; import { AppError } from '../utils/AppError';
declare global { namespace Express { interface Request { user?: AuthUser } } }
export const authenticate = (req: Request, _res: Response, next: NextFunction) => { try { const token = req.headers.authorization?.replace(/^Bearer\s+/i, ''); 
if (!token) throw new AppError(401, 'Authentication required'); const p = jwt.verify(token, env.jwtSecret) as TokenPayload; 
req.user = { id:p.id, name:p.name, email:'', role:p.role }; 
next(); } catch (e) { next(e instanceof AppError ? e : new AppError(401, 'Invalid or expired token')); } };
export const authorize = (...roles: Role[]) => (req: Request, _res: Response, next: NextFunction) => !req.user ? next(new AppError(401,'Authentication required')) : roles.includes(req.user.role) ? next() : next(new AppError(403,'You do not have permission for this action'));
