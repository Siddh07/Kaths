export type ActionResponse<T> = {
  data: T | null;
  msg?: string;
  error: boolean;
  status?: number;
};