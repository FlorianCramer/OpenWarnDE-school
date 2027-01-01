/** A source adapter returns provider-independent data for the processing module. */
export interface IngestionSource<TRecord> {
  readonly sourceId: string;
  fetchRecords(): Promise<readonly TRecord[]>;
}
