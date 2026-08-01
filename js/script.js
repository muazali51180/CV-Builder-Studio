const loader = document.getElementById('loader');
const cvPreview = document.getElementById('cvPreview');
const cvForm = document.getElementById('cvForm');
const templateButtons = document.querySelectorAll('.template-card');
const downloadBtn = document.getElementById('downloadBtn');
const printBtn = document.getElementById('printBtn');
const loadSampleBtn = document.getElementById('loadSampleBtn');
const resetBtn = document.getElementById('resetBtn');
const saveCvBtn = document.getElementById('saveCvBtn');
const buildAndDownloadBtn = document.getElementById('buildAndDownloadBtn');
const loadSavedCvBtn = document.getElementById('loadSavedCvBtn');
const deleteSavedCvBtn = document.getElementById('deleteSavedCvBtn');
const savedCvSelect = document.getElementById('savedCvSelect');
const savedCvMeta = document.getElementById('savedCvMeta');
const exportStatus = document.getElementById('exportStatus');
const autoSaveStatus = document.getElementById('autoSaveStatus');
const exportFormatSelect = document.getElementById('exportFormatSelect');
const atsScore = document.getElementById('atsScore');
const atsSuggestions = document.getElementById('atsSuggestions');
const resumeAnalyzer = document.getElementById('resumeAnalyzer');
const selectedTemplateLabel = document.getElementById('selectedTemplateLabel');
const profileImageInput = document.getElementById('profileImage');
const darkModeToggle = document.getElementById('darkModeToggle');
const themeColorInput = document.getElementById('themeColorInput');
const themeFontInput = document.getElementById('themeFontInput');
const themeFontSizeInput = document.getElementById('themeFontSizeInput');
const themeSpacingInput = document.getElementById('themeSpacingInput');
const sectionOrderList = document.getElementById('sectionOrderList');

const defaultFormValues = {
  fullName: 'Your Name',
  title: 'Software Engineer',
  email: 'you@example.com',
  phone: '+92 300 0000000',
  location: 'Lahore, Pakistan',
  website: 'yourportfolio.com',
  summary: 'I build scalable, user-focused web products with strong engineering discipline, clean UI, and measurable business impact.',
  experience1: 'Software Engineer • Company Name • 2024 - Present\nBuilt and maintained customer-facing web applications with React, Node.js, and cloud deployment workflows.',
  experience2: 'Frontend Developer • Another Company • 2022 - 2024\nCreated polished interfaces and improved performance through reusable components and better UX discipline.',
  education1: 'B.E. in Computer Science • University Name • 2018 - 2022 • CGPA: 3.8/4.0',
  education2: 'Intermediate • College Name • 2016 - 2018 • 88%',
  skills: 'HTML5, CSS3, JavaScript, React, Node.js, Python, MongoDB, PostgreSQL, Docker, Git, AWS',
  project1: 'Project One • Created a scalable e-commerce dashboard with a responsive UI and improved business operations.',
  project2: 'Project Two • Built a workflow analytics app that helped teams monitor performance and automate tasks.',
  certifications: 'Full Stack Web Development • Coursera • 2024\nAWS Cloud Practitioner • AWS Skill Builder • 2024',
};

const state = {
  template: 'classic',
  profileImage: '',
  theme: {
    color: '#2563eb',
    font: 'Inter',
    fontSize: 16,
    spacing: 1,
  },
  sectionOrder: ['summary', 'experience', 'education', 'skills', 'projects', 'certifications'],
  formData: { ...defaultFormValues },
};

function setFormValues(formValues) {
  Object.entries(formValues).forEach(([key, value]) => {
    const field = cvForm.elements.namedItem(key);
    if (field) {
      field.value = value;
    }
  });
}

function loadSavedData() {
  const saved = localStorage.getItem('cv-builder-data');
  if (!saved) return;

  try {
    const parsed = JSON.parse(saved);
    Object.assign(state, parsed);

    state.theme = {
      ...state.theme,
      ...parsed.theme,
    };

    if (parsed.sectionOrder && Array.isArray(parsed.sectionOrder)) {
      state.sectionOrder = parsed.sectionOrder;
    }

    if (parsed.formData) {
      state.formData = { ...defaultFormValues, ...parsed.formData };
      setFormValues(state.formData);
    } else {
      setFormValues(defaultFormValues);
    }

    const templateButton = document.querySelector(`[data-template="${parsed.template || state.template}"]`);
    if (templateButton) {
      templateButtons.forEach((btn) => btn.classList.remove('is-selected'));
      templateButton.classList.add('is-selected');
    }

    applyThemeFromState();
    applyDarkMode(localStorage.getItem('cv-builder-dark-mode') === '1');

    if (autoSaveStatus) {
      autoSaveStatus.textContent = 'Autosave restored';
    }
  } catch (error) {
    console.error('Failed to load saved CV data:', error);
  }
}

function getSavedCvEntries() {
  try {
    return JSON.parse(localStorage.getItem('cv-builder-saves') || '[]');
  } catch (error) {
    return [];
  }
}

function saveCvSnapshot() {
  const name = window.prompt('Name this CV snapshot:', `CV ${new Date().toLocaleDateString()}`);
  if (!name) return;

  const entries = getSavedCvEntries();
  const snapshot = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    name,
    template: state.template,
    profileImage: state.profileImage,
    formData: getFormData(),
  };

  entries.unshift(snapshot);
  localStorage.setItem('cv-builder-saves', JSON.stringify(entries));
  refreshSavedCvList();
}

function refreshSavedCvList() {
  const entries = getSavedCvEntries();
  savedCvSelect.innerHTML = '<option value="">Saved CVs</option>';

  entries.forEach((entry) => {
    const option = document.createElement('option');
    option.value = entry.id;
    option.textContent = entry.name;
    savedCvSelect.appendChild(option);
  });

  if (savedCvMeta) {
    savedCvMeta.textContent = entries.length ? `${entries.length} saved version${entries.length > 1 ? 's' : ''}` : 'No saved versions yet';
  }
}

function loadSelectedSavedCv() {
  const selectedId = savedCvSelect.value;
  if (!selectedId) {
    alert('Choose a saved CV to load.');
    return;
  }

  const entries = getSavedCvEntries();
  const selected = entries.find((entry) => entry.id === selectedId);
  if (!selected) return;

  state.template = selected.template || 'classic';
  state.profileImage = selected.profileImage || '';
  setFormValues(selected.formData || defaultFormValues);
  templateButtons.forEach((btn) => btn.classList.toggle('is-selected', btn.dataset.template === state.template));
  if (savedCvMeta) {
    savedCvMeta.textContent = `Loaded: ${selected.name}`;
  }
  renderPreview();
}

function deleteSelectedSavedCv() {
  const selectedId = savedCvSelect.value;
  if (!selectedId) {
    alert('Choose a saved CV to delete.');
    return;
  }

  const shouldDelete = window.confirm('Delete the selected saved CV snapshot?');
  if (!shouldDelete) return;

  const entries = getSavedCvEntries();
  const filtered = entries.filter((entry) => entry.id !== selectedId);
  localStorage.setItem('cv-builder-saves', JSON.stringify(filtered));
  refreshSavedCvList();
  savedCvSelect.value = '';
  if (savedCvMeta) {
    savedCvMeta.textContent = 'No saved version selected';
  }
}

function applyDefaultFormValues() {
  setFormValues(defaultFormValues);
  state.formData = { ...defaultFormValues };
}

function applyThemeFromState() {
  document.documentElement.style.setProperty('--primary', state.theme.color);
  document.documentElement.style.setProperty('--primary-strong', state.theme.color);
  document.documentElement.style.setProperty('--font-family', state.theme.font);
  document.documentElement.style.setProperty('--font-size-base', `${state.theme.fontSize}px`);
  document.documentElement.style.setProperty('--resume-spacing', `${state.theme.spacing}`);

  if (themeColorInput) themeColorInput.value = state.theme.color;
  if (themeFontInput) themeFontInput.value = state.theme.font;
  if (themeFontSizeInput) themeFontSizeInput.value = String(state.theme.fontSize);
  if (themeSpacingInput) themeSpacingInput.value = String(state.theme.spacing);
}

function applyDarkMode(isDark) {
  document.body.classList.toggle('dark-mode', isDark);
  if (darkModeToggle) {
    darkModeToggle.textContent = isDark ? 'Light Mode' : 'Dark Mode';
  }
  localStorage.setItem('cv-builder-dark-mode', isDark ? '1' : '0');
}

function getSectionMarkup(section, formData) {
  if (section === 'summary') {
    return `
      <div class="section-block">
        <div class="section-title">Summary</div>
        <p>${escapeHtml(formData.summary || 'Professional summary will appear here.')}</p>
      </div>
    `;
  }

  if (section === 'experience') {
    const experience = [formData.experience1, formData.experience2].filter(Boolean);
    return `
      <div class="section-block">
        <div class="section-title">Experience</div>
        ${experience.map((item) => `<p>${escapeHtml(item)}</p>`).join('')}
      </div>
    `;
  }

  if (section === 'education') {
    const education = [formData.education1, formData.education2].filter(Boolean);
    return `
      <div class="section-block">
        <div class="section-title">Education</div>
        ${education.map((item) => `<p>${escapeHtml(item)}</p>`).join('')}
      </div>
    `;
  }

  if (section === 'skills') {
    const skills = String(formData.skills || '').split(',').map((skill) => skill.trim()).filter(Boolean);
    return `
      <div class="section-block">
        <div class="section-title">Skills</div>
        <div class="skill-badges">
          ${skills.map((skill) => `<span>${escapeHtml(skill)}</span>`).join('')}
        </div>
      </div>
    `;
  }

  if (section === 'projects') {
    const projects = [formData.project1, formData.project2].filter(Boolean);
    return `
      <div class="section-block">
        <div class="section-title">Projects</div>
        ${projects.map((item) => `<p>${escapeHtml(item)}</p>`).join('')}
      </div>
    `;
  }

  return `
    <div class="section-block">
      <div class="section-title">Certifications</div>
      ${String(formData.certifications || '')
        .split('\n')
        .map((item) => item.trim())
        .filter(Boolean)
        .map((item) => `<p>${escapeHtml(item)}</p>`)
        .join('')}
    </div>
  `;
}

function loadSampleData() {
  applyDefaultFormValues();
  state.template = 'classic';
  state.profileImage = '';
  profileImageInput.value = '';
  templateButtons.forEach((btn) => btn.classList.toggle('is-selected', btn.dataset.template === state.template));
  renderPreview();
}

function resetForm() {
  applyDefaultFormValues();
  state.template = 'classic';
  state.profileImage = '';
  profileImageInput.value = '';
  templateButtons.forEach((btn) => btn.classList.toggle('is-selected', btn.dataset.template === state.template));
  renderPreview();
}

function buildAndDownload() {
  const chosenTemplate = document.querySelector('.template-card.is-selected')?.dataset.template || state.template || 'classic';
  state.template = chosenTemplate;
  state.formData = getFormData();
  templateButtons.forEach((btn) => btn.classList.toggle('is-selected', btn.dataset.template === state.template));
  renderPreview();

  if (exportStatus) {
    exportStatus.textContent = 'Building your CV...';
  }

  window.setTimeout(() => {
    downloadCv();
  }, 160);
}

function saveData() {
  state.formData = getFormData();
  localStorage.setItem('cv-builder-data', JSON.stringify(state));
  if (autoSaveStatus) {
    autoSaveStatus.textContent = 'Autosaved locally';
  }
}

function getFormData() {
  const formData = new FormData(cvForm);
  return Object.fromEntries(formData.entries());
}

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getAtsInsights(formData) {
  let score = 72;
  const suggestions = [];

  const skillsText = String(formData.skills || '').toLowerCase();
  const summaryText = String(formData.summary || '').toLowerCase();
  const experienceText = [formData.experience1, formData.experience2].join(' ').toLowerCase();
  const projectText = [formData.project1, formData.project2].join(' ').toLowerCase();

  const keywordHits = ['javascript', 'react', 'node', 'python', 'aws', 'sql', 'css', 'html', 'docker', 'git'];
  const hits = keywordHits.filter((keyword) => skillsText.includes(keyword));

  if (hits.length >= 3) score += 10;
  if (summaryText.length > 120) score += 4;
  if (experienceText.includes('developed') || experienceText.includes('built') || experienceText.includes('improved')) score += 3;
  if (projectText.length > 20) score += 3;
  if (formData.email && formData.phone && formData.location) score += 4;
  if (/(\d+%|\d+\+|\d+% improvement|\d+\s*ms|\d+\s*hours|\d+\s*users)/i.test(String(formData.experience1 || '') + ' ' + String(formData.project1 || ''))) score += 4;

  if (hits.length < 3) suggestions.push('✓ Add more technical skills');
  if (summaryText.length < 80) suggestions.push('✓ Improve summary');
  if (!/(\d+%|\d+\+|\d+\s*ms|\d+\s*users|\d+\s*hours)/i.test(String(formData.experience1 || '') + ' ' + String(formData.project1 || ''))) {
    suggestions.push('✓ Add measurable achievements');
  }
  if (!formData.certifications) suggestions.push('✓ Add certifications or credentials');
  if (!formData.project1 || !formData.project2) suggestions.push('✓ Add stronger project examples');

  return {
    score: Math.min(100, score),
    suggestions: suggestions.slice(0, 4),
  };
}

function getResumeAnalyzerInsights(formData) {
  const suggestions = [];
  const summaryText = String(formData.summary || '');
  const experienceText = [formData.experience1, formData.experience2].join(' ');
  const projectText = [formData.project1, formData.project2].join(' ');

  if (!summaryText || summaryText.length < 80) {
    suggestions.push('• Strengthen the summary with a concise role-focused value proposition.');
  }

  if (!/(developed|built|optimized|led|designed|improved|created)/i.test(experienceText)) {
    suggestions.push('• Use stronger action verbs such as Developed, Built, Optimized, or Led.');
  }

  if (!/\d+%|\d+\+|\d+\s*users|\d+\s*ms|\d+\s*hours/i.test(experienceText + ' ' + projectText)) {
    suggestions.push('• Add measurable outcomes to highlight impact and business value.');
  }

  if (!formData.skills || String(formData.skills).trim().length < 10) {
    suggestions.push('• Expand the skill list with role-aligned technical keywords.');
  }

  if (!formData.certifications) {
    suggestions.push('• Add certifications or credential evidence to improve trust.');
  }

  return suggestions.slice(0, 4);
}

function renderInsights(formData) {
  const ats = getAtsInsights(formData);
  const analyzer = getResumeAnalyzerInsights(formData);

  if (atsScore) atsScore.textContent = `${ats.score}%`;
  if (atsSuggestions) {
    atsSuggestions.innerHTML = ats.suggestions.map((item) => `<p>${escapeHtml(item)}</p>`).join('');
  }
  if (resumeAnalyzer) {
    resumeAnalyzer.innerHTML = analyzer.map((item) => `<p>${escapeHtml(item)}</p>`).join('');
  }
}

function renderPreview() {
  const formData = getFormData();
  state.formData = formData;
  applyThemeFromState();
  renderInsights(formData);

  if (selectedTemplateLabel) {
    const label = state.template.charAt(0).toUpperCase() + state.template.slice(1);
    selectedTemplateLabel.textContent = label;
  }

  const avatarMarkup = state.profileImage
    ? `<img class="cv-avatar" src="${state.profileImage}" alt="Profile photo preview" />`
    : '';

  const orderedSections = state.sectionOrder
    .map((section) => getSectionMarkup(section, formData))
    .join('');

  const previewMarkup = `
    <div class="cv-template ${state.template}">
      <header class="cv-header">
        <div class="cv-top-row">
          <div>
            <h2>${escapeHtml(formData.fullName || 'Your Name')}</h2>
            <p>${escapeHtml(formData.title || 'Professional Title')}</p>
            <p>${escapeHtml(formData.email || 'you@example.com')} • ${escapeHtml(formData.phone || '+92 300 0000000')} • ${escapeHtml(formData.location || 'Location')}</p>
            <p>${escapeHtml(formData.website || 'yourportfolio.com')}</p>
          </div>
          ${avatarMarkup}
        </div>
      </header>

      <div class="cv-grid">
        ${orderedSections}
      </div>
    </div>
  `;

  cvPreview.className = `cv-template ${state.template}`;
  cvPreview.innerHTML = previewMarkup;
  saveData();
}

function downloadBlob(blob, fileName) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

function getDownloadFileName(format = 'pdf') {
  const profile = getFormData();
  const baseName = (profile.fullName || 'my-cv').replace(/\s+/g, '-').toLowerCase();
  const fileExtension = {
    pdf: 'pdf',
    html: 'html',
    png: 'png',
    json: 'json',
    docx: 'docx',
  }[format] || 'pdf';
  return `${baseName}.${fileExtension}`;
}

function exportHtmlFile() {
  const html = `<!DOCTYPE html><html><head><meta charset="UTF-8" /><title>${escapeHtml(getFormData().fullName || 'CV')}</title></head><body>${cvPreview.innerHTML}</body></html>`;
  downloadBlob(new Blob([html], { type: 'text/html;charset=utf-8' }), getDownloadFileName('html'));
}

function exportJsonFile() {
  const payload = {
    exportedAt: new Date().toISOString(),
    template: state.template,
    theme: state.theme,
    sectionOrder: state.sectionOrder,
    formData: getFormData(),
  };
  downloadBlob(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' }), getDownloadFileName('json'));
}

function exportDocxFile() {
  if (!window.docx || !window.docx.Document || !window.docx.Packer || !window.docx.Paragraph || !window.docx.TextRun) {
    alert('DOCX library is still loading. Please try again in a moment.');
    return;
  }

  const { Document, Packer, Paragraph, TextRun } = window.docx;
  const formData = getFormData();
  const doc = new Document({
    sections: [{
      children: [
        new Paragraph({ children: [new TextRun({ text: formData.fullName || 'Your Name', bold: true, size: 28 })] }),
        new Paragraph({ children: [new TextRun({ text: formData.title || 'Professional Title', size: 22 })] }),
        new Paragraph({ children: [new TextRun({ text: `${formData.email || ''} • ${formData.phone || ''} • ${formData.location || ''}` })] }),
        new Paragraph({ children: [new TextRun({ text: formData.website || '' })] }),
        new Paragraph({ children: [new TextRun({ text: 'Summary' })] }),
        new Paragraph({ children: [new TextRun({ text: formData.summary || '' })] }),
      ]
    }]
  });

  Packer.toBlob(doc).then((blob) => {
    downloadBlob(blob, getDownloadFileName('docx'));
  });
}

function exportPngFile() {
  if (!window.html2canvas) {
    alert('PNG export library is still loading. Please try again in a moment.');
    return;
  }

  window.html2canvas(cvPreview, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#ffffff'
  }).then((canvas) => {
    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = getDownloadFileName('png');
    link.click();
  });
}

function downloadCv() {
  const selectedFormat = exportFormatSelect ? exportFormatSelect.value : 'pdf';
  const fileName = getDownloadFileName(selectedFormat);

  if (exportStatus) {
    exportStatus.textContent = `Generating ${selectedFormat.toUpperCase()}...`;
  }
  downloadBtn.disabled = true;
  printBtn.disabled = true;

  if (selectedFormat === 'html') {
    exportHtmlFile();
    if (exportStatus) {
      exportStatus.textContent = 'Export complete';
    }
    downloadBtn.disabled = false;
    printBtn.disabled = false;
    return;
  }

  if (selectedFormat === 'json') {
    exportJsonFile();
    if (exportStatus) {
      exportStatus.textContent = 'Export complete';
    }
    downloadBtn.disabled = false;
    printBtn.disabled = false;
    return;
  }

  if (selectedFormat === 'png') {
    exportPngFile();
    if (exportStatus) {
      exportStatus.textContent = 'Export complete';
    }
    downloadBtn.disabled = false;
    printBtn.disabled = false;
    return;
  }

  if (selectedFormat === 'docx') {
    exportDocxFile();
    if (exportStatus) {
      exportStatus.textContent = 'Export complete';
    }
    downloadBtn.disabled = false;
    printBtn.disabled = false;
    return;
  }

  if (!window.html2canvas || !window.jspdf || !window.jspdf.jsPDF) {
    alert('PDF export library is still loading. Please try again in a moment.');
    downloadBtn.disabled = false;
    printBtn.disabled = false;
    if (exportStatus) {
      exportStatus.textContent = 'Ready to export';
    }
    return;
  }

  window.html2canvas(cvPreview, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#ffffff'
  }).then((canvas) => {
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 8;
    const usableWidth = pageWidth - (margin * 2);
    const usableHeight = pageHeight - (margin * 2);
    const ratio = canvas.width / usableWidth;
    const imageHeight = canvas.height / ratio;

    if (imageHeight <= usableHeight) {
      const imgData = canvas.toDataURL('image/png');
      pdf.addImage(imgData, 'PNG', margin, margin, usableWidth, imageHeight, undefined, 'FAST');
      pdf.save(fileName);
      if (exportStatus) {
        exportStatus.textContent = 'Export complete';
      }
      downloadBtn.disabled = false;
      printBtn.disabled = false;
      return;
    }

    const totalPages = Math.ceil(imageHeight / usableHeight);
    const sliceHeightPx = Math.floor((usableHeight * canvas.width) / usableWidth);

    for (let page = 0; page < totalPages; page += 1) {
      const sourceY = page * sliceHeightPx;
      const sourceHeight = Math.min(sliceHeightPx, canvas.height - sourceY);

      const sliceCanvas = document.createElement('canvas');
      sliceCanvas.width = canvas.width;
      sliceCanvas.height = sourceHeight;

      const ctx = sliceCanvas.getContext('2d');
      ctx.drawImage(canvas, 0, sourceY, canvas.width, sourceHeight, 0, 0, canvas.width, sourceHeight);

      const imgData = sliceCanvas.toDataURL('image/png');
      const sliceImageHeight = (sliceCanvas.height * usableWidth) / sliceCanvas.width;

      if (page > 0) {
        pdf.addPage();
      }

      pdf.addImage(imgData, 'PNG', margin, margin, usableWidth, sliceImageHeight, undefined, 'FAST');
    }

    pdf.save(fileName);
    if (exportStatus) {
      exportStatus.textContent = 'Export complete';
    }
    downloadBtn.disabled = false;
    printBtn.disabled = false;
  }).catch((error) => {
    console.error('PDF export failed:', error);
    if (exportStatus) {
      exportStatus.textContent = 'Export failed';
    }
    downloadBtn.disabled = false;
    printBtn.disabled = false;
    alert('PDF export failed. Please try again.');
  });
}

profileImageInput.addEventListener('change', (event) => {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    state.profileImage = reader.result;
    renderPreview();
  };
  reader.readAsDataURL(file);
});

if (themeColorInput) {
  themeColorInput.addEventListener('input', (event) => {
    state.theme.color = event.target.value;
    applyThemeFromState();
    renderPreview();
  });
}

if (themeFontInput) {
  themeFontInput.addEventListener('change', (event) => {
    state.theme.font = event.target.value;
    applyThemeFromState();
    renderPreview();
  });
}

if (themeFontSizeInput) {
  themeFontSizeInput.addEventListener('input', (event) => {
    state.theme.fontSize = Number(event.target.value);
    applyThemeFromState();
    renderPreview();
  });
}

if (themeSpacingInput) {
  themeSpacingInput.addEventListener('input', (event) => {
    state.theme.spacing = Number(event.target.value);
    applyThemeFromState();
    renderPreview();
  });
}

if (darkModeToggle) {
  darkModeToggle.addEventListener('click', () => {
    const isDark = !document.body.classList.contains('dark-mode');
    applyDarkMode(isDark);
    renderPreview();
  });
}

if (sectionOrderList) {
  let draggedSection = null;
  sectionOrderList.querySelectorAll('.section-order-item').forEach((item) => {
    item.addEventListener('dragstart', () => {
      draggedSection = item.dataset.section;
    });

    item.addEventListener('dragover', (event) => {
      event.preventDefault();
    });

    item.addEventListener('drop', () => {
      if (!draggedSection || draggedSection === item.dataset.section) return;
      const currentOrder = [...state.sectionOrder];
      const fromIndex = currentOrder.indexOf(draggedSection);
      const toIndex = currentOrder.indexOf(item.dataset.section);
      currentOrder.splice(fromIndex, 1);
      currentOrder.splice(toIndex, 0, draggedSection);
      state.sectionOrder = currentOrder;
      renderPreview();
    });
  });
}

cvForm.addEventListener('input', () => {
  renderPreview();
});

templateButtons.forEach((button) => {
  button.addEventListener('click', () => {
    templateButtons.forEach((btn) => btn.classList.remove('is-selected'));
    button.classList.add('is-selected');
    state.template = button.dataset.template;
    renderPreview();
  });
});

downloadBtn.addEventListener('click', downloadCv);
if (exportStatus) {
  exportStatus.addEventListener('click', downloadCv);
}
printBtn.addEventListener('click', () => window.print());
loadSampleBtn.addEventListener('click', loadSampleData);
resetBtn.addEventListener('click', resetForm);
saveCvBtn.addEventListener('click', saveCvSnapshot);
buildAndDownloadBtn.addEventListener('click', buildAndDownload);
loadSavedCvBtn.addEventListener('click', loadSelectedSavedCv);
deleteSavedCvBtn.addEventListener('click', deleteSelectedSavedCv);

window.addEventListener('load', () => {
  loadSavedData();
  refreshSavedCvList();
  applyDarkMode(localStorage.getItem('cv-builder-dark-mode') === '1');
  renderPreview();
  loader.classList.add('hidden');
});
