package com.resume.screening.repository;

import com.resume.screening.entity.SkillMatch;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SkillMatchRepository extends JpaRepository<SkillMatch, Long> {

    List<SkillMatch> findByResumeId(Long resumeId);

    List<SkillMatch> findByResumeIdAndIsMatchedTrue(Long resumeId);
}
