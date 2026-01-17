import { useState, useEffect } from "react";
import Input from "./components/Input";
import Output from "./components/Output";
import {
  fetchTasks,
  createTask,
  updateTask,
  updateTaskStatus,
  deleteTask,
} from "./services/taskService";

const App = () => {
  const [tasks, setTasks] = useState([]);

  // Fetch tasks once
  useEffect(() => {
    const loadTasks = async () => {
      try {
        const res = await fetchTasks();
        setTasks(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    loadTasks();
  }, []);

  // Add new task
  const handleAddTask = async (taskData) => {
    try {
      const res = await createTask({ ...taskData, completed: false });
      setTasks((prev) => [res.data, ...prev]);
      return true;
    } catch (err) {
      console.error(err);
      return false;
    }
  };

  // Update task
  const handleUpdateTask = async (id, updatedData) => {
    try {
      const task = tasks.find((t) => t._id === id);
      const res = await updateTask(id, {
        ...updatedData,
        completed: task.completed,
      });
      setTasks((prev) => prev.map((t) => (t._id === id ? res.data : t)));
    } catch (err) {
      console.error(err);
    }
  };

  // Toggle task
  const handleToggleTask = async (id, completed) => {
    try {
      const res = await updateTaskStatus(id, completed);
      setTasks((prev) => prev.map((t) => (t._id === id ? res.data : t)));
    } catch (err) {
      console.error(err);
    }
  };

  // Delete task
  const handleDeleteTask = async (id) => {
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex items-center flex-col mt-10 container mx-auto space-y-10">
      <Input addTask={handleAddTask} />
      <Output
        tasks={tasks}
        updateTask={handleUpdateTask}
        toggleTask={handleToggleTask}
        deleteTask={handleDeleteTask}
      />
    </div>
  );
};

export default App;
