package com.example.studentCrud_app.repository;

import com.example.studentCrud_app.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StudentRepository extends JpaRepository<Student, Long> {

}
