import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <h1>待 办</h1>
      <p className={styles.subtitle}>事 缓 则 圆</p>
    </header>
  );
}
