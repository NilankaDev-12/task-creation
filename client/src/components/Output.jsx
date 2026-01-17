import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";

const Output = ({ tasks, updateTask, toggleTask, deleteTask }) => {
  const [editingId, setEditingId] = useState(null);
  const { register, handleSubmit, reset, setValue } = useForm();

  useEffect(() => {
    if (editingId) {
      const task = tasks.find((t) => t._id === editingId);
      if (task) {
        setValue("title", task.title);
        setValue("description", task.description);
      }
    }
  }, [editingId, tasks, setValue]);

  const onSubmit = async (data) => {
    await updateTask(editingId, data);
    setEditingId(null);
    reset();
  };

  return (
    <ul className="max-w-6xl mx-auto mt-10 grid grid-cols-3 gap-5 list-none p-0">
      {tasks.map((task) => (
        <li key={task._id} className="bg-white border rounded-lg shadow-md p-5">
          {editingId === task._id ? (
            <form onSubmit={handleSubmit(onSubmit)}>
              <input
                {...register("title", { required: true })}
                autoComplete="off"
                className="w-full border px-3 py-2 mb-2 text-lg font-semibold"
              />

              <textarea
                {...register("description", { required: true })}
                rows={3}
                className="w-full border px-3 py-2 mb-2"
              />

              <button className="bg-green-500 text-white px-3 py-1 rounded">
                Save
              </button>
            </form>
          ) : (
            <>
              <h2 className="text-xl font-semibold">{task.title}</h2>
              <p className="mt-2 text-gray-600">{task.description}</p>

              <div className="flex gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => toggleTask(task._id, !task.completed)}
                  className={`px-4 py-1 rounded-full text-white ${
                    task.completed ? "bg-green-600" : "bg-yellow-500"
                  }`}
                >
                  {task.completed ? "Completed" : "Pending"}
                </button>

                <button
                  type="button"
                  onClick={() => setEditingId(task._id)}
                  className="px-3 py-1 bg-blue-500 text-white rounded"
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => deleteTask(task._id)}
                  className="px-3 py-1 bg-red-500 text-white rounded"
                >
                  Delete
                </button>
              </div>
            </>
          )}
        </li>
      ))}
    </ul>
  );
};

export default Output;
