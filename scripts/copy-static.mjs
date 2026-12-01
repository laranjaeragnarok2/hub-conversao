import { copyFileSync, mkdirSync } from 'fs';
mkdirSync('dist', { recursive: true });
copyFileSync('crm.js', 'dist/crm.js');
copyFileSync('prospeccao-itacare-leads.csv', 'dist/prospeccao-itacare-leads.csv');
copyFileSync('icon.svg', 'dist/icon.svg');
copyFileSync('manifest.json', 'dist/manifest.json');
console.log('Static CRM files copied to dist');