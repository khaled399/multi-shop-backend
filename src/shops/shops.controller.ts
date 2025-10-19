// src/shops/shops.controller.ts
import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ShopsService } from './shops.service';
import { CreateShopDto } from './dto/create-shop.dto';
import { Shop } from '@prisma/client';

@Controller('shops')
export class ShopsController {
  constructor(private readonly shopsService: ShopsService) {}

  @Post()
  async create(@Body() createShopDto: CreateShopDto): Promise<Shop> {
    return this.shopsService.create(createShopDto);
  }

  @Get()
  async findAll(): Promise<Shop[]> {
    return this.shopsService.findAll();
  }

  @Get(':id')
  // eslint-disable-next-line @typescript-eslint/no-redundant-type-constituents
  async findOne(@Param('id') id: string): Promise<Shop | null> {
    return this.shopsService.findOne(id);
  }
}
