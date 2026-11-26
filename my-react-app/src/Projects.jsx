import "./Projects.css";

const projects = [
  { title: "Expense Calculator", text: "A project designed to calculate and manage daily expenses." },
  { title: "Product Cards", text: "A responsive product display page using HTML, CSS and Bootstrap." },
  { title: "Student Result Analyzer", text: "A project designed to organize student information and academic results." },
];

function Projects() {
  return (
    <div className="project" id="project">
      <div className="project-content">
        <h1>MY PROJECTS</h1>
        {projects.map((p) => (
          <div key={p.title}>
            <h2>{p.title}</h2>
            <p>{p.text}</p>
          </div>
        ))}
      </div>

      <div className="project-image">
        <img src="/assests/project.jpeg" alt="Projects" />
      </div>
    </div>
  );
}

export default Projects;
