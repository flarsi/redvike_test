import { parse } from 'csv-parse/sync';

export function parseCsvToJson<T>(
  content: string,
  delimiter: string = ',',
): T[] {
  return parse(content, {
    columns: true,
    skip_empty_lines: true,
    trim: true,
    delimiter,
  });
}
