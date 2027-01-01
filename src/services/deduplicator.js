import { createReadStream } from "node:fs";
import { readdir, stat } from "node:fs/promises"
import { createHash } from "node:crypto";
import { join } from "node:path";
import { isIgnoredFile } from "../utils/fileHelper.js";

function getFileHash (filePath) {
  return new Promise ((resolve, reject) => {
  const hash = createHash('sha256');
  const stream = createReadStream(filePath);
  stream.on('data', (chunk) => hash.update(chunk))
  stream.on('end', () => resolve(hash.digest('hex')))
  stream.on('error', (error) => reject(error))
  })
}

export async function collectFiles (targetDir) {
  const allFiles = [];
  const entries = await readdir(targetDir, { withFileTypes: true, recursive: true })
  for (const entry of entries) {
    const fileName = entry.name;
    if (!entry.isFile() || isIgnoredFile(fileName)) continue;
    const filePath = join(entry.parentPath, fileName)
    let fileStats
    try {
      fileStats = await stat(filePath)
    }
    catch {
      continue;
    }
    const fileSize = fileStats.size
    const fileMtime = fileStats.mtimeMs

    const descriptionOfFile = {
      name: fileName,
      path: filePath,
      size: fileSize,
      mtimeMs: fileMtime
    }
      allFiles.push(descriptionOfFile)
  }
  return allFiles
}

export async function findDuplicates(targetDir){
  const entry = await collectFiles(targetDir)
  const bySize = new Map()
  for (const entries of entry) {
    if (entries.size === 0) continue;
    let mapGet
    if (bySize.has(entries.size)) {
      mapGet = bySize.get(entries.size);
      mapGet.push(entries);
      bySize.set(entries.size, mapGet);
    }
    else {
      bySize.set(entries.size, [entries]);
    }
  }
  const duplicatedGroups = [];
  const byHash = new Map();
  for (const group of bySize.values()){
    if (group.length < 2) continue;
    let fileHash
    for (const file of group){
      try {
        fileHash = await getFileHash(file.path);
      }
      catch {
        continue;
      }
      let mapGet
      if (byHash.has(fileHash)) {
        mapGet = byHash.get(fileHash);
        mapGet.push(file);
        byHash.set(fileHash, mapGet);
      }
      else {
        byHash.set(fileHash, [file]);
      }
    }
  }
  for (const sameHashFiles of byHash.values()){
    if (sameHashFiles.length < 2) continue;
    sameHashFiles.sort((a,b) => a.mtimeMs - b.mtimeMs)
    duplicatedGroups.push(sameHashFiles)
  }
  return duplicatedGroups
}