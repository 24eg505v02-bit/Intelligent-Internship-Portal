package com.portal.backend.service;

import com.portal.backend.entity.Resume;
import com.portal.backend.entity.User;
import com.portal.backend.repository.ResumeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ResumeService {

    private final ResumeRepository resumeRepository;
    private final UserService userService;
    
    // In a real app we would use S3 or similar
    private static final String UPLOAD_DIR = "uploads/resumes/";

    public Resume uploadResume(Long studentId, MultipartFile file) throws IOException {
        User student = userService.getUserById(studentId);

        File dir = new File(UPLOAD_DIR);
        if (!dir.exists()) {
            dir.mkdirs();
        }

        String fileName = studentId + "_" + file.getOriginalFilename();
        Path path = Paths.get(UPLOAD_DIR + fileName);
        Files.write(path, file.getBytes());

        Optional<Resume> existingResume = resumeRepository.findByStudentId(studentId);
        Resume resume = existingResume.orElse(new Resume());
        
        resume.setStudent(student);
        resume.setFileName(file.getOriginalFilename());
        resume.setFilePath(path.toString());

        return resumeRepository.save(resume);
    }

    public Resume getResumeByStudentId(Long studentId) {
        return resumeRepository.findByStudentId(studentId).orElseThrow(() -> new RuntimeException("Resume not found"));
    }
}
