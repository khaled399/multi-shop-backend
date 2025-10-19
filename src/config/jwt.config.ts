// src/config/jwt.config.ts
import { JwtModuleOptions } from '@nestjs/jwt';

export const jwtConfig: JwtModuleOptions = {
  secret: process.env.JWT_SECRET || 'a_fallback_secret_if_not_in_env', // Use environment variable
  signOptions: { expiresIn: '1h' }, // Token valid for 1 hour
};
