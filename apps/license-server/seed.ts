import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');
  
  // Check if tenant already exists
  let tenant = await prisma.tenant.findFirst({ where: { name: 'Apollo Hospital' } });
  
  if (!tenant) {
    tenant = await prisma.tenant.create({
      data: {
        name: 'Apollo Hospital',
        type: 'HOSPITAL',
      },
    });
  }

  // Check if license exists
  let license = await prisma.license.findUnique({ where: { key: 'AXV-PRO-2026-A1B2C' } });

  if (!license) {
    license = await prisma.license.create({
      data: {
        key: 'AXV-PRO-2026-A1B2C',
        tenantId: tenant.id,
        plan: 'ENTERPRISE',
        maxDevices: 10,
        expiresAt: new Date(new Date().setFullYear(new Date().getFullYear() + 1)),
      },
    });
  }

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
