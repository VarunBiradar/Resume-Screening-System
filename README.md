# Resume Screening System - Full Stack Project

AI-powered resume screening system with NLP skill extraction and automated candidate ranking.

## Project Structure

```
resume-screening-system/
├── backend/              # Java Spring Boot backend
│   ├── src/
│   ├── pom.xml          # Maven dependencies
│   └── README.md        # Backend documentation
└── frontend/            # React frontend
    ├── src/
    ├── public/
    ├── package.json     # Node dependencies
    └── README.md        # Frontend documentation
```

## Features

1. **Resume Upload & Parsing**
   - Support for PDF, TXT, and DOCX formats
   - Automatic text extraction from documents
   - Contact information extraction (email, phone)

2. **AI-Powered Skill Extraction**
   - NLP-based skill identification
   - Categorization (Programming, Frameworks, Databases, DevOps, Cloud, etc.)
   - Confidence scoring and frequency analysis

3. **Candidate Ranking**
   - Automated matching against job requirements
   - Match score calculation based on skill overlap
   - Similarity-based skill matching (Levenshtein distance)

4. **Web Dashboard**
   - Upload interface with skill selection
   - Resume list with ranking indicators
   - Detailed resume view with extracted skills
   - Filter by match score threshold
   - Delete and manage resumes

## Technology Stack

### Backend
- **Framework**: Spring Boot 3.1.5
- **Language**: Java 17
- **Database**: H2 (in-memory, easily switchable to PostgreSQL/MySQL)
- **NLP**: Custom skill extraction engine with pattern matching
- **File Processing**: Apache PDFBox for PDF parsing
- **Build**: Maven

### Frontend
- **Framework**: React 18.2.0
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Charts**: Chart.js + React-ChartJS-2

## Getting Started

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Build with Maven:
```bash
mvn clean install
```

3. Run the application:
```bash
mvn spring-boot:run
```

Backend will run on `http://localhost:8080`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm start
```

Frontend will run on `http://localhost:3000`

## API Endpoints

### Resume Management

**Upload Resume**
```
POST /api/resumes/upload
Content-Type: multipart/form-data

Params:
- file: Resume file (PDF, TXT, DOCX)
- requiredSkills: List of job required skills

Response: ResumeDTO with extracted skills and match score
```

**Get All Resumes (Ranked)**
```
GET /api/resumes

Response: List of ResumeDTOs ordered by match score
```

**Get Resumes by Score**
```
GET /api/resumes/filter?minScore=0.6

Response: List of ResumeDTOs with score >= minScore
```

**Get Resume Details**
```
GET /api/resumes/{id}

Response: Detailed ResumeDTO with all skills and matches
```

**Get Resume Skills**
```
GET /api/resumes/{id}/skills

Response: List of ExtractedSkillDTOs
```

**Delete Resume**
```
DELETE /api/resumes/{id}

Response: Success message
```

## Supported Skills

### Programming Languages
Java, Python, JavaScript, TypeScript, C#, C++, Go, Kotlin, Rust, PHP, Ruby

### Frameworks
Spring Boot, React, Angular, Vue, Django, Flask, FastAPI, Node.js, Express, NestJS, ASP.NET

### Databases
MySQL, PostgreSQL, MongoDB, Cassandra, Redis, Elasticsearch, DynamoDB, Firebase

### DevOps & Cloud
AWS, Azure, GCP, Docker, Kubernetes, Jenkins, Terraform, Git, CI/CD

### Testing & Tools
JUnit, TestNG, Pytest, REST API, GraphQL, JIRA, Maven, Gradle

## How Skill Matching Works

1. **Extraction**: Resume text is scanned for known skill names using pattern matching
2. **Categorization**: Skills are grouped by type (Programming, Framework, etc.)
3. **Confidence Scoring**: Based on frequency of mention and context
4. **Job Matching**: Extracted skills compared with job requirements
5. **Similarity Calculation**: Uses Levenshtein distance for fuzzy matching
6. **Overall Score**: Percentage of job requirements that match candidate skills

## Example Use Case

1. HR uploads 50 resumes for a Java Developer position
2. System extracts skills from each resume (Java, Spring Boot, REST APIs, etc.)
3. Resumes ranked by match percentage:
   - 95% match: Has all required skills
   - 75% match: Missing Docker experience but has others
   - 45% match: Prefers Python, only basic Java
4. HR reviews top candidates with detailed skill breakdown

## Future Enhancements

- Machine learning model for improved skill extraction
- Resume parsing for structured formats (JSON, XML)
- Interview scheduling system
- Salary prediction based on skills
- Duplicate candidate detection
- Multi-language support
- Interview assessment integration
- Analytics dashboard with insights

## Database Schema

### Resume
- id (Long)
- candidateName (String)
- email (String)
- phoneNumber (String)
- content (Text)
- fileName (String)
- uploadedAt (LocalDateTime)
- matchScore (Double)

### ExtractedSkill
- id (Long)
- resumeId (Long, FK)
- skillName (String)
- frequency (Integer)
- confidence (Double)
- category (String)

### SkillMatch
- id (Long)
- resumeId (Long, FK)
- requiredSkill (String)
- foundSkill (String)
- matchPercentage (Double)
- isMatched (Boolean)

## Configuration

Backend configuration in `application.properties`:
- Server port: 8080
- Database: H2 (in-memory)
- File upload limit: 50MB
- Logging level: DEBUG for com.resume.screening

Frontend configuration in `.env`:
- API Base URL: http://localhost:8080/api/resumes

## Error Handling

- File validation (format, size)
- Email/phone extraction with regex fallback
- Graceful API error responses
- User-friendly error messages in UI

## Performance Considerations

- Lazy loading of related entities in JPA
- Indexed database queries for ranking
- Frontend pagination for large resume lists
- Efficient string matching with precompiled regex

## Security Notes

- CORS configured for localhost development
- File upload type validation
- Input sanitization for search
- Consider adding authentication for production

## Testing

Run backend tests:
```bash
mvn test
```

Run frontend tests:
```bash
npm test
```

## License

MIT License - Feel free to use this project

## Support

For issues or questions, refer to backend/README.md and frontend/README.md for detailed documentation.
