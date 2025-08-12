/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useReducer,type ReactNode } from 'react';
import type{ TaskState, TaskAction } from '../types/context';
import { taskReducer, initialTaskState } from '../reducers/taskReducer';
import { sampleTasks } from '../data/sampleTasks';

interface TaskContextType {
  state: TaskState;
  dispatch: React.Dispatch<TaskAction>;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const useTaskContext = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTaskContext must be used within a TaskProvider');
  }
  return context;
};

interface TaskProviderProps {
  children: ReactNode;
}

export const TaskProvider: React.FC<TaskProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, {
    ...initialTaskState,
    tasks: sampleTasks
  });

  return (
    <TaskContext.Provider value={{ state, dispatch }}>
      {children}
    </TaskContext.Provider>
  );
};