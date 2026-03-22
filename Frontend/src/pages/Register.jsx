import { useState,useContext } from "react";
import axios from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({ name:"", email:"", password:"" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
   const { login } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
       const res= await axios.post("/auth/register", form);
      login(res.data.token);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <form onSubmit={handleSubmit} className="card">
        <div style={{ textAlign: 'center', marginBottom: '25px' }}>
          <div style={{ fontSize: '48px', marginBottom: '10px' }}>🚀</div>
          <h2 style={{ margin: 0 }}>Create Account</h2>
        </div>
        
        {error && <div style={{ background: '#ffebee', color: '#c62828', padding: '12px', borderRadius: '8px', marginBottom: '15px', fontSize: '14px' }}>{error}</div>}
        
        <input 
          placeholder="👤 Full Name" 
          type='text'
          value={form.name}
          onChange={e => setForm({...form,name:e.target.value})}
          required
        />
        <input 
          placeholder="📧 Email" 
          type="email"
          value={form.email}
          onChange={e => setForm({...form,email:e.target.value})}
          required
        />
        <input 
          type="password" 
          placeholder="🔒 Password" 
          value={form.password}
          onChange={e => setForm({...form,password:e.target.value})}
          required
        />
        <button disabled={loading}>{loading ? "Creating account..." : "Register"}</button>
        <p>Already have an account? <Link to="/">Login here</Link></p>
      </form>
    </div>
  );
}