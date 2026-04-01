async function loadFaculty() {
  const tbody = document.getElementById('faculty-table');
  tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;padding:24px"><span class="loader"></span> Loading...</td></tr>`;
  try {
    const data = await api('GET', '/faculty');
    if (!data.length) {
      tbody.innerHTML = `<tr><td colspan="4"><div class="empty-state"><div class="big">👨‍🏫</div>No faculty found</div></td></tr>`;
      return;
    }
    tbody.innerHTML = data.map(f => `
      <tr>
        <td><strong>${f.name}</strong></td>
        <td class="mono">${f.email}</td>
        <td>${f.department || '—'}</td>
        <td>${f.phone || '—'}</td>
      </tr>
    `).join('');
  } catch (e) {}
}

async function addFaculty() {
  const name  = document.getElementById('f-name').value.trim();
  const email = document.getElementById('f-email').value.trim();
  if (!name || !email) { toast('Name and Email are required', 'error'); return; }

  const body = {
    name, email,
    department: document.getElementById('f-dept').value,
    phone:      document.getElementById('f-phone').value
  };
  try {
    await api('POST', '/faculty/add', body);
    toast('Faculty added!', 'success');
    ['f-name','f-email','f-dept','f-phone'].forEach(id => document.getElementById(id).value = '');
    switchTab('faculty', 'list', document.querySelector('#page-faculty .tab'));
    loadFaculty();
  } catch (e) {}
}
