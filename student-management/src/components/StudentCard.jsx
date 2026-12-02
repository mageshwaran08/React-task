function StudentCard({ name, age, department }) {
  return (
    <div className="student-card">
      <h3>{name}</h3>
      <p>
        <strong>Age:</strong> {age}
      </p>
      <p>
        <strong>Department:</strong> {department}
      </p>
    </div>
  );
}

export default StudentCard;
