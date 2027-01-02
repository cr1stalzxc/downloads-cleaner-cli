import { parseArgs } from "node:util"
import { join, resolve } from "node:path"
import { homedir } from "node:os"
import { unlink } from 'node:fs/promises'
import { fileExists } from "./utils/fileHelper.js";
import { sortFiles } from "./services/sorter.js";
import { findDuplicates } from "./services/deduplicator.js";
import { findOldFiles, formatBytes} from "./services/stats.js";
import { askConfirmation } from "./utils/prompt.js";

const downloadDir = join(homedir(), 'Downloads')
const options = {
  'dry-run': {
    type: 'boolean',
    default: false
  },
  'path': {
    type: 'string',
    default: downloadDir
  }
}
let values
try {
  values = parseArgs({options}).values
}
catch (error) {
  console.error(error.message)
  process.exit(1)
}

const dryRun = values['dry-run']
const targetDir = resolve(values.path)

const isFile = await fileExists(targetDir)
if (!isFile) {
  console.error('Target directory is not defined.')
  process.exit(1)
}

const isDryRun = dryRun ? 'On' : 'Off';
console.log(`Target directory: "${targetDir}". DryRun: ${isDryRun}.`)
console.log('MOVING: ')
const movedFiles = await sortFiles(targetDir, { dryRun })
if (movedFiles.length === 0) {
  console.log('No files found to sort.')
}
else {
  for (const file of movedFiles) {
    console.log(`Moving ${file.fileName} to ${file.category}.`)
  }
}
console.log('FIND DUPLICATES: ')
const duplicateGroups = await findDuplicates(targetDir);
const filesToDelete = [];
let totalWastedBytes = 0;
if (duplicateGroups.length === 0) console.log('No duplicates found.');
else {
  for (const group of duplicateGroups){
    console.log(`Original: ${group[0].path}`)
    const copies = group.slice(1);
    for (const copy of copies){
      console.log(copy.path)
      filesToDelete.push(copy);
      totalWastedBytes += copy.size;
    }
  }
  console.log(`Found ${filesToDelete.length} duplicate(s) (${formatBytes(totalWastedBytes)} can be freed).`);
  if (!dryRun) {
    const confirmed = await askConfirmation(`Delete ${filesToDelete.length} duplicate(s)? (y/N): `)
    if (confirmed) {
      for (const file of filesToDelete) {
        try {
          const fileName = file.name
          await unlink(file.path)
          console.log (`Deleted "${fileName}"`)
        }
        catch (error) {
          console.error(error.message)
        }
      }
    }
    else {
      console.log(`Deletion canceled.`)
    }
  }
}
console.log('FIND OLD FILES: ')
const oldFiles = await findOldFiles(targetDir);
const oldFilesToDelete = [];
let oldTotalWastedBytes = 0;
if (oldFiles.length === 0) console.log('No old installers or archives found.');
else {
  for (const files of oldFiles) {
    console.log(`${files.name} (${formatBytes(files.size)})`)
    oldTotalWastedBytes += files.size
    oldFilesToDelete.push(files)
  }
  console.log(`Found ${oldFilesToDelete.length} old file(s) (${formatBytes(oldTotalWastedBytes)} can be freed).`);
  if (!dryRun) {
    const confirmed = await askConfirmation(`Delete ${oldFilesToDelete.length} old file(s)? (y/N): `)
    if (confirmed) {
      for (const file of oldFilesToDelete) {
        try {
          const fileName = file.name
          await unlink(file.path)
          console.log (`Deleted "${fileName}"`)
        }
        catch (error) {
          console.error(error.message)
        }
      }
    }
    else {
      console.log(`Deletion canceled.`)
    }
  }
}