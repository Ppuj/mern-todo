import { useEffect, useState, useContext } from "react";
import axios from "../api/axios";
import TaskCard from "../component/TaskCard";
import Navbar from "../component/Navbar";
import { AuthContext } from "../context/AuthContext";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ title:"", description:"" });
  const { logout } = useContext(AuthContext);
  
  const fetchTasks = async () => {
    const res = await axios.get("/tasks");
    setTasks(res.data);
  };

  useEffect(() => {    
    fetchTasks();
  }, []);

  const createTask = async (e) => {
    e.preventDefault();
    try {
    const token = localStorage.getItem("token");

    await axios.post("/tasks", form, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    setForm({ title:"", description:"" });
    fetchTasks();
  } catch (err) {
    console.error(err.response?.data || err.message);
  }
  };

  return (
    <>
      <Navbar logout={logout} />
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '30px' }}>
          <form onSubmit={createTask} className="card">
            <h3>✨ Create New Task</h3>
            <input 
              placeholder="Task title" 
              type='text'
              value={form.title}
              onChange={e => setForm({...form,title:e.target.value})} 
              required
            />
            <textarea 
              placeholder="Task description" 
              value={form.description}
              onChange={e => setForm({...form,description:e.target.value})}
              required
            />
            <button type="submit">Add Task</button>
          </form>
        </div>

        {tasks.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
            <p style={{ fontSize: '18px' }}>No tasks yet. Create your first task above! 🚀</p>
          </div>
        ) : (
          <>
            <h2 style={{ color: 'white', marginBottom: '20px', fontSize: '24px' }}>
              Your Tasks ({tasks.length})
            </h2>
            <div className="task-grid">
              {tasks.map(task => (
                <TaskCard key={task._id} task={task} refresh={fetchTasks} />
              ))}
            </div>
          </>
        )}
      </div>
    </>
  );
}