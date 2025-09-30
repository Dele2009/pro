// const isOverdue = (endDate) => {
//   const today = new Date();
//   const taskDate = new Date(endDate);
//   return taskDate < today;
// };
import { useEffect, useState } from "react";
import {
  Plus,
  Check,
  Edit3,
  Trash2,
  Calendar,
  CheckCircle2,
} from "lucide-react";

function Task() {
  // {
  //   id: 1,
  //   name: "Complete project proposal",
  //   endDate: "2024-12-15",
  //   completed: false,
  // },
  const [values, setValues] = useState({
    name: "",
    endDate: "",
  });
  const [tasks, setTasks] = useState([]);
  const [countDowns, setCountDowns] = useState({});

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const addTask = () => {
    console.log(values);
    setTasks((prev) => [
      ...prev,
      { ...values, id: Date.now(), completed: false },
    ]);
    setValues({ name: "", endDate: "" });
  };

  const deleteTask = (taskId) => {
    setTasks((prev) => prev.filter((task) => task.id !== taskId));
    const existingCountDowns = countDowns;
    delete existingCountDowns[taskId];
    setCountDowns(existingCountDowns);
  };
  
  const markDone = (taskId) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, completed: true } : task
      )
    );
  };

  const editTask = (task) => {
    const { name, endDate } = task;
    setValues({ name, endDate });
    deleteTask(task.id);
  };

  useEffect(() => {
    const intervalId = setInterval(() => {
      const newCountdowns = {};
      tasks.forEach((task) => {
        const now = new Date().getTime();
        const endDate = new Date(task.endDate);
        const distance = endDate - now;

        if (distance <= 0) {
          newCountdowns[task.id] = "00:00:00:00";
          markDone(task.id);
          return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((distance / (1000 * 60)) % 60);
        const seconds = Math.floor((distance / 1000) % 60);

        // console.log(days, hours, minutes, seconds);
        newCountdowns[task.id] = `${String(days).padStart(2, "0")}:${String(
          hours
        ).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(
          seconds
        ).padStart(2, "0")} `;
      });
      setCountDowns(newCountdowns);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [tasks]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Task Manager
          </h1>
          <p className="text-gray-600">Stay organized and get things done</p>
        </div>

        {/* Add Task Form */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
            <Plus className="w-5 h-5 mr-2 text-blue-600" />
            Add New Task
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Task Name
              </label>
              <input
                type="text"
                placeholder="Enter task name..."
                name="name"
                value={values.name}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 hover:border-gray-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                End Date
              </label>
              <div className="relative">
                <input
                  type="datetime-local"
                  name="endDate"
                  value={values.endDate}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 hover:border-gray-400"
                />
              </div>
            </div>
          </div>

          <button
            onClick={addTask}
            className="mt-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-indigo-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center font-medium"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add Task
          </button>
        </div>

        {/* Tasks List */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-800 flex items-center">
              <CheckCircle2 className="w-5 h-5 mr-2 text-green-600" />
              Your Tasks
            </h2>
          </div>

          <div className="divide-y divide-gray-100">
            {tasks.length ? (
              tasks.map((task) => (
                <div
                  key={task.id}
                  className={`p-6 hover:bg-gray-50 transition-all duration-200 ${
                    task.completed ? "bg-green-50" : ""
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 flex-1">
                      {/* Task Status Icon */}
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          task.completed
                            ? "bg-green-100 text-green-600"
                            : "bg-gray-100 text-gray-400"
                        }`}
                      >
                        <Check className="w-5 h-5" />
                      </div>

                      {/* Task Details */}
                      <div className="flex-1">
                        <h3
                          className={`text-lg font-medium transition-all duration-200 ${
                            task.completed
                              ? "text-gray-500 line-through"
                              : "text-gray-900"
                          }`}
                        >
                          {task.name}
                        </h3>

                        <div className="flex items-center mt-1 text-sm">
                          <Calendar className="w-4 h-4 mr-1 text-gray-400" />
                          <span
                            className={`${
                              !task.completed
                                ? "text-yellow-300 font-medium"
                                : "text-gray-500"
                            }`}
                          >
                            Due: {formatDate(task.endDate)}
                          </span>
                          {!task.completed ? (
                            <span className="ml-2 px-2 py-1 bg-red-100 text-yellow-300 rounded-full text-xs font-medium">
                              inProgess
                            </span>
                          ) : (
                            <span className="ml-2 px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                              Completed
                            </span>
                          )}
                        </div>
                        <div className="flex font-mono">
                          {countDowns[task.id]}
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center space-x-2">
                      {!task.completed && (
                        <button
                          onClick={()=> markDone(task.id)}
                          className={`p-2 rounded-lg transition-all duration-200 hover:scale-110 ${
                            task.completed
                              ? "bg-gray-100 hover:bg-gray-200 text-gray-600"
                              : "bg-green-100 hover:bg-green-200 text-green-600 hover:shadow-md"
                          }`}
                        >
                          <Check className="w-5 h-5" />
                        </button>
                      )}

                      <button
                        onClick={() => editTask(task)}
                        className="p-2 rounded-lg bg-blue-100 hover:bg-blue-200 text-blue-600 transition-all duration-200 hover:scale-110 hover:shadow-md"
                      >
                        <Edit3 className="w-5 h-5" />
                      </button>

                      <button
                        onClick={() => deleteTask(task.id)}
                        className="p-2 rounded-lg bg-red-100 hover:bg-red-200 text-red-600 transition-all duration-200 hover:scale-110 hover:shadow-md"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12">
                <CheckCircle2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No tasks yet
                </h3>
                <p className="text-gray-500">
                  Add your first task to get started!
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Task;
