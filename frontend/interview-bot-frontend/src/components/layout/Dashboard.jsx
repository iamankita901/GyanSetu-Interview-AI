import { useContext } from "react";
import { UserContext } from "../../context/user-context";

export default function Dashboard({ activeSection, onSectionChange }) {

  const { user } = useContext(UserContext);
  const focusLabelMap = {
    fullstack: "Full Stack",
    frontend: "Frontend",
    backend: "Backend",
    dsa: "DSA"
  };

  if (!user) return null;

  return (
    <aside className="dashboard">

      <img
        src={user.avatar}
        className="profile-avatar"
        alt="Profile avatar"
      />

      <h4>{user.name}</h4>
      <p>{user.year || "1st"} Year</p>
      <p>{focusLabelMap[user.focusArea] || "Full Stack"}</p>
      {user.targetRole && <p>Target: {user.targetRole}</p>}

      <p>Score: {user.score}</p>
      <p>Streak: {user.streak} days</p>

      <div className="dash-nav">
        <button
          className={activeSection === "interview" ? "active" : ""}
          onClick={() => onSectionChange("interview")}
        >
          Interview
        </button>
        <button
          className={activeSection === "courses" ? "active" : ""}
          onClick={() => onSectionChange("courses")}
        >
          Courses
        </button>
      </div>

      <div className="dash-actions">
        <button>Settings</button>
        <button>Logout</button>
      </div>

    </aside>
  );
}
