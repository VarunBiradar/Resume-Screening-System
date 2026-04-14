package com.resume.screening.repository;

import com.resume.screening.entity.Resume;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ResumeRepository extends JpaRepository<Resume, Long> {

    Optional<Resume> findByEmail(String email);

    List<Resume> findByCandidateNameContainsIgnoreCase(String candidateName);

    @Query("SELECT r FROM Resume r ORDER BY r.matchScore DESC")
    List<Resume> findAllRankedByScore();

    @Query("SELECT r FROM Resume r WHERE r.matchScore >= :minScore ORDER BY r.matchScore DESC")
    List<Resume> findByMinimumScore(@Param("minScore") Double minScore);
}
