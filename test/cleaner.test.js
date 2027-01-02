import { describe, it, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, writeFile, rm, access } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { getCategoryByFileName, isIgnoredFile, getUniqueFilePath } from '../src/utils/fileHelper.js';
import { sortFiles } from '../src/services/sorter.js';
import { findDuplicates } from '../src/services/deduplicator.js';

describe('downloads-cleaner-cli core tests', () => {
  let tempDir;

  beforeEach(async () => {
    tempDir = await mkdtemp(join(tmpdir(), 'cleaner-test-'));
  });

  afterEach(async () => {
    await rm(tempDir, { recursive: true, force: true });
  });

  it('correctly identifies categories and ignored files', () => {
    assert.equal(getCategoryByFileName('PHOTO.JPG'), 'Images');
    assert.equal(getCategoryByFileName('book.epub'), 'Books');
    assert.equal(getCategoryByFileName('script.py'), 'Code');
    assert.equal(getCategoryByFileName('unknown_file.xyz'), 'Other');

    assert.equal(isIgnoredFile('desktop.ini'), true);
    assert.equal(isIgnoredFile('.DS_Store'), true);
    assert.equal(isIgnoredFile('movie.crdownload'), true);
    assert.equal(isIgnoredFile('document.pdf'), false);
  });

  it('prevents file overwrite by adding incremental suffix (1), (2)', async () => {
    const firstPath = await getUniqueFilePath(tempDir, 'report.pdf');
    assert.equal(firstPath, join(tempDir, 'report.pdf'));

    await writeFile(firstPath, 'content 1');
    const secondPath = await getUniqueFilePath(tempDir, 'report.pdf');
    assert.equal(secondPath, join(tempDir, 'report (1).pdf'));

    await writeFile(secondPath, 'content 2');
    const thirdPath = await getUniqueFilePath(tempDir, 'report.pdf');
    assert.equal(thirdPath, join(tempDir, 'report (2).pdf'));
  });

  it('sorts files into categories and respects dryRun mode', async () => {
    await writeFile(join(tempDir, 'avatar.png'), 'img');
    await writeFile(join(tempDir, 'temp.part'), 'partial');

    const dryMoved = await sortFiles(tempDir, { dryRun: true });
    assert.equal(dryMoved.length, 1);
    await assert.doesNotReject(() => access(join(tempDir, 'avatar.png')));

    const realMoved = await sortFiles(tempDir, { dryRun: false });
    assert.equal(realMoved.length, 1);
    await assert.doesNotReject(() => access(join(tempDir, 'Images', 'avatar.png')));
    await assert.doesNotReject(() => access(join(tempDir, 'temp.part')));
  });

  it('finds exact SHA-256 duplicates across folders', async () => {
    await writeFile(join(tempDir, 'original.txt'), 'identical content');
    await writeFile(join(tempDir, 'copy.txt'), 'identical content');
    await writeFile(join(tempDir, 'unique.txt'), 'different content');

    const groups = await findDuplicates(tempDir);
    assert.equal(groups.length, 1);
    assert.equal(groups[0].length, 2);
  });
});
