import { useTodo } from '../../context/TodoContext';
import type { FilterType } from '../../types/todo';
import styles from './FilterTabs.module.css';

const tabs: { label: string; value: FilterType }[] = [
  { label: '全部', value: 'all' },
  { label: '未了', value: 'pending' },
  { label: '已成', value: 'done' },
];

export default function FilterTabs() {
  const { filter, setFilter } = useTodo();

  return (
    <div className={styles.filters}>
      {tabs.map(t => (
        <button
          key={t.value}
          className={`${styles.filterBtn} ${filter === t.value ? styles.active : ''}`}
          onClick={() => setFilter(t.value)}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
