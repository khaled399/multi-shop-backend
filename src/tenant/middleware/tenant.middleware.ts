// src/common/middleware/tenant.middleware.ts
import {
  Injectable,
  NestMiddleware,
  BadRequestException,
} from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { TenantService } from '../../tenant/tenant.service'; // Adjust path if needed

@Injectable()
export class TenantMiddleware implements NestMiddleware {
  constructor(private readonly tenantService: TenantService) {}

  use(req: Request, res: Response, next: NextFunction) {
    const shopId = req.headers['x-shop-id'] as string;

    // For now, we'll enforce shopId for all requests hitting this middleware.
    // In a real app, you'd specify which routes need it.
    if (!shopId) {
      throw new BadRequestException(
        'X-Shop-ID header is required for this operation.',
      );
    }

    this.tenantService.setShopId(shopId);
    next();
  }
}
