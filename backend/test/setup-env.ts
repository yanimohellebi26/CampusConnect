import { execFileSync } from 'node:child_process';

/** Base de test du docker-compose, sauf si TEST_DATABASE_URL en désigne une autre. */
export default function setup() {
  process.env.DATABASE_URL =
    process.env.TEST_DATABASE_URL ??
    'postgresql://user:password@localhost:5433/campusconnect_test';
  process.env.JWT_SECRET = 'secret-reserve-aux-tests-0123456789abcdef';
  execFileSync('npx', ['prisma', 'migrate', 'deploy'], {
    env: process.env,
    stdio: 'pipe',
  });
}
