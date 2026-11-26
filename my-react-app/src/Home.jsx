import "./Home.css";

function Home() {
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="home" id="home">
      <div className="blue"></div>

      <div className="photo">
        <img src="/assests/me1.jpeg" alt="Mageshwaran" />
      </div>

      <div className="content">
        <h1>
          Hi, I'm <span>MAGESHWARAN</span>
        </h1>
        <h2>FULL STACK DEVELOPER</h2>
        <p>
          BCA Graduate | Aspiring Full Stack Developer. Passionate about
          creating modern websites and learning new technologies.
        </p>
        <div>
          <button onClick={() => go("contact")}>Hire Me</button>
          <button onClick={() => go("project")}>My Projects</button>
        </div>
      </div>
    </div>
  );
}

export default Home;
