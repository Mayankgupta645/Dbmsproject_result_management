async function loadExams() {
  const tbody = document.getElementById('exams-table');
  tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;padding:24px"><span class="loader"></span> Loading...</td></tr>`;
  try {
    const data = await api('GET', '/exam');
    if (!data.length) {
      tbody.innerHTML = `<tr><td colspan="4"><div class="empty-state"><div class="big">📝</div>No exams found</div></td></tr>`;
      return;
    }
    tbody.innerHTML = data.map(e => `
      <tr>
        <td><strong>${e.subjectId ? e.subjectId.subjectName : '—'}</strong></td>
        <td class="mono">${e.examDate ? new Date(e.examDate).toLocaleDateString() : '—'}</td>
        <td><span class="badge badge-green">${e.totalMarks || '?'}</span></td>
        <td>${e.duration || '?'} min</td>
      </tr>
    `).join('');
  } catch (e) {}
}

async function populateSubjectDropdown() {
  try {
    const data = await api('GET', '/subject');
    const sel = document.getElementById('exam-subject');
    sel.innerHTML = '<option value="">-- Select Subject --</option>' +
      data.map(s => `<option value="${s._id}">${s.subjectName}</option>`).join('');
  } catch (e) {}
}

async function addExam() {
  const subjectId = document.getElementById('exam-subject').value;
  if (!subjectId) { toast('Please select a subject', 'error'); return; }

  const body = {
    subjectId,
    examDate:   document.getElementById('exam-date').value,
    totalMarks: +document.getElementById('exam-marks').value    || undefined,
    duration:   +document.getElementById('exam-duration').value || undefined
  };
  try {
    await api('POST', '/exam/create', body);
    toast('Exam created!', 'success');
    ['exam-date','exam-marks','exam-duration'].forEach(id => document.getElementById(id).value = '');
    document.getElementById('exam-subject').value = '';
    switchTab('exams', 'list', document.querySelector('#page-exams .tab'));
    loadExams();
  } catch (e) {}
}
