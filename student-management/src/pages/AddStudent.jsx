import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddStudent({ onAddStudent }) {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [department, setDepartment] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation: all fields must be filled
    if (!name.trim() || !age || !department.trim()) {
      setError("Please fill in all the fields.");
      return;
    }

    onAddStudent({
      name: name.trim(),
      age: Number(age),
      department: department.trim(),
    });

    setError("");
    navigate("/students");
  };

  return (
    <section className="card form-card">
      <h1>Add Student</h1>

      {error && <p className="message error">{error}</p>}

      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Student Name</label>
        <input
          id="name"
          type="text"
          placeholder="Enter student name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label htmlFor="age">Age</label>
        <input
          id="age"
          type="number"
          min="1"
          placeholder="Enter age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <label htmlFor="department">Department</label>
        <input
          id="department"
          type="text"
          placeholder="Enter department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        />

        <button type="submit" className="btn">
          Submit
        </button>
      </form>
    </section>
  );
}

export default AddStudent;
