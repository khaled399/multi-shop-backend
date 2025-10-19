// src/shops/shops.service.ts
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateShopDto } from './dto/create-shop.dto';
import { Shop } from '@prisma/client';

@Injectable()
export class ShopsService {
  constructor(private prisma: PrismaService) {}

  // eslint-disable-next-line @typescript-eslint/require-await
  async create(createShopDto: CreateShopDto): Promise<Shop> {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call
    return await this.prisma.shop.create({
      data: {
        name: createShopDto.name,
      },
    });
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async findAll(): Promise<Shop[]> {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-call
    return this.prisma.shop.findMany();
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async findOne(id: string): Promise<Shop | null> {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call
    return this.prisma.shop.findUnique({
      where: { id },
    });
  }
}
