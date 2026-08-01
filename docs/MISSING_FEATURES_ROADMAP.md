# Missing Features Roadmap

## Goal
Turn the current CV builder into a premium, production-style resume platform with:

- AI-powered analysis and suggestions
- professional customization controls
- richer document export options
- stronger resume management and user productivity features

## Priority Breakdown

### Phase 1 — Fast UX Wins (High Impact / Medium Effort)
These can be added quickly in the current static front-end architecture.

1. Theme Customizer
   - Primary color
   - Font family
   - Font size
   - Spacing controls
   - Instant preview update

2. Dark Mode
   - Builder panel dark theme
   - Preview dark theme
   - Export mode consistency

3. Drag & Drop Sections
   - Reorder Experience, Projects, Skills, Education
   - Visual drag handles
   - Persist order in local storage

4. Multiple Resume Versions
   - Save structured resume profiles like:
     - Software Engineer Resume
     - Frontend Resume
     - Backend Resume
     - AWS Resume
     - AI Resume

5. Auto Save
   - Save the form on every input event
   - Restore last unsaved draft automatically

6. Markdown Support
   - Support markdown-style rendering inside summary, achievements, and project notes

7. Rich Text Editor
   - Bold
   - Italic
   - Bullet lists
   - Links

8. QR Code
   - Generate QR for portfolio or personal URL
   - Show in resume footer or contact section

9. Portfolio Link
   - Clickable portfolio / GitHub / Behance / personal website link in resume template

10. Certificates Gallery
   - Card-based certificate layout
   - Badge visual presentation
   - Clickable credential links

11. Experience Timeline
   - Chronological card/timeline format
   - Better story of work progression

12. Export Options
   - PDF
   - HTML
   - PNG
   - JSON
   - DOCX

### Phase 2 — AI-Powered Enhancements (High Value / Requires AI or Backend)
These need a processing layer, AI integration, or more advanced parsing logic.

13. ATS Score Checker
   - Score from 0–100
   - Suggestions like:
     - Add more technical skills
     - Improve summary
     - Add measurable achievements

14. Resume Analyzer (AI)
   - Grammar suggestions
   - Better wording
   - Strong verbs
   - Missing sections detection

15. AI Bullet Generator
   - Input: short task or project name
   - Output: polished achievement bullet

16. AI Summary Generator
   - Input: role or title
   - Output: professional summary suggestion

17. Cover Letter Generator
   - Generate a matching cover letter from selected resume data

18. Import Existing Resume
   - PDF import
   - DOCX import
   - JSON import
   - AI-based field extraction

19. LinkedIn Import
   - Pull profile data and convert to structured CV form data

20. GitHub Import
   - Import public repositories and project data

## Recommended Implementation Order

### Sprint 1
- Theme Customizer
- Dark Mode
- Auto Save
- Multiple Resume Versions
- Drag & Drop Sections

### Sprint 2
- Markdown Support
- Rich Text Editor
- QR Code
- Portfolio Link
- Certificates Gallery
- Experience Timeline
- Export Options

### Sprint 3
- ATS Score Checker
- Resume Analyzer (AI)
- AI Bullet Generator
- AI Summary Generator
- Cover Letter Generator

### Sprint 4
- Import Existing Resume
- LinkedIn Import
- GitHub Import

## Suggested Architecture

### Front-end Only Features
Use current static browser model with local storage and DOM rendering.

### Backend / AI Features
Introduce a lightweight backend or API layer for:

- resume parsing
- ATS scoring
- AI suggestions
- document conversion
- LinkedIn / GitHub import workflows

## Final Product Expectation
A full 10/10 product should feel like:

- a professional resume builder
- an ATS-aware analyzer
- an AI writing assistant for resume content
- a one-click export destination
- a portfolio-ready personal brand tool

## Current State Assessment
The current project already has the following foundation:

- template picker
- live resume preview
- saved CV snapshots
- export workflow
- premium look and feel

What is still missing is the higher-end intelligence layer and the advanced workflow automation features listed above.
