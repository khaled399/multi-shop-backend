/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
// src/common/interceptors/tenant-context.interceptor.ts
import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  InternalServerErrorException,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { TenantService } from '../../../tenant/tenant.service';

@Injectable()
export class TenantContextInterceptor implements NestInterceptor {
  constructor(private readonly tenantService: TenantService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const request = context.switchToHttp().getRequest();
    // Assuming JwtAuthGuard has already run and populated req.user
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
    const user = request.user;

    if (!user || !user.shopId) {
      // This case should ideally be caught by an AuthGuard beforehand,
      // but it's a safeguard to ensure shopId is present.
      throw new InternalServerErrorException(
        'Tenant context (shopId) not found for authenticated user.',
      );
    }

    this.tenantService.setShopId(user.shopId);
    return next.handle();
  }
}
