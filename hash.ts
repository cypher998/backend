import crypto from 'crypto';
export function generateHash() {
  return crypto.randomBytes(4).toString('hex'); // e.g., "a2b4e1f9"
}