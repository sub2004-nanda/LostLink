import { Router } from 'express';
import { createClaim, itemClaims } from '../controllers/claim.controller.js';
import * as items from '../controllers/item.controller.js';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import * as rules from '../validators/item.validator.js';

const router = Router();

router.get('/', rules.listRules, validate, items.listItems);
router.post('/', requireAuth, rules.createRules, validate, items.createItem);
router.get('/mine', requireAuth, items.myItems);
router.get('/:id', requireAuth, items.getItem);
router.patch('/:id', requireAuth, rules.updateRules, validate, items.updateItem);
router.delete('/:id', requireAuth, items.deleteItem);
router.patch('/:id/status', requireAuth, rules.statusRules, validate, items.setStatus);
router.get('/:id/matches', requireAuth, items.matches);
router.post('/:id/claims', requireAuth, rules.claimRules, validate, createClaim);
router.get('/:id/claims', requireAuth, itemClaims);

export default router;
