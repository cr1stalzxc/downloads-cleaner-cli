import { readdir, mkdir, rename } from "node:fs/promises";
import { join } from "node:path";
import { isIgnoredFile, getCategoryByFileName, getUniqueFilePath } from "../utils/fileHelper.js";

export async function sortFiles(targetDir, { dryRun = false } = {}){
  const entries = await readdir(targetDir, { withFileTypes: true})
  
  const movedFiles = []

  for (const entry of entries) {
    try {
      if (!entry.isFile()) continue;
      if (isIgnoredFile(entry.name)) continue;

      const category = getCategoryByFileName(entry.name)
      const categoryDir = join(targetDir, category)
      const destPath = await getUniqueFilePath(categoryDir, entry.name)

      if (!dryRun){
        await mkdir(categoryDir, { recursive: true })
        await rename(join(targetDir, entry.name), destPath)
      }
      movedFiles.push({fileName: entry.name, category, destPath})
    }
    catch (error){
      console.error(`Не удалось переместить ${entry.name}: ${error.message}`);
      continue;
    }
  }
  return movedFiles;
}

