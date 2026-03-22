export default function Navbar({ logout }) {
  return (
    <div className="navbar">
      <h2>📝 Todo App</h2>
      <button onClick={logout}>🚪 Logout</button>
    </div>
  );
}