/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11 Hopem Software Proprietary License.
 */

import { createCompanyBackup, verifyCompanyBackupIntegrity } from '../src/backupService.js';

try {
  const metadata = createCompanyBackup();
  const isIntact = verifyCompanyBackupIntegrity();

  if (!isIntact) {
    console.error('[Backup Error]: Company backup integrity check failed!');
    process.exit(1);
  }

  console.log(`[Backup Success]: ${metadata.companyName} backup generated successfully.`);
  console.log(`  File: ${metadata.latestBackupFile}`);
  console.log(`  SHA-256: ${metadata.sha256}`);
  console.log(`  Size: ${metadata.fileSize} bytes`);
} catch (err) {
  console.error('[Backup Error]:', err);
  process.exit(1);
}
