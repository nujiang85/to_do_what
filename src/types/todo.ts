export interface Todo {
  id: string;
  text: string;
  done: boolean;
  createdAt: number;
  doneAt: number | null;
}

export type FilterType = 'all' | 'pending' | 'done';
