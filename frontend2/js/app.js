const PAGE_TITLES = {
  dashboard: 'Dashboard',
  students:  'Students',
  faculty:   'Faculty',
  subjects:  'Subjects',
  exams:     'Exams',
  questions: 'Questions',
  results:   'Results'
};

const PAGE_LOADERS = {
  dashboard: loadDashboard,
  students:  loadStudents,
  faculty:   loadFaculty,
  subjects:  loadSubjects,
  exams:     loadExams,
  questions: () => populateExamDropdowns(),
  results:   () => { populateStudentDropdowns(); populateExamDropdowns(); }
};

function navigate(page, el) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  if (el) el.classList.add('active');
  document.getElementById('topbar-title').textContent = PAGE_TITLES[page] || page;
  if (PAGE_LOADERS[page]) PAGE_LOADERS[page]();
}

function switchTab(section, tab, el) {
  document.querySelectorAll(`#page-${section} .tab-content`).forEach(t => t.classList.remove('active'));
  document.querySelectorAll(`#page-${section} .tab`).forEach(t => t.classList.remove('active'));
  document.getElementById(`${section}-tab-${tab}`).classList.add('active');
  if (el) el.classList.add('active');
  // Populate dropdowns on demand
  if (section === 'subjects' && tab === 'add') populateFacultyDropdown();
  if (section === 'exams'    && tab === 'add') populateSubjectDropdown();
  if (section === 'questions') populateExamDropdowns();
  if (section === 'results')   { populateStudentDropdowns(); populateExamDropdowns(); }
}

// Boot
loadDashboard();
