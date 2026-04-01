import { useEffect, useState } from "react";
import './Form.css';
import Table from "../Table/Table";
import { v4 as uuidv4 } from 'uuid';


interface Task {
id:string;
task:string;
status:string;
date:string;
time:string;
description:string;
  }

function Form() {



   const[task,setTask]=useState<string>("");
   const[status,setStatus]=useState<string>("");
   const[date,setDate]=useState<string>("");
   const[time,setTime]=useState<string>("");
   const[description,setDescription]=useState<string>("");

   const [taskarr, settaskarr] = useState<Task[]>(() => {
  const saved = localStorage.getItem("taskarr");
  return saved ? JSON.parse(saved) : [];
});
   const[taskedited,settaskedited]=useState<string |null>(null);
   const [submitted, setSubmitted] = useState(false);



const handleEdit = (t:Task)=>{
    setTask(t.task);
    setStatus(t.status);
    setDate(t.date);
    setTime(t.time);
    setDescription(t.description);
    settaskedited(t.id);

}


const handleDelete = (id: string) => {
  settaskarr(prev => prev.filter(task => task.id !== id));
};


   const handlesubmit=(e : React.MouseEvent<HTMLButtonElement>)=>{
    e.preventDefault();

    if (taskedited) {
  settaskarr(prev => {
    let isChanged = false;

    const newArr = prev.map(t => {
      if (t.id === taskedited) {
        if (
          t.task !== task ||
          t.status !== status ||
          t.date !== date ||
          t.time !== time ||
          t.description !== description
        ) {
          isChanged = true;
          return { ...t, task, status, date, time, description };
        } else {
          return t;
        }
      } else {
        return t;
      }
    });

    return isChanged ? newArr : prev;
  });
}
    else{
      settaskarr(prev => [...prev, { id:uuidv4(),task, status, date, time, description }]);

   }

setSubmitted(true);
   }

   useEffect(()=>{
    localStorage.setItem("taskarr",JSON.stringify(taskarr));
   },[taskarr]);

   useEffect(()=>{

    if(taskarr.length>=0){
      setTask("");
      setStatus("");
      setDate("");
      setTime("");
      setDescription("");
      settaskedited(null);

      setSubmitted(false);
    }
   },[submitted]);
return(


  <>
    <form className="form">
      <label>Task Name : </label>
      <input type="text" name="task" value={task} onChange={(e) => setTask(e.target.value)}/><br />
      <label style={{display: "inline-block",paddingTop:"10px"}}>Status : </label>
      <input type="radio" name="status" value="Completed" checked={status === "Completed"} onChange={(e)=> setStatus(e.target.value)}/>
      <label >Completed </label>
      <input type="radio" name="status" value="Pending"  checked={status==="Pending"} onChange={(e)=> setStatus(e.target.value)} style={{cursor:"pointer"}} />
      <label>Pending </label><br/>
      <label style={{display: "inline-block",paddingTop:"10px"}}>Date : </label>
      <input type="date" name="date"  value={date} onChange={(e)=> setDate(e.target.value) } style={{marginLeft:"5px"}}/>
      <input type="time" name="time" value={time} onChange={(e)=> setTime(e.target.value)} style={{marginLeft:"10px"}}/><br />
      <label style={{ display: "block", paddingTop:"10px" }}>Description : </label>
      <textarea name="description" rows={10} cols= {5} value={description} onChange={(e)=> setDescription(e.target.value)} style={{width: "80%",maxWidth: "100%",boxSizing: "border-box",marginTop: "15px",resize: "vertical"}}/>
      <button type="button" onClick={handlesubmit} style={{display: "block",paddingTop:"10px",marginTop: "30px",marginLeft:"20px"}}>Submit</button>
    </form>
    <Table taskarr={taskarr}
    handleEdit={handleEdit}
    handleDelete={handleDelete}
    />
  </>
)
}

export default Form;