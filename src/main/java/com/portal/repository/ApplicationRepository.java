package com.portal.repository;

import com.portal.entity.Application;
import com.portal.entity.Internship;
import com.portal.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ApplicationRepository extends JpaRepository<Application, Long> {

    List<Application> findByInternship(Internship internship);
    List<Application> findByStudent(User student);

}