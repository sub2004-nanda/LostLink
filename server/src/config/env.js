const {
  PORT = '5000',
  CLIENT_URL = 'http://localhost:5173',
  MONGODB_URI,
  JWT_SECRET,
  JWT_EXPIRES_IN = '7d',
} = process.env;

if (!MONGODB_URI) {
  throw new Error('MONGODB_URI is missing. Set it in server/.env');
}
if (!JWT_SECRET || JWT_SECRET.length < 32 || JWT_SECRET.startsWith('replace-with')) {
  throw new Error('JWT_SECRET must be a random string of 32+ characters. Set it in server/.env');
}

export const env = {
  port: Number(PORT),
  clientUrl: CLIENT_URL,
  mongoUri: MONGODB_URI,
  jwtSecret: JWT_SECRET,
  jwtExpiresIn: JWT_EXPIRES_IN,
};
