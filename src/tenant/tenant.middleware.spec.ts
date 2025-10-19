import { TenantMiddleware } from './middleware/tenant.middleware';

describe('TenantMiddleware', () => {
  it('should be defined', () => {
    expect(new TenantMiddleware()).toBeDefined();
  });
});
