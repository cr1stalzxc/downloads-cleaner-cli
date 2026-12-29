import { CATEGORIES, IGNORED_FILES, IGNORED_EXTENSIONS, DEFAULT_CATEGORY } from "../config/categories.js";
import { extname, basename, join } from 'node:path'
import { access } from "node:fs/promises";

export function isIgnoredFile(fileName) {
  const fileExtension = extname(fileName).toLowerCase()
  if (IGNORED_FILES.has(fileName) || IGNORED_EXTENSIONS.has(fileExtension)) return true;
  else return false;
}

export function getCategoryByFileName(fileName){
  const fileExtension = extname(fileName).toLowerCase()
  for (const [key, value] of Object.entries(CATEGORIES)) {
    if (value.includes(fileExtension)) return key;
  }
  return DEFAULT_CATEGORY;
}

export async function fileExists(filePath) {
  try {
    await access(filePath);
    return true;
  }
  catch {
    return false;
  }
}
export async function getUniqueFilePath(targetDir, fileName){
  const initialPath = join(targetDir, fileName)
  if (!(await fileExists(initialPath))) return initialPath;
  else {
    const ext = extname(fileName)
    const nameWithoutExt = basename(fileName, ext)
    let counter = 1;
    while (true){
      let candidatePath = join(targetDir, `${nameWithoutExt} (${counter})${ext}`)
      if (!(await fileExists(candidatePath)) == true){
        return candidatePath
      }
      counter++
    }
  }
}