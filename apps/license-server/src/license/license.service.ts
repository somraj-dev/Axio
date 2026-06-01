import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class LicenseService {
  constructor(private prisma: PrismaService) {}

  async generateLicense(tenantId: string, plan: string, maxDevices: number) {
    const key = `AXV-${plan.substring(0, 3).toUpperCase()}-${new Date().getFullYear()}-${uuidv4().substring(0, 8).toUpperCase()}`;
    const expiresAt = new Date();
    expiresAt.setFullYear(expiresAt.getFullYear() + 1); // Valid for 1 year

    return this.prisma.license.create({
      data: {
        key,
        tenantId,
        plan,
        maxDevices,
        expiresAt,
      },
      include: { tenant: true },
    });
  }

  async validateLicense(key: string, hardwareId: string, hostname?: string) {
    const license = await this.prisma.license.findUnique({
      where: { key },
      include: { tenant: true, devices: true },
    });

    if (!license) throw new NotFoundException('Invalid License Key');
    if (license.status !== 'ACTIVE') throw new BadRequestException(`License is ${license.status}`);
    if (new Date() > license.expiresAt) throw new BadRequestException('License has expired');

    let device = license.devices.find((d) => d.hardwareId === hardwareId);

    if (!device) {
      if (license.devices.length >= license.maxDevices) {
        throw new BadRequestException('Maximum device limit reached for this license');
      }
      device = await this.prisma.device.create({
        data: {
          licenseId: license.id,
          hardwareId,
          hostname,
        },
      });
    } else {
      device = await this.prisma.device.update({
        where: { id: device.id },
        data: { lastActive: new Date(), hostname },
      });
    }

    return {
      isValid: true,
      license: {
        key: license.key,
        plan: license.plan,
        expiresAt: license.expiresAt,
        maxDevices: license.maxDevices,
      },
      tenant: {
        id: license.tenant.id,
        name: license.tenant.name,
      },
      device: {
        id: device.id,
        hardwareId: device.hardwareId,
      },
    };
  }
}
