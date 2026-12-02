import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <section className="home card">
      <h1>Student Management System</h1>
      <p>
        Welcome to the Mageshwaran Student Management System. View the
        list of students and add new student details with ease.
      </p>
      <button className="btn" onClick={() => navigate("/students")}>
        View Students
      </button>
    </section>
  );
}

export default Home;
