import 'server-only';
import { cvTypeOf } from './cv';

/**
 * Reads the file and checks that its contents match its name, so a renamed program is refused.
 * The attachment gets a name made here, never the one the sender chose.
 */
export async function readCv(file: File, person: string) {
  const type = cvTypeOf(file.name);
  const bytes = Buffer.from(await file.arrayBuffer());
  const isReal =
    type === '.pdf'
      ? bytes.subarray(0, 1024).includes('%PDF-')
      : bytes.subarray(0, 4).equals(Buffer.from([0x50, 0x4b, 3, 4])) && bytes.includes('word/document.xml');
  if (!isReal) return;
  const name = person.replace(/[^\p{L}\p{M}\p{N} -]/gu, '').trim();
  return { filename: `CV ${name}`.trim() + type, content: bytes.toString('base64') };
}
