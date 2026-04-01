import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface Task {
  id: string;
  task: string;
  status: string;
  date: string;
  time: string;
  description: string;
}

interface TaskState {
  tasks: Task[];
  editingTask: Task | null ;
}


const saved = localStorage.getItem("taskarr");
const initialTasks: Task[] = saved ? JSON.parse(saved) : [];

const initialState: TaskState = {
  tasks: initialTasks,
  editingTask: null,
};

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {


   addTask: (state, action: PayloadAction<Task>) => {
  state.tasks.push(action.payload);
  localStorage.setItem("taskarr", JSON.stringify(state.tasks));
},

    updateTaskArray: (state, action: PayloadAction<Task[]>) => {
      state.tasks = action.payload;
      localStorage.setItem("taskarr", JSON.stringify(state.tasks));
    },

    
deleteTask: (state, action: PayloadAction<string>) => {
  state.tasks = state.tasks.filter(t => t.id !== action.payload);
  localStorage.setItem("taskarr", JSON.stringify(state.tasks));
},

  editedTask: (state, action: PayloadAction<Task | null>) => {
  state.editingTask = action.payload;
},
  },
});

export const { addTask,updateTaskArray, deleteTask,editedTask } = taskSlice.actions;
export default taskSlice.reducer;