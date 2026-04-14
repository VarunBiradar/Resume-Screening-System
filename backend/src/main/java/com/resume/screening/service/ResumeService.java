package com.resume.screening.service;

import com.resume.screening.dto.ResumeDTO;
import com.resume.screening.dto.ExtractedSkillDTO;
import com.resume.screening.entity.Resume;
import com.resume.screening.entity.ExtractedSkill;
import com.resume.screening.entity.SkillMatch;
import com.resume.screening.repository.ResumeRepository;
import com.resume.screening.repository.ExtractedSkillRepository;
import com.resume.screening.repository.SkillMatchRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class ResumeService {

    @Autowired
    private ResumeRepository resumeRepository;

    @Autowired
    private ExtractedSkillRepository extractedSkillRepository;

    @Autowired
    private SkillMatchRepository skillMatchRepository;

    @Autowired
    private FileParsingService fileParsingService;

    @Autowired
    private NLPSkillExtractionService nlpService;

    /**
     * Upload and process a resume
     */
    public ResumeDTO uploadResume(MultipartFile file, List<String> jobRequiredSkills) throws IOException {
        // Parse the file
        String resumeContent = fileParsingService.parseResumeFile(file);
        
        // Extract basic information
        String candidateName = fileParsingService.extractCandidateName(resumeContent);
        String email = fileParsingService.extractEmail(resumeContent);
        String phoneNumber = fileParsingService.extractPhoneNumber(resumeContent);

        // Create resume entity
        Resume resume = new Resume();
        resume.setCandidateName(candidateName);
        resume.setEmail(email);
        resume.setPhoneNumber(phoneNumber);
        resume.setContent(resumeContent);
        resume.setFileName(file.getOriginalFilename());
        resume.setUploadedAt(LocalDateTime.now());

        // Extract skills using NLP
        Map<String, Map<String, Object>> extractedSkillsMap = nlpService.extractSkills(resumeContent);
        
        // Calculate match score
        Map<String, Double> skillMatches = nlpService.matchSkillsWithRequirements(
            extractedSkillsMap,
            jobRequiredSkills
        );
        
        Double matchScore = nlpService.calculateMatchScore(jobRequiredSkills, skillMatches);
        resume.setMatchScore(matchScore);

        // Save resume
        resume = resumeRepository.save(resume);

        // Save extracted skills
        List<ExtractedSkill> skills = new ArrayList<>();
        for (String skillName : extractedSkillsMap.keySet()) {
            Map<String, Object> skillInfo = extractedSkillsMap.get(skillName);
            
            ExtractedSkill skill = new ExtractedSkill();
            skill.setResume(resume);
            skill.setSkillName(skillName);
            skill.setFrequency((Integer) skillInfo.get("frequency"));
            skill.setConfidence((Double) skillInfo.get("confidence"));
            skill.setCategory((String) skillInfo.get("category"));
            skills.add(skill);
        }
        
        if (!skills.isEmpty()) {
            extractedSkillRepository.saveAll(skills);
            resume.setExtractedSkills(skills);
        }

        // Save skill matches
        List<SkillMatch> matches = new ArrayList<>();
        for (String requiredSkill : jobRequiredSkills) {
            Double matchPercentage = skillMatches.getOrDefault(requiredSkill, 0.0);
            
            // Find the best matching skill from extracted skills
            String foundSkill = findBestMatchingSkill(requiredSkill, extractedSkillsMap);
            
            SkillMatch match = new SkillMatch();
            match.setResume(resume);
            match.setRequiredSkill(requiredSkill);
            match.setFoundSkill(foundSkill != null ? foundSkill : "NOT_FOUND");
            match.setMatchPercentage(matchPercentage);
            match.setIsMatched(matchPercentage >= 0.6);
            matches.add(match);
        }
        
        if (!matches.isEmpty()) {
            skillMatchRepository.saveAll(matches);
            resume.setSkillMatches(matches);
        }

        return convertToDTO(resume, skills);
    }

    /**
     * Get all resumes ranked by match score
     */
    public List<ResumeDTO> getAllResumesRanked() {
        List<Resume> resumes = resumeRepository.findAllRankedByScore();
        return resumes.stream()
            .map(resume -> {
                List<ExtractedSkill> skills = extractedSkillRepository.findByResumeId(resume.getId());
                return convertToDTO(resume, skills);
            })
            .collect(Collectors.toList());
    }

    /**
     * Get resumes by minimum match score
     */
    public List<ResumeDTO> getResumesByMinimumScore(Double minScore) {
        List<Resume> resumes = resumeRepository.findByMinimumScore(minScore);
        return resumes.stream()
            .map(resume -> {
                List<ExtractedSkill> skills = extractedSkillRepository.findByResumeId(resume.getId());
                return convertToDTO(resume, skills);
            })
            .collect(Collectors.toList());
    }

    /**
     * Get resume by ID
     */
    public ResumeDTO getResumeById(Long id) {
        if (id == null) {
            throw new IllegalArgumentException("ID cannot be null");
        }
        Resume resume = resumeRepository.findById(id)
            .orElseThrow(() -> new IllegalArgumentException("Resume not found with ID: " + id));
        
        List<ExtractedSkill> skills = extractedSkillRepository.findByResumeId(id);
        return convertToDTO(resume, skills);
    }

    /**
     * Get skills for a specific resume
     */
    public List<ExtractedSkillDTO> getResumeSkills(Long resumeId) {
        List<ExtractedSkill> skills = extractedSkillRepository.findByResumeId(resumeId);
        return skills.stream()
            .map(this::convertSkillToDTO)
            .collect(Collectors.toList());
    }

    /**
     * Delete resume and associated data
     */
    public void deleteResume(Long id) {
        if (id == null) {
            throw new IllegalArgumentException("ID cannot be null");
        }
        Resume resume = resumeRepository.findById(id)
            .orElseThrow(() -> new IllegalArgumentException("Resume not found with ID: " + id));
        
        // Delete cascades to skills and matches due to cascade settings
        if (resume != null) {
            resumeRepository.delete(resume);
        }
    }

    /**
     * Find the best matching skill from extracted skills
     */
    private String findBestMatchingSkill(String requiredSkill, Map<String, Map<String, Object>> extractedSkills) {
        String bestMatch = null;
        double bestScore = 0.0;
        
        for (String extracted : extractedSkills.keySet()) {
            double similarity = calculateSimilarity(requiredSkill, extracted);
            if (similarity > bestScore && similarity >= 0.6) {
                bestScore = similarity;
                bestMatch = extracted;
            }
        }
        
        return bestMatch;
    }

    /**
     * Calculate similarity between two skills
     */
    private double calculateSimilarity(String s1, String s2) {
        if (s1.equalsIgnoreCase(s2)) {
            return 1.0;
        }
        if (s1.toLowerCase().contains(s2.toLowerCase()) || 
            s2.toLowerCase().contains(s1.toLowerCase())) {
            return 0.8;
        }
        return 0.0;
    }

    /**
     * Convert Resume entity to DTO
     */
    private ResumeDTO convertToDTO(Resume resume, List<ExtractedSkill> skills) {
        ResumeDTO dto = new ResumeDTO();
        dto.setId(resume.getId());
        dto.setCandidateName(resume.getCandidateName());
        dto.setEmail(resume.getEmail());
        dto.setPhoneNumber(resume.getPhoneNumber());
        dto.setFileName(resume.getFileName());
        dto.setMatchScore(resume.getMatchScore());
        dto.setUploadedAt(resume.getUploadedAt().format(
            DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss")
        ));
        
        List<ExtractedSkillDTO> skillDTOs = skills.stream()
            .map(this::convertSkillToDTO)
            .collect(Collectors.toList());
        
        dto.setExtractedSkills(skillDTOs);
        dto.setTotalSkillsMatched(skillDTOs.size());
        
        return dto;
    }

    /**
     * Convert ExtractedSkill entity to DTO
     */
    private ExtractedSkillDTO convertSkillToDTO(ExtractedSkill skill) {
        ExtractedSkillDTO dto = new ExtractedSkillDTO();
        dto.setId(skill.getId());
        dto.setSkillName(skill.getSkillName());
        dto.setFrequency(skill.getFrequency());
        dto.setConfidence(skill.getConfidence());
        dto.setCategory(skill.getCategory());
        return dto;
    }
}
