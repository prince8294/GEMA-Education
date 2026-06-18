import type { EnquiryBody, ValidationResult } from '../types/index.js';

/** Server-side validation for enquiry submissions. */
export function validateEnquiry(body: Partial<EnquiryBody>): ValidationResult {
  const errors: Record<string, string> = {};

  const name = body.name?.trim();
  if (!name) {
    errors.name = 'Name is required';
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters';
  }

  const email = body.email?.trim();
  if (!email) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Invalid email format';
  }

  const phone = body.phone?.trim();
  if (!phone) {
    errors.phone = 'Phone number is required';
  } else if (!/^(\+91[\s-]?)?[6-9]\d{9}$/.test(phone.replace(/\s/g, ''))) {
    errors.phone = 'Invalid phone number';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
