import {
  getStudent,
  getAllStudents,
  removeStudent,
  createStudent,
  updateStudent
} from "../service/StudentService";

import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const StudentList = ({editInfo}) => {

  // Create State
  const [students, setStudents] = useState([]);

  // API-1 Load All Students
  const loadStudent = async () => {
    try {
      const response = await getAllStudents();
      setStudents(response.data);
    } catch (error) {
      console.error("Student Loading Failed", error);
    }
  };

  // call api when components load
  useEffect(() => {
    loadStudent();
  }, []);

  // Delete Student
  const remove = async (id) => {
    try {
      await removeStudent(id);

      // for refresh
      loadStudent();
    } catch (error) {
      console.error("student not Found", error);
    }
  };

  return (
    <div className="bg-black mt-25 flex flex-col justify-center items-center gap-5">
      <h2>Student List</h2>

      <table className="flex flex-col justify-center items-center border-2">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td className="p">{student.id}</td>
              <td className="p">{student.name}</td>
              <td className="p">{student.age}</td>
              <td className="p">{student.email}</td>

              <td className="">
                <button
                  onClick={() => editInfo(student.id)}
                  type="button"
                  className="bg-blue-700/15 text-sky-400 w-22.5 p-2 m-1 rounded border-gray-700 active:scale-95"
                >
                  EDIT
                </button>

                <button
                  type="button"
                  onClick={() => remove(student.id)}
                  className="bg-red-600/15 text-red-500 w-22.5 p-2 w-22.5 p-2 m-1 rounded border-gray-700 active:scale-95"
                >
                  DELETE
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentList;
