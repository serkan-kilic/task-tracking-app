import { TaskFilter } from './components/TaskFilter';
import './App.css'
import { TaskBoard } from './components/TaskBoard';

export default function App() {
  return(
    <>
    <h1>Görev Listesi</h1>
    <TaskFilter />
    <TaskBoard />
    </>
  );
}
