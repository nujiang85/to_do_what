import { useTodo } from '../../context/TodoContext';
import styles from './StatsBar.module.css';

export default function StatsBar() {
  const { pendingCount, doneCount } = useTodo();

  return (
    <div className={styles.stats}>
      <span className={styles.count}>未了 <strong>{pendingCount}</strong></span>
      <span className={styles.divider}></span>
      <span className={styles.count}>已成 <strong>{doneCount}</strong></span>
    </div>
  );
}
