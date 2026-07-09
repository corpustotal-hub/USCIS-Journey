import * as crypto from 'crypto';

const ALGORITHM = 'aes-256-gcm';
const IV_LENGTH = 12;

/**
 * Encrypts cleartext using AES-256-GCM (representing envelope encryption)
 * @param text The plaintext string to encrypt
 * @param secretKeyHex 32-byte key encoded in hex (64 characters)
 */
export function encryptField(text: string, secretKeyHex: string): string {
  if (!text) return '';
  
  const key = Buffer.from(secretKeyHex, 'hex');
  if (key.length !== 32) {
    throw new Error('Secret key must be a 32-byte hex-encoded string.');
  }

  const iv = crypto.randomBytes(IV_LENGTH);
  const cipher = crypto.createCipheriv(ALGORITHM, key, iv);
  
  const encrypted = Buffer.concat([cipher.update(text, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  
  // Format as iv:tag:content in hex
  return `${iv.toString('hex')}:${tag.toString('hex')}:${encrypted.toString('hex')}`;
}

/**
 * Decrypts ciphertext encrypted with encryptField
 * @param cipherText Format of iv:tag:content in hex
 * @param secretKeyHex 32-byte key encoded in hex (64 characters)
 */
export function decryptField(cipherText: string, secretKeyHex: string): string {
  if (!cipherText) return '';
  
  const parts = cipherText.split(':');
  if (parts.length !== 3) {
    throw new Error('Invalid ciphertext format. Expected iv:tag:content.');
  }
  
  const iv = Buffer.from(parts[0], 'hex');
  const tag = Buffer.from(parts[1], 'hex');
  const encrypted = Buffer.from(parts[2], 'hex');
  const key = Buffer.from(secretKeyHex, 'hex');
  
  if (key.length !== 32) {
    throw new Error('Secret key must be a 32-byte hex-encoded string.');
  }
  
  const decipher = crypto.createDecipheriv(ALGORITHM, key, iv);
  decipher.setAuthTag(tag);
  
  const decrypted = Buffer.concat([decipher.update(encrypted), decipher.final()]);
  return decrypted.toString('utf8');
}
