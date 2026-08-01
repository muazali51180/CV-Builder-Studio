# CV Builder Studio

A browser-based CV builder and resume export workspace that lets users create a professional resume by editing their details, selecting a template, previewing the final result live, and exporting it in multiple formats.

## Project Vision

This project is focused on one single idea: a clean, fast, and professional CV builder that helps a user build a resume in the browser without needing a backend or a heavy desktop application.

## Purpose

The purpose of this project is to let a job seeker or professional:

- enter their resume data in guided form fields
- choose a visual resume layout
- preview the result live
- save multiple CV drafts locally
- export the final CV as PDF, HTML, PNG, JSON, or DOCX

## Core Features

- Template picker with multiple resume styles
- Live CV preview panel
- Theme customizer and dark mode toggle
- Section reordering for layout control
- Saved CV snapshot management
- ATS and resume analysis insights
- Format-selective export workflow
- One-click build and download action

## Tech Stack

- HTML5
- CSS3
- JavaScript
- Local browser storage
- CDN-based document export libraries for PDF, PNG, and DOCX generation

## Folder Structure

```text
CV/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── script.js
├── assets/
│   ├── favicon.svg
│   └── images/
├── docs/
│   ├── PROJECT_PROGRESS_SUMMARY.md
│   ├── MISSING_FEATURES_ROADMAP.md
│   └── FOLDER_STRUCTURE.md
├── README.md
├── UI_UX_GUIDE.md
└── LICENSE
```

## How to Run

From the project root, start a local static server:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Export Workflow

The current product is designed around a direct browser export experience:

1. fill the builder form
2. choose the resume template
3. choose the export format
4. click the export action to download the final file

## Project Status

The project is currently a polished static prototype for a professional browser-based CV builder with live preview, saved drafts, ATS analysis, and export support.

## 📸 Project Preview

### Dashboard

![Dashboard](assets/Screenshots/dashboard.png)

## License

This project is licensed under the MIT License.
