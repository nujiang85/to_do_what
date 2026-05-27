import { TodoProvider } from './context/TodoContext';
import Header from './components/Header/Header';
import StatsBar from './components/StatsBar/StatsBar';
import TaskInput from './components/TaskInput/TaskInput';
import FilterTabs from './components/FilterTabs/FilterTabs';
import TaskList from './components/TaskList/TaskList';
import Footer from './components/Footer/Footer';
import styles from './App.module.css';

export default function App() {
  return (
    <TodoProvider>
      <div className={styles.appContainer}>
        <Header />
        <StatsBar />
        <TaskInput />
        <FilterTabs />
        <TaskList />
        <Footer />
      </div>
    </TodoProvider>
  );
}
