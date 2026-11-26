import "./Skill.css";

const base = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";
const skills = [
  { name: "HTML", icon: `${base}/html5/html5-original.svg` },
  { name: "CSS", icon: `${base}/css3/css3-original.svg` },
  { name: "JavaScript", icon: `${base}/javascript/javascript-original.svg` },
  { name: "Bootstrap", icon: `${base}/bootstrap/bootstrap-original.svg` },
  { name: "React", icon: `${base}/react/react-original.svg` },
  { name: "MySQL", icon: `${base}/mysql/mysql-original.svg` },
];

function Skill() {
  return (
    <div className="skills" id="skills">
      <div className="skills-image">
        <img src="/assests/skill.img.jpeg" alt="Skills" />
      </div>

      <div className="skills-content">
        <h1>MY SKILLS</h1>
        {skills.map((s) => (
          <div className="skill" key={s.name}>
            <img src={s.icon} alt={s.name} />
            <h3>{s.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skill;
