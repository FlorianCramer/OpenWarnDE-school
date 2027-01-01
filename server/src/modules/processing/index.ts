/** Normalized record shape accepted by warning use cases. */
export interface ProcessedWarningInput {
  title: string;
  description: string;
  category: string;
  severity: 'minor' | 'moderate' | 'severe' | 'extreme';
  sourceId: string;
  sourceRecordId: string;
}

/** Provider adapters implement normalization before handing data to warning use cases. */
export interface WarningRecordProcessor<TRecord> {
  process(record: TRecord, sourceId: string): ProcessedWarningInput;
}
