// script.js — populates stats and table, handles sidebar toggle and simple search

document.addEventListener('DOMContentLoaded',()=>{
  // sample stats data
  const stats = [
    {label:'Total Donations', value:'1,248'},
    {label:'Pending Requests', value:'42'},
    {label:'Volunteers', value:'128'},
    {label:'This Month', value:'230'}
  ];

  const activities = [
    {type:'Donation', source:'John Doe', item:'Food Pack (5)', status:'Completed', date:'2025-11-18'},
    {type:'Request', source:'Maria Santos', item:'Medical Assistance', status:'Pending', date:'2025-11-17'},
    {type:'Donation', source:'Acme Corp', item:'Blankets (200)', status:'Completed', date:'2025-11-12'},
    {type:'Request', source:'Brgy. 4 Office', item:'Shelter Materials', status:'Flagged', date:'2025-11-11'}
  ];

  const statsGrid = document.getElementById('statsGrid');
  stats.forEach(s=>{
    const card = document.createElement('div');
    card.className='card';
    card.innerHTML = `<div class="label">${s.label}</div><div class="value">${s.value}</div>`;
    statsGrid.appendChild(card);
  });

  const tbody = document.querySelector('#activityTable tbody');
  function renderActivities(list){
    tbody.innerHTML='';
    list.forEach(a=>{
      const tr = document.createElement('tr');
      const statusClass = a.status.toLowerCase().includes('complete')? 'status-complete' : a.status.toLowerCase().includes('pending')? 'status-pending':'status-flagged';
      tr.innerHTML = `
        <td>${a.type}</td>
        <td>${a.source}</td>
        <td>${a.item}</td>
        <td><span class="status-pill ${statusClass}">${a.status}</span></td>
        <td>${a.date}</td>
      `;
      tbody.appendChild(tr);
    });
  }
  renderActivities(activities);

  // sidebar toggle
  const toggleBtn = document.getElementById('toggleBtn');
  toggleBtn.addEventListener('click', ()=>{
    document.body.classList.toggle('sidebar-collapsed');
  });

  // simple search
  const searchInput = document.getElementById('searchInput');
  searchInput.addEventListener('input', (e)=>{
    const q = e.target.value.toLowerCase().trim();
    if(!q){ renderActivities(activities); return; }
    const filtered = activities.filter(a=>{
      return a.source.toLowerCase().includes(q) || a.item.toLowerCase().includes(q) || a.type.toLowerCase().includes(q);
    });
    renderActivities(filtered);
  });

  // logout button
  const logoutBtn = document.getElementById('logoutBtn');
  logoutBtn.addEventListener('click', (e)=>{
    e.preventDefault();
    if(confirm('Logout from admin?')){
      // in a full app we'd call the server. For now we'll redirect to a placeholder.
      window.location.href = '#logged-out';
    }
  });

  // year
  document.getElementById('year').textContent = new Date().getFullYear();

  // quick action stubs
  document.getElementById('addDonation').addEventListener('click', ()=>alert('Open add donation modal (not implemented)'));
  document.getElementById('manageAssistance').addEventListener('click', ()=>alert('Go to assistance management (not implemented)'));
  document.getElementById('viewReports').addEventListener('click', ()=>alert('Open reports (not implemented)'));

  /* ---------------- User management (mocked client-side) ---------------- */
  const users = [
    {id:1,name:'Alice Navarro',email:'alice@example.com',role:'Admin',status:'Active'},
    {id:2,name:'Ben Cruz',email:'ben.cruz@example.com',role:'Coordinator',status:'Active'},
    {id:3,name:'Carla Reyes',email:'carla.r@example.com',role:'Volunteer',status:'Inactive'},
    {id:4,name:'Daniel Lee',email:'daniel.lee@example.com',role:'Volunteer',status:'Active'}
  ];

  const usersTbody = document.querySelector('#usersTable tbody');
  function renderUsers(list){
    usersTbody.innerHTML = '';
    list.forEach(u=>{
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${u.id}</td>
        <td>${u.name}</td>
        <td>${u.email}</td>
        <td>${u.role}</td>
        <td>${u.status}</td>
        <td class="users-actions">
          <button class="btn" data-action="view" data-id="${u.id}">View</button>
          <button class="btn" data-action="edit" data-id="${u.id}">Edit</button>
          <button class="btn" data-action="toggle" data-id="${u.id}">${u.status==='Active'?'Deactivate':'Activate'}</button>
        </td>
      `;
      usersTbody.appendChild(tr);
    });
  }
  renderUsers(users);

  // users table event delegation
  document.querySelector('#usersTable').addEventListener('click',(e)=>{
    const btn = e.target.closest('button');
    if(!btn) return;
    const action = btn.dataset.action;
    const id = Number(btn.dataset.id);
    if(action==='view') openViewUser(id);
    if(action==='edit') openEditUser(id);
    if(action==='toggle') toggleUserStatus(id);
  });

  // search users
  document.getElementById('userSearch').addEventListener('input',(e)=>{
    const q = e.target.value.toLowerCase().trim();
    if(!q){ renderUsers(users); return; }
    const filtered = users.filter(u=> u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q));
    renderUsers(filtered);
  });

  // modal helpers
  function showModal(id){
    const m = document.getElementById(id);
    if(!m) return; m.setAttribute('aria-hidden','false'); m.classList.add('show');
  }
  function hideModal(id){
    const m = document.getElementById(id);
    if(!m) return; m.setAttribute('aria-hidden','true'); m.classList.remove('show');
  }

  // view user
  function openViewUser(id){
    const u = users.find(x=>x.id===id); if(!u) return;
    const body = document.getElementById('viewUserBody');
    body.innerHTML = `
      <p><strong>ID:</strong> ${u.id}</p>
      <p><strong>Name:</strong> ${u.name}</p>
      <p><strong>Email:</strong> ${u.email}</p>
      <p><strong>Role:</strong> ${u.role}</p>
      <p><strong>Status:</strong> ${u.status}</p>
    `;
    showModal('viewUserModal');
  }

  document.getElementById('closeViewModal').addEventListener('click', ()=>hideModal('viewUserModal'));
  document.getElementById('closeViewBtn').addEventListener('click', ()=>hideModal('viewUserModal'));

  // edit user
  function openEditUser(id){
    const u = users.find(x=>x.id===id); if(!u) return;
    document.getElementById('editUserId').value = u.id;
    document.getElementById('editName').value = u.name;
    document.getElementById('editEmail').value = u.email;
    document.getElementById('editRole').value = u.role;
    showModal('editUserModal');
  }

  document.getElementById('closeEditModal').addEventListener('click', ()=>hideModal('editUserModal'));
  document.getElementById('cancelEdit').addEventListener('click', ()=>hideModal('editUserModal'));

  document.getElementById('editUserForm').addEventListener('submit',(e)=>{
    e.preventDefault();
    const id = Number(document.getElementById('editUserId').value);
    const name = document.getElementById('editName').value.trim();
    const email = document.getElementById('editEmail').value.trim();
    const role = document.getElementById('editRole').value;
    const idx = users.findIndex(x=>x.id===id);
    if(idx>-1){
      users[idx].name = name;
      users[idx].email = email;
      users[idx].role = role;
      renderUsers(users);
      hideModal('editUserModal');
      alert('User updated (mock). In production, save changes to server.');
    }
  });

  // deactivate / activate
  function toggleUserStatus(id){
    const u = users.find(x=>x.id===id); if(!u) return;
    const action = u.status==='Active' ? 'deactivate' : 'activate';
    if(!confirm(`Confirm to ${action} user ${u.name}?`)) return;
    u.status = u.status==='Active' ? 'Inactive' : 'Active';
    renderUsers(users);
  }

  // end of DOMContentLoaded
});