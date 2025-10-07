import { create } from "zustand";

export const useTaskStore = create((set) => ({
  tasks: [],
  totalNbTasks: 0,

  addTask: (task) => set((state) => ({
    tasks: [...state.tasks, task],
    totalNbTasks: state.totalNbTasks + 1,
  })),
  
  deleteTasks: () => set(() => ({
    tasks: []
  })),

}));
