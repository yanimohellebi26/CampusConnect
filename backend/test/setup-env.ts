import { execFileSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';

/** Base de test du docker-compose, sauf si TEST_DATABASE_URL en désigne une autre. */
export default function setup() {
  process.env.DATABASE_URL =
    process.env.TEST_DATABASE_URL ??
    'postgresql://user:password@localhost:5433/campusconnect_test';
  process.env.JWT_SECRET = randomBytes(32).toString('hex');
  execFileSync('npx', ['prisma', 'migrate', 'deploy'], {
    env: process.env,
    stdio: 'pipe',
  });
}
