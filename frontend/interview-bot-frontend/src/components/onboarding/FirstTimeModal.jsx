import { useState, useContext } from "react";
import { UserContext } from "../../context/user-context";
import a1 from "../../assets/avatars/a1.png";
import a2 from "../../assets/avatars/a2.png";
import a3 from "../../assets/avatars/a3.png";

export default function FirstTimeModal() {

  const { setUser } = useContext(UserContext);

  const [name, setName] = useState("");
  const [gender, setGender] = useState("female");
  const [year, setYear] = useState("1st");
  const [focusArea, setFocusArea] = useState("fullstack");
  const [targetRole, setTargetRole] = useState("");
  const [goal, setGoal] = useState("");
  const [avatar, setAvatar] = useState(a1);

  function submit() {
    if (!name.trim()) return;

    setUser({
      name: name.trim(),
      gender,
      year,
      focusArea,
      targetRole: targetRole.trim(),
      goal: goal.trim(),
      avatar,
      score: 0,
      streak: 1
    });
  }

  return (
    <div className="modal">
      <div className="onboarding-card">
        <h2 className="onboarding-title">Welcome to GyanSetu AI</h2>
        <p className="onboarding-subtitle">
          You are one step away from sharper interviews. Set up your profile and
          let us practice like a mentor who believes in you.
        </p>

        <div className="onboarding-fields">
          <label className="field-label" htmlFor="name">Name</label>
          <input
            id="name"
            className="field-input"
            placeholder="Enter your full name"
            value={name}
            onChange={e => setName(e.target.value)}
          />

          <label className="field-label" htmlFor="gender">Gender</label>
          <select
            id="gender"
            className="field-input"
            value={gender}
            onChange={e => setGender(e.target.value)}
          >
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="other">Other</option>
          </select>

          <label className="field-label" htmlFor="year">Year</label>
          <select
            id="year"
            className="field-input"
            value={year}
            onChange={e => setYear(e.target.value)}
          >
            <option value="1st">1st Year</option>
            <option value="2nd">2nd Year</option>
            <option value="3rd">3rd Year</option>
            <option value="4th">4th Year</option>
          </select>

          <label className="field-label" htmlFor="focus">Focus Area</label>
          <select
            id="focus"
            className="field-input"
            value={focusArea}
            onChange={e => setFocusArea(e.target.value)}
          >
            <option value="fullstack">Full Stack Development</option>
            <option value="frontend">Frontend Development</option>
            <option value="backend">Backend Development</option>
            <option value="dsa">Data Structures and Algorithms</option>
          </select>

          <label className="field-label" htmlFor="target-role">Target Role</label>
          <input
            id="target-role"
            className="field-input"
            placeholder="Example: SDE Intern, Frontend Developer"
            value={targetRole}
            onChange={e => setTargetRole(e.target.value)}
          />

          <label className="field-label" htmlFor="goal">Interview Goal</label>
          <textarea
            id="goal"
            className="field-input field-textarea"
            placeholder="What do you want to improve most?"
            value={goal}
            onChange={e => setGoal(e.target.value)}
          />
        </div>

        <p className="avatar-label">Choose your profile avatar</p>
        <div className="avatar-row">
          {[a1, a2, a3].map(a => (
            <img
              key={a}
              src={a}
              alt="Avatar option"
              className={avatar === a ? "selected" : ""}
              onClick={() => setAvatar(a)}
            />
          ))}
        </div>

        <button className="primary-btn" onClick={submit} disabled={!name.trim()}>
          Continue
        </button>
      </div>
    </div>
  );
}
