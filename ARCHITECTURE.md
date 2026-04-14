# Architecture Decisions and Design Notes

## Project Overview
AI Resume Screening System - Full-stack Java application for automated resume filtering and skill extraction.

## Technology Choices

### Backend: Spring Boot
- **Why**: Industry standard for Java web applications
- **Advantages**: 
  - Rapid development with autoconfiguration
  - Built-in REST support
  - Excellent data persistence
  - Large community and resources
- **Version**: 3.1.5 (latest stable LTS)

### NLP Approach: Custom Rule-Based
- **Why**: Pre-trained models too large; rule-based sufficient for skill extraction
- **Method**: Pattern matching with skill dictionary
- **Algorithms**:
  - Word boundary regex for exact matches
  - Levenshtein distance for fuzzy matching
  - Frequency-based confidence scoring

### Frontend: React + Tailwind CSS
- **React**: Component-based, modern state management
- **Tailwind**: Utility-first CSS, faster development
- **Alternative considered**: Vue (less community, less hiring pool)

### Database: H2 (Production: PostgreSQL)
- **Development**: H2 in-memory for rapid iteration
- **Production**: Easily switch to PostgreSQL
- **Rationale**: H2 requires no setup, fast for development

### File Processing: Apache PDFBox
- **Why**: Industry standard for Java PDF processing
- **Alternative**: iText (commercial license concerns)
- **Support**: PDF, TXT, DOCX (as plain text)

## Architecture

### Layered Architecture
```
Controller Layer (REST API)
    ↓
Service Layer (Business Logic)
    ↓
Repository Layer (Data Access)
    ↓
Database Layer (H2/PostgreSQL)
```

### Key Design Decisions

1. **Separation of Concerns**
   - Controllers: Request handling only
   - Services: Business logic
   - Repositories: Data persistence
   - Entities: Data models

2. **DTOs for API Responses**
   - Prevents exposing internal entities
   - Decouples API from database
   - Easier versioning and changes

3. **Cascading Deletes**
   - Resume deletion cascades to skills and matches
   - No orphaned data
   - Simplified cascade configuration in entities

4. **Frontend State Management**
   - React Hooks (useState, useEffect)
   - Simple for current complexity
   - Can upgrade to Redux if needed
   - Props drilling acceptable for current component tree

## Skill Extraction Algorithm

### Current Implementation
1. Tokenization: Lowercase resume text
2. Dictionary Lookup: Predefined 100+ skills
3. Pattern Matching: Word boundary regex (\b pattern \b)
4. Frequency Count: Occurrences per skill
5. Confidence: Percentage of text mentioning skill
6. Categorization: Predefined category mapping
7. Similarity: Levenshtein distance for fuzzy matching

### Why This Approach?
- Fast execution
- No external dependencies needed
- Easily extensible with new skills
- Interpretable results
- No training data needed

### Future ML Approaches
- BERT-based named entity recognition
- Custom trained classifier
- Transformer models for context awareness

## API Design

### RESTful Conventions
- POST: Create (upload resume)
- GET: Retrieve (single, multiple, filtered)
- DELETE: Remove
- Query params for filtering

### Response Format
```json
{
  "success": boolean,
  "message": string,
  "data": object,
  "total": number
}
```

Consistent format for error handling in frontend.

## Score Calculation

### Match Score Formula
```
Score = (Sum of individual skill matches) / Total required skills

Individual match = Highest similarity between required and extracted:
- 1.0 if exact match
- 0.8 if substring match
- Levenshtein-based (0.0-0.7) otherwise
```

Range: 0.0 (no match) to 1.0 (perfect match)

### Ranking Indicators
- **Excellent** (80%+): Has most required skills
- **Good** (60-80%): Has half or more
- **Poor** (<60%): Lacks many required skills

## Performance Considerations

### Current State
- Suitable for ~1000 resumes
- In-memory database (fine for dev)
- Full text search via JPA queries

### Scaling Strategies
1. **Database**: Add indexes on matchScore, uploadedAt
2. **Caching**: Spring Cache for skill dictionary
3. **Async**: Background job for batch processing
4. **Full-text Search**: Elasticsearch for large datasets
5. **Pagination**: Frontend list pagination
6. **Connection Pooling**: HikariCP configuration

## Security Considerations

### Current (Development)
- CORS enabled for localhost
- Basic file validation
- Input sanitization

### Production Improvements
1. Authentication (JWT/OAuth)
2. Authorization (Role-based access)
3. HTTPS enforcement
4. Rate limiting
5. File virus scanning
6. Resume encryption at rest
7. Audit logging

## Testing Strategy

### Backend Testing
- Unit tests for services (NLP, file parsing)
- Integration tests for controllers
- Test file parsing with various formats
- Test skill extraction accuracy

### Frontend Testing
- Component unit tests (React Testing Library)
- Integration tests for workflows
- E2E tests (Cypress/Playwright)

## Deployment Strategy

### Local Development
- Maven for Java
- npm for Node.js
- Docker Compose for services

### Production
- Containerization with Docker
- Kubernetes orchestration
- CI/CD pipeline (GitHub Actions/Jenkins)
- Database: PostgreSQL hosted
- File storage: S3 or similar

## Monitoring & Logging

### Current
- Console logging (DEBUG level)
- Error responses to frontend

### Future
- Centralized logging (ELK Stack)
- Application metrics (Prometheus)
- Performance monitoring (New Relic)
- Error tracking (Sentry)

## Known Limitations

1. **Skill Extraction**: Rule-based, context-unaware
2. **Database**: H2 not for production
3. **File Formats**: Limited (PDF, TXT, DOCX as text)
4. **Duplicate Detection**: Not implemented
5. **Internationalization**: English only
6. **Schema**: Fixed, no user customization

## Future Roadmap

### Short Term (1-3 months)
- Add Postgres support script
- User authentication
- Export functionality (PDF, CSV)
- Advanced filtering options
- Batch upload feature

### Medium Term (3-6 months)
- Machine learning skill extraction
- Duplicate candidate detection
- Resume parsing improvements
- Interview scheduling
- Email notifications

### Long Term (6+ months)
- Mobile app
- API for third-party integration
- Advanced analytics
- Interview assessment tools
- ATS integration

## Code Quality Standards

### Java
- Follow Spring Boot conventions
- Use constructor injection
- Write unit tests
- Document public methods

### JavaScript/React
- Functional components with Hooks
- Meaningful variable names
- Component documentation
- Error boundaries

### General
- Code reviews before merging
- Consistent formatting (Prettier/Checkstyle)
- Documentation in README files
- Keep components small and focused

## Data Model Relationships

```
Resume (1) ----> (Many) ExtractedSkill
Resume (1) ----> (Many) SkillMatch

One resume can have:
- Multiple extracted skills
- Multiple skill matches against job requirements
- Cascade delete for data integrity
```

## API Versioning Strategy

Future: Use /api/v1/resumes for versioning
Current: Single version, documented in README

## Error Handling Philosophy

1. **Graceful Failures**: Don't crash, return meaningful errors
2. **User Feedback**: Clear messages in UI
3. **Logging**: Debug logs for developers
4. **Recovery**: Suggest solutions
5. **Validation**: Client-side + server-side

## Conclusion

This architecture provides:
- Clear separation of concerns
- Scalable foundation
- Production-ready structure
- Easy to extend and maintain
- Good for team collaboration
