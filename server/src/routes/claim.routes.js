import { Router } from 'express';
import { contacts, decideClaim, myClaims } from '../controllers/claim.controller.js';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { decisionRules } from '../validators/item.validator.js';

const router = Router();
router.use(requireAuth);
router.get('/mine', myClaims);
router.patch('/:id', decisionRules, validate, decideClaim);
router.get('/:id/contact', contacts);

export default router;
