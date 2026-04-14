package com.resume.screening.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class JobRequirementDTO {

    private Long id;
    private String jobTitle;
    private List<String> requiredSkills;
    private String description;
}
