package com.example.studentCrud_app.controller;

import com.example.studentCrud_app.entity.Student;
import com.example.studentCrud_app.service.StudentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/students")
@CrossOrigin(origins = "http://localhost:5173")
public class StudentController {

    private StudentService studentService;

    public StudentController(StudentService studentService){
        this.studentService = studentService;
    }

    @PostMapping
    public ResponseEntity<Student> createStudent(@RequestBody Student student){

        Student saveStudent = studentService.createStudent(student);
        return ResponseEntity.ok(saveStudent);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Student> getStudent(@PathVariable Long id){
        Student studentGet = studentService.getStudent(id);

        return ResponseEntity.ok(studentGet);
    }

    @GetMapping
    public ResponseEntity<List<Student>> getAllStudent(){

        List<Student> studentList = studentService.getAllStudent();
        return ResponseEntity.ok(studentList);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Student> updateStudent(@RequestBody Student student,
                                                 @PathVariable Long id){
        Student updateStudent = studentService.updateStudent(student, id);
        return ResponseEntity.ok(updateStudent);
    }

    @DeleteMapping("/{id}")
    public void removeStudent(@PathVariable Long id){
        studentService.removeStudent(id);
    }
}
