async function populateStudentDropdowns() {
  try {
    const data = await api('GET', '/student');
    const opts = '<option value="">-- Select Student --</option>' +
      data.map(s => `<option value="${s._id}">${s.name}</option>`).join('');

    ['r-student-filter', 'r-student'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = opts;
    });
  } catch (e) {}
}

async function loadResultsByStudent() {
  const id = document.getElementById('r-student-filter').value;
  if (!id) { toast('Select a student', 'error'); return; }

  const tbody = document.getElementById('results-table');
  tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;padding:24px"><span class="loader"></span> Loading...</td></tr>`;
  try {
    const data = await api('GET', '/result/student/' + id);
    renderResults(data, 'exam');
  } catch (e) {}
}

async function loadResultsByExam() {
  const id = document.getElementById('r-exam-filter').value;
  if (!id) { toast('Select an exam', 'error'); return; }

  const tbody = document.getElementById('results-table');
  tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;padding:24px"><span class="loader"></span> Loading...</td></tr>`;
  try {
    const data = await api('GET', '/result/exam/' + id);
    renderResults(data, 'student');
  } catch (e) {}
}

function gradeClass(g) {
  if (!g) return '';
  if (['O', 'A+'].includes(g))  return 'badge-green';
  if (['A', 'B+'].includes(g))  return 'badge-blue';
  if (['B', 'C'].includes(g))   return 'badge-orange';
  return 'badge-red';
}

function renderResults(data, populatedField) {
  const tbody = document.getElementById('results-table');
  if (!data.length) {
    tbody.innerHTML = `<tr><td colspan="4"><div class="empty-state"><div class="big">📊</div>No results found</div></td></tr>`;
    return;
  }
  tbody.innerHTML = data.map(r => {
    const label = populatedField === 'exam'
      ? (r.examId ? (r.examId.subjectId?.subjectName || 'Exam') : '—')
      : (r.studentId ? r.studentId.name : '—');
    return `
      <tr>
        <td><strong>${label}</strong></td>
        <td><strong>${r.marksObtained ?? '—'}</strong></td>
        <td>${r.grade  ? `<span class="badge ${gradeClass(r.grade)}">${r.grade}</span>`  : '—'}</td>
        <td>${r.status ? `<span class="badge ${r.status === 'Pass' ? 'badge-green' : 'badge-red'}">${r.status}</span>` : '—'}</td>
      </tr>
    `;
  }).join('');
}

async function addResult() {
  const studentId = document.getElementById('r-student').value;
  const examId    = document.getElementById('r-exam').value;
  if (!studentId || !examId) { toast('Student and Exam are required', 'error'); return; }

  const body = {
    studentId, examId,
    marksObtained: +document.getElementById('r-marks').value  || undefined,
    grade:          document.getElementById('r-grade').value  || undefined,
    status:         document.getElementById('r-status').value || undefined
  };
  try {
    await api('POST', '/result/add', body);
    toast('Result recorded!', 'success');
    ['r-marks', 'r-grade', 'r-status'].forEach(id => document.getElementById(id).value = '');
  } catch (e) {}
}
