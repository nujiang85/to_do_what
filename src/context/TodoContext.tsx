import { createContext, useContext, useState, useEffect, useCallback, useMemo, type ReactNode } from 'react';
import type { Todo, FilterType } from '../types/todo';
import { generateId } from '../utils/helpers';

const STORAGE_KEY = 'ink_todos';

function loadTodos(): Todo[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

interface TodoContextValue {
  todos: Todo[];
  filter: FilterType;
  pendingCount: number;
  doneCount: number;
  filteredTodos: Todo[];
  addTodo: (text: string) => void;
  addTodos: (texts: string[]) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  setFilter: (filter: FilterType) => void;
}

const TodoContext = createContext<TodoContextValue | null>(null);

export function TodoProvider({ children }: { children: ReactNode }) {
  const [todos, setTodos] = useState<Todo[]>(loadTodos);
  const [filter, setFilter] = useState<FilterType>('all');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const pendingCount = useMemo(() => todos.filter(t => !t.done).length, [todos]);
  const doneCount = useMemo(() => todos.filter(t => t.done).length, [todos]);

  const filteredTodos = useMemo(() => {
    const filtered = todos.filter(t => {
      if (filter === 'pending') return !t.done;
      if (filter === 'done') return t.done;
      return true;
    });

    filtered.sort((a, b) => {
      if (a.done !== b.done) return a.done ? 1 : -1;
      const refA = a.done ? (a.doneAt ?? a.createdAt) : a.createdAt;
      const refB = b.done ? (b.doneAt ?? b.createdAt) : b.createdAt;
      return refB - refA;
    });

    return filtered;
  }, [todos, filter]);

  const addTodo = useCallback((text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setTodos(prev => [{
      id: generateId(),
      text: trimmed,
      done: false,
      createdAt: Date.now(),
      doneAt: null,
    }, ...prev]);
  }, []);

  const addTodos = useCallback((texts: string[]) => {
    const now = Date.now();
    const newTodos: Todo[] = texts
      .filter(t => t.trim())
      .map((text, i) => ({
        id: generateId() + i.toString(36),
        text: text.trim(),
        done: false,
        createdAt: now + i,
        doneAt: null,
      }));
    if (newTodos.length > 0) {
      setTodos(prev => [...newTodos, ...prev]);
    }
  }, []);

  const toggleTodo = useCallback((id: string) => {
    setTodos(prev => prev.map(t =>
      t.id === id ? { ...t, done: !t.done, doneAt: !t.done ? Date.now() : null } : t
    ));
  }, []);

  const deleteTodo = useCallback((id: string) => {
    setTodos(prev => prev.filter(t => t.id !== id));
  }, []);

  const value = useMemo<TodoContextValue>(() => ({
    todos,
    filter,
    pendingCount,
    doneCount,
    filteredTodos,
    addTodo,
    addTodos,
    toggleTodo,
    deleteTodo,
    setFilter,
  }), [todos, filter, pendingCount, doneCount, filteredTodos, addTodo, addTodos, toggleTodo, deleteTodo]);

  return (
    <TodoContext.Provider value={value}>
      {children}
    </TodoContext.Provider>
  );
}

export function useTodo(): TodoContextValue {
  const ctx = useContext(TodoContext);
  if (!ctx) throw new Error('useTodo must be used within TodoProvider');
  return ctx;
}
