export interface EnquiryFormData {
  name: string;
  email: string;
  phone: string;
}

export interface EnquiryResponse {
  success: boolean;
  message: string;
}

export interface ApiError {
  success: false;
  message: string;
  errors?: Record<string, string>;
}

export interface WorkshopDetail {
  id: string;
  label: string;
  value: string;
  icon: 'age' | 'duration' | 'mode' | 'fee' | 'date';
}

export interface LearningOutcome {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
}
