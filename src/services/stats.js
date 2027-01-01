import {getCategoryByFileName} from "../utils/fileHelper.js";
import {collectFiles} from "./deduplicator.js";

export function formatBytes(bytes){
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB']
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return (bytes / Math.pow(k, i)).toFixed(2) + ' ' + sizes[i];
}

export async function findOldFiles(targetDir, maxAgeDays = 30){
  const maxAgeMs = maxAgeDays * 24 * 60 * 60 * 1000;
  const now = Date.now();
  const allFiles = [];
  const files = await collectFiles(targetDir);
  for (const file of files) {
    const category = getCategoryByFileName(file.name)
    if ((category === 'Installers' || category === 'Archives') && ((now - file.mtimeMs) > maxAgeMs)) {
      allFiles.push(file)
    }
  }
  return allFiles;
}
