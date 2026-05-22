
export interface ImageState {
  original: string | null;
  edited: string | null;
  history: string[];
}

export interface ProcessingState {
  isLoading: boolean;
  status: string;
  error: string | null;
}
