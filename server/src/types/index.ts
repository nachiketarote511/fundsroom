import { JwtPayload } from 'jsonwebtoken';
export type Role = 'ADMIN' | 'SALES' | 'WAREHOUSE' | 'ACCOUNTS';
export interface AuthUser { id: number; name: string; email: string; role: Role }
export interface TokenPayload extends JwtPayload { id: number; role: Role; name: string }
