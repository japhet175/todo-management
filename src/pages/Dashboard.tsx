import React, { useState } from 'react';
import { TaskProvider } from '../context/TaskContext';
import { Header } from '../components/Header';
import { Sidebar } from '../components/Sidebar';
import { TaskStats } from '../components/TaskStats';
import { TaskFilters } from '../components/TaskFilters';
import { TaskList } from '../components/TaskList';
import { TaskForm } from '../components/TaskForm';
import type { Task } from '../types/task';

const DashboardContent: React.FC = () => {
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleAddTask = () => {
    setEditingTask(null);
    setShowTaskForm(true);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setShowTaskForm(true);
  };

  const handleCloseForm = () => {
    setShowTaskForm(false);
    setEditingTask(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <Header 
          onAddTask={handleAddTask}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
        />

        {/* Main Content Area */}
        <main className="flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Welcome Section */}
            <div className="mb-8">
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white">
                <h2 className="text-2xl font-bold mb-2">Welcome back, John! 👋</h2>
                <p className="text-blue-100">
                  You have {/* tasks count will be calculated */} tasks to complete today. Let's get productive!
                </p>
              </div>
            </div>

            {/* Stats */}
            <TaskStats />

            {/* Filters */}
            <TaskFilters />

            {/* Task List */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Tasks</h2>
                <div className="flex items-center space-x-4">
                  <select className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Sort by Due Date</option>
                    <option>Sort by Priority</option>
                    <option>Sort by Status</option>
                  </select>
                </div>
              </div>
              <TaskList onEditTask={handleEditTask} />
            </div>
          </div>
        </main>
      </div>

      {/* Task Form Modal */}
      {showTaskForm && (
        <TaskForm
          editingTask={editingTask}
          onClose={handleCloseForm}
        />
      )}
    </div>
  );
};

export const Dashboard: React.FC = () => {
  return (
    <TaskProvider>
      <DashboardContent />
    </TaskProvider>
  );
};