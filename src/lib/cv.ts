/** What the application form accepts. The size also sets the request limit in next.config.ts. */
export const cvTypes = ['.pdf', '.docx'] as const;
export const cvMaxBytes = 5 * 1024 * 1024;

export const cvTypeOf = (name: string) => cvTypes.find((type) => name.toLowerCase().endsWith(type));

export const isCv = (file: unknown): file is File =>
  file instanceof File && file.size > 0 && file.size <= cvMaxBytes && !!cvTypeOf(file.name);
