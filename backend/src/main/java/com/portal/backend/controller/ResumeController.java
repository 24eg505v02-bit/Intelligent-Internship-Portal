package com.portal.backend.controller;

import com.portal.backend.entity.Resume;
import com.portal.backend.service.ResumeService;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Path;
import java.nio.file.Paths;

@RestController
@RequestMapping("/api/resumes")
@RequiredArgsConstructor
public class ResumeController {

    private final ResumeService resumeService;

    @PostMapping("/upload/{studentId}")
    public ResponseEntity<Resume> uploadResume(@PathVariable Long studentId, @RequestParam("file") MultipartFile file) throws IOException {
        return ResponseEntity.ok(resumeService.uploadResume(studentId, file));
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<Resume> getResumeInfo(@PathVariable Long studentId) {
        return ResponseEntity.ok(resumeService.getResumeByStudentId(studentId));
    }

    @GetMapping("/download/{studentId}")
    public ResponseEntity<Resource> downloadResume(@PathVariable Long studentId) throws Exception {
        Resume resume = resumeService.getResumeByStudentId(studentId);
        Path path = Paths.get(resume.getFilePath());
        Resource resource = new UrlResource(path.toUri());

        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_PDF)
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + resume.getFileName() + "\"")
                .body(resource);
    }
}
