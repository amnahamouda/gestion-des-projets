import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "30px",
        background: "#f2f2f2",
        padding: "15px"
      }}
    >
      <Link to="/">Dashboard</Link>
      <Link to="/users">Users</Link>
      <Link to="/projects">Projects</Link>
      <Link to="/tasks">Tasks</Link>
      <Link to="/teams">Teams</Link>
      <Link to="/settings">Settings</Link>
    </div>
  );
}

export default Sidebar;