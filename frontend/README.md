# Resume Screening System - Frontend

React-based web dashboard for AI resume screening with skill visualization.

## Quick Start

### Prerequisites
- Node.js 16+ and npm

### Setup
```bash
npm install
npm start
```

Runs on `http://localhost:3000`

## Project Structure

```
frontend/
├── public/
│   └── index.html                          # HTML template
├── src/
│   ├── components/
│   │   ├── ResumeUpload.js                # File upload & skill selection
│   │   ├── ResumeList.js                  # Resume table with ranking
│   │   └── ResumeDetail.js                # Modal for resume details
│   ├── services/
│   │   └── resumeService.js               # API client
│   ├── App.js                            # Main app component
│   ├── App.css                           # App styling
│   ├── index.js                          # React entry point
│   ├── index.css                         # Global styles
│   └── package.json                      # Dependencies
```

## Components

### ResumeUpload
Upload resume files and select job required skills.

**Features:**
- File input with validation (PDF, TXT, DOCX)
- Skill selector with 15+ predefined skills
- Custom required skills list
- Error handling and loading states
- Form submission with FormData

**Props:**
- `onUploadSuccess`: Callback when upload completes

### ResumeList
Table view of all resumes with ranking indicators.

**Features:**
- Shows candidate name, email, match score
- Color-coded ranking (Green: >80%, Yellow: 60-80%, Red: <60%)
- View details button
- Delete button with confirmation
- Responsive table layout
- Skills count display

**Props:**
- `resumes`: Array of resume objects
- `onDeleteResume`: Delete callback
- `onSelectResume`: Selection callback

### ResumeDetail
Modal showing detailed resume information.

**Features:**
- Candidate contact information
- Match score with percentage
- Extracted skills with categories
- Color-coded skill categories
- Hover tooltips with confidence scores
- Closeable modal

**Props:**
- `resume`: Selected resume object
- `onClose`: Close callback

## Services

### resumeService.js
API client for backend communication.

**Methods:**
```javascript
resumeService.uploadResume(file, requiredSkills)
resumeService.getAllResumes()
resumeService.getResumesByScore(minScore)
resumeService.getResumeById(id)
resumeService.getResumeSkills(id)
resumeService.deleteResume(id)
```

**Base URL:** `http://localhost:8080/api/resumes`

## Features

### 1. Resume Upload
- Drag-and-drop file input
- File type validation
- Skill selection from predefined list
- Custom skill addition
- Progress indication

### 2. Resume List
- Automatic sorting by match score
- Real-time updates after upload
- Delete with confirmation
- Quick view details
- Responsive design

### 3. Score Filtering
- Slider for minimum match score
- Real-time filtering
- Shows 0-100% range
- Default 0% shows all results

### 4. Skill Visualization
- Color-coded skill categories
- Frequency and confidence indicators
- Hover tooltips
- Organized by category

## Styling

Uses **Tailwind CSS** for utility-first styling:
- Responsive grid layouts
- Color schemes for ranking levels
- Smooth transitions and hover effects
- Mobile-friendly design

Key classes:
- `bg-gradient-to-r`: Header gradient
- `rounded-lg`: Rounded corners
- `shadow-lg`: Box shadows
- `hover:bg-blue-700`: Interactive elements

## API Integration

Backend communication flow:

```
ResumeUpload.js
    ↓ (POST /upload)
Backend Service
    ↓ (processes file, extracts skills)
Response with ResumeDTO
    ↓
ResumeList.js (display ranked results)
    ↓
ResumeDetail.js (show details on click)
```

## State Management

Uses React Hooks:
- `useState`: Component state
- `useEffect`: Lifecycle and data fetching

Global state handled in `App.js`:
- `resumes`: All resumes list
- `selectedResume`: Currently viewed resume
- `minScore`: Filter threshold
- `loading`: Fetch state

## Supported File Formats
- **PDF**: .pdf (via Apache PDFBox)
- **Text**: .txt (plain text)
- **Word**: .doc, .docx (parsed as text)

## Job Required Skills

Predefined skills available:
1. Java
2. Spring Boot
3. REST API
4. MySQL
5. Git
6. Docker
7. Kubernetes
8. AWS
9. Microservices
10. Python
11. JavaScript
12. React
13. Node.js
14. PostgreSQL
15. MongoDB

Users can create custom combinations.

## Skill Categories & Colors

| Category | Color | Hex |
|----------|-------|-----|
| Programming | Blue | #3B82F6 |
| Framework | Purple | #A855F7 |
| Database | Green | #22C55E |
| DevOps | Red | #EF4444 |
| Cloud | Yellow | #EAB308 |
| Tool | Gray | #6B7280 |
| Testing | Indigo | #4F46E5 |
| Markup | Orange | #F97316 |
| Architecture | Cyan | #06B6D4 |

## Matching Score Indicators

| Score | Label | Color | Background |
|-------|-------|-------|------------|
| 80%+ | Excellent | Green | green-100 |
| 60-80% | Good | Yellow | yellow-100 |
| <60% | Poor | Red | red-100 |

## Environment Variables

Create `.env` file (optional):
```
REACT_APP_API_BASE_URL=http://localhost:8080/api/resumes
```

Currently hardcoded URLs can be made dynamic.

## Building for Production

```bash
npm run build
```

Creates optimized production build in `/build` folder.

To serve:
```bash
npm install -g serve
serve -s build
```

## Performance Optimizations

1. **React.memo** - Prevent unnecessary re-renders
2. **useCallback** - Memoize callback functions
3. **Code splitting** - Future: Lazy load components
4. **Pagination** - Future: Large resume lists

## Error Handling

- File validation before upload
- API error responses with user messages
- Network error handling
- Fallback UI for empty states
- Loading states for async operations

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Development Tools

```bash
# Start dev server
npm start

# Build for production
npm run build

# Run tests
npm test

# Run with specific port
PORT=3001 npm start
```

## Debugging

Enable React DevTools:
- Install React Developer Tools browser extension
- Inspect component hierarchy
- Track state and props
- Monitor renders

## Accessibility

- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Color contrast ratios
- Focus indicators

## Testing

```bash
npm test
```

Mock API calls using jest and testing-library.

## Responsive Design

Mobile-first approach:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## Common Issues

**API not connecting:**
- Ensure backend runs on port 8080
- Check CORS configuration
- Verify network connectivity

**Styles not loading:**
- Clear browser cache
- Rebuild Tailwind CSS
- Check tailwind.config.js

**File upload fails:**
- Check file size (max 50MB)
- Verify file format
- Check network tab in DevTools

## Future Enhancements

- Dark mode toggle
- Export functionality (PDF, CSV)
- Resume comparison view
- Advanced analytics dashboard
- Job posting templates
- Interview scheduling
- Communication with candidates
- Resume editing interface
- Auto-fill candidate database
- Resume scoring history

## Contributing

1. Follow React best practices
2. Use functional components
3. Keep components small and focused
4. Add PropTypes for type safety
5. Update this documentation

## License

MIT License
