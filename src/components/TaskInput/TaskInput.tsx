import { useState, useRef, useEffect } from 'react';
import { useTodo } from '../../context/TodoContext';
import { breakdownTask } from '../../utils/api';
import styles from './TaskInput.module.css';

export default function TaskInput() {
  const [value, setValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const { addTodo, addTodos } = useTodo();

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleAdd = () => {
    const text = value.trim();
    if (!text) return;
    addTodo(text);
    setValue('');
    setError('');
    inputRef.current?.focus();
  };

  const handleAiBreakdown = async () => {
    const text = value.trim();
    if (!text || loading) return;

    setLoading(true);
    setError('');
    try {
      const tasks = await breakdownTask(text);
      addTodos(tasks);
      setValue('');
      inputRef.current?.focus();
    } catch (e) {
      setError(e instanceof Error ? e.message : '拆解失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleAdd();
  };

  return (
    <div className={styles.inputArea}>
      <div className={styles.row}>
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={e => { setValue(e.target.value); setError(''); }}
          onKeyDown={handleKeyDown}
          placeholder="添一事，或输入描述后点「策」拆解…"
          maxLength={120}
          autoComplete="off"
        />
        <button
          className={`${styles.btnAi} ${loading ? styles.btnAiLoading : ''}`}
          onClick={handleAiBreakdown}
          disabled={loading || !value.trim()}
          title="AI 拆解"
        >
          {loading ? '…' : '策'}
        </button>
        <button className={styles.btnAdd} onClick={handleAdd} title="添加">+</button>
      </div>
      {error && <p className={styles.error}>{error}</p>}
    </div>
  );
}
