import { TaskList } from './components/TaskList';
import { TaskFilter } from './components/TaskFilter';
import './App.css'

export default function App() {
  return(
    <>
    <h1>Görev Listesi</h1>
    <TaskFilter />
    <TaskList />
    </>
  );
}
