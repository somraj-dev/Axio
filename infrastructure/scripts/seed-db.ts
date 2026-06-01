import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create mock tenant
  const tenant = await prisma.tenant.create({
    data: {
      name: 'Apollo Hospital',
      type: 'HOSPITAL',
    },
  });

  // Create mock license
  const license = await prisma.license.create({
    data: {
      key: 'AXV-PRO-2026-A1B2C',
      tenantId: tenant.id,
      plan: 'ENTERPRISE',
      maxDevices: 10,
      expiresAt: new Date(new Date().setFullYear(new Date().getFullYear() + 1)),
    },
  });

  console.log('Seeding complete.');
  console.log('Tenant:', tenant);
  console.log('License Key:', license.key);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
