async function loadStudents() {
  const tbody = document.getElementById('students-table');
  tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:24px"><span class="loader"></span> Loading...</td></tr>`;
  try {
    const data = await api('GET', '/student');
    if (!data.length) {
      tbody.innerHTML = `<tr><td colspan="7"><div class="empty-state"><div class="big">🎓</div>No students found</div></td></tr>`;
      return;
    }
    tbody.innerHTML = data.map(s => `
      <tr>
        <td><strong>${s.name}</strong></td>
        <td class="mono">${s.email}</td>
        <td>${s.phone || '—'}</td>
        <td>${s.department || '—'}</td>
        <td><span class="badge badge-blue">Sem ${s.semester || '?'}</span></td>
        <td class="mono">${s.dob ? new Date(s.dob).toLocaleDateString() : '—'}</td>
        <td>
          <button class="btn btn-danger btn-sm" onclick="deleteStudent('${s._id}')">🗑 Delete</button>
        </td>
      </tr>
    `).join('');
  } catch (e) {}
}

async function addStudent() {
  const name  = document.getElementById('s-name').value.trim();
  const email = document.getElementById('s-email').value.trim();
  if (!name || !email) { toast('Name and Email are required', 'error'); return; }

  const body = {
    name, email,
    phone:      document.getElementById('s-phone').value,
    dob:        document.getElementById('s-dob').value,
    department: document.getElementById('s-dept').value,
    semester:   +document.getElementById('s-sem').value || undefined
  };
  try {
    await api('POST', '/student/add', body);
    toast('Student added successfully!', 'success');
    ['s-name','s-email','s-phone','s-dob','s-dept','s-sem'].forEach(id => document.getElementById(id).value = '');
    switchTab('students', 'list', document.querySelector('#page-students .tab'));
    loadStudents();
  } catch (e) {}
}

async function deleteStudent(id) {
  if (!confirm('Delete this student?')) return;
  try {
    await api('DELETE', '/student/' + id);
    toast('Student deleted', 'success');
    loadStudents();
  } catch (e) {}
}
