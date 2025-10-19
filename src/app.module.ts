// src/app.module.ts
import { Module } from '@nestjs/common';
// No need to import PrismaService directly here, it's provided by PrismaModule
// import { PrismaService } from './prisma/prisma.service';

// TenantMiddleware was removed.
// import { TenantMiddleware } from './tenant/middleware/tenant.middleware';

import { TenantModule } from './tenant/tenant.module';
import { PrismaModule } from './prisma/prisma.module';
import { ShopsModule } from './shops/shops.module';
import { AppController } from './app.controller'; // Keep controller
import { ProductsModule } from './products/products.module';
import { AppService } from './app.service'; // Keep service
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    TenantModule,
    ShopsModule,
    PrismaModule,
    ProductsModule,
    AuthModule,
  ],
  controllers: [AppController],
  // AppService is usually provided here if it's used globally or by AppController
  // PrismaService is provided by PrismaModule, not directly here.
  providers: [AppService],
})
export class AppModule {}
