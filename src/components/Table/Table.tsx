import { useMemo } from 'react';
import './Table.css';



interface Task {
  id:string;
  task: string;
  status: string;
  date: string;
  time: string;
  description: string;

}


interface TableProps {
  taskarr: Task[];
   handleEdit: (t: Task) => void;
  handleDelete: (id:string) => void;
}
function Table({ taskarr, handleEdit, handleDelete }: TableProps) {


    const tr=useMemo(()=>{
     return taskarr.map((t, index)=>(
                    <tr key={index}>
                        <td title={t.task}>{t.task}</td>

                        <td title={t.status}>{t.status}</td>
                        <td title={`${t.date} ${t.time}`}>{t.date} {t.time}</td>
                        <td title={t.description}>{t.description}</td>
                        <td>
                            <button onClick={()=>handleEdit(t)}>  Edit</button>
                            <button onClick={()=>handleDelete(t.id)} style={{marginLeft:"10px"}}>Delete</button>
                        </td>
                    </tr>
                ));
            },[taskarr]);

    return(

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
             <tbody>
                {tr}
            </tbody>
            </table>
    </div>
    )
}

export default Table;