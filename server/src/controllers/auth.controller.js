import bcrypt from 'bcrypt';
import { matchedData } from 'express-validator';
import User from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { signToken } from '../utils/token.js';

const ROUNDS = 12;
// Compared when the email is unknown, so both failures take about as long.
const dummyHash = await bcrypt.hash('not-a-real-password', ROUNDS);

const sendSession = (res, status, user) =>
  res.status(status).json({ token: signToken(user.id), user: user.toAccount() });

export async function register(req, res) {
  const { name, email, password, phone } = matchedData(req);

  if (await User.exists({ email })) {
    throw new ApiError(409, 'An account with this email already exists');
  }

  const passwordHash = await bcrypt.hash(password, ROUNDS);
  const user = await User.create({ name, email, passwordHash, phone: phone || undefined });
  sendSession(res, 201, user);
}

export async function login(req, res) {
  const { email, password } = matchedData(req);
  const user = await User.findOne({ email }).select('+passwordHash');
  const matches = await bcrypt.compare(password, user?.passwordHash ?? dummyHash);

  if (!user || !matches) throw new ApiError(401, 'Incorrect email or password');
  sendSession(res, 200, user);
}

export function me(req, res) {
  res.json({ user: req.user.toAccount() });
}
