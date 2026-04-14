package com.resume.screening.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "extracted_skills")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ExtractedSkill {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "resume_id", nullable = false)
    private Resume resume;

    @Column(nullable = false)
    private String skillName;

    private Integer frequency;

    private Double confidence;

    private String category; // e.g., Programming, Framework, Database, Tool
}
