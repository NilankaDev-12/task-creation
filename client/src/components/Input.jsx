import { useForm } from "react-hook-form";

const Input = ({ addTask }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { title: "", description: "" },
  });

  const onSubmit = async (data) => {
    try {
      await addTask(data);
      reset();
    } catch (err) {
      console.error(err);
      alert("An error occurred while adding the task.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-xl mx-auto p-5 bg-white rounded-2xl shadow-xl space-y-4"
    >
      <h2 className="text-2xl font-semibold text-center text-gray-800">
        Add Task
      </h2>

      <div className="flex flex-col space-y-2">
        <label className="text-lg font-medium text-gray-700">Title</label>
        <input
          type="text"
          placeholder="Enter the title"
          autoComplete="off"
          {...register("title", { required: "Title is required" })}
          className="border border-gray-300 rounded-lg px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors.title && (
          <span className="text-base text-red-500">{errors.title.message}</span>
        )}
      </div>

      <div className="flex flex-col space-y-2">
        <label className="text-lg font-medium text-gray-700">Description</label>
        <input
          type="text"
          placeholder="Enter the description"
          autoComplete="off"
          {...register("description", { required: "Description is required" })}
          className="border border-gray-300 rounded-lg px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors.description && (
          <span className="text-base text-red-500">
            {errors.description.message}
          </span>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-blue-600 text-white mt-4 py-4 text-xl font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
      >
        {isSubmitting ? "Submitting..." : "Submit"}
      </button>
    </form>
  );
};

export default Input;
