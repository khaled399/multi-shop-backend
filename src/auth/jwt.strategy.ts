// src/auth/jwt.strategy.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PrismaService } from '../prisma/prisma.service';
import { jwtConfig } from '../config/jwt.config'; // Import your JWT config

// Define the shape of your JWT payload
interface JwtPayload {
  email: string;
  sub: string; // user ID
  shopId: string; // Tenant ID
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor(private prisma: PrismaService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), // Extract JWT from Authorization: Bearer <token>
      ignoreExpiration: false, // Don't ignore token expiration
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      secretOrKey: jwtConfig.secret as string, // Use your JWT secret
    });
  }

  async validate(payload: JwtPayload) {
    // Here, you can perform additional validation, e.g., check if the user still exists in the DB.
    // For multitenancy, the crucial part is that 'shopId' is directly in the payload.
    const user = await this.prisma.user.findUnique({
      where: { id: payload.sub },
    });

    if (!user) {
      throw new UnauthorizedException('User not found.');
    }

    // Return the payload or a subset of it.
    // NestJS will attach this returned object to `req.user`.
    return {
      userId: payload.sub,
      email: payload.email,
      shopId: payload.shopId,
    };
  }
}
