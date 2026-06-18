import { Router } from 'express';
import { validateEnquiry } from '../validators/enquiryValidator.js';
import { asyncHandler } from '../middleware/errorHandler.js';
import type { EnquiryBody } from '../types/index.js';

const router = Router();

/**
 * POST /api/enquiry
 * Accepts workshop registration enquiries with name, email, and phone.
 */
router.post(
  '/',
  asyncHandler(async (req, res) => {
    const { name, email, phone } = req.body as Partial<EnquiryBody>;

    const validation = validateEnquiry({ name, email, phone });

    if (!validation.isValid) {
      res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.errors,
      });
      return;
    }

    const enquiry: EnquiryBody = {
      name: name!.trim(),
      email: email!.trim().toLowerCase(),
      phone: phone!.trim(),
    };

    // In production, persist to database or send notification email
    console.log('[Enquiry Received]', {
      ...enquiry,
      timestamp: new Date().toISOString(),
    });

    res.status(201).json({
      success: true,
      message: 'Enquiry submitted successfully. We will contact you shortly.',
    });
  }),
);

export default router;
