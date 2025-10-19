// src/auth/auth.service.ts
import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterAuthDto } from './dto/register-auth.dto';
import { LoginAuthDto } from './dto/login-auth.dto';
import * as bcrypt from 'bcryptjs';
import { JwtService } from '@nestjs/jwt'; // We'll inject JwtService here

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService, // Inject JwtService
  ) {}

  async register(registerAuthDto: RegisterAuthDto) {
    // 1. Check if shopId exists
    const shop = await this.prisma.shop.findUnique({
      where: { id: registerAuthDto.shopId },
    });
    if (!shop) {
      throw new BadRequestException('Shop with provided ID does not exist.');
    }

    // 2. Check if user with this email already exists in this shop (optional, but good practice)
    // For simplicity,check if email exists globally as email is unique in schema
    const existingUser = await this.prisma.user.findUnique({
      where: { email: registerAuthDto.email },
    });
    if (existingUser) {
      throw new BadRequestException('User with this email already exists.');
    }

    // 3. Hash password
    const hashedPassword = await bcrypt.hash(registerAuthDto.password, 10);

    // 4. Create user
    const user = await this.prisma.user.create({
      data: {
        email: registerAuthDto.email,
        password: hashedPassword, // Store hashed password
        shopId: registerAuthDto.shopId, // Link user to their shop
      },
    });

    // For simplicity, we won't return the password or hash.
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...result } = user;
    return result;
  }

  async login(loginAuthDto: LoginAuthDto) {
    // 1. Find user by email
    const user = await this.prisma.user.findUnique({
      where: { email: loginAuthDto.email },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials.');
    }

    // 2. Compare provided password with hashed password
    const isPasswordMatching = await bcrypt.compare(
      loginAuthDto.password,
      user.password,
    );

    if (!isPasswordMatching) {
      throw new UnauthorizedException('Invalid credentials.');
    }

    // 3. Generate JWT
    const payload = { email: user.email, sub: user.id, shopId: user.shopId }; // Include shopId in JWT payload!
    const accessToken = this.jwtService.sign(payload); // Sign the payload

    // For simplicity, we won't return the password or hash.
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...result } = user;
    return {
      user: result,
      accessToken, // Return the JWT
    };
  }
}
