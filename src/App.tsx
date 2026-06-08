import { useState, type KeyboardEvent } from 'react'
import { Plus, Trash2, ListChecks, XCircle } from 'lucide-react'

interface Task {
  id: string;
  text: string;
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [inputValue, setInputValue] = useState('');

  const handleAddTask = () => {
    if (inputValue.trim() === '') return;
    
    const newTask: Task = {
      id: crypto.randomUUID(),
      text: inputValue.trim(),
    };
    
    setTasks([...tasks, newTask]);
    setInputValue('');
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleAddTask();
    }
  };

  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const handleClearTasks = () => {
    setTasks([]);
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl overflow-hidden transition-all duration-300 hover:shadow-indigo-200/50">
        <div className="bg-indigo-600 px-8 py-10 text-white relative">
          <div className="flex items-center space-x-3">
            <ListChecks className="w-8 h-8" />
            <h1 className="text-3xl font-extrabold tracking-tight">Premium Tasks</h1>
          </div>
          <p className="mt-2 text-indigo-100 opacity-80">Organize your day with style</p>
          <div className="absolute -bottom-6 right-8">
             <div className="bg-white text-indigo-600 rounded-full px-4 py-1 text-sm font-bold shadow-lg border border-indigo-50">
               {tasks.length} {tasks.length === 1 ? 'Task' : 'Tasks'}
             </div>
          </div>
        </div>

        <div className="p-8 pt-12">
          {/* Input Area */}
          <div className="flex space-x-2 mb-8">
            <div className="relative flex-grow">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Add a new task..."
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all placeholder-gray-400 text-gray-700"
              />
            </div>
            <button
              onClick={handleAddTask}
              className="bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-xl transition-all active:scale-95 shadow-lg shadow-indigo-200 flex items-center justify-center group"
            >
              <Plus className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
            </button>
          </div>

          {/* Task List */}
          <div className="space-y-3 min-h-[200px]">
            {tasks.length > 0 ? (
              <ul className="divide-y divide-gray-100">
                {tasks.map((task, index) => (
                  <li 
                    key={task.id} 
                    className="flex items-center justify-between py-4 group animate-in fade-in slide-in-from-left duration-300"
                  >
                    <div className="flex items-center space-x-4">
                      <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-indigo-50 text-indigo-600 text-xs font-bold">
                        {index + 1}
                      </span>
                      <span className="text-gray-700 font-medium group-hover:text-indigo-600 transition-colors">
                        {task.text}
                      </span>
                    </div>
                    <button
                      onClick={() => handleDeleteTask(task.id)}
                      className="opacity-0 group-hover:opacity-100 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                      aria-label="Delete task"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-gray-400 space-y-3 opacity-60">
                <XCircle className="w-12 h-12 stroke-1" />
                <p className="text-sm font-medium">Your list is empty</p>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          {tasks.length > 0 && (
            <div className="mt-8 pt-6 border-t border-gray-100 flex justify-center">
              <button
                onClick={handleClearTasks}
                className="text-sm font-bold text-gray-400 hover:text-red-500 transition-colors uppercase tracking-widest flex items-center space-x-2"
              >
                <span>Clear All Tasks</span>
              </button>
            </div>
          )}
        </div>
      </div>
      
      <p className="mt-8 text-gray-500 text-sm font-medium">
        Made with <span className="text-red-400">♥</span> for Assignment 4
      </p>
    </div>
  )
}

export default App
