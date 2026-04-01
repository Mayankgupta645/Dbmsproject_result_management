async function loadDashboard() {
  try {
    const [students, faculty, subjects, exams] = await Promise.all([
      api('GET', '/student'),
      api('GET', '/faculty'),
      api('GET', '/subject'),
      api('GET', '/exam')
    ]);

    document.getElementById('stat-students').textContent = students.length;
    document.getElementById('stat-faculty').textContent  = faculty.length;
    document.getElementById('stat-subjects').textContent = subjects.length;
    document.getElementById('stat-exams').textContent    = exams.length;

    const tbody = document.getElementById('dashboard-students-table');
    if (!students.length) {
      tbody.innerHTML = `<tr><td colspan="4"><div class="empty-state"><div class="big">🎓</div>No students yet</div></td></tr>`;
      return;
    }
    tbody.innerHTML = students.slice(0, 5).map(s => `
      <tr>
        <td><strong>${s.name}</strong></td>
        <td class="mono">${s.email}</td>
        <td>${s.department || '—'}</td>
        <td><span class="badge badge-blue">Sem ${s.semester || '?'}</span></td>
      </tr>
    `).join('');
  } catch (e) { /* errors handled by api() */ }
}
