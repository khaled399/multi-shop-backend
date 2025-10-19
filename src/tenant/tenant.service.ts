// src/tenant/tenant.service.ts
import { Injectable, Scope } from '@nestjs/common';

@Injectable({ scope: Scope.REQUEST }) // IMPORTANT: Each request gets its own instance
export class TenantService {
  private shopId: string | null = null;

  getShopId(): string | null {
    return this.shopId;
  }

  setShopId(id: string) {
    this.shopId = id;
  }
}
