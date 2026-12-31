import StudentForm from "./components/StudentForm"
import StudentList from "./components/StudentList"
import { Routes, Route, useNavigate } from 'react-router-dom'

import { useState, useEffect } from "react"

import { getStudent } from "./service/StudentService"

const API = "http://localhost:8080/students"

import {
  getAllStudents,
  createStudent,
  updateStudent,
  removeStudent
} from "./service/StudentService";

import Home from "./components/Navbar"
import Navbar from "./components/Navbar"

const App = () => {

  const navigate = useNavigate();

  // Store all students
  const [students, setStudents] = useState([]);

  // Store form data
  const [student, setStudent] = useState({
    name: "",
    age: "",
    email: ""
  })

  // Store student ID during editing 
  const [editId, setEditId] = useState(null);

  const editInfo = async (id) => {
    try {

      const response = await getStudent(id);

      setStudent(response.data);
      setEditId(id);

      navigate("/StudentForm")
      
    } catch (error) {
      console.error("Error Fetching Student", error);
    }
  }

  const handleAddStudent = () => {
    setStudent({
      name: "",
      age: "",
      email: ""
    })

    setEditId(null);
  }


  return (

    <div className="h-screen w-screen bg-black text-white justify-center items-center">

      <div className="bg-amber-500 h-20 pt-2.5">

        <Navbar handleAddStudent={handleAddStudent} />

        <Routes>
          <Route path="/StudentForm" element=
          {<StudentForm 
            student= {student}
            setStudent = {setStudent}
            editId = {editId}
            setEditId = {setEditId}

          />} />
          <Route path="/StudentList" element=
          {<StudentList 
            editInfo={editInfo} 
          />} />
        </Routes>

      </div>

    </div>

  )
}


export default App