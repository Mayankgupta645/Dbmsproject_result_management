async function loadSubjects() {
  const tbody = document.getElementById('subjects-table');
  tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;padding:24px"><span class="loader"></span> Loading...</td></tr>`;
  try {
    const data = await api('GET', '/subject');
    if (!data.length) {
      tbody.innerHTML = `<tr><td colspan="4"><div class="empty-state"><div class="big">📚</div>No subjects found</div></td></tr>`;
      return;
    }
    tbody.innerHTML = data.map(s => `
      <tr>
        <td><strong>${s.subjectName}</strong></td>
        <td><span class="badge badge-orange">${s.credits || '?'} credits</span></td>
        <td>${s.facultyId ? s.facultyId.name : '—'}</td>
        <td class="mono">${s.facultyId ? s.facultyId.email : '—'}</td>
      </tr>
    `).join('');
  } catch (e) {}
}

async function populateFacultyDropdown() {
  try {
    const data = await api('GET', '/faculty');
    const sel = document.getElementById('sub-faculty');
    sel.innerHTML = '<option value="">-- Select Faculty --</option>' +
      data.map(f => `<option value="${f._id}">${f.name}</option>`).join('');
  } catch (e) {}
}

async function addSubject() {
  const subjectName = document.getElementById('sub-name').value.trim();
  if (!subjectName) { toast('Subject name is required', 'error'); return; }

  const body = {
    subjectName,
    credits:   +document.getElementById('sub-credits').value || undefined,
    facultyId:  document.getElementById('sub-faculty').value || undefined
  };
  try {
    await api('POST', '/subject/add', body);
    toast('Subject added!', 'success');
    ['sub-name','sub-credits'].forEach(id => document.getElementById(id).value = '');
    document.getElementById('sub-faculty').value = '';
    switchTab('subjects', 'list', document.querySelector('#page-subjects .tab'));
    loadSubjects();
  } catch (e) {}
}
