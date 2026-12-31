import axios from "axios";

const API = "http://localhost:8080/students"

console.log(API);


// Get all students
export const getAllStudents = () => {
    return axios.get(API)
}

// Get student
export const getStudent = (id) => {
    return axios.get(`${API}/${id}`)
}

// Add students
export const createStudent = (student) => {
    return axios.post(API, student);
}

// Update student
export const updateStudent = (id, student) => {
    return axios.put(`${API}/${id}`, student)
}

// Delete student
export const removeStudent = (id) => {
    return axios.delete(`${API}/${id}`);
}