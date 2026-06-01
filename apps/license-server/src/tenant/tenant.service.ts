import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TenantService {
  constructor(private prisma: PrismaService) {}

  async createTenant(data: { name: string; type?: string }) {
    return this.prisma.tenant.create({
      data: {
        name: data.name,
        type: data.type || 'HOSPITAL',
      },
    });
  }

  async getTenant(id: string) {
    const tenant = await this.prisma.tenant.findUnique({ where: { id } });
    if (!tenant) throw new NotFoundException('Tenant not found');
    return tenant;
  }

  async getAllTenants() {
    return this.prisma.tenant.findMany();
  }
}
