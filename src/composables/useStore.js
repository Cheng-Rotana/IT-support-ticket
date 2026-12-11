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
import {
  hashPassword,
  verifyPassword,
  isPasswordHashed,
  sanitizeInput,
  getLockoutStatus,
  recordFailedLogin,
  clearFailedLogins,
  signSession,
  verifySessionSignature,
  isSessionExpired
} from '@/utils/security.js';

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

  // Backwards compatibility & automatic SHA-256 salted password migration
  users.forEach(u => {
    if (!u.password) {
      if (u.email && u.email.toLowerCase() === MASTER_ADMIN_EMAIL.toLowerCase()) u.password = 'Admin@12345';
      else if (u.role === 'specialist') u.password = 'Specialist@123';
      else if (u.role === 'service_desk') u.password = 'Desk@123';
      else u.password = 'Employee@123';
    }
    if (!isPasswordHashed(u.password)) {
      u.password = hashPassword(u.password);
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
const securityLogs = ref(loadStorage('helpdesk_security_logs', []));
const users = ref(getInitialUsers());

// Auth State with Session Signature & Inactivity Timeout
const authState = localStorage.getItem('helpdesk_is_authenticated');
const savedUserId = localStorage.getItem('helpdesk_current_user_id');
const savedIssuedAt = localStorage.getItem('helpdesk_session_issued_at');
const savedSignature = localStorage.getItem('helpdesk_session_sig');
const savedLastActivity = localStorage.getItem('helpdesk_last_activity');
const savedRemember = localStorage.getItem('helpdesk_remember_me') === 'true';

let initialUser = null;
if (authState === 'true' && savedUserId) {
  const signatureOk = !savedSignature || verifySessionSignature(savedUserId, savedIssuedAt, savedSignature);
  const expired = isSessionExpired(savedLastActivity, savedRemember);
  if (signatureOk && !expired) {
    initialUser = users.value.find(u => u.id === savedUserId) || null;
    if (initialUser) {
      localStorage.setItem('helpdesk_last_activity', String(Date.now()));
    }
  } else {
    localStorage.setItem('helpdesk_is_authenticated', 'false');
    localStorage.removeItem('helpdesk_current_user_id');
    localStorage.removeItem('helpdesk_session_sig');
    localStorage.removeItem('helpdesk_session_issued_at');
  }
}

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
  watch(securityLogs, (newVal) => saveStorage('helpdesk_security_logs', newVal), { deep: true });

  function logSecurityEvent(type, actor, detail, severity = 'info') {
    securityLogs.value.unshift({
      id: `sec_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      type,
      actor: sanitizeInput(actor || 'System', 120),
      detail: sanitizeInput(detail || '', 400),
      severity,
      timestamp: new Date().toLocaleString()
    });
    if (securityLogs.value.length > 200) {
      securityLogs.value = securityLogs.value.slice(0, 200);
    }
  }

  function clearSecurityLogs() {
    if (!currentUser.value || currentUser.value.role !== 'super_admin') {
      showToast('Only Super Admin can clear security audit logs!', 'error');
      return false;
    }
    securityLogs.value = [];
    logSecurityEvent('AUDIT_CLEARED', currentUser.value.email, 'Security audit log cleared by Super Admin', 'warning');
    showToast('Security audit log cleared.');
    return true;
  }

  function touchSession() {
    if (!currentUser.value) return;
    const remember = localStorage.getItem('helpdesk_remember_me') === 'true';
    const last = localStorage.getItem('helpdesk_last_activity');
    if (isSessionExpired(last, remember)) {
      logSecurityEvent('SESSION_EXPIRED', currentUser.value.email, 'Auto-logged out due to 30m inactivity', 'warning');
      logout();
      showToast('Session expired due to inactivity. Please sign in again.', 'warning');
      return;
    }
    localStorage.setItem('helpdesk_last_activity', String(Date.now()));
  }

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
        logSecurityEvent('UNAUTHORIZED_EDIT', currentUser.value.email, `Blocked employee edit on non-computer ticket ${original.id}`, 'warning');
        showToast('Employees can only edit the cause of Computer hardware issues!', 'error');
        return false;
      }
      original.description = sanitizeInput(updatedFields.description, 3000);
    } else {
      // Elevated roles can update status, priority, agent, description
      if (updatedFields.status) original.status = updatedFields.status;
      if (updatedFields.priority) original.priority = updatedFields.priority;
      if (updatedFields.assignedTo) original.assignedTo = sanitizeInput(updatedFields.assignedTo, 120);
      if (updatedFields.description !== undefined) original.description = sanitizeInput(updatedFields.description, 3000);
    }
    touchSession();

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

  function updateTicketStatus(ticketId, newStatus) {
    if (!currentUser.value) {
      showToast('Please sign in to update ticket status!', 'error');
      openModal('auth', { tab: 'login' });
      return false;
    }
    const role = currentUser.value.role;
    if (role === 'employee') {
      logSecurityEvent('UNAUTHORIZED_STATUS', currentUser.value.email, `Blocked status change on ${ticketId}`, 'warning');
      showToast('Only Service Desk, Specialists, or Super Admin can change ticket status.', 'error');
      return false;
    }
    const ticket = tickets.value.find(t => t.id === ticketId);
    if (!ticket || ticket.status === newStatus) return false;
    const oldStatus = ticket.status;
    ticket.status = newStatus;
    if (!ticket.history) ticket.history = [];
    ticket.history.unshift({
      user: `${currentUser.value.name} (${ROLE_CONFIG[role]?.label || role})`,
      action: `Moved status from ${oldStatus} to ${newStatus}`,
      time: 'Just now'
    });
    activities.value.unshift({
      iconType: 'avatar',
      avatarUser: currentUser.value.name,
      title: currentUser.value.name,
      desc: `Moved ${ticket.id} to ${newStatus}`,
      time: 'Just now'
    });
    touchSession();
    showToast(`Ticket ${ticket.id} moved to ${newStatus}`);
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

    const cleanSolution = sanitizeInput(solutionText, 3000);
    if (!cleanSolution) return false;
    ticket.solution = cleanSolution;
    ticket.status = 'Resolved';
    touchSession();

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
    if (!currentUser.value) {
      showToast('Please sign in to create a ticket!', 'error');
      openModal('auth', { tab: 'login' });
      return null;
    }
    touchSession();
    const nextNumber = 1000 + tickets.value.length + Math.floor(Math.random() * 90) + 1;
    const newId = `#${nextNumber}`;

    const newTicket = {
      id: newId,
      title: sanitizeInput(data.title, 200),
      customer: sanitizeInput(data.customer || (currentUser.value ? currentUser.value.name : 'Staff'), 120),
      customerEmail: currentUser.value ? currentUser.value.email : 'support@company.com',
      category: data.category,
      priority: data.priority,
      assignedTo: sanitizeInput(data.assignedTo || 'Peter Parker', 120),
      status: 'Open',
      description: sanitizeInput(data.description, 3000),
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
      title: sanitizeInput(data.subject, 200),
      customer: currentUser.value.name,
      customerEmail: currentUser.value.email,
      category: data.category || 'Computer',
      priority: data.priority || 'Medium',
      assignedTo: 'Peter Parker', // First responder
      status: 'Open',
      description: sanitizeInput(data.message, 3000),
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
    const cleanEmail = sanitizeInput(email, 160).toLowerCase();
    const lockout = getLockoutStatus(cleanEmail);
    if (lockout.locked) {
      logSecurityEvent('LOGIN_LOCKED', cleanEmail, `Blocked login attempt during ${lockout.remainingSeconds}s lockout`, 'danger');
      return {
        success: false,
        message: `Too many failed attempts. Please wait ${lockout.remainingSeconds}s before trying again.`
      };
    }

    const target = users.value.find(u => {
      const uEmail = u.email.toLowerCase();
      if (uEmail === MASTER_ADMIN_EMAIL.toLowerCase()) {
        return cleanEmail === uEmail || cleanEmail === 'chaengrathana14@gmail.com';
      }
      return uEmail === cleanEmail;
    });

    if (!target || !verifyPassword(password, target.password)) {
      const attemptInfo = recordFailedLogin(cleanEmail);
      if (attemptInfo.locked) {
        logSecurityEvent('BRUTE_FORCE_LOCKOUT', cleanEmail, `Account locked for ${attemptInfo.remainingSeconds}s after 5 failed attempts`, 'danger');
        return {
          success: false,
          message: `Account temporarily locked for ${attemptInfo.remainingSeconds}s due to 5 failed login attempts.`
        };
      }
      logSecurityEvent('LOGIN_FAILED', cleanEmail || 'unknown', `Invalid credentials (${attemptInfo.remainingAttempts} attempts remaining)`, 'warning');
      return {
        success: false,
        message: `Invalid work email or password. (${attemptInfo.remainingAttempts} attempts left)`
      };
    }

    // Auto-upgrade plaintext password to SHA-256 salted hash if needed
    if (!isPasswordHashed(target.password)) {
      target.password = hashPassword(password);
    }

    clearFailedLogins(cleanEmail);
    const issuedAt = String(Date.now());
    currentUser.value = target;
    isAuthenticated.value = true;
    localStorage.setItem('helpdesk_current_user_id', target.id);
    localStorage.setItem('helpdesk_is_authenticated', 'true');
    localStorage.setItem('helpdesk_session_issued_at', issuedAt);
    localStorage.setItem('helpdesk_session_sig', signSession(target.id, issuedAt));
    localStorage.setItem('helpdesk_last_activity', issuedAt);
    if (remember) {
      localStorage.setItem('helpdesk_remember_me', 'true');
    } else {
      localStorage.removeItem('helpdesk_remember_me');
    }

    logSecurityEvent('LOGIN_SUCCESS', target.email, `Authenticated as ${ROLE_CONFIG[target.role]?.label || target.role}`, 'info');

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
    const cleanEmail = sanitizeInput(data.email, 160).toLowerCase();
    const cleanName = sanitizeInput(data.name, 100);
    if (!cleanName || !cleanEmail || !data.password || data.password.length < 6) {
      return { success: false, message: 'Please provide a valid name, email, and password (min 6 characters).' };
    }
    if (users.value.some(u => u.email.toLowerCase() === cleanEmail)) {
      return { success: false, message: 'An account with this email address already exists. Please sign in instead.' };
    }

    const newUser = {
      id: 'usr_' + Date.now(),
      name: cleanName,
      email: cleanEmail,
      password: hashPassword(data.password),
      role: 'employee', // Always default to Employee for self-registration
      department: sanitizeInput(data.department || 'Operations & Staff', 80),
      isPrimaryAdmin: false,
      createdAt: 'Just now'
    };

    const issuedAt = String(Date.now());
    users.value.push(newUser);
    currentUser.value = newUser;
    isAuthenticated.value = true;
    localStorage.setItem('helpdesk_current_user_id', newUser.id);
    localStorage.setItem('helpdesk_is_authenticated', 'true');
    localStorage.setItem('helpdesk_session_issued_at', issuedAt);
    localStorage.setItem('helpdesk_session_sig', signSession(newUser.id, issuedAt));
    localStorage.setItem('helpdesk_last_activity', issuedAt);

    logSecurityEvent('USER_REGISTERED', newUser.email, `Self-registered as Employee (${newUser.department})`, 'info');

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
    if (currentUser.value) {
      logSecurityEvent('LOGOUT', currentUser.value.email, 'User signed out', 'info');
    }
    currentUser.value = null;
    isAuthenticated.value = false;
    localStorage.setItem('helpdesk_is_authenticated', 'false');
    localStorage.removeItem('helpdesk_current_user_id');
    localStorage.removeItem('helpdesk_session_sig');
    localStorage.removeItem('helpdesk_session_issued_at');
    localStorage.removeItem('helpdesk_last_activity');

    closeTicketDrawer();
    closeModal();
    openModal('auth', { tab: 'login' });

    showToast(lang.value === 'km' ? 'អ្នកបានចាកចេញដោយជោគជ័យ' : 'You have logged out successfully.');
  }

  function changePassword(currentPwd, newPwd) {
    if (!currentUser.value) return false;
    if (currentUser.value.password && !verifyPassword(currentPwd, currentUser.value.password)) {
      logSecurityEvent('PASSWORD_CHANGE_FAILED', currentUser.value.email, 'Incorrect current password provided', 'warning');
      showToast('Current password does not match.', 'error');
      return false;
    }
    if (!newPwd || newPwd.length < 6) {
      showToast('New password must be at least 6 characters.', 'error');
      return false;
    }
    const hashed = hashPassword(newPwd);
    currentUser.value.password = hashed;
    const idx = users.value.findIndex(u => u.id === currentUser.value.id);
    if (idx !== -1) users.value[idx].password = hashed;
    logSecurityEvent('PASSWORD_CHANGED', currentUser.value.email, 'User updated their own password (SHA-256 salted)', 'info');
    showToast('Password updated successfully! Keep your new password safe.');
    closeModal();
    return true;
  }

  function adminResetPassword(userId, newPwd) {
    if (!currentUser.value || currentUser.value.role !== 'super_admin') {
      logSecurityEvent('UNAUTHORIZED_PWD_RESET', currentUser.value?.email || 'guest', `Blocked password reset attempt on ${userId}`, 'danger');
      showToast('Only Super Admin can reset user passwords!', 'error');
      return false;
    }
    const target = users.value.find(u => u.id === userId);
    if (!target) return false;
    if (target.email.toLowerCase() === MASTER_ADMIN_EMAIL.toLowerCase() && currentUser.value.id !== target.id) {
      logSecurityEvent('PROTECTED_MASTER_PWD_RESET', currentUser.value.email, 'Blocked password reset on Primary Super Admin', 'danger');
      showToast('The Primary Super Admin account is permanently protected.', 'error');
      closeModal();
      return false;
    }
    target.password = hashPassword(newPwd);
    logSecurityEvent('ADMIN_PWD_RESET', currentUser.value.email, `Reset password for ${target.email}`, 'warning');
    showToast(`Temporary password set for ${target.name}: ${newPwd}`);
    closeModal();
    return true;
  }

  function promoteUser(userId, newRole, reason = '') {
    if (!currentUser.value || currentUser.value.role !== 'super_admin') {
      logSecurityEvent('UNAUTHORIZED_PROMOTE', currentUser.value?.email || 'guest', `Blocked role promotion attempt on ${userId}`, 'danger');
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

    const oldRole = target.role;
    target.role = newRole;
    if (currentUser.value.id === target.id) {
      currentUser.value = target;
    }

    const newCfg = ROLE_CONFIG[newRole] || ROLE_CONFIG.employee;
    const cleanReason = sanitizeInput(reason, 200);
    const note = cleanReason ? ` (Note: ${cleanReason})` : '';

    logSecurityEvent('ROLE_PROMOTION', currentUser.value.email, `Changed ${target.email} role: ${oldRole} -> ${newRole}${note}`, 'warning');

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
      logSecurityEvent('UNAUTHORIZED_DELETE', currentUser.value?.email || 'guest', `Blocked delete attempt on ${userId}`, 'danger');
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
      logSecurityEvent('USER_DELETED', currentUser.value.email, `Deleted user account ${target.email}`, 'warning');
      showToast(`User ${target.name} removed.`);
      return true;
    }
    return false;
  }

  function adminCreateUser(data) {
    if (!currentUser.value || currentUser.value.role !== 'super_admin') {
      logSecurityEvent('UNAUTHORIZED_CREATE_USER', currentUser.value?.email || 'guest', 'Blocked non-admin user creation attempt', 'danger');
      showToast('Only Super Admin can register internal staff members!', 'error');
      return false;
    }
    const cleanEmail = sanitizeInput(data.email, 160).toLowerCase();
    if (users.value.some(u => u.email.toLowerCase() === cleanEmail)) {
      showToast(`User with email "${cleanEmail}" already exists!`, 'error');
      return false;
    }

    const rawPassword = data.password || 'Welcome@2026';
    const newUser = {
      id: 'usr_' + Date.now(),
      name: sanitizeInput(data.name, 100),
      email: cleanEmail,
      password: hashPassword(rawPassword),
      role: data.role || 'employee',
      department: sanitizeInput(data.department || 'Operations & Staff', 80),
      isPrimaryAdmin: false,
      createdAt: 'Just now'
    };

    users.value.push(newUser);
    logSecurityEvent('USER_CREATED', currentUser.value.email, `Created ${newUser.email} (${newUser.role})`, 'info');
    activities.value.unshift({
      iconType: 'avatar',
      avatarUser: currentUser.value ? currentUser.value.name : 'Admin',
      title: 'New User Registered',
      desc: `${currentUser.value ? currentUser.value.name : 'Admin'} registered user ${newUser.name} (${ROLE_CONFIG[newUser.role]?.label || newUser.role})`,
      time: 'Just now'
    });

    closeModal();
    showToast(`User "${newUser.name}" created successfully! Initial password: ${rawPassword}`);
    return true;
  }

  function resetAllData() {
    if (!currentUser.value || currentUser.value.role !== 'super_admin') {
      logSecurityEvent('UNAUTHORIZED_RESET', currentUser.value?.email || 'guest', 'Blocked unauthorized system data reset', 'danger');
      showToast('Only Super Admin can reset system data!', 'error');
      return false;
    }
    tickets.value = JSON.parse(JSON.stringify(DEFAULT_TICKETS));
    agents.value = JSON.parse(JSON.stringify(DEFAULT_AGENTS));
    activities.value = JSON.parse(JSON.stringify(DEFAULT_ACTIVITIES));
    users.value = getInitialUsers();
    logSecurityEvent('SYSTEM_DATA_RESET', currentUser.value.email, 'System data reset to defaults', 'warning');
    showToast('Reset data to system defaults.');
    closeModal();
    return true;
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
    securityLogs,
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
    updateTicketStatus,
    saveTicketSolution,
    createNewTicket,
    submitContactServiceDesk,
    clearSecurityLogs,
    touchSession,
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
