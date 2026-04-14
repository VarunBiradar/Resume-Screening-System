# Resume Screening System - Backend

Java Spring Boot backend for AI-powered resume screening with NLP skill extraction.

## Quick Start

### Prerequisites
- Java 17 or higher
- Maven 3.8+

### Build
```bash
mvn clean install
```

### Run
```bash
mvn spring-boot:run
```

Server runs on `http://localhost:8080`

## Project Structure

```
backend/
├── src/main/java/com/resume/screening/
│   ├── ResumeScreeningApplication.java     # Main Spring Boot application
│   ├── controller/
│   │   └── ResumeController.java           # REST API endpoints
│   ├── service/
│   │   ├── ResumeService.java              # Business logic
│   │   ├── FileParsingService.java         # File parsing (PDF, TXT, DOCX)
│   │   └── NLPSkillExtractionService.java  # AI skill extraction
│   ├── entity/
│   │   ├── Resume.java
│   │   ├── ExtractedSkill.java
│   │   └── SkillMatch.java
│   ├── repository/
│   │   ├── ResumeRepository.java
│   │   ├── ExtractedSkillRepository.java
│   │   └── SkillMatchRepository.java
│   └── dto/
│       ├── ResumeDTO.java
│       ├── ExtractedSkillDTO.java
│       └── JobRequirementDTO.java
├── src/main/resources/
│   └── application.properties
└── pom.xml                                 # Maven dependencies
```

## Key Components

### ResumeScreeningApplication
Spring Boot application entry point with @SpringBootApplication configuration.

### ResumeController
REST API endpoints handling:
- Resume upload with skill extraction
- Resume retrieval (all, filtered, by ID)
- Resume deletion

### ResumeService
Orchestrates file parsing and skill extraction:
- Uploads and processes resumes
- Extracts contact information
- Calculates match scores
- Manages skill associations

### FileParsingService
Handles document parsing:
- PDF extraction using Apache PDFBox
- Text file reading
- Regular expressions for email/phone extraction
- Candidate name identification

### NLPSkillExtractionService
Core NLP engine:
- Skill dictionary with 100+ technical skills
- Pattern matching for skill detection
- Skill categorization (Language, Framework, Database, etc.)
- Confidence scoring based on frequency
- Similarity calculation using Levenshtein distance
- Job requirement matching

### Entity Classes

**Resume**
```java
- id: Long
- candidateName: String
- email: String
- phoneNumber: String
- content: Text
- fileName: String
- uploadedAt: LocalDateTime
- matchScore: Double
- extractedSkills: List<ExtractedSkill>
- skillMatches: List<SkillMatch>
```

**ExtractedSkill**
```java
- id: Long
- resume: Resume
- skillName: String
- frequency: Integer
- confidence: Double (0.0-1.0)
- category: String
```

**SkillMatch**
```java
- id: Long
- resume: Resume
- requiredSkill: String
- foundSkill: String
- matchPercentage: Double (0.0-1.0)
- isMatched: Boolean
```

## API Documentation

### 1. Upload Resume
**POST** `/api/resumes/upload`

**Request:**
```
Content-Type: multipart/form-data

file: (PDF, TXT, DOCX)
requiredSkills: [Java, Spring Boot, ...] (optional)
```

**Response:**
```json
{
  "success": true,
  "message": "Resume uploaded and processed successfully",
  "data": {
    "id": 1,
    "candidateName": "John Doe",
    "email": "john@example.com",
    "phoneNumber": "555-1234",
    "matchScore": 0.85,
    "totalSkillsMatched": 7,
    "extractedSkills": [
      {
        "id": 1,
        "skillName": "Java",
        "frequency": 5,
        "confidence": 0.95,
        "category": "Programming"
      }
    ]
  }
}
```

### 2. Get All Resumes
**GET** `/api/resumes`

Returns all resumes sorted by match score (highest first).

**Response:**
```json
{
  "success": true,
  "total": 5,
  "data": [...]
}
```

### 3. Filter by Score
**GET** `/api/resumes/filter?minScore=0.6`

Returns resumes with match score >= minScore.

**Parameters:**
- `minScore`: Minimum match score (0.0-1.0), default 0.0

### 4. Get Resume Details
**GET** `/api/resumes/{id}`

Returns detailed information for a specific resume.

### 5. Get Resume Skills
**GET** `/api/resumes/{id}/skills`

Returns all extracted skills for a resume.

### 6. Delete Resume
**DELETE** `/api/resumes/{id}`

Removes resume and all associated data.

## Configuration (application.properties)

```properties
# Server
server.port=8080

# Database (H2 in-memory)
spring.datasource.url=jdbc:h2:mem:resumedb
spring.jpa.hibernate.ddl-auto=create-drop

# File Upload
spring.servlet.multipart.max-file-size=50MB

# Logging
logging.level.com.resume.screening=DEBUG
```

## Skill Categories

Supported skill categories in extraction:

1. **Programming**: Java, Python, JavaScript, etc.
2. **Framework**: Spring Boot, React, Django, etc.
3. **Database**: MySQL, PostgreSQL, MongoDB, etc.
4. **DevOps**: Docker, Kubernetes, Jenkins, etc.
5. **Cloud**: AWS, Azure, GCP
6. **Tool**: Git, Maven, REST API, etc.
7. **Testing**: JUnit, Pytest, etc.
8. **Markup**: HTML, CSS, XML, JSON
9. **Architecture**: Microservices

## Skill Extraction Algorithm

1. **Tokenization**: Text is converted to lowercase for matching
2. **Pattern Matching**: Word boundary regex prevents partial matches
3. **Frequency Counting**: Tallies mentions of each skill
4. **Confidence Calculation**: Percentage of text mentioning skill
5. **Categorization**: Maps skills to predefined categories
6. **Similarity Matching**: Levenshtein distance for fuzzy matching
7. **Score Calculation**: Weighted average of requirement matches

## Database

Uses H2 in-memory database by default for development.

To switch to PostgreSQL:
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/resume_db
spring.datasource.driver-class-name=org.postgresql.Driver
spring.datasource.username=postgres
spring.datasource.password=password
spring.jpa.database-platform=org.hibernate.dialect.PostgreSQLDialect
```

## Dependencies

- **Spring Boot**: Web, Data JPA, Validation
- **Database**: H2 (easily switchable)
- **File Processing**: Apache PDFBox 3.0.0
- **NLP**: Apache OpenNLP 2.3.0
- **Utilities**: Lombok, Jackson
- **Testing**: JUnit 5

## Building and Running

### Development
```bash
mvn clean install
mvn spring-boot:run
```

### Production Build
```bash
mvn clean package
java -jar target/resume-screening-system-1.0.0.jar
```

### With Different Database
```bash
mvn spring-boot:run -Dspring-boot.run.arguments="--spring.datasource.url=jdbc:postgresql://localhost:5432/resume_db"
```

## Testing

```bash
# Run all tests
mvn test

# Run specific test class
mvn test -Dtest=ResumeServiceTest

# Run with coverage
mvn test jacoco:report
```

## Performance Optimization Tips

1. Add database indexes on `matchScore`, `uploadedAt`
2. Implement pagination for large result sets
3. Cache categorized skills dictionary
4. Async file processing for multiple uploads
5. Database connection pooling
6. Query optimization with projection

## Troubleshooting

**Port 8080 already in use:**
```bash
mvn spring-boot:run -Dspring-boot.run.arguments="--server.port=8081"
```

**PDF parsing fails:**
- Check file is valid PDF format
- Ensure PDFBox dependency is properly included

**Skill extraction not working:**
- Verify skill names in SKILL_CATEGORIES map
- Check text encoding (UTF-8)
- Debug with logging.level.com.resume.screening=DEBUG

## Future Enhancements

- Machine learning model for better skill extraction
- Custom skill dictionaries per job
- Resume duplicate detection
- Interview scheduling
- Multi-language support
- Export reports (PDF, Excel)

## Security Considerations

- Validate file uploads (type, size, content)
- Sanitize user input
- Add authentication/authorization
- Implement rate limiting
- Use HTTPS in production
- Store resumes securely

## Contributing

1. Follow Spring Boot conventions
2. Add unit tests for new features
3. Update documentation
4. Use meaningful commit messages

## License

MIT License
