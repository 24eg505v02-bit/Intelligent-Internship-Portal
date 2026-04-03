package com.portal.repository;

import com.portal.entity.Internship;
import com.portal.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface InternshipRepository extends JpaRepository<Internship, Long> {
    List<Internship> findByRecruiter(User recruiter);
}