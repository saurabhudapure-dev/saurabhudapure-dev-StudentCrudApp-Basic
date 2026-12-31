import { createStudent, updateStudent } from "../service/StudentService";
import { useNavigate } from "react-router-dom";

const StudentForm = ({
  student,
  setStudent,
  editId,
  setEditId
}) => {

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setStudent({
      ...student, [name]: value
    })
  }


  // Adding Student API
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const studentData = {
        ...student,
        age: Number(student.age)
      };

      if (editId !== null) {

        await updateStudent(editId, studentData);

        alert("Student Updated Successfully");

      } else {

        await createStudent(studentData);

        alert("Student Added Successfully");

        alert("Student Added Successfully")
      }

      // Clear Form
      setStudent({
        name: "",
        age: "",
        email: ""
      })

      setEditId(null);

      navigate("/StudentList")

    } catch (error) {
      console.error("student Adding Failed", error);

  }
}

return (

  <div className="bg-black text-white flex flex-col justify-center items-center mt-15">
    <h2 className="text-white mb-10">Add new student</h2>

    <form onSubmit={handleSubmit} className="h-90 w-80 border-2 border-lime-400 flex flex-col gap-5 justify-center items-center">
      <div className="">
        <label>Name</label>
        <input
          value={student.name}
          onChange={handleChange}
          type="text"
          name="name"
          required
          placeholder="Enter Student Name" />
      </div>

      <div>
        <label className="pl-3.5">Age</label>
        <input
          value={student.age}
          onChange={handleChange}
          type="number"
          name="age"
          required
          placeholder="Enter Student Age" />
      </div>

      <div>
        <label className="pl-1">Email</label>
        <input
          value={student.email}
          onChange={handleChange}
          type="Email"
          name="email"
          required
          placeholder="Enter Student email" />
      </div>

      <button
        type="submit"
        className="active:scale-95 rounded bg-yellow-400 border-2 h-10 w-30">

        {editId !== null ? "Update Student" : "Add Student"}
      </button>

    </form>
  </div>

)
}

export default StudentForm