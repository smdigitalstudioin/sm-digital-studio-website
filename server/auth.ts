import crypto from 'crypto';
import { Request, Response, NextFunction } from 'express';

const SECRET_KEY = process.env.ADMIN_JWT_SECRET || 'sm-digital-studio-secure-token-secret-2026';

// Default password is 'admin123'
const DEFAULT_PASSWORD = 'admin123';

export function hashPassword(password: string, salt?: string): { hash: string; salt: string } {
  const generatedSalt = salt || crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, generatedSalt, 64).toString('hex');
  return { hash, salt: generatedSalt };
}

export function verifyPassword(password: string, hash: string, salt: string): boolean {
  try {
    const calculatedHash = crypto.scryptSync(password, salt, 64).toString('hex');
    return crypto.timingSafeEqual(Buffer.from(hash, 'hex'), Buffer.from(calculatedHash, 'hex'));
  } catch (err) {
    return false;
  }
}

export function generateAuthToken(payload: { username: string; role: string }): string {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const exp = Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 7; // 7 days
  const body = Buffer.from(JSON.stringify({ ...payload, exp, iat: Math.floor(Date.now() / 1000) })).toString(
    'base64url'
  );
  const signature = crypto.createHmac('sha256', SECRET_KEY).update(`${header}.${body}`).digest('base64url');
  return `${header}.${body}.${signature}`;
}

export function verifyAuthToken(token: string): { valid: boolean; payload?: any } {
  if (!token) return { valid: false };
  const parts = token.split('.');
  if (parts.length !== 3) return { valid: false };
  const [header, body, signature] = parts;
  const expectedSignature = crypto
    .createHmac('sha256', SECRET_KEY)
    .update(`${header}.${body}`)
    .digest('base64url');

  if (signature !== expectedSignature) {
    return { valid: false };
  }

  try {
    const payload = JSON.parse(Buffer.from(body, 'base64url').toString());
    if (payload.exp && payload.exp < Math.floor(Date.now() / 1000)) {
      return { valid: false }; // expired
    }
    return { valid: true, payload };
  } catch (e) {
    return { valid: false };
  }
}

export interface AuthenticatedRequest extends Request {
  adminUser?: any;
}

export function requireAdminAuth(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Unauthorized. Admin authentication required.' });
    return;
  }

  const token = authHeader.substring(7).trim();
  const verification = verifyAuthToken(token);

  if (!verification.valid) {
    res.status(401).json({ error: 'Session expired or invalid authentication token. Please log in again.' });
    return;
  }

  req.adminUser = verification.payload;
  next();
}
