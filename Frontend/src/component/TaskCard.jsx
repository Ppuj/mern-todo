import axios from "../api/axios";
import { useState } from "react";

export default function TaskCard({ task, refresh }) {
  const [edit, setEdit] = useState(false);
  const [form, setForm] = useState(task);

  const updateTask = async () => {
    await axios.put(`/tasks/${task._id}`, form);
    setEdit(false);
    refresh();
  };

  const deleteTask = async () => {
    await axios.delete(`/tasks/${task._id}`);
    refresh();
  };

  return (
    <div className="task-card">
      {edit ? (
        <>
          <input 
            value={form.title} 
            placeholder="Task title"
            onChange={e => setForm({...form,title:e.target.value})}
          />
          <textarea 
            value={form.description} 
            placeholder="Task description"
            onChange={e => setForm({...form,description:e.target.value})}
          />
          <div style={{ display: 'flex', gap: '10px' }}>
            <button onClick={updateTask} style={{ flex: 1, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>Save</button>
            <button onClick={() => setEdit(false)} style={{ flex: 1, background: '#999' }}>Cancel</button>
          </div>
        </>
      ) : (
        <>
          <h4>{task.title}</h4>
          <p>{task.description}</p>
          <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
            <button onClick={() => setEdit(true)} style={{ flex: 1, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>Edit</button>
            <button onClick={deleteTask} style={{ flex: 1, background: '#ff6b6b' }}>Delete</button>
          </div>
        </>
      )}
    </div>
  );
}