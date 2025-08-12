
import type{ TaskState, TaskAction } from '../types/context';
import type{ TaskFilters } from '../types/task';

const initialFilters: TaskFilters = {
  status: 'All',
  priority: 'All',
  category: 'All',
  dueDate: 'All',
  assignedUser: 'All'
};

export const taskReducer = (state: TaskState, action: TaskAction): TaskState => {
  switch (action.type) {
    case 'ADD_TASK':
      return {
        ...state,
        tasks: [...state.tasks, action.payload]
      };

    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id ? action.payload : task
        )
      };

    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload)
      };

    case 'TOGGLE_TASK_STATUS':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload
            ? { ...task, status: task.status === 'complete' ? 'incomplete' : 'complete' }
            : task
        )
      };

    case 'SET_FILTERS':
      return {
        ...state,
        filters: { ...state.filters, ...action.payload }
      };

    case 'RESET_FILTERS':
      return {
        ...state,
        filters: initialFilters
      };

    default:
      return state;
  }
};

export const initialTaskState: TaskState = {
  tasks: [],
  filters: initialFilters
};
