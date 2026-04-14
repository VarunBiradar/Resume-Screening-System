package com.resume.screening.controller;

import com.resume.screening.dto.ResumeDTO;
import com.resume.screening.dto.ExtractedSkillDTO;
import com.resume.screening.service.ResumeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/resumes")
@CrossOrigin(origins = "http://localhost:3000")
public class ResumeController {

    @Autowired
    private ResumeService resumeService;

    /**
     * Upload a resume and process it
     * POST /api/resumes/upload
     */
    @PostMapping("/upload")
    public ResponseEntity<Map<String, Object>> uploadResume(
            @RequestParam("file") MultipartFile file,
            @RequestParam(value = "requiredSkills", required = false) List<String> requiredSkills) {
        
        try {
            // Default required skills if not provided
            if (requiredSkills == null || requiredSkills.isEmpty()) {
                requiredSkills = List.of(
                    "Java", "Spring Boot", "REST API", "MySQL", "Git",
                    "Docker", "Kubernetes", "AWS", "Microservices"
                );
            }

            ResumeDTO resumeDTO = resumeService.uploadResume(file, requiredSkills);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Resume uploaded and processed successfully");
            response.put("data", resumeDTO);
            
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        } catch (IOException e) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "Error processing file: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
        }
    }

    /**
     * Get all resumes ranked by match score
     * GET /api/resumes
     */
    @GetMapping
    public ResponseEntity<Map<String, Object>> getAllResumes() {
        List<ResumeDTO> resumes = resumeService.getAllResumesRanked();
        
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("total", resumes.size());
        response.put("data", resumes);
        
        return ResponseEntity.ok().body(response);
    }

    /**
     * Get resumes by minimum match score
     * GET /api/resumes/filter?minScore=0.6
     */
    @GetMapping("/filter")
    public ResponseEntity<Map<String, Object>> getResumesByScore(
            @RequestParam(value = "minScore", defaultValue = "0.0") Double minScore) {
        
        List<ResumeDTO> resumes = resumeService.getResumesByMinimumScore(minScore);
        
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("minScore", minScore);
        response.put("total", resumes.size());
        response.put("data", resumes);
        
        return ResponseEntity.ok().body(response);
    }

    /**
     * Get resume by ID
     * GET /api/resumes/{id}
     */
    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> getResumeById(@PathVariable Long id) {
        try {
            ResumeDTO resume = resumeService.getResumeById(id);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("data", resume);
            
            return ResponseEntity.ok().body(response);
        } catch (IllegalArgumentException e) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
        }
    }

    /**
     * Get extracted skills for a resume
     * GET /api/resumes/{id}/skills
     */
    @GetMapping("/{id}/skills")
    public ResponseEntity<Map<String, Object>> getResumeSkills(@PathVariable Long id) {
        try {
            List<ExtractedSkillDTO> skills = resumeService.getResumeSkills(id);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("total", skills.size());
            response.put("data", skills);
            
            return ResponseEntity.ok().body(response);
        } catch (IllegalArgumentException e) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
        }
    }

    /**
     * Delete resume
     * DELETE /api/resumes/{id}
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> deleteResume(@PathVariable Long id) {
        try {
            resumeService.deleteResume(id);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Resume deleted successfully");
            
            return ResponseEntity.ok().body(response);
        } catch (IllegalArgumentException e) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
        }
    }
}
