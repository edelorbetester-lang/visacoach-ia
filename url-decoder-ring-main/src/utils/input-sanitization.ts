import DOMPurify from 'dompurify';

/**
 * Security utilities for input sanitization and validation
 */

// Configuration for different sanitization levels
const SANITIZE_CONFIG = {
  // Strict: Only allow basic text formatting
  strict: {
    ALLOWED_TAGS: ['b', 'i', 'em', 'strong'],
    ALLOWED_ATTR: [],
    KEEP_CONTENT: true,
  },
  // Text only: Strip all HTML
  textOnly: {
    ALLOWED_TAGS: [],
    ALLOWED_ATTR: [],
    KEEP_CONTENT: true,
  },
  // Safe HTML: Allow safe HTML elements
  safeHtml: {
    ALLOWED_TAGS: ['p', 'br', 'b', 'i', 'em', 'strong', 'ul', 'ol', 'li'],
    ALLOWED_ATTR: ['class'],
    KEEP_CONTENT: true,
  }
};

/**
 * Sanitize HTML input to prevent XSS attacks
 */
export const sanitizeHtml = (
  input: string, 
  level: 'strict' | 'textOnly' | 'safeHtml' = 'textOnly'
): string => {
  if (!input || typeof input !== 'string') {
    return '';
  }

  try {
    return DOMPurify.sanitize(input, SANITIZE_CONFIG[level]);
  } catch (error) {
    console.error('Error sanitizing input:', error);
    // Fallback: strip all HTML tags manually
    return input.replace(/<[^>]*>/g, '');
  }
};

/**
 * Validate and sanitize text input for form fields
 */
export const sanitizeTextInput = (input: string): string => {
  if (!input || typeof input !== 'string') {
    return '';
  }

  // Remove potential XSS vectors
  let cleaned = input
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+\s*=/gi, '') // Remove event handlers
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '') // Remove script tags
    .trim();

  // Sanitize with DOMPurify as text-only
  cleaned = sanitizeHtml(cleaned, 'textOnly');

  return cleaned;
};

/**
 * Validate audio file uploads
 */
export const validateAudioFile = (file: File): { valid: boolean; error?: string } => {
  // Check file type
  const allowedTypes = ['audio/webm', 'audio/wav', 'audio/mp3', 'audio/ogg'];
  if (!allowedTypes.includes(file.type)) {
    return {
      valid: false,
      error: 'Tipo de archivo no permitido. Solo se aceptan archivos de audio.'
    };
  }

  // Check file size (max 10MB)
  const maxSize = 10 * 1024 * 1024; // 10MB
  if (file.size > maxSize) {
    return {
      valid: false,
      error: 'El archivo es demasiado grande. Máximo permitido: 10MB.'
    };
  }

  // Basic file name validation
  const fileName = sanitizeTextInput(file.name);
  if (!fileName || fileName.length > 255) {
    return {
      valid: false,
      error: 'Nombre de archivo inválido.'
    };
  }

  return { valid: true };
};

/**
 * Rate limiting for API calls
 */
export class RateLimiter {
  private requests: Map<string, number[]> = new Map();
  private readonly maxRequests: number;
  private readonly windowMs: number;

  constructor(maxRequests: number = 10, windowMs: number = 60000) {
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
  }

  isAllowed(identifier: string): boolean {
    const now = Date.now();
    const requests = this.requests.get(identifier) || [];
    
    // Remove old requests outside the time window
    const validRequests = requests.filter(time => now - time < this.windowMs);
    
    if (validRequests.length >= this.maxRequests) {
      return false;
    }

    // Add current request
    validRequests.push(now);
    this.requests.set(identifier, validRequests);
    
    return true;
  }

  getRemainingRequests(identifier: string): number {
    const now = Date.now();
    const requests = this.requests.get(identifier) || [];
    const validRequests = requests.filter(time => now - time < this.windowMs);
    
    return Math.max(0, this.maxRequests - validRequests.length);
  }
}

/**
 * Secure content policy helpers
 */
export const generateCSPMeta = (): string => {
  const policies = [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: https:",
    "font-src 'self' data:",
    "connect-src 'self' https://api.openai.com",
    "media-src 'self' blob:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'"
  ];
  
  return policies.join('; ');
};