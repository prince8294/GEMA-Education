export interface EnquiryBody {
  name: string;
  email: string;
  phone: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}
