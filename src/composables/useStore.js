import { reactive, ref, computed, watch } from 'vue';
import {
  ROLES,
  ROLE_CONFIG,
  MASTER_ADMIN_EMAIL,
  DEFAULT_USERS,
  getUserAvatar,
  generateInitialsAvatar
} from '@/constants/roles.js';
import {
  DEFAULT_AGENTS,
  DEFAULT_TICKETS,
  DEFAULT_ACTIVITIES
} from '@/constants/initialData.js';
import { I18N } from '@/constants/i18n.js';

function loadStorage(key, fallback) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error(`Failed to save ${key} to localStorage`, e);
  }
}

// Persistent user list normalization
function getInitialUsers() {
  const stored = loadStorage('helpdesk_users', DEFAULT_USERS);
  const users = Array.isArray(stored) ? stored : JSON.parse(JSON.stringify(DEFAULT_USERS));

  // Ensure default users exist
  DEFAULT_USERS.forEach(defUser => {
    if (!users.some(u => u.id === defUser.id || (u.email && u.email.toLowerCase() === defUser.email.toLowerCase()))) {
      users.push(JSON.parse(JSON.stringify(defUser)));
    }
  });

  // Guarantee Master Admin exists and is protected
  let master = users.find(u => u.email.toLowerCase() === MASTER_ADMIN_EMAIL.toLowerCase());
  if (!master) {
    master = JSON.parse(JSON.stringify(DEFAULT_USERS[0]));
    users.unshift(master);
  } else {
    master.role = 'super_admin';
    master.isPrimaryAdmin = true;
    if (!master.password) master.password = 'Admin@12345';
  }

  // Backwards compatibility for passwords
  users.forEach(u => {
    if (!u.password) {
      if (u.email && u.email.toLowerCase() === MASTER_ADMIN_EMAIL.toLowerCase()) u.password = 'Admin@12345';
      else if (u.role === 'specialist') u.password = 'Specialist@123';
      else if (u.role === 'service_desk') u.password = 'Desk@123';
      else u.password = 'Employee@123';
    }
  });

  return users;
}

// Global Singleton State
const lang = ref(localStorage.getItem('helpdesk_lang') || 'en');
const theme = ref(localStorage.getItem('helpdesk_theme') || 'light');
const activeView = ref('dashboard');

const tickets = ref(loadStorage('helpdesk_tickets', DEFAULT_TICKETS));
const agents = ref(loadStorage('helpdesk_agents', DEFAULT_AGENTS));
const activities = ref(loadStorage('helpdesk_activities', DEFAULT_ACTIVITIES));
const users = ref(getInitialUsers());

// Auth State
const authState = localStorage.getItem('helpdesk_is_authenticated');
const savedUserId = localStorage.getItem('helpdesk_current_user_id');
const initialUser = (authState === 'true' && savedUserId)
  ? users.value.find(u => u.id === savedUserId) || null
  : null;

const currentUser = ref(initialUser);
const isAuthenticated = ref(!!initialUser);

// Modal and Drawer States
const currentTicket = ref(null);
const isDrawerOpen = ref(false);
const activeModal = ref(!initialUser ? 'auth' : null);
const authInitialTab = ref('login');
const modalPayload = ref({});

// Search and Filtering
const searchQuery = ref('');
const selectedCategory = ref('all');
const selectedStatus = ref('all');
const selectedPriority = ref('all');

// Diagnostics test state
const diagnosticState = reactive({
  net: { running: false, progress: 0, completed: false, result: null },
  hw: { running: false, progress: 0, completed: false, result: null },
  sw: { running: false, progress: 0, completed: false, result: null }
});

// Toasts
const toasts = ref([]);
let toastIdCounter = 0;

export function useStore() {
  // Sync HTML data-theme and lang class
  function applyTheme(t) {
    theme.value = t;
    localStorage.setItem('helpdesk_theme', t);
    document.documentElement.setAttribute('data-theme', t);
  }

  function applyLanguage(l) {
    lang.value = l;
    localStorage.setItem('helpdesk_lang', l);
    if (l === 'km') {
      document.body.classList.add('lang-km');
    } else {
      document.body.classList.remove('lang-km');
    }
  }

  // Initialize theme and lang attributes
  applyTheme(theme.value);
  applyLanguage(lang.value);

  // Auto-save watchers
  watch(tickets, (newVal) => saveStorage('helpdesk_tickets', newVal), { deep: true });
  watch(users, (newVal) => saveStorage('helpdesk_users', newVal), { deep: true });
  watch(activities, (newVal) => saveStorage('helpdesk_activities', newVal), { deep: true });
  watch(agents, (newVal) => saveStorage('helpdesk_agents', newVal), { deep: true });

  // Translation helper
  function t(key) {
    const dict = I18N[lang.value] || I18N.en;
    return dict[key] !== undefined ? dict[key] : (I18N.en[key] || key);
  }

  // Toast helper
  function showToast(message, type = 'info') {
    const id = ++toastIdCounter;
    toasts.value.push({ id, message, type });
    setTimeout(() => {
      toasts.value = toasts.value.filter(t => t.id !== id);
    }, 3500);
  }

  // Modals
  function openModal(name, payload = {}) {
    activeModal.value = name;
    modalPayload.value = payload;
  }

  function closeModal() {
    activeModal.value = null;
    modalPayload.value = {};
  }

  // Views
  function switchView(viewName) {
    activeView.value = viewName;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Drawer
  function openTicketDrawer(ticketId) {
    const found = tickets.value.find(t => t.id === ticketId);
    if (found) {
      currentTicket.value = JSON.parse(JSON.stringify(found));
      isDrawerOpen.value = true;
    }
  }

  function closeTicketDrawer() {
    isDrawerOpen.value = false;
    currentTicket.value = null;
  }

  // Ticket Operations
  function saveDrawerTicketChanges(updatedFields) {
    if (!currentTicket.value) return false;

    if (!currentUser.value) {
      showToast('Please sign in to update tickets!', 'error');
      openModal('auth', { tab: 'login' });
      return false;
    }

    const index = tickets.value.findIndex(t => t.id === currentTicket.value.id);
    if (index === -1) return false;

    const original = tickets.value[index];
    const role = currentUser.value.role;

    if (role === 'employee') {
      if ((original.category || '').toLowerCase() !== 'computer') {
        showToast('Employees can only edit the cause of Computer hardware issues!', 'error');
        return false;
      }
      original.description = updatedFields.description;
    } else {
      // Elevated roles can update status, priority, agent, description
      if (updatedFields.status) original.status = updatedFields.status;
      if (updatedFields.priority) original.priority = updatedFields.priority;
      if (updatedFields.assignedTo) original.assignedTo = updatedFields.assignedTo;
      if (updatedFields.description) original.description = updatedFields.description;
    }

    if (!original.history) original.history = [];
    original.history.unshift({
      user: `${currentUser.value.name} (${ROLE_CONFIG[role]?.label || role})`,
      action: updatedFields.actionNote || `Updated ticket details`,
      time: 'Just now'
    });

    activities.value.unshift({
      iconType: 'avatar',
      avatarUser: currentUser.value.name,
      title: currentUser.value.name,
      desc: `Updated ticket ${original.id} (${original.status})`,
      time: 'Just now'
    });

    currentTicket.value = JSON.parse(JSON.stringify(original));
    showToast(`Ticket ${original.id} updated successfully!`);
    return true;
  }

  function saveTicketSolution(ticketId, solutionText) {
    if (!currentUser.value) {
      showToast('Please sign in to record resolutions!', 'error');
      openModal('auth', { tab: 'login' });
      return false;
    }

    const role = currentUser.value.role;
    if (role === 'employee') {
      showToast('Employees cannot record official resolutions. Contact Service Desk or Specialist.', 'error');
      return false;
    }

    const ticket = tickets.value.find(t => t.id === ticketId);
    if (!ticket) return false;

    ticket.solution = solutionText;
    ticket.status = 'Resolved';

    if (!ticket.history) ticket.history = [];
    ticket.history.unshift({
      user: `${currentUser.value.name} (${ROLE_CONFIG[role]?.label || role})`,
      action: `Recorded solution: "${solutionText.substring(0, 45)}..."`,
      time: 'Just now'
    });

    activities.value.unshift({
      iconType: 'avatar',
      avatarUser: currentUser.value.name,
      title: currentUser.value.name,
      desc: `Resolved ticket ${ticket.id}`,
      time: 'Just now'
    });

    if (currentTicket.value && currentTicket.value.id === ticket.id) {
      currentTicket.value = JSON.parse(JSON.stringify(ticket));
    }

    showToast(lang.value === 'km' ? 'បានកត់ត្រាដំណោះស្រាយរួចរាល់!' : `Solution recorded and ticket ${ticket.id} marked Resolved!`);
    return true;
  }

  function createNewTicket(data) {
    const nextNumber = 1000 + tickets.value.length + Math.floor(Math.random() * 90) + 1;
    const newId = `#${nextNumber}`;

    const newTicket = {
      id: newId,
      title: data.title,
      customer: data.customer || (currentUser.value ? currentUser.value.name : 'Staff'),
      customerEmail: currentUser.value ? currentUser.value.email : 'support@company.com',
      category: data.category,
      priority: data.priority,
      assignedTo: data.assignedTo || 'Peter Parker',
      status: 'Open',
      description: data.description,
      solution: '',
      createdAt: 'Just now',
      history: [
        {
          user: currentUser.value ? currentUser.value.name : 'User',
          action: 'Created ticket',
          time: 'Just now'
        }
      ]
    };

    tickets.value.unshift(newTicket);
    activities.value.unshift({
      iconType: 'avatar',
      avatarUser: newTicket.customer,
      title: 'New Ticket',
      desc: `${newTicket.id}: ${newTicket.title.substring(0, 35)}...`,
      time: 'Just now'
    });

    showToast(lang.value === 'km' ? `បានបង្កើត Ticket ${newId} ជោគជ័យ!` : `Ticket ${newId} created successfully!`);
    return newTicket;
  }

  function submitContactServiceDesk(data) {
    if (!currentUser.value) {
      showToast('Please sign in before contacting Service Desk!', 'error');
      openModal('auth', { tab: 'login' });
      return false;
    }

    const nextNumber = 1000 + tickets.value.length + Math.floor(Math.random() * 90) + 1;
    const newId = `#${nextNumber}`;

    const newTicket = {
      id: newId,
      title: data.subject,
      customer: currentUser.value.name,
      customerEmail: currentUser.value.email,
      category: data.category || 'Computer',
      priority: data.priority || 'Medium',
      assignedTo: 'Peter Parker', // First responder
      status: 'Open',
      description: data.message,
      solution: '',
      createdAt: 'Just now',
      history: [
        { user: `${currentUser.value.name} (Employee)`, action: 'Dispatched direct hotline request to Service Desk', time: 'Just now' },
        { user: 'System', action: 'Auto-routed to Peter Parker (Service Desk Dispatch)', time: 'Just now' }
      ]
    };

    tickets.value.unshift(newTicket);
    activities.value.unshift({
      iconType: 'avatar',
      avatarUser: currentUser.value.name,
      title: 'Service Desk Request',
      desc: `${newTicket.id}: ${data.subject.substring(0, 32)}...`,
      time: 'Just now'
    });

    showToast(lang.value === 'km' ? `សំណើរបស់អ្នកត្រូវបានបញ្ជូនទៅ Service Desk (Ticket ${newId})!` : `Request dispatched to Service Desk (${newId})! Technicians notified.`);
    return true;
  }

  // Auth Operations
  function login(email, password, remember = false) {
    const cleanEmail = email.trim().toLowerCase();
    const target = users.value.find(u => {
      const uEmail = u.email.toLowerCase();
      if (uEmail === MASTER_ADMIN_EMAIL.toLowerCase()) {
        return cleanEmail === uEmail || cleanEmail === 'chaengrathana14@gmail.com';
      }
      return uEmail === cleanEmail;
    });

    if (!target || target.password !== password) {
      return { success: false, message: 'Invalid work email or password.' };
    }

    currentUser.value = target;
    isAuthenticated.value = true;
    localStorage.setItem('helpdesk_current_user_id', target.id);
    localStorage.setItem('helpdesk_is_authenticated', 'true');
    if (remember) {
      localStorage.setItem('helpdesk_remember_me', 'true');
    } else {
      localStorage.removeItem('helpdesk_remember_me');
    }

    closeModal();
    const roleCfg = ROLE_CONFIG[target.role] || ROLE_CONFIG.employee;
    showToast(
      lang.value === 'km'
        ? `សូមស្វាគមន៍មកកាន់ប្រព័ន្ធ! ចូលប្រើជា ${target.name} (${roleCfg.label})`
        : `👋 Welcome back, ${target.name} (${roleCfg.icon} ${roleCfg.label})!`
    );

    return { success: true, user: target };
  }

  function registerEmployee(data) {
    const cleanEmail = data.email.trim().toLowerCase();
    if (users.value.some(u => u.email.toLowerCase() === cleanEmail)) {
      return { success: false, message: 'An account with this email address already exists. Please sign in instead.' };
    }

    const newUser = {
      id: 'usr_' + Date.now(),
      name: data.name.trim(),
      email: cleanEmail,
      password: data.password,
      role: 'employee', // Always default to Employee for self-registration
      department: data.department || 'Operations & Staff',
      isPrimaryAdmin: false,
      createdAt: 'Just now'
    };

    users.value.push(newUser);
    currentUser.value = newUser;
    isAuthenticated.value = true;
    localStorage.setItem('helpdesk_current_user_id', newUser.id);
    localStorage.setItem('helpdesk_is_authenticated', 'true');

    activities.value.unshift({
      iconType: 'avatar',
      avatarUser: newUser.name,
      title: 'New Employee Registered',
      desc: `${newUser.name} self-registered as Employee (${newUser.department})`,
      time: 'Just now'
    });

    closeModal();
    showToast(
      lang.value === 'km'
        ? `🎉 សូមស្វាគមន៍ ${newUser.name}! គណនីបុគ្គលិករបស់អ្នកត្រូវបានបង្កើតដោយជោគជ័យ។`
        : `🎉 Welcome to HelpDesk, ${newUser.name}! Your employee account has been created.`
    );

    return { success: true, user: newUser };
  }

  function logout() {
    currentUser.value = null;
    isAuthenticated.value = false;
    localStorage.setItem('helpdesk_is_authenticated', 'false');
    localStorage.removeItem('helpdesk_current_user_id');

    closeTicketDrawer();
    closeModal();
    openModal('auth', { tab: 'login' });

    showToast(lang.value === 'km' ? 'អ្នកបានចាកចេញដោយជោគជ័យ' : 'You have logged out successfully.');
  }

  function changePassword(currentPwd, newPwd) {
    if (!currentUser.value) return false;
    if (currentUser.value.password && currentUser.value.password !== currentPwd) {
      showToast('Current password does not match.', 'error');
      return false;
    }
    currentUser.value.password = newPwd;
    const idx = users.value.findIndex(u => u.id === currentUser.value.id);
    if (idx !== -1) users.value[idx].password = newPwd;
    showToast('Password updated successfully! Keep your new password safe.');
    closeModal();
    return true;
  }

  function adminResetPassword(userId, newPwd) {
    if (!currentUser.value || currentUser.value.role !== 'super_admin') {
      showToast('Only Super Admin can reset user passwords!', 'error');
      return false;
    }
    const target = users.value.find(u => u.id === userId);
    if (!target) return false;
    target.password = newPwd;
    showToast(`Temporary password set for ${target.name}: ${newPwd}`);
    closeModal();
    return true;
  }

  function promoteUser(userId, newRole, reason = '') {
    if (!currentUser.value || currentUser.value.role !== 'super_admin') {
      showToast('Only Super Admin can promote users!', 'error');
      return false;
    }

    const target = users.value.find(u => u.id === userId);
    if (!target) return false;

    if (target.email.toLowerCase() === MASTER_ADMIN_EMAIL.toLowerCase()) {
      showToast('The Primary Super Admin account is permanently protected.', 'error');
      closeModal();
      return false;
    }

    target.role = newRole;
    if (currentUser.value.id === target.id) {
      currentUser.value = target;
    }

    const newCfg = ROLE_CONFIG[newRole] || ROLE_CONFIG.employee;
    const note = reason ? ` (Note: ${reason})` : '';

    activities.value.unshift({
      iconType: 'avatar',
      avatarUser: currentUser.value.name,
      title: 'Position Promotion',
      desc: `${currentUser.value.name} promoted ${target.name} to ${newCfg.label}${note}`,
      time: 'Just now'
    });

    closeModal();
    showToast(`🎉 ${target.name} has been promoted to ${newCfg.icon} ${newCfg.label}!`);
    return true;
  }

  function deleteUser(userId) {
    if (!currentUser.value || currentUser.value.role !== 'super_admin') {
      showToast('Only Super Admin can delete users!', 'error');
      return false;
    }

    const target = users.value.find(u => u.id === userId);
    if (!target) return false;

    if (target.email.toLowerCase() === MASTER_ADMIN_EMAIL.toLowerCase()) {
      showToast('The Primary Super Admin account is permanently protected.', 'error');
      return false;
    }

    if (confirm(`Are you sure you want to delete user ${target.name} (${target.email})?`)) {
      users.value = users.value.filter(u => u.id !== userId);
      showToast(`User ${target.name} removed.`);
      return true;
    }
    return false;
  }

  function adminCreateUser(data) {
    if (users.value.some(u => u.email.toLowerCase() === data.email.toLowerCase())) {
      showToast(`User with email "${data.email}" already exists!`, 'error');
      return false;
    }

    const newUser = {
      id: 'usr_' + Date.now(),
      name: data.name.trim(),
      email: data.email.trim().toLowerCase(),
      password: data.password || 'Welcome@2026',
      role: data.role || 'employee',
      department: data.department || 'Operations & Staff',
      isPrimaryAdmin: false,
      createdAt: 'Just now'
    };

    users.value.push(newUser);
    activities.value.unshift({
      iconType: 'avatar',
      avatarUser: currentUser.value ? currentUser.value.name : 'Admin',
      title: 'New User Registered',
      desc: `${currentUser.value ? currentUser.value.name : 'Admin'} registered user ${newUser.name} (${ROLE_CONFIG[newUser.role]?.label || newUser.role})`,
      time: 'Just now'
    });

    closeModal();
    showToast(`User "${newUser.name}" created successfully! Initial password: ${newUser.password}`);
    return true;
  }

  function resetAllData() {
    tickets.value = JSON.parse(JSON.stringify(DEFAULT_TICKETS));
    agents.value = JSON.parse(JSON.stringify(DEFAULT_AGENTS));
    activities.value = JSON.parse(JSON.stringify(DEFAULT_ACTIVITIES));
    users.value = JSON.parse(JSON.stringify(DEFAULT_USERS));
    showToast('Reset data to system defaults.');
    closeModal();
  }

  // Filtered tickets computed property
  const filteredTickets = computed(() => {
    let list = tickets.value;

    if (selectedCategory.value !== 'all') {
      list = list.filter(t => t.category.toLowerCase() === selectedCategory.value.toLowerCase());
    }

    if (selectedStatus.value !== 'all') {
      list = list.filter(t => t.status.toLowerCase() === selectedStatus.value.toLowerCase());
    }

    if (selectedPriority.value !== 'all') {
      list = list.filter(t => t.priority.toLowerCase() === selectedPriority.value.toLowerCase());
    }

    if (searchQuery.value.trim()) {
      const q = searchQuery.value.trim().toLowerCase();
      list = list.filter(t =>
        t.id.toLowerCase().includes(q) ||
        t.title.toLowerCase().includes(q) ||
        t.customer.toLowerCase().includes(q) ||
        t.assignedTo.toLowerCase().includes(q)
      );
    }

    return list;
  });

  return {
    lang,
    theme,
    activeView,
    tickets,
    agents,
    activities,
    users,
    currentUser,
    isAuthenticated,
    currentTicket,
    isDrawerOpen,
    activeModal,
    authInitialTab,
    modalPayload,
    searchQuery,
    selectedCategory,
    selectedStatus,
    selectedPriority,
    diagnosticState,
    toasts,
    filteredTickets,
    applyTheme,
    applyLanguage,
    t,
    showToast,
    openModal,
    closeModal,
    switchView,
    openTicketDrawer,
    closeTicketDrawer,
    saveDrawerTicketChanges,
    saveTicketSolution,
    createNewTicket,
    submitContactServiceDesk,
    login,
    registerEmployee,
    logout,
    changePassword,
    adminResetPassword,
    promoteUser,
    deleteUser,
    adminCreateUser,
    resetAllData
  };
}
