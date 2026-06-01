import { createHash } from 'crypto';
import { hostname, cpus, networkInterfaces } from 'os';

/**
 * Generates a stable machine fingerprint based on hardware characteristics.
 * Used for license binding to prevent unauthorized key sharing.
 */
export function machineIdSync(): string {
  const components: string[] = [];

  // Hostname
  components.push(hostname());

  // CPU model
  const cpuInfo = cpus();
  if (cpuInfo.length > 0) {
    components.push(cpuInfo[0].model);
    components.push(String(cpuInfo.length));
  }

  // First non-internal MAC address
  const nets = networkInterfaces();
  for (const name of Object.keys(nets)) {
    const netInterfaces = nets[name];
    if (netInterfaces) {
      for (const net of netInterfaces) {
        if (!net.internal && net.mac !== '00:00:00:00:00:00') {
          components.push(net.mac);
          break;
        }
      }
    }
  }

  // Platform info
  components.push(process.platform);
  components.push(process.arch);

  const fingerprint = components.join('|');
  return createHash('sha256').update(fingerprint).digest('hex').substring(0, 32);
}

/**
 * Validates license key format: AXV-{TYPE}-{YEAR}-{CODE}
 * Example: AXV-PRO-2026-A1B2C
 */
export function validateKeyFormat(key: string): boolean {
  const pattern = /^AXV-(TRL|PRO|ENT)-\d{4}-[A-Z0-9]{5,10}$/;
  return pattern.test(key);
}

/**
 * Validates organization ID format
 */
export function validateOrgId(orgId: string): boolean {
  const pattern = /^[a-z0-9-]{3,50}$/;
  return pattern.test(orgId);
}
