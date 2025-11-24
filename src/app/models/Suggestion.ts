export interface Suggestion {
  _id?: string;
  message: string;
  date: Date;
  ipHash: string;
  createdAt?: Date;
}

export interface SuggestionResponse {
  success: boolean;
  message?: string;
  data?: Suggestion[];
  error?: string;
}
