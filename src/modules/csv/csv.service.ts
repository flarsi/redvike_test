import { parse } from 'csv-parse/sync';

export function parseCsvBuffer(buffer: Buffer): Record<string, string>[] {
  const content = buffer.toString('utf-8');
  return parse(content, {
    columns: true,
    skip_empty_lines: true,
    trim: true,
  });
}
