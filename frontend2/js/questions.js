let _examsCache = [];

async function populateExamDropdowns() {
  try {
    _examsCache = await api('GET', '/exam');
    const opts = '<option value="">-- Select Exam --</option>' +
      _examsCache.map(e =>
        `<option value="${e._id}">${e.subjectId ? e.subjectId.subjectName : 'Exam'} — ${e.examDate ? new Date(e.examDate).toLocaleDateString() : ''}</option>`
      ).join('');

    ['q-exam-filter', 'q-exam-select', 'r-exam-filter', 'r-exam'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = opts;
    });
  } catch (e) {}
}

async function loadQuestions() {
  const examId = document.getElementById('q-exam-filter').value;
  if (!examId) return;

  const tbody = document.getElementById('questions-table');
  tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;padding:24px"><span class="loader"></span> Loading...</td></tr>`;
  try {
    const data = await api('GET', '/question/' + examId);
    if (!data.length) {
      tbody.innerHTML = `<tr><td colspan="4"><div class="empty-state"><div class="big">❓</div>No questions for this exam</div></td></tr>`;
      return;
    }
    tbody.innerHTML = data.map((q, i) => `
      <tr>
        <td class="mono">${i + 1}</td>
        <td>${q.questionText}</td>
        <td><span class="badge badge-orange">${q.maxMarks || '?'}</span></td>
        <td><button class="btn btn-danger btn-sm" onclick="deleteQuestion('${q._id}')">🗑 Delete</button></td>
      </tr>
    `).join('');
  } catch (e) {}
}

async function addQuestion() {
  const examId       = document.getElementById('q-exam-select').value;
  const questionText = document.getElementById('q-text').value.trim();
  if (!examId || !questionText) { toast('Exam and question text are required', 'error'); return; }

  const body = {
    examId, questionText,
    maxMarks: +document.getElementById('q-marks').value || undefined
  };
  try {
    await api('POST', '/question/add', body);
    toast('Question added!', 'success');
    document.getElementById('q-text').value  = '';
    document.getElementById('q-marks').value = '';
  } catch (e) {}
}

async function deleteQuestion(id) {
  if (!confirm('Delete this question?')) return;
  try {
    await api('DELETE', '/question/' + id);
    toast('Question deleted', 'success');
    loadQuestions();
  } catch (e) {}
}
