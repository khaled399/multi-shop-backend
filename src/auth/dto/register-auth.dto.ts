// src/auth/dto/register-auth.dto.ts
import { IsEmail, IsString, IsNotEmpty, MinLength } from 'class-validator';

export class RegisterAuthDto {
  @IsEmail()
  email: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(6, { message: 'Password must be at least 6 characters long' })
  password: string;

  @IsString()
  @IsNotEmpty()
  shopId: string; // The ID of the shop the user is registering for
}
