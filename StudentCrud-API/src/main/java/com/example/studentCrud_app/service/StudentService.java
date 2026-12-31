package com.example.studentCrud_app.service;

import com.example.studentCrud_app.entity.Student;
import com.example.studentCrud_app.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class StudentService {
    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository){
        this.studentRepository = studentRepository;
    }

    // CREATE Student
    public Student createStudent(Student student){
        return studentRepository.save(student);
    }

    // GET Student
    public Student getStudent(Long id){
        return studentRepository.findById(id)
                .orElseThrow(()->
                        new RuntimeException("Student NOT Found"));
    }

    // GET All Students
    public List<Student> getAllStudent(){
        return studentRepository.findAll();
    }

    // UPDATE Student
    public Student updateStudent(Student studentRequest, Long id){
        Optional<Student> existingStudent = studentRepository.findById(id);

        if(existingStudent.isEmpty()){
            return  null;
        }

        Student saveStudent = existingStudent.get();

        saveStudent.setName(studentRequest.getName());
        saveStudent.setAge(studentRequest.getAge());
        saveStudent.setEmail(studentRequest.getEmail());

        return studentRepository.save(saveStudent);

    }

    // DELETE Student
    public void removeStudent(Long id){
        studentRepository.deleteById(id);
    }

}
