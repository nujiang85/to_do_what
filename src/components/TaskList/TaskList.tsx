import { useTodo } from '../../context/TodoContext';
import TaskItem from '../TaskItem/TaskItem';
import EmptyState from '../EmptyState/EmptyState';
import styles from './TaskList.module.css';

export default function TaskList() {
  const { filteredTodos, filter, toggleTodo, deleteTodo } = useTodo();

  if (filteredTodos.length === 0) {
    return (
      <ul className={styles.taskList}>
        <EmptyState filter={filter} />
      </ul>
    );
  }

  return (
    <ul className={styles.taskList}>
      {filteredTodos.map(todo => (
        <TaskItem
          key={todo.id}
          todo={todo}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        />
      ))}
    </ul>
  );
}
