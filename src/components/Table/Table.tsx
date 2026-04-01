import { useMemo, useCallback } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import { Task, deleteTask, editedTask } from "../../redux/taskSlice";
import './Table.css';

function Table() {
  const dispatch = useDispatch();
  const taskarr = useSelector((state: RootState) => state.tasks.tasks) || [];

  const handleDelete = useCallback((id: string) => {
    dispatch(deleteTask(id));
  }, [dispatch]);

  const handleEdit = useCallback((t: Task) => {
    dispatch(editedTask(t));
  }, [dispatch]);

  const tr = useMemo(() => {
    return taskarr.map((t, index) => (
      <tr key={t.id}>
        <td>{t.task}</td>
        <td>{t.status}</td>
        <td>{t.date} {t.time}</td>
        <td>{t.description}</td>
        <td>
          <button onClick={() => handleEdit(t)}>Edit</button>
          <button onClick={() => handleDelete(t.id)}>Delete</button>
        </td>
      </tr>
    ));
  }, [taskarr, handleEdit, handleDelete]);

  return (
    <div className="table-container">
      <table className="table">
        <thead>
          <tr>
            <th>Task Name</th>
            <th>Status</th>
            <th>Date & Time</th>
            <th>Description</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>{tr}</tbody>
      </table>
    </div>
  );
}

export default Table;