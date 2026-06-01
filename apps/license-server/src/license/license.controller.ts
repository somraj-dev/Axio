import { Controller, Post, Body } from '@nestjs/common';
import { LicenseService } from './license.service';

@Controller('license')
export class LicenseController {
  constructor(private readonly licenseService: LicenseService) {}

  @Post('generate')
  generateLicense(@Body() body: { tenantId: string; plan: string; maxDevices: number }) {
    return this.licenseService.generateLicense(body.tenantId, body.plan, body.maxDevices);
  }

  @Post('validate')
  validateLicense(@Body() body: { key: string; hardwareId: string; hostname?: string }) {
    return this.licenseService.validateLicense(body.key, body.hardwareId, body.hostname);
  }
}
