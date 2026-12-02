import { useNavigate } from "react-router-dom";
import StudentCard from "../components/StudentCard.jsx";

function StudentList({ students, successMessage }) {
  const navigate = useNavigate();

  return (
    <section>
      <div className="list-header">
        <h1>Student List</h1>
        <button className="btn" onClick={() => navigate("/add")}>
          Add Student
        </button>
      </div>

      {successMessage && <p className="message success">{successMessage}</p>}

      {students.length === 0 ? (
        <p className="message">No students found.</p>
      ) : (
        <div className="student-grid">
          {students.map((student) => (
            <StudentCard
              key={student.id}
              name={student.name}
              age={student.age}
              department={student.department}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default StudentList;
