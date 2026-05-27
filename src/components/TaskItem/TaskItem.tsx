import { memo } from 'react';
import type { Todo } from '../../types/todo';
import { formatTime } from '../../utils/helpers';
import styles from './TaskItem.module.css';

interface Props {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const TaskItem = memo(function TaskItem({ todo, onToggle, onDelete }: Props) {
  return (
    <li className={`${styles.taskItem} ${todo.done ? styles.done : ''}`}>
      <span
        className={`${styles.checkbox} ${todo.done ? styles.checked : ''}`}
        onClick={() => onToggle(todo.id)}
      />
      <span className={styles.taskText}>{todo.text}</span>
      <span className={styles.taskTime}>{formatTime(todo.createdAt)}</span>
      <button
        className={styles.btnDelete}
        onClick={e => { e.stopPropagation(); onDelete(todo.id); }}
        title="删除"
      >
        ×
      </button>
    </li>
  );
});

export default TaskItem;
