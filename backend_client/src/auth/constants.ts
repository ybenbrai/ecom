import { randomBytes } from 'node:crypto';

export const jwtConstants = {
  secret: process.env.JWT_SECRET ?? randomBytes(32).toString('hex'), // logins end at restart when it is not set
};
