import type { ProcessedWarningInput } from '../processing/index.js';

/** Public use-case boundary consumed by API and notification modules. */
export interface WarningReader {
  findPublishedById(id: string): Promise<PublishedWarningSnapshot | null>;
}

export interface PublishedWarningSnapshot extends ProcessedWarningInput {
  id: string;
  publishedAt: string;
}
