import type { EnquiryFormData, EnquiryResponse, ApiError } from '../types';

const API_BASE = import.meta.env.VITE_API_URL ?? '';

/**
 * Submits a workshop enquiry to the Express backend.
 * Uses Vite proxy in development (/api → localhost:5000).
 */
export async function submitEnquiry(data: EnquiryFormData): Promise<EnquiryResponse> {
  const response = await fetch(`${API_BASE}/api/enquiry`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    const error = result as ApiError;
    throw new Error(error.message || 'Something went wrong. Please try again.');
  }

  return result as EnquiryResponse;
}
