import { existsSync } from 'node:fs';
import process from 'node:process';

if (existsSync('.git') && process.env.HUSKY !== '0') {
    const { default: installHooks } = await import('husky');
    const message = installHooks();
    if (message) process.stderr.write(`${message}\n`);
}
