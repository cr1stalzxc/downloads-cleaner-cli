import { createInterface } from "node:readline/promises"

export async function askConfirmation(questionText) {
  const inter = createInterface({ input: process.stdin, output: process.stdout })
  let answer = null;
  try {
    answer = (await inter.question(questionText)).trim().toLowerCase()
  }
  finally {
    inter.close();
  }
  return answer === 'y' || answer === 'yes';
}