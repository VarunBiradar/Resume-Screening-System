package com.resume.screening.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ResumeDTO {

    private Long id;
    private String candidateName;
    private String email;
    private String phoneNumber;
    private String fileName;
    private Double matchScore;
    private String uploadedAt;
    private List<ExtractedSkillDTO> extractedSkills;
    private Integer totalSkillsMatched;
}
