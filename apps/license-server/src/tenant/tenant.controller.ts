import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { TenantService } from './tenant.service';

@Controller('tenants')
export class TenantController {
  constructor(private readonly tenantService: TenantService) {}

  @Post()
  createTenant(@Body() body: { name: string; type?: string }) {
    return this.tenantService.createTenant(body);
  }

  @Get()
  getAllTenants() {
    return this.tenantService.getAllTenants();
  }

  @Get(':id')
  getTenant(@Param('id') id: string) {
    return this.tenantService.getTenant(id);
  }
}
