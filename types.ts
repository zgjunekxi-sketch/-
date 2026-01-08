
export interface ExtractedData {
  rows: Record<string, any>[];
  headers: string[];
}

export interface AppState {
  image: string | null;
  isProcessing: boolean;
  data: ExtractedData | null;
  error: string | null;
}
