import type { FilterType } from '../../types/todo';
import styles from './EmptyState.module.css';

const messages: Record<FilterType, { char: string; text: string }> = {
  all:     { char: '無', text: '无事一身轻' },
  pending: { char: '淨', text: '诸事已了' },
  done:    { char: '空', text: '尚无成事' },
};

interface Props {
  filter: FilterType;
}

export default function EmptyState({ filter }: Props) {
  const m = messages[filter];
  return (
    <li className={styles.emptyState}>
      <div className={styles.inkBrush}>{m.char}</div>
      <p>{m.text}</p>
    </li>
  );
}
