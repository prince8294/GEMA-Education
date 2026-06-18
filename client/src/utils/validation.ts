import type { EnquiryFormData, FormErrors } from '../types';

/** Validates the registration form and returns field-level error messages. */
export function validateEnquiryForm(data: EnquiryFormData): FormErrors {
  const errors: FormErrors = {};

  const trimmedName = data.name.trim();
  if (!trimmedName) {
    errors.name = 'Full name is required';
  } else if (trimmedName.length < 2) {
    errors.name = 'Name must be at least 2 characters';
  } else if (!/^[a-zA-Z\s.'-]+$/.test(trimmedName)) {
    errors.name = 'Name contains invalid characters';
  }

  const trimmedEmail = data.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Email address is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address';
  }

  const trimmedPhone = data.phone.trim();
  if (!trimmedPhone) {
    errors.phone = 'Phone number is required';
  } else if (!/^(\+91[\s-]?)?[6-9]\d{9}$/.test(trimmedPhone.replace(/\s/g, ''))) {
    errors.phone = 'Please enter a valid 10-digit Indian mobile number';
  }

  return errors;
}

export function hasErrors(errors: FormErrors): boolean {
  return Object.keys(errors).length > 0;
}
