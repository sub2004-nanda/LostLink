import { body } from 'express-validator';

const text = (field, label) =>
  body(field).isString().withMessage(`${label} is required`).bail();

const email = text('email', 'Email')
  .trim()
  .isEmail()
  .withMessage('Enter a valid email')
  .bail()
  .customSanitizer((value) => value.toLowerCase());

export const registerRules = [
  text('name', 'Name')
    .trim()
    .isLength({ min: 2, max: 60 })
    .withMessage('Name must be 2 to 60 characters'),
  email,
  // bcrypt ignores everything after 72 bytes.
  text('password', 'Password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters')
    .bail()
    .custom((value) => Buffer.byteLength(value) <= 72)
    .withMessage('Password is too long'),
  body('phone')
    .optional({ values: 'falsy' })
    .isString()
    .bail()
    .trim()
    .matches(/^\+?[0-9 -]{7,15}$/)
    .withMessage('Enter a valid phone number'),
];

export const loginRules = [
  email,
  text('password', 'Password').notEmpty().withMessage('Password is required'),
];
