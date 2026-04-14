package com.resume.screening.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ExtractedSkillDTO {

    private Long id;
    private String skillName;
    private Integer frequency;
    private Double confidence;
    private String category;
}