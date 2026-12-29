import { createReadStream } from "node:fs";
import { readdir, stat} from "node:fs/promises"
import { createHash } from "node:crypto";
import { join } from "node:path";
import { isIgnoredFile } from "../utils/fileHelper.js";

export function getFileHash (filePath) {
  return new Promise ((resolve, reject) => {
  const hash = createHash('sha256');
  const stream = createReadStream(filePath);
  stream.on('data', (chunk) => hash.update(chunk))
  stream.on('end', () => resolve(hash.digest('hex')))
  stream.on('error', (error) => reject(error))
  })
}