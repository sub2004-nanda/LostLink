import { body, query } from 'express-validator';
import { CATEGORIES, LOCATIONS, STATUSES, TYPES } from '../config/constants.js';

const str = (chain) => chain.isString().withMessage('Text is required').bail().trim();
const length = (chain, min, max) =>
  chain.isLength({ min, max }).withMessage(`Must be ${min} to ${max} characters`);
const oneOf = (chain, list) => chain.isIn(list).withMessage('Choose a listed value');

function itemRules(partial) {
  const field = (name) => str(partial ? body(name).optional() : body(name));
  return [
    length(field('name'), 2, 80),
    length(field('description'), 10, 1000),
    oneOf(field('category'), CATEGORIES),
    oneOf(field('location'), LOCATIONS),
    // 14 hours of slack covers time zones ahead of UTC.
    field('date').isISO8601().withMessage('Enter a valid date').bail()
      .custom((v) => Date.parse(v) <= Date.now() + 14 * 3600e3).withMessage('Date cannot be in the future'),
    length(str(body('locationDetail').optional()), 0, 100),
    length(str(body('hiddenDetail').optional()), 0, 500),
  ];
}

export const createRules = [oneOf(str(body('type')), TYPES), ...itemRules(false)];
export const updateRules = itemRules(true);
export const listRules = [
  length(str(query('q').optional()), 0, 80),
  oneOf(str(query('type').optional({ values: 'falsy' })), TYPES),
  oneOf(str(query('category').optional({ values: 'falsy' })), CATEGORIES),
  oneOf(str(query('location').optional({ values: 'falsy' })), LOCATIONS),
  oneOf(str(query('status').optional({ values: 'falsy' })), STATUSES),
  query('page').optional().isInt({ min: 1, max: 10000 }),
];
export const statusRules = [oneOf(str(body('status')), ['open', 'returned'])];
export const claimRules = [length(str(body('proof')), 10, 500)];
export const decisionRules = [oneOf(str(body('status')), ['approved', 'rejected'])];
