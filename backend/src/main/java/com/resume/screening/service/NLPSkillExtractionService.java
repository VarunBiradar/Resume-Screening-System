package com.resume.screening.service;

import org.springframework.stereotype.Service;
import java.util.*;
import java.util.regex.Pattern;

@Service
public class NLPSkillExtractionService {

    private static final Map<String, String> SKILL_CATEGORIES = new HashMap<>();
    
    static {
        // Programming Languages
        SKILL_CATEGORIES.put("java", "Programming");
        SKILL_CATEGORIES.put("python", "Programming");
        SKILL_CATEGORIES.put("javascript", "Programming");
        SKILL_CATEGORIES.put("typescript", "Programming");
        SKILL_CATEGORIES.put("csharp", "Programming");
        SKILL_CATEGORIES.put("cpp", "Programming");
        SKILL_CATEGORIES.put("c++", "Programming");
        SKILL_CATEGORIES.put("golang", "Programming");
        SKILL_CATEGORIES.put("go", "Programming");
        SKILL_CATEGORIES.put("kotlin", "Programming");
        SKILL_CATEGORIES.put("rust", "Programming");
        SKILL_CATEGORIES.put("php", "Programming");
        SKILL_CATEGORIES.put("ruby", "Programming");
        
        // Frameworks
        SKILL_CATEGORIES.put("spring", "Framework");
        SKILL_CATEGORIES.put("spring boot", "Framework");
        SKILL_CATEGORIES.put("react", "Framework");
        SKILL_CATEGORIES.put("angular", "Framework");
        SKILL_CATEGORIES.put("vue", "Framework");
        SKILL_CATEGORIES.put("django", "Framework");
        SKILL_CATEGORIES.put("flask", "Framework");
        SKILL_CATEGORIES.put("fastapi", "Framework");
        SKILL_CATEGORIES.put("nodejs", "Framework");
        SKILL_CATEGORIES.put("node.js", "Framework");
        SKILL_CATEGORIES.put("express", "Framework");
        SKILL_CATEGORIES.put("nestjs", "Framework");
        SKILL_CATEGORIES.put("aspnet", "Framework");
        
        // Databases
        SKILL_CATEGORIES.put("sql", "Database");
        SKILL_CATEGORIES.put("mysql", "Database");
        SKILL_CATEGORIES.put("postgresql", "Database");
        SKILL_CATEGORIES.put("mongodb", "Database");
        SKILL_CATEGORIES.put("cassandra", "Database");
        SKILL_CATEGORIES.put("redis", "Database");
        SKILL_CATEGORIES.put("elasticsearch", "Database");
        SKILL_CATEGORIES.put("dynamodb", "Database");
        SKILL_CATEGORIES.put("firebase", "Database");
        
        // Cloud & DevOps
        SKILL_CATEGORIES.put("aws", "Cloud");
        SKILL_CATEGORIES.put("azure", "Cloud");
        SKILL_CATEGORIES.put("gcp", "Cloud");
        SKILL_CATEGORIES.put("docker", "DevOps");
        SKILL_CATEGORIES.put("kubernetes", "DevOps");
        SKILL_CATEGORIES.put("jenkins", "DevOps");
        SKILL_CATEGORIES.put("terraform", "DevOps");
        SKILL_CATEGORIES.put("ci/cd", "DevOps");
        SKILL_CATEGORIES.put("git", "DevOps");
        
        // Tools & Technologies
        SKILL_CATEGORIES.put("git", "Tool");
        SKILL_CATEGORIES.put("jira", "Tool");
        SKILL_CATEGORIES.put("maven", "Tool");
        SKILL_CATEGORIES.put("gradle", "Tool");
        SKILL_CATEGORIES.put("rest", "Tool");
        SKILL_CATEGORIES.put("rest api", "Tool");
        SKILL_CATEGORIES.put("graphql", "Tool");
        SKILL_CATEGORIES.put("microservices", "Architecture");
        SKILL_CATEGORIES.put("html", "Markup");
        SKILL_CATEGORIES.put("css", "Markup");
        SKILL_CATEGORIES.put("html5", "Markup");
        SKILL_CATEGORIES.put("css3", "Markup");
        SKILL_CATEGORIES.put("json", "Tool");
        SKILL_CATEGORIES.put("xml", "Tool");
        SKILL_CATEGORIES.put("api", "Tool");
        SKILL_CATEGORIES.put("junit", "Testing");
        SKILL_CATEGORIES.put("testng", "Testing");
        SKILL_CATEGORIES.put("pytest", "Testing");
    }

    /**
     * Extract skills from resume text
     */
    public Map<String, Map<String, Object>> extractSkills(String resumeText) {
        if (resumeText == null || resumeText.isEmpty()) {
            return new HashMap<>();
        }

        Map<String, Map<String, Object>> extractedSkills = new HashMap<>();
        String lowerText = resumeText.toLowerCase();

        for (String skill : SKILL_CATEGORIES.keySet()) {
            int frequency = countOccurrences(lowerText, skill);
            if (frequency > 0) {
                Map<String, Object> skillInfo = new HashMap<>();
                skillInfo.put("frequency", frequency);
                skillInfo.put("category", SKILL_CATEGORIES.get(skill));
                skillInfo.put("confidence", calculateConfidence(frequency, resumeText.length()));
                extractedSkills.put(skill, skillInfo);
            }
        }

        return extractedSkills;
    }

    /**
     * Count occurrences of a skill in the text
     */
    private int countOccurrences(String text, String skill) {
        // Handle skills with special characters like C++, .NET, etc.
        // We look for the skill name surrounded by non-alphanumeric characters (or start/end of string)
        String escapedSkill = Pattern.quote(skill);
        String pattern = "(?i)(?:^|[^a-zA-Z0-9+#.])" + escapedSkill + "(?:$|[^a-zA-Z0-9+#.])";
        
        int count = 0;
        java.util.regex.Matcher matcher = java.util.regex.Pattern.compile(pattern).matcher(text);
        while (matcher.find()) {
            count++;
        }
        return count;
    }

    /**
     * Calculate confidence score based on frequency and text length
     */
    private Double calculateConfidence(int frequency, int textLength) {
        if (textLength == 0) return 0.0;
        double percentageInText = (frequency * 100.0) / (textLength / 50.0);
        return Math.min(percentageInText / 100, 1.0);
    }

    /**
     * Match extracted skills with job requirements
     */
    public Map<String, Double> matchSkillsWithRequirements(
            Map<String, Map<String, Object>> extractedSkills,
            List<String> requiredSkills) {

        Map<String, Double> matches = new HashMap<>();

        for (String required : requiredSkills) {
            String lowerRequired = required.toLowerCase();
            Double bestMatch = findBestSkillMatch(lowerRequired, extractedSkills);
            matches.put(required, bestMatch);
        }

        return matches;
    }

    /**
     * Find the best skill match using similarity calculation
     */
    private Double findBestSkillMatch(String requiredSkill, Map<String, Map<String, Object>> extractedSkills) {
        double bestScore = 0.0;

        for (String extracted : extractedSkills.keySet()) {
            double similarity = calculateSimilarity(requiredSkill, extracted);
            if (similarity > bestScore) {
                bestScore = similarity;
            }
        }

        return bestScore;
    }

    /**
     * Calculate similarity between two skill names (Levenshtein distance)
     */
    private double calculateSimilarity(String s1, String s2) {
        if (s1.equals(s2)) {
            return 1.0;
        }
        if (s1.contains(s2) || s2.contains(s1)) {
            return 0.8;
        }

        int distance = levenshteinDistance(s1, s2);
        int maxLen = Math.max(s1.length(), s2.length());
        return Math.max(0, 1.0 - (double) distance / maxLen);
    }

    /**
     * Calculate Levenshtein distance between two strings
     */
    private int levenshteinDistance(String s1, String s2) {
        int[][] dp = new int[s1.length() + 1][s2.length() + 1];

        for (int i = 0; i <= s1.length(); i++) {
            dp[i][0] = i;
        }
        for (int j = 0; j <= s2.length(); j++) {
            dp[0][j] = j;
        }

        for (int i = 1; i <= s1.length(); i++) {
            for (int j = 1; j <= s2.length(); j++) {
                int cost = s1.charAt(i - 1) == s2.charAt(j - 1) ? 0 : 1;
                dp[i][j] = Math.min(
                    Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1),
                    dp[i - 1][j - 1] + cost
                );
            }
        }

        return dp[s1.length()][s2.length()];
    }

    /**
     * Calculate overall match score for a resume
     */
    public Double calculateMatchScore(List<String> requiredSkills, Map<String, Double> skillMatches) {
        if (skillMatches.isEmpty() || requiredSkills.isEmpty()) {
            return 0.0;
        }

        double totalScore = skillMatches.values().stream()
            .mapToDouble(Double::doubleValue)
            .sum();

        double averageScore = totalScore / requiredSkills.size();
        return Math.round(averageScore * 100.0) / 100.0;
    }
}
