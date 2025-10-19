// src/products/products.service.ts
import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { Product } from '@prisma/client';
import { TenantService } from '../tenant/tenant.service';

@Injectable()
export class ProductsService {
  constructor(
    private prisma: PrismaService,
    private tenantService: TenantService, // Inject TenantService
  ) {}

  // Helper to get the current shopId safely
  private getShopId(): string {
    const shopId = this.tenantService.getShopId();
    if (!shopId) {
      throw new BadRequestException(
        'Shop ID not found in tenant context. Ensure X-Shop-ID header is provided.',
      );
    }
    return shopId;
  }

  async create(createProductDto: CreateProductDto): Promise<Product> {
    const shopId = this.getShopId(); // Get shopId from TenantService
    return this.prisma.product.create({
      data: {
        ...createProductDto,
        shopId: shopId, // Explicitly assign shopId
      },
    });
  }

  async findAll(): Promise<Product[]> {
    const shopId = this.getShopId();
    return this.prisma.product.findMany({
      where: { shopId: shopId }, // Explicitly filter by shopId
    });
  }

  async findOne(id: string): Promise<Product | null> {
    const shopId = this.getShopId();
    return this.prisma.product.findUnique({
      where: { id, shopId: shopId }, // Explicitly filter by shopId
    });
  }

  async update(
    id: string,
    updateProductDto: CreateProductDto,
  ): Promise<Product> {
    const shopId = this.getShopId();
    // Ensure we only update products belonging to the current shop
    const productToUpdate = await this.prisma.product.findUnique({
      where: { id, shopId: shopId },
    });
    if (!productToUpdate) {
      throw new BadRequestException(
        'Product not found or does not belong to your shop.',
      );
    }
    return this.prisma.product.update({
      where: { id }, // Prisma will update if found with matching ID
      data: {
        ...updateProductDto,
      },
    });
  }

  async remove(id: string): Promise<Product> {
    const shopId = this.getShopId();
    // Ensure we only delete products belonging to the current shop
    const productToDelete = await this.prisma.product.findUnique({
      where: { id, shopId: shopId },
    });

    if (!productToDelete) {
      throw new BadRequestException(
        'Product not found or does not belong to your shop.',
      );
    }

    return this.prisma.product.delete({
      where: { id }, // Prisma will delete if found with matching ID
    });
  }
}
