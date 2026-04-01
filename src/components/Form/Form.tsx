import { useEffect, useState } from "react";
import './Form.css';
import Table from "../Table/Table";
import { v4 as uuidv4 } from 'uuid';
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import { addTask, updateTaskArray, editedTask, Task } from "../../redux/taskSlice";

function Form() {
  const dispatch = useDispatch();
  const taskarr = useSelector((state: RootState) => state.tasks.tasks) || [];
  const editingTask = useSelector((state: RootState) => state.tasks.editingTask);

  const [task, setTask] = useState<string>("");
  const [status, setStatus] = useState<string>("");
  const [date, setDate] = useState<string>("");
  const [time, setTime] = useState<string>("");
  const [description, setDescription] = useState<string>("");

  // Fill form when editingTask changes
  useEffect(() => {
    if (editingTask) {
      setTask(editingTask.task);
      setStatus(editingTask.status);
      setDate(editingTask.date);
      setTime(editingTask.time);
      setDescription(editingTask.description);
    } else {
      setTask("");
      setStatus("");
      setDate("");
      setTime("");
      setDescription("");
    }
  }, [editingTask]);

  // Save tasks to localStorage whenever taskarr changes
  useEffect(() => {
    localStorage.setItem("taskarr", JSON.stringify(taskarr));
  }, [taskarr]);

  const handlesubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    if (editingTask) {
      let isChanged = false;

      const newArr = taskarr.map(t => {
        if (t.id === editingTask.id) {
          if (
            t.task !== task ||
            t.status !== status ||
            t.date !== date ||
            t.time !== time ||
            t.description !== description
          ) {
            isChanged = true;
            return { ...t, task, status, date, time, description };
          }
        }
        return t;
      });

      dispatch(updateTaskArray(isChanged ? newArr : taskarr));
      dispatch(editedTask(null)); // Clear editing

    } else {
      const newTask: Task = { id: uuidv4(), task, status, date, time, description };
      dispatch(addTask(newTask));
    }

    // Clear form
    setTask("");
    setStatus("");
    setDate("");
    setTime("");
    setDescription("");
  };

  return (
    <>
      <form className="form">
        <label>Task Name : </label>
        <input type="text" value={task} onChange={(e) => setTask(e.target.value)} /><br />

        <label>Status : </label>
        <input type="radio" name="status" value="Completed" checked={status === "Completed"} onChange={(e) => setStatus(e.target.value)} />
        <label>Completed </label>
        <input type="radio" name="status" value="Pending" checked={status === "Pending"} onChange={(e) => setStatus(e.target.value)} />
        <label>Pending </label><br />

        <label>Date : </label>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <input type="time" value={time} onChange={(e) => setTime(e.target.value)} /><br />

        <label>Description : </label>
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} />

        <button type="button" onClick={handlesubmit}>Submit</button>
      </form>

      <Table />
    </>
  );
}

export default Form;