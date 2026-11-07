// HelpDesk - IT Support Ticket System JavaScript Logic

// 1. Avatars as Safe Base64 SVG Data URIs (100% immune to quote breakage on all devices & browsers)
const AVATARS = {
  'Cheng Rathana': 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI1MCIgZmlsbD0iIzI1NjNlYiIvPjxjaXJjbGUgY3g9IjUwIiBjeT0iNDAiIHI9IjIyIiBmaWxsPSIjZmRlMDQ3Ii8+PHBhdGggZD0iTTE4IDkwIGMxMC0yNCA1NC0yNCA2NCAwIFoiIGZpbGw9IiMwZjE3MmEiLz48Y2lyY2xlIGN4PSI0MyIgY3k9IjM4IiByPSIzIiBmaWxsPSIjMGYxNzJhIi8+PGNpcmNsZSBjeD0iNTciIGN5PSIzOCIgcj0iMyIgZmlsbD0iIzBmMTcyYSIvPjxwYXRoIGQ9Ik00NiA0OCBRNTAgNTIgNTQgNDgiIHN0cm9rZT0iIzBmMTcyYSIgc3Ryb2tlLXdpZHRoPSIyIiBmaWxsPSJub25lIi8+PHBvbHlnb24gcG9pbnRzPSI1MCwxMSA1MywxOSA2MiwxOSA1NSwyNCA1NywzMiA1MCwyNyA0MywzMiA0NSwyNCAzOCwxOSA0NywxOSIgZmlsbD0iI2Y1OWUwYiIvPjwvc3ZnPg==',
  'Bruce Wayne': 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI1MCIgZmlsbD0iIzI1NjNlYiIvPjxjaXJjbGUgY3g9IjUwIiBjeT0iNDAiIHI9IjIyIiBmaWxsPSIjZmRlMDQ3Ii8+PHBhdGggZD0iTTE4IDkwIGMxMC0yNCA1NC0yNCA2NCAwIFoiIGZpbGw9IiMxZTI5M2IiLz48Y2lyY2xlIGN4PSI0MyIgY3k9IjM4IiByPSIzIiBmaWxsPSIjMWUyOTNiIi8+PGNpcmNsZSBjeD0iNTciIGN5PSIzOCIgcj0iMyIgZmlsbD0iIzFlMjkzYiIvPjxwYXRoIGQ9Ik00NiA0OCBRNTAgNTIgNTQgNDgiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSIyIiBmaWxsPSJub25lIi8+PC9zdmc+',
  'Peter Parker': 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI1MCIgZmlsbD0iI2VmNDQ0NCIvPjxjaXJjbGUgY3g9IjUwIiBjeT0iNDAiIHI9IjIyIiBmaWxsPSIjZmVkN2FhIi8+PHBhdGggZD0iTTE4IDkwIGMxMC0yNCA1NC0yNCA2NCAwIFoiIGZpbGw9IiMwMjg0YzciLz48Y2lyY2xlIGN4PSI0MyIgY3k9IjM4IiByPSIzIiBmaWxsPSIjMWUyOTNiIi8+PGNpcmNsZSBjeD0iNTciIGN5PSIzOCIgcj0iMyIgZmlsbD0iIzFlMjkzYiIvPjxwYXRoIGQ9Ik00NCA0OCBRNTAgNTMgNTYgNDgiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSIyIiBmaWxsPSJub25lIi8+PC9zdmc+',
  'Sung Jinwoo': 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI1MCIgZmlsbD0iIzRmNDZlNSIvPjxjaXJjbGUgY3g9IjUwIiBjeT0iNDAiIHI9IjIyIiBmaWxsPSIjZmVmMDhhIi8+PHBhdGggZD0iTTE4IDkwIGMxMC0yNCA1NC0yNCA2NCAwIFoiIGZpbGw9IiMzMTJlODEiLz48Y2lyY2xlIGN4PSI0MyIgY3k9IjM4IiByPSIzIiBmaWxsPSIjM2I4MmY2Ii8+PGNpcmNsZSBjeD0iNTciIGN5PSIzOCIgcj0iMyIgZmlsbD0iIzNiODJmNiIvPjxwYXRoIGQ9Ik00NSA0NyBRNTAgNTAgNTUgNDciIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSIyIiBmaWxsPSJub25lIi8+PC9zdmc+',
  'Harry Potter': 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI1MCIgZmlsbD0iI2I5MWMxYyIvPjxjaXJjbGUgY3g9IjUwIiBjeT0iNDAiIHI9IjIyIiBmaWxsPSIjZmRlNjhhIi8+PHBhdGggZD0iTTE4IDkwIGMxMC0yNCA1NC0yNCA2NCAwIFoiIGZpbGw9IiM4NTRkMGUiLz48Y2lyY2xlIGN4PSI0MCIgY3k9IjM4IiByPSI3IiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iMiIgZmlsbD0ibm9uZSIvPjxjaXJjbGUgY3g9IjYwIiBjeT0iMzgiIHI9IjciIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSIyIiBmaWxsPSJub25lIi8+PGxpbmUgeDE9IjQ3IiB5MT0iMzgiIHgyPSI1MyIgeTI9IjM4IiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iMiIvPjwvc3ZnPg==',
  'John Smith': 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI1MCIgZmlsbD0iIzBkOTQ4OCIvPjxjaXJjbGUgY3g9IjUwIiBjeT0iNDAiIHI9IjIyIiBmaWxsPSIjZmVkN2FhIi8+PHBhdGggZD0iTTE4IDkwIGMxMC0yNCA1NC0yNCA2NCAwIFoiIGZpbGw9IiMxMzRlNGEiLz48Y2lyY2xlIGN4PSI0MyIgY3k9IjM4IiByPSIzIiBmaWxsPSIjMGYxNzJhIi8+PGNpcmNsZSBjeD0iNTciIGN5PSIzOCIgcj0iMyIgZmlsbD0iIzBmMTcyYSIvPjxwYXRoIGQ9Ik00NiA0OCBRNTAgNTIgNTQgNDgiIHN0cm9rZT0iIzBmMTcyYSIgc3Ryb2tlLXdpZHRoPSIyIiBmaWxsPSJub25lIi8+PC9zdmc+',
  'Jane Doe': 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI1MCIgZmlsbD0iI2VjNDg5OSIvPjxjaXJjbGUgY3g9IjUwIiBjeT0iNDAiIHI9IjIyIiBmaWxsPSIjZmRlMDQ3Ii8+PHBhdGggZD0iTTE4IDkwIGMxMC0yNCA1NC0yNCA2NCAwIFoiIGZpbGw9IiM4MzE4NDMiLz48Y2lyY2xlIGN4PSI0MyIgY3k9IjM4IiByPSIzIiBmaWxsPSIjMGYxNzJhIi8+PGNpcmNsZSBjeD0iNTciIGN5PSIzOCIgcj0iMyIgZmlsbD0iIzBmMTcyYSIvPjxwYXRoIGQ9Ik00NSA0NyBRNTAgNTEgNTUgNDciIHN0cm9rZT0iIzBmMTcyYSIgc3Ryb2tlLXdpZHRoPSIyIiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTI4IDMyIFE1MCAxNCA3MiAzMiIgc3Ryb2tlPSIjNzAxYTc1IiBzdHJva2Utd2lkdGg9IjYiIGZpbGw9Im5vbmUiLz48L3N2Zz4=',
  'Jason': 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI1MCIgZmlsbD0iIzEwYjk4MSIvPjxjaXJjbGUgY3g9IjUwIiBjeT0iNDAiIHI9IjIyIiBmaWxsPSIjZmRlNjhhIi8+PHBhdGggZD0iTTE4IDkwIGMxMC0yNCA1NC0yNCA2NCAwIFoiIGZpbGw9IiMwNjRlM2IiLz48Y2lyY2xlIGN4PSI0MyIgY3k9IjM4IiByPSIzIiBmaWxsPSIjMWUyOTNiIi8+PGNpcmNsZSBjeD0iNTciIGN5PSIzOCIgcj0iMyIgZmlsbD0iIzFlMjkzYiIvPjwvc3ZnPg==',
  'Customer': 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI1MCIgZmlsbD0iIzY0NzQ4YiIvPjxjaXJjbGUgY3g9IjUwIiBjeT0iNDAiIHI9IjIyIiBmaWxsPSIjZmVkN2FhIi8+PHBhdGggZD0iTTE4IDkwIGMxMC0yNCA1NC0yNCA2NCAwIFoiIGZpbGw9IiMzMzQxNTUiLz48L3N2Zz4=',
  'Emily R.': 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI1MCIgZmlsbD0iI2VjNDg5OSIvPjxjaXJjbGUgY3g9IjUwIiBjeT0iNDAiIHI9IjIyIiBmaWxsPSIjZmNlN2YzIi8+PHBhdGggZD0iTTE4IDkwIGMxMC0yNCA1NC0yNCA2NCAwIFoiIGZpbGw9IiM4MzE4NDMiLz48L3N2Zz4='
};

function svgToBase64(svg) {
  if (typeof btoa === 'function') {
    try {
      return 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svg.trim())));
    } catch (e) {
      // fallback to URI encoding
    }
  }
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg.trim());
}

function getUserAvatar(user) {
  if (!user) return AVATARS['Customer'];
  if (typeof user === 'string') {
    if (AVATARS[user]) return AVATARS[user];
    return generateInitialsAvatar(user, '#2563eb');
  }
  if (user.avatar && AVATARS[user.avatar]) return AVATARS[user.avatar];
  if (AVATARS[user.name]) return AVATARS[user.name];
  let color = '#10b981'; // default employee green
  if (user.role === 'super_admin') color = '#d97706';
  else if (user.role === 'specialist') color = '#7c3aed';
  else if (user.role === 'service_desk') color = '#2563eb';
  return generateInitialsAvatar(user.name, color);
}

function generateInitialsAvatar(name, color = '#2563eb') {
  const initial = name ? name.trim().charAt(0).toUpperCase() : 'U';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="${color}"/><text x="50" y="64" font-size="40" font-family="system-ui,-apple-system,sans-serif" font-weight="700" fill="#ffffff" text-anchor="middle">${initial}</text></svg>`;
  return svgToBase64(svg);
}

// Progressive Image Rendering Helper with Blur-Up and Error Fallback
function renderAvatarImg(src, alt = '', className = 'user-avatar') {
  const safeAlt = escapeHtml(alt);
  return `<img class="${className} img-progressive" src="${src}" alt="${safeAlt}" loading="lazy" onload="this.classList.add('loaded')" onerror="handleAvatarError(this, '${safeAlt}')">`;
}

function handleAvatarError(imgEl, name) {
  imgEl.onerror = null;
  imgEl.src = generateInitialsAvatar(name || 'User');
  imgEl.classList.add('loaded');
}

// 4 Real-World Role Definitions & Access Configuration
const ROLES = {
  SUPER_ADMIN: 'super_admin',
  SPECIALIST: 'specialist',
  SERVICE_DESK: 'service_desk',
  EMPLOYEE: 'employee'
};

const ROLE_CONFIG = {
  super_admin: {
    label: 'Super Admin',
    badgeClass: 'badge-role-superadmin',
    pillClass: 'super_admin',
    icon: '👑',
    desc: 'Master system authority. Can assign roles, manage all tickets, and configure settings.'
  },
  specialist: {
    label: 'Specialist',
    badgeClass: 'badge-role-specialist',
    pillClass: 'specialist',
    icon: '⚙️',
    desc: 'Tier 2/3 technical expert. Resolves escalated tickets, records root causes, runs diagnostic tests.'
  },
  service_desk: {
    label: 'Service Desk',
    badgeClass: 'badge-role-servicedesk',
    pillClass: 'service_desk',
    icon: '🎧',
    desc: 'Tier 1 first responder. Handles customer hotline, triages tickets, updates priorities/status/assignees.'
  },
  employee: {
    label: 'Employee',
    badgeClass: 'badge-role-employee',
    pillClass: 'employee',
    icon: '👤',
    desc: 'Standard team member. Can create tickets, contact Service Desk, view all tickets, and edit cause of Computer issues.'
  }
};

// Super Admin and Seed Users (Covering all 4 roles)
const MASTER_ADMIN_EMAIL = 'chengrathana14@gmail.com';

const DEFAULT_USERS = [
  {
    id: 'usr_master_admin',
    name: 'Cheng Rathana',
    email: 'chengrathana14@gmail.com',
    role: 'super_admin',
    department: 'IT Administration & Security',
    isPrimaryAdmin: true,
    createdAt: 'System Initialization'
  },
  {
    id: 'usr_bruce_wayne',
    name: 'Bruce Wayne',
    email: 'bruce.wayne@wayne-corp.com',
    role: 'specialist',
    department: 'Hardware Support',
    isPrimaryAdmin: false,
    createdAt: '2 days ago'
  },
  {
    id: 'usr_sung_jinwoo',
    name: 'Sung Jinwoo',
    email: 'sung.jinwoo@wayne-corp.com',
    role: 'specialist',
    department: 'Software Engineering',
    isPrimaryAdmin: false,
    createdAt: '4 days ago'
  },
  {
    id: 'usr_peter_parker',
    name: 'Peter Parker',
    email: 'peter.parker@wayne-corp.com',
    role: 'service_desk',
    department: 'Network Operations',
    isPrimaryAdmin: false,
    createdAt: '3 days ago'
  },
  {
    id: 'usr_harry_potter',
    name: 'Harry Potter',
    email: 'harry.potter@wayne-corp.com',
    role: 'service_desk',
    department: 'HelpDesk Tier 1',
    isPrimaryAdmin: false,
    createdAt: '5 days ago'
  },
  {
    id: 'usr_john_smith',
    name: 'John Smith',
    email: 'john.smith@wayne-corp.com',
    role: 'employee',
    department: 'Operations',
    isPrimaryAdmin: false,
    createdAt: '1 week ago'
  },
  {
    id: 'usr_jane_doe',
    name: 'Jane Doe',
    email: 'jane.doe@wayne-corp.com',
    role: 'employee',
    department: 'Finance & Payroll',
    isPrimaryAdmin: false,
    createdAt: '1 week ago'
  }
];

// 2. Initial Seed Data matching screenshot exactly
const DEFAULT_AGENTS = [
  { name: 'Bruce Wayne', responseTime: '1.2 hours', resRate: '90 %', pending: 8 },
  { name: 'Peter Parker', responseTime: '1.5 hours', resRate: '80 %', pending: 7 },
  { name: 'Sung Jinwoo', responseTime: '1.1 hours', resRate: '95 %', pending: 5 },
  { name: 'Harry Potter', responseTime: '1.7 hours', resRate: '85 %', pending: 10 }
];

const DEFAULT_TICKETS = [
  {
    id: '#1032',
    title: 'Workstation monitor flicker & sleep recovery failure',
    customer: 'John Smith',
    customerEmail: 'john.smith@wayne-corp.com',
    category: 'Computer',
    priority: 'Medium',
    assignedTo: 'Bruce Wayne',
    status: 'Closed',
    description: 'Workstation 3A display flickers continuously after waking from sleep mode. Dual monitor setup with DisplayPort.',
    solution: 'Updated Nvidia graphics driver to v552.12 and replaced DisplayPort 1.4 cable with shielded certified cable. Power plan PCIe link state disabled.',
    createdAt: '2 days ago',
    history: [
      { user: 'John Smith', action: 'Created ticket', time: '2 days ago' },
      { user: 'Bruce Wayne', action: 'Assigned to self', time: '1 day ago' },
      { user: 'Bruce Wayne', action: 'Recorded solution and closed ticket', time: 'Yesterday' }
    ]
  },
  {
    id: '#1428',
    title: 'Enterprise ERP crashed during bulk payroll invoice export',
    customer: 'Jane Doe',
    customerEmail: 'jane.doe@wayne-corp.com',
    category: 'Software',
    priority: 'High',
    assignedTo: 'Sung Jinwoo',
    status: 'Escalated',
    description: 'ERP application throws OutOfMemoryException when exporting more than 500 invoices to PDF. Crash log submitted to Tier 2 engineering.',
    solution: '',
    createdAt: '6 hrs ago',
    history: [
      { user: 'Jane Doe', action: 'Reported application crash', time: '6 hrs ago' },
      { user: 'Sung Jinwoo', action: 'Escalated ticket to Tier 2 engineering', time: '5 hrs ago' }
    ]
  },
  {
    id: '#1205',
    title: 'Intermittent Wi-Fi dropping on 2nd Floor Marketing section',
    customer: 'Michael Brown',
    customerEmail: 'michael.brown@wayne-corp.com',
    category: 'Network',
    priority: 'Medium',
    assignedTo: 'Harry Potter',
    status: 'Resolved',
    description: 'Marketing laptops repeatedly disconnect from SSID "Wayne-Corp-Secure". Latency spikes up to 800ms.',
    solution: 'Rebooted Cisco Access Point AP-02, fixed rogue DHCP server conflict on VLAN 30, and locked 5GHz channel to 44.',
    createdAt: '1 day ago',
    history: [
      { user: 'Michael Brown', action: 'Reported network instability', time: '1 day ago' },
      { user: 'Harry Potter', action: 'Resolved network AP conflict', time: '4 hrs ago' }
    ]
  },
  {
    id: '#1369',
    title: 'Secure VPN connection handshake timeout for remote staff',
    customer: 'Emily Johnson',
    customerEmail: 'emily.johnson@wayne-corp.com',
    category: 'Network',
    priority: 'Low',
    assignedTo: 'Peter Parker',
    status: 'In Progress',
    description: 'Remote SSL-VPN client fails at 80% handshake on Windows 11 client with error TLS negotiation timeout.',
    solution: '',
    createdAt: '12 hrs ago',
    history: [
      { user: 'Emily Johnson', action: 'Submitted VPN connection ticket', time: '12 hrs ago' },
      { user: 'Peter Parker', action: 'Update a ticket to in progress', time: '5 hrs ago' }
    ]
  },
  {
    id: '#1502',
    title: 'Blue Screen of Death (CRITICAL_PROCESS_DIED) on Dev PC',
    customer: 'David Miller',
    customerEmail: 'david.m@wayne-corp.com',
    category: 'Computer',
    priority: 'High',
    assignedTo: 'Bruce Wayne',
    status: 'Open',
    description: 'Primary workstation crashed with BSOD three times during visual build execution.',
    solution: '',
    createdAt: '30 mins ago',
    history: [
      { user: 'David Miller', action: 'Submitted crash report', time: '30 mins ago' }
    ]
  },
  {
    id: '#1509',
    title: 'Outlook 365 indexing loop and search frozen',
    customer: 'Sarah Connor',
    customerEmail: 's.connor@wayne-corp.com',
    category: 'Software',
    priority: 'Low',
    assignedTo: 'Sung Jinwoo',
    status: 'Open',
    description: 'Search results show zero emails even though mailbox is full. Windows Search service at 100% CPU.',
    solution: '',
    createdAt: '45 mins ago',
    history: [
      { user: 'Sarah Connor', action: 'Created software support request', time: '45 mins ago' }
    ]
  }
];

const DEFAULT_ACTIVITIES = [
  {
    iconType: 'icon',
    title: 'New Ticket',
    desc: 'Login Issue',
    time: '1 hr ago'
  },
  {
    iconType: 'avatar',
    avatarUser: 'Peter Parker',
    title: 'Peter Parker',
    desc: 'Update a ticket to in progress',
    time: '5 hrs ago'
  },
  {
    iconType: 'avatar',
    avatarUser: 'Customer',
    title: 'Customer Follow-up',
    desc: 'Ticket #20345 escalated to tier 2',
    time: '6 hrs ago'
  },
  {
    iconType: 'avatar',
    avatarUser: 'Jason',
    title: 'New Ticket',
    desc: 'Internal note added by Jason',
    time: '8 hrs ago'
  },
  {
    iconType: 'icon',
    title: 'New Ticket',
    desc: 'A new ticket created by Emily R.',
    time: '12 hrs ago'
  }
];

// 3. Translations Dictionary (English & Khmer ភាសាខ្មែរ)
const I18N = {
  en: {
    nav_dashboard: 'Dashboard',
    nav_tickets: 'My Tickets',
    nav_team: 'Team Performance',
    nav_reports: 'Reports',
    nav_analytics: 'Analytics',
    nav_diagnostics: 'Diagnostics & Testing',
    nav_settings: 'Settings',
    nav_logout: 'Logout',
    dashboard_title: 'Dashboard',
    btn_customize: 'Customize',
    btn_new_ticket: 'New Ticket',
    ticket_status_title: 'Ticket status',
    metric_open: 'Open Tickets',
    metric_inprogress: 'In Progress',
    metric_resolved: 'Resolved',
    metric_escalated: 'Escalated',
    metric_total: 'Total',
    metric_1avg: '1 avg',
    metric_5days: '5 days',
    agent_perf_title: 'Agent Performance',
    ticket_details_title: 'Tickets Details',
    recent_activity_title: 'Recent activity',
    resolution_rate_title: 'Resolution Rate',
    view_all: 'View all',
    view_all_tickets: 'View all tickets',
    th_agent: 'Agent ↑',
    th_response_time: 'Avg Response Time ↑',
    th_resolution_rate: 'Resolution Rate ↑',
    th_pending: 'Pending Tickets ↑',
    th_ticket_no: 'Ticket no ↓',
    th_customer: 'Customer ↓',
    th_priority: 'Priority ▽',
    th_assigned: 'Assigned To ▽',
    th_status: 'Status ▽',
    th_title: 'Subject / Issue',
    th_category: 'Category',
    th_actions: 'Action',
    priority_high: 'High',
    priority_low: 'Low',
    priority_medium: 'Medium',
    tickets_subtitle: 'Manage and track IT tickets across Computer, Software, and Network categories.',
    cat_all: 'All Categories',
    cat_computer: 'Computer / Hardware (កុំព្យូទ័រ)',
    cat_software: 'Software / App (កម្មវិធី)',
    cat_network: 'Network (បណ្ដាញ)',
    filter_all_status: 'All Statuses',
    filter_all_priority: 'All Priorities',
    team_perf_title: 'Team Performance & Agent Workload',
    reports_title: 'Incident & Error Reports',
    reports_subtitle: 'Generate, analyze, and export IT incident and error reports.',
    btn_print_report: 'Print / PDF',
    btn_export_csv: 'Export CSV',
    rpt_avg_mttr: 'Average Resolution Time',
    rpt_first_contact: 'First Contact Resolution',
    rpt_sla_rate: 'SLA Compliance Rate',
    rpt_escalation_pct: 'Escalation Percentage',
    incident_log_title: 'Comprehensive IT Error & Resolution Log',
    diag_lab_title: 'Diagnostics & Feature Testing Lab',
    diag_lab_desc: 'Simulate IT hardware, software, and network issues, verify system features, and automatically generate error tickets.',
    diag_net_title: 'Network & Gateway Connectivity',
    diag_net_desc: 'Runs ping checks, DNS queries, packet drop rate test, and firewall routing test on local subnets.',
    diag_hw_title: 'Computer & Hardware Diagnostics',
    diag_hw_desc: 'Checks CPU thermal status, RAM integrity, GPU driver health, and S.M.A.R.T disk status.',
    diag_sw_title: 'Software & Application Services',
    diag_sw_desc: 'Validates enterprise ERP sync, Office 365 licensing, database connection pools, and memory leaks.',
    btn_run_test: 'Run Test',
    feature_check_title: 'System Feature Verification & Health Status',
    chk_ticket_creation: 'Ticket Creation & Tracking',
    chk_priority_status: 'Priority & Status Automation',
    chk_resolution_logger: 'Issue & Solution Logger',
    chk_dashboard_analytics: 'Real-time Analytics Engine',
    chart_category_breakdown: 'Tickets by Category (Computer vs Software vs Network)',
    chart_priority_dist: 'Priority Distribution',
    lbl_update_status: 'Update Status',
    lbl_update_priority: 'Update Priority',
    lbl_assigned_to: 'Assigned Agent',
    lbl_customer_info: 'Customer Information',
    lbl_issue_desc: 'Issue Description (កត់ត្រាបញ្ហា)',
    lbl_resolution_solution: 'Solution / Resolution (ដំណោះស្រាយ)',
    btn_record_solution: 'Save Solution & Mark Resolved',
    lbl_activity_history: 'Activity & Notes History',
    btn_close: 'Close',
    btn_save_changes: 'Save Changes',
    modal_create_title: 'Create New Support Ticket',
    lbl_issue_title: 'Ticket Subject / Title *',
    lbl_category: 'Category *',
    lbl_priority: 'Priority *',
    lbl_customer_name: 'Customer / Employee Name *',
    lbl_assign_to: 'Assign Agent *',
    lbl_description: 'Detailed Issue Description *',
    btn_cancel: 'Cancel',
    btn_submit_ticket: 'Create Ticket',
    modal_customize_title: 'Customize Dashboard',
    lbl_theme_pref: 'Theme Appearance',
    lbl_cards_visibility: 'Metrics Cards Visibility',
    btn_done: 'Done',
    btn_contact_service_desk: 'Contact Service Desk',
    user_role: 'User',
    nav_users: 'Users & Roles',
    users_title: 'User & Role Management',
    users_subtitle: 'Super Admin: chengrathana14@gmail.com. Only Super Admin can promote or assign user roles.',
    users_list_title: 'System Users & Access Levels',
    btn_add_user: '+ Add New User',
    btn_switch_account: 'Switch Account',
    th_user_name: 'User & Email',
    th_department: 'Department',
    th_role: 'Role',
    th_type: 'Access Type',
    th_actions: 'Role Management Actions',
    btn_promote: 'Promote to Admin',
    btn_demote: 'Demote to User',
    btn_switch_to: 'Login As',
    btn_delete_user: 'Delete',
    role_admin: 'Admin',
    role_user: 'User',
    role_super_admin: 'Super Admin',
    role_specialist: 'Specialist',
    role_service_desk: 'Service Desk',
    role_employee: 'Employee',
    modal_create_user_title: 'Create New User Account',
    lbl_user_fullname: 'Full Name *',
    lbl_user_email: 'Email Address *',
    lbl_user_department: 'Department / Team',
    lbl_user_initial_role: 'Initial Role',
    btn_create_user_submit: 'Create User',
    modal_switch_user_title: 'Switch Active Account',
    search_placeholder: 'Search tickets, customers, agents...',
    ph_subject: 'e.g. Cannot connect to Office Wi-Fi / Laptop display flickering',
    ph_desc: 'Describe the error, affected workstation or software version...',
    ph_solution: 'Document root cause and resolution steps...'
  },
  km: {
    nav_dashboard: 'ផ្ទាំងគ្រប់គ្រង',
    nav_tickets: 'សំបុត្ររបស់ខ្ញុំ',
    nav_team: 'សមត្ថភាពក្រុមការងារ',
    nav_reports: 'របាយការណ៍',
    nav_analytics: 'ការវិភាគទិន្នន័យ',
    nav_diagnostics: 'ការធ្វើតេស្ត & វិភាគបញ្ហា',
    nav_settings: 'ការកំណត់',
    nav_logout: 'ចាកចេញ',
    dashboard_title: 'ផ្ទាំងគ្រប់គ្រង (Dashboard)',
    btn_customize: 'កំណត់រចនា',
    btn_new_ticket: '+ បង្កើត Ticket ថ្មី',
    ticket_status_title: 'ស្ថានភាព Ticket (Ticket Status)',
    metric_open: 'Ticket កំពុងបើក (Open)',
    metric_inprogress: 'កំពុងដំណើរការ (In Progress)',
    metric_resolved: 'បានដោះស្រាយ (Resolved)',
    metric_escalated: 'បានបញ្ជូនបន្ត (Escalated)',
    metric_total: 'សរុប',
    metric_1avg: 'មធ្យមភាគ 1',
    metric_5days: '5 ថ្ងៃ',
    agent_perf_title: 'សមត្ថភាពបុគ្គលិក IT (Agent Performance)',
    ticket_details_title: 'ព័ត៌មានលម្អិត Ticket (Tickets Details)',
    recent_activity_title: 'សកម្មភាពថ្មីៗ (Recent Activity)',
    resolution_rate_title: 'អត្រាជោគជ័យនៃការដោះស្រាយ',
    view_all: 'មើលទាំងអស់',
    view_all_tickets: 'មើល Ticket ទាំងអស់',
    th_agent: 'បុគ្គលិក IT ↑',
    th_response_time: 'រយៈពេលឆ្លើយតបមធ្យម ↑',
    th_resolution_rate: 'អត្រាដោះស្រាយ ↑',
    th_pending: 'Ticket នៅសល់ ↑',
    th_ticket_no: 'លេខ Ticket ↓',
    th_customer: 'អតិថិជន ↓',
    th_priority: 'កម្រិតបន្ទាន់ ▽',
    th_assigned: 'អ្នកទទួលខុសត្រូវ ▽',
    th_status: 'ស្ថានភាព ▽',
    th_title: 'ចំណងជើង / បញ្ហា',
    th_category: 'ប្រភេទបញ្ហា',
    th_actions: 'សកម្មភាព',
    priority_high: 'ខ្ពស់ (High)',
    priority_low: 'ទាប (Low)',
    priority_medium: 'មធ្យម (Medium)',
    tickets_subtitle: 'គ្រប់គ្រង និងតាមដានបញ្ហាកុំព្យូទ័រ កម្មវិធីមិនដំណើរការ និងបញ្ហា Network ។',
    cat_all: 'គ្រប់ប្រភេទ',
    cat_computer: 'បញ្ហាកុំព្យូទ័រ (Computer)',
    cat_software: 'កម្មវិធីមិនដំណើរការ (Software)',
    cat_network: 'បញ្ហា Network (បណ្ដាញ)',
    filter_all_status: 'គ្រប់ស្ថានភាព',
    filter_all_priority: 'គ្រប់កម្រិតបន្ទាន់',
    team_perf_title: 'សមត្ថភាពក្រុមការងារ & បន្ទុកការងារ IT',
    reports_title: 'របាយការណ៍បញ្ហា & កំហុសបច្ចេកទេស',
    reports_subtitle: 'បង្កើត វិភាគ និងនាំចេញរបាយការណ៍កំហុសប្រព័ន្ធ IT ។',
    btn_print_report: 'បោះពុម្ព / PDF',
    btn_export_csv: 'នាំចេញ CSV',
    rpt_avg_mttr: 'រយៈពេលដោះស្រាយជាមធ្យម',
    rpt_first_contact: 'ដោះស្រាយលើកដំបូងបានសម្រេច',
    rpt_sla_rate: 'អត្រាគោរពតាម SLA',
    rpt_escalation_pct: 'ភាគរយបញ្ជូនបន្តថ្នាក់លើ',
    incident_log_title: 'កំណត់ត្រាបញ្ហា និងដំណោះស្រាយ IT ទាំងអស់',
    diag_lab_title: 'មន្ទីរពិសោធន៍ធ្វើតេស្ត & រាយការណ៍កំហុស',
    diag_lab_desc: 'សាកល្បងមុខងារប្រព័ន្ធ ពិនិត្យបញ្ហា Computer, Software, Network និងបង្កើតរបាយការណ៍កំហុសដោយស្វ័យប្រវត្តិ។',
    diag_net_title: 'តេស្តបណ្ដាញ Network & Gateway',
    diag_net_desc: 'ត្រួតពិនិត្យ Ping, DNS, Packet Loss និង Firewall លើបណ្ដាញមូលដ្ឋាន។',
    diag_hw_title: 'តេស្តកុំព្យូទ័រ & គ្រឿងបន្លាស់ (Hardware)',
    diag_hw_desc: 'ពិនិត្យសីតុណ្ហភាព CPU, RAM, Driver ក្រាហ្វិក និងស្ថានភាព Hard Disk S.M.A.R.T។',
    diag_sw_title: 'តេស្តកម្មវិធី & ប្រព័ន្ធ Server (Software)',
    diag_sw_desc: 'ផ្ទៀងផ្ទាត់ការ Sync ទិន្នន័យ ERP, អាជ្ញាប័ណ្ណ Office, ការតភ្ជាប់ Database និង Memory Leak។',
    btn_run_test: 'ដំណើរការតេស្ត',
    feature_check_title: 'ស្ថានភាពផ្ទៀងផ្ទាត់មុខងារប្រព័ន្ធ',
    chk_ticket_creation: 'បង្កើត និងតាមដាន Ticket',
    chk_priority_status: 'កំណត់ Priority និង Status',
    chk_resolution_logger: 'កត់ត្រាបញ្ហា និងដំណោះស្រាយ',
    chk_dashboard_analytics: 'Dashboard បង្ហាញចំនួនបញ្ហា',
    chart_category_breakdown: 'ចំនួន Ticket តាមប្រភេទ (កុំព្យូទ័រ vs កម្មវិធី vs Network)',
    chart_priority_dist: 'ការបែងចែកកម្រិតបន្ទាន់ (Priority)',
    lbl_update_status: 'ប្តូរស្ថានភាព (Status)',
    lbl_update_priority: 'ប្តូរកម្រិតបន្ទាន់ (Priority)',
    lbl_assigned_to: 'បុគ្គលិកទទួលបន្ទុក',
    lbl_customer_info: 'ព័ត៌មានអតិថិជន / បុគ្គលិក',
    lbl_issue_desc: 'ពិពណ៌នាអំពីបញ្ហា (កត់ត្រាបញ្ហា)',
    lbl_resolution_solution: 'ដំណោះស្រាយ (កត់ត្រាដំណោះស្រាយ)',
    btn_record_solution: 'កត់ត្រាដំណោះស្រាយ & សម្គាល់ថាបានដោះស្រាយ',
    lbl_activity_history: 'ប្រវត្តិសកម្មភាព & កំណត់ចំណាំ',
    btn_close: 'បិទ',
    btn_save_changes: 'រក្សាទុកការកែប្រែ',
    modal_create_title: 'បង្កើត Ticket ជំនួយបច្ចេកវិទ្យាថ្មី',
    lbl_issue_title: 'ប្រធានបទ / បញ្ហា *',
    lbl_category: 'ប្រភេទ *',
    lbl_priority: 'កម្រិតបន្ទាន់ *',
    lbl_customer_name: 'ឈ្មោះអតិថិជន / បុគ្គលិក *',
    lbl_assign_to: 'ចាត់តាំងឱ្យបុគ្គលិក *',
    lbl_description: 'ការពិពណ៌នាលម្អិតអំពីបញ្ហា *',
    btn_cancel: 'បោះបង់',
    btn_submit_ticket: 'បង្កើត Ticket',
    modal_customize_title: 'កំណត់រចនា Dashboard',
    lbl_theme_pref: 'ពណ៌ស្បែក (Theme)',
    lbl_cards_visibility: 'ការបង្ហាញផ្ទាំងទិន្នន័យ (Cards)',
    btn_done: 'រួចរាល់',
    btn_contact_service_desk: 'ទាក់ទង Service Desk',
    user_role: 'អ្នកប្រើប្រាស់ (User)',
    nav_users: 'អ្នកប្រើប្រាស់ & សិទ្ធិ',
    users_title: 'ការគ្រប់គ្រងអ្នកប្រើប្រាស់ និងសិទ្ធិ',
    users_subtitle: 'Super Admin: chengrathana14@gmail.com. មានតែ Super Admin ទេដែលអាចចាត់តាំងតួនាទីបាន។',
    users_list_title: 'បញ្ជីអ្នកប្រើប្រាស់ និងកម្រិតសិទ្ធិ',
    btn_add_user: '+ បង្កើតអ្នកប្រើប្រាស់ថ្មី',
    btn_switch_account: 'ប្តូរគណនី',
    th_user_name: 'ឈ្មោះ & អ៊ីមែល',
    th_department: 'ផ្នែក / ដេប៉ាតឺម៉ង់',
    th_role: 'តួនាទី (Role)',
    th_type: 'ប្រភេទសិទ្ធិ',
    th_actions: 'សកម្មភាពគ្រប់គ្រងសិទ្ធិ',
    btn_promote: 'ដំឡើងសិទ្ធិ',
    btn_demote: 'ទម្លាក់សិទ្ធិ',
    btn_switch_to: 'ចូលប្រើជា',
    btn_delete_user: 'លុប',
    role_admin: 'Admin',
    role_user: 'User',
    role_super_admin: 'Super Admin',
    role_specialist: 'អ្នកជំនាញបច្ចេកទេស (Specialist)',
    role_service_desk: 'Service Desk',
    role_employee: 'បុគ្គលិក (Employee)',
    modal_create_user_title: 'បង្កើតគណនីអ្នកប្រើប្រាស់ថ្មី',
    lbl_user_fullname: 'ឈ្មោះពេញ *',
    lbl_user_email: 'អាសយដ្ឋានអ៊ីមែល *',
    lbl_user_department: 'ផ្នែក / ដេប៉ាតឺម៉ង់',
    lbl_user_initial_role: 'តួនាទីដំបូង',
    btn_create_user_submit: 'បង្កើតគណនី',
    modal_switch_user_title: 'ប្តូរគណនីកំពុងប្រើប្រាស់',
    search_placeholder: 'ស្វែងរក Ticket, ឈ្មោះអតិថិជន, បុគ្គលិក...',
    ph_subject: 'ឧ. មិនអាចភ្ជាប់ Wi-Fi ឬ អេក្រង់កុំព្យូទ័ររលត់...',
    ph_desc: 'រៀបរាប់ពីបញ្ហា កុំព្យូទ័រ ឬ កម្មវិធីដែលរងផលប៉ះពាល់...',
    ph_solution: 'កត់ត្រាមូលហេតុនៃបញ្ហា និងវិធីដោះស្រាយ...'
  }
};

// 4. State Management
class Store {
  constructor() {
    this.lang = localStorage.getItem('helpdesk_lang') || 'en';
    this.theme = localStorage.getItem('helpdesk_theme') || 'light';
    this.tickets = this.load('helpdesk_tickets', DEFAULT_TICKETS);
    this.agents = this.load('helpdesk_agents', DEFAULT_AGENTS);
    this.activities = this.load('helpdesk_activities', DEFAULT_ACTIVITIES);
    this.users = this.load('helpdesk_users', DEFAULT_USERS);

    // Normalize roles in stored users for backward compatibility
    this.users.forEach(u => {
      if (u.email && u.email.toLowerCase() === MASTER_ADMIN_EMAIL.toLowerCase()) {
        u.role = 'super_admin';
        u.isPrimaryAdmin = true;
      } else if (u.role === 'admin') {
        u.role = 'super_admin';
      } else if (u.role === 'user') {
        if (u.name === 'Bruce Wayne' || u.name === 'Sung Jinwoo') u.role = 'specialist';
        else if (u.name === 'Peter Parker' || u.name === 'Harry Potter') u.role = 'service_desk';
        else u.role = 'employee';
      }
    });

    // Ensure all default users exist in users list (especially John Smith and Jane Doe)
    DEFAULT_USERS.forEach(defUser => {
      if (!this.users.some(u => u.id === defUser.id || (u.email && u.email.toLowerCase() === defUser.email.toLowerCase()))) {
        this.users.push(JSON.parse(JSON.stringify(defUser)));
      }
    });

    // Guarantee that chengrathana14@gmail.com is present and ALWAYS set as Primary Super Admin
    let masterUser = this.users.find(u => u.email.toLowerCase() === MASTER_ADMIN_EMAIL.toLowerCase());
    if (!masterUser) {
      masterUser = JSON.parse(JSON.stringify(DEFAULT_USERS[0]));
      this.users.unshift(masterUser);
    } else {
      masterUser.role = 'super_admin';
      masterUser.isPrimaryAdmin = true;
    }

    const savedCurrentUserId = localStorage.getItem('helpdesk_current_user_id');
    this.currentUser = this.users.find(u => u.id === savedCurrentUserId) || masterUser;
    if (this.currentUser.role === 'admin') this.currentUser.role = 'super_admin';
    if (this.currentUser.role === 'user') this.currentUser.role = 'employee';

    this.currentTicket = null;
    this.activeView = 'dashboard';
    this.selectedCategory = 'all';
    this.selectedStatus = 'all';
    this.selectedPriority = 'all';
    this.searchQuery = '';
  }

  load(key, fallback) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  save() {
    try {
      localStorage.setItem('helpdesk_tickets', JSON.stringify(this.tickets));
      localStorage.setItem('helpdesk_agents', JSON.stringify(this.agents));
      localStorage.setItem('helpdesk_activities', JSON.stringify(this.activities));
      localStorage.setItem('helpdesk_users', JSON.stringify(this.users));
      localStorage.setItem('helpdesk_current_user_id', this.currentUser ? this.currentUser.id : '');
      localStorage.setItem('helpdesk_lang', this.lang);
      localStorage.setItem('helpdesk_theme', this.theme);
    } catch (e) {
      console.error('Failed to save to localStorage', e);
    }
  }

  resetAll() {
    localStorage.removeItem('helpdesk_tickets');
    localStorage.removeItem('helpdesk_agents');
    localStorage.removeItem('helpdesk_activities');
    localStorage.removeItem('helpdesk_users');
    localStorage.removeItem('helpdesk_current_user_id');
    this.tickets = JSON.parse(JSON.stringify(DEFAULT_TICKETS));
    this.agents = JSON.parse(JSON.stringify(DEFAULT_AGENTS));
    this.activities = JSON.parse(JSON.stringify(DEFAULT_ACTIVITIES));
    this.users = JSON.parse(JSON.stringify(DEFAULT_USERS));
    this.currentUser = this.users[0];
    this.save();
  }
}

const store = new Store();

// 5. DOM Initialization and Event Binding
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initLanguage();
  initNetworkMonitor();
  initHeaderProfile();
  initNavigation();
  initSearch();
  initModalsAndDrawers();
  renderAll();
});

// Theme handling
function initTheme() {
  document.documentElement.setAttribute('data-theme', store.theme);
  const themeSelect = document.getElementById('themeSelect');
  if (themeSelect) themeSelect.value = store.theme;

  const btnThemeToggle = document.getElementById('btnThemeToggle');
  if (btnThemeToggle) {
    btnThemeToggle.addEventListener('click', () => {
      store.theme = store.theme === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', store.theme);
      store.save();
      showToast(`Switched to ${store.theme} mode`);
    });
  }
}

// Language handling
function initLanguage() {
  applyLanguage(store.lang);

  const langEnBtn = document.getElementById('langEnBtn');
  const langKmBtn = document.getElementById('langKmBtn');

  if (langEnBtn && langKmBtn) {
    langEnBtn.addEventListener('click', () => {
      setLanguage('en');
    });
    langKmBtn.addEventListener('click', () => {
      setLanguage('km');
    });
  }
}

function setLanguage(lang) {
  store.lang = lang;
  store.save();
  applyLanguage(lang);
  renderAll();
  showToast(lang === 'km' ? 'បានប្តូរទៅភាសាខ្មែរ' : 'Switched to English');
}

function applyLanguage(lang) {
  if (lang === 'km') {
    document.body.classList.add('lang-km');
    document.getElementById('langKmBtn')?.classList.add('active');
    document.getElementById('langEnBtn')?.classList.remove('active');
  } else {
    document.body.classList.remove('lang-km');
    document.getElementById('langEnBtn')?.classList.add('active');
    document.getElementById('langKmBtn')?.classList.remove('active');
  }

  const dict = I18N[lang] || I18N.en;

  // Translate all elements with data-i18n
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  // Translate placeholders with data-i18n-ph
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.getAttribute('data-i18n-ph');
    if (dict[key]) {
      el.setAttribute('placeholder', dict[key]);
    }
  });
}

function t(key) {
  const dict = I18N[store.lang] || I18N.en;
  return dict[key] || key;
}

// Adaptive Network & Device Quality Monitor
function initNetworkMonitor() {
  function updateNetworkStatus() {
    const isOnline = navigator.onLine !== false;
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const isSlow = !isOnline || (conn && (conn.effectiveType === '2g' || conn.effectiveType === 'slow-2g' || conn.saveData));

    if (isSlow) {
      document.body.classList.add('slow-network');
    } else {
      document.body.classList.remove('slow-network');
    }

    const netBadge = document.getElementById('networkQualityBadge');
    const netText = document.getElementById('netQualityText');
    if (netBadge && netText) {
      if (!isOnline) {
        netBadge.className = 'net-badge offline';
        netText.textContent = 'Offline Mode (Local Cached)';
        netBadge.title = 'Offline mode active: using instant offline vector avatars';
      } else if (isSlow) {
        netBadge.className = 'net-badge slow';
        netText.textContent = 'Slow Connection (Blur Mode)';
        netBadge.title = 'Slow network detected: Progressive blur placeholder active';
      } else {
        netBadge.className = 'net-badge fast';
        netText.textContent = 'HD Ready';
        netBadge.title = 'High-speed connection: Crisp HD rendering on all devices';
      }
    }
  }

  window.addEventListener('online', updateNetworkStatus);
  window.addEventListener('offline', updateNetworkStatus);
  if (navigator.connection) {
    navigator.connection.addEventListener('change', updateNetworkStatus);
  }
  updateNetworkStatus();
}

// User Profile in Header & Dropdown
function initHeaderProfile() {
  renderHeaderProfile();

  const profileBtn = document.getElementById('userProfileBtn');
  const dropdownMenu = document.getElementById('userDropdownMenu');

  if (profileBtn && dropdownMenu) {
    profileBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdownMenu.classList.toggle('active');
    });

    document.addEventListener('click', (e) => {
      if (!dropdownMenu.contains(e.target) && !profileBtn.contains(e.target)) {
        dropdownMenu.classList.remove('active');
      }
    });
  }

  document.getElementById('dropdownManageUsersBtn')?.addEventListener('click', () => {
    dropdownMenu?.classList.remove('active');
    switchView('users');
  });

  document.getElementById('dropdownSwitchUserBtn')?.addEventListener('click', () => {
    dropdownMenu?.classList.remove('active');
    openSwitchUserModal();
  });

  document.getElementById('dropdownLogoutBtn')?.addEventListener('click', () => {
    dropdownMenu?.classList.remove('active');
    showToast(store.lang === 'km' ? 'អ្នកបានចាកចេញដោយជោគជ័យ' : 'Logged out successfully (Demo)');
  });
}

function renderHeaderProfile() {
  const user = store.currentUser || DEFAULT_USERS[0];
  const avatarEl = document.getElementById('headerUserAvatar');
  const userNameEl = document.getElementById('headerUserName');
  const userRoleEl = document.getElementById('headerUserRoleBadge');

  if (avatarEl) {
    avatarEl.classList.add('img-progressive');
    avatarEl.src = getUserAvatar(user);
    avatarEl.onload = () => avatarEl.classList.add('loaded');
    avatarEl.onerror = () => handleAvatarError(avatarEl, user.name);
  }
  if (userNameEl) userNameEl.textContent = user.name;
  if (userRoleEl) {
    const roleCfg = ROLE_CONFIG[user.role] || ROLE_CONFIG['employee'];
    userRoleEl.textContent = `${roleCfg.icon} ${roleCfg.label}`;
    userRoleEl.className = `user-role-tag ${user.role}`;
  }

  const dropAvatar = document.getElementById('dropdownUserAvatar');
  const dropName = document.getElementById('dropdownUserName');
  const dropEmail = document.getElementById('dropdownUserEmail');
  const dropRolePill = document.getElementById('dropdownRolePill');

  if (dropAvatar) {
    dropAvatar.classList.add('img-progressive');
    dropAvatar.src = getUserAvatar(user);
    dropAvatar.onload = () => dropAvatar.classList.add('loaded');
    dropAvatar.onerror = () => handleAvatarError(dropAvatar, user.name);
  }
  if (dropName) dropName.textContent = user.name;
  if (dropEmail) dropEmail.textContent = user.email;
  if (dropRolePill) {
    const isMaster = user.email.toLowerCase() === MASTER_ADMIN_EMAIL.toLowerCase();
    const roleCfg = ROLE_CONFIG[user.role] || ROLE_CONFIG['employee'];
    dropRolePill.textContent = isMaster ? '👑 Primary Super Admin' : `${roleCfg.icon} ${roleCfg.label}`;
    dropRolePill.className = `dropdown-role-pill ${user.role}`;
  }

  const navUsersBadge = document.getElementById('navUsersBadge');
  if (navUsersBadge) {
    navUsersBadge.textContent = store.users.length;
  }
}

// Navigation between views
function initNavigation() {
  const navItems = document.querySelectorAll('.sidebar-nav .nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const view = item.getAttribute('data-view');
      if (view) {
        switchView(view);
      }
    });
  });

  // Collapsible sidebar
  const collapseBtn = document.getElementById('sidebarCollapseBtn');
  const sidebar = document.getElementById('sidebar');
  if (collapseBtn && sidebar) {
    collapseBtn.addEventListener('click', () => {
      sidebar.classList.toggle('collapsed');
    });
  }

  // Quick navigation links
  document.querySelectorAll('[data-view]').forEach(link => {
    if (link.tagName === 'A' || link.classList.contains('card-link')) {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const view = link.getAttribute('data-view');
        if (view) switchView(view);
      });
    }
  });

  // Category filter pills in My Tickets
  const filterPills = document.querySelectorAll('#categoryFilterPills .filter-pill');
  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      store.selectedCategory = pill.getAttribute('data-cat');
      renderFullTicketsTable();
    });
  });

  // Status and Priority select filters in My Tickets
  const filterStatusSelect = document.getElementById('filterStatusSelect');
  if (filterStatusSelect) {
    filterStatusSelect.addEventListener('change', (e) => {
      store.selectedStatus = e.target.value;
      renderFullTicketsTable();
    });
  }

  const filterPrioritySelect = document.getElementById('filterPrioritySelect');
  if (filterPrioritySelect) {
    filterPrioritySelect.addEventListener('change', (e) => {
      store.selectedPriority = e.target.value;
      renderFullTicketsTable();
    });
  }

  // Settings & Logout buttons
  document.getElementById('btnSettings')?.addEventListener('click', () => {
    openCustomizeModal();
  });
  document.getElementById('btnLogout')?.addEventListener('click', () => {
    showToast(store.lang === 'km' ? 'អ្នកបានចាកចេញដោយជោគជ័យ' : 'Logged out successfully (Demo)');
  });
  document.getElementById('btnNotifications')?.addEventListener('click', () => {
    showToast('You have 3 unread IT alerts: Network latency alert, BSOD crash log, and 1 high priority ticket pending.');
  });
}

function switchView(viewName) {
  store.activeView = viewName;
  document.querySelectorAll('.view-section').forEach(sec => sec.classList.remove('active'));
  document.querySelectorAll('.sidebar-nav .nav-item').forEach(btn => btn.classList.remove('active'));

  const targetView = document.getElementById(`view-${viewName}`);
  if (targetView) targetView.classList.add('active');

  const activeBtn = document.querySelector(`.sidebar-nav .nav-item[data-view="${viewName}"]`);
  if (activeBtn) activeBtn.classList.add('active');

  if (viewName === 'tickets') renderFullTicketsTable();
  if (viewName === 'team') renderTeamPerformance();
  if (viewName === 'reports') renderReportsTable();
  if (viewName === 'analytics') renderAnalyticsCharts();
  if (viewName === 'users') renderUsersView();
}

// Global search
function initSearch() {
  const searchInput = document.getElementById('globalSearchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      store.searchQuery = e.target.value.toLowerCase().trim();
      renderTicketsDetailsTable();
      renderFullTicketsTable();
      renderReportsTable();
    });
  }
}

// Modals & Slide-over Drawer
function initModalsAndDrawers() {
  // New ticket button
  document.getElementById('btnNewTicket')?.addEventListener('click', () => {
    openNewTicketModal();
  });

  // Customize button
  document.getElementById('btnCustomize')?.addEventListener('click', () => {
    openCustomizeModal();
  });

  // User management buttons
  document.getElementById('btnOpenCreateUserModal')?.addEventListener('click', () => {
    openCreateUserModal();
  });
  document.getElementById('btnOpenSwitchModal')?.addEventListener('click', () => {
    openSwitchUserModal();
  });

  // Create user form submission
  const createUserForm = document.getElementById('createUserForm');
  if (createUserForm) {
    createUserForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleCreateUserFormSubmit();
    });
  }

  // New ticket form submission
  const newTicketForm = document.getElementById('newTicketForm');
  if (newTicketForm) {
    newTicketForm.addEventListener('submit', (e) => {
      e.preventDefault();
      createNewTicket();
    });
  }

  // Contact Service Desk form submission
  const csdForm = document.getElementById('contactServiceDeskForm');
  if (csdForm) {
    csdForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleContactServiceDeskSubmit();
    });
  }

  // Promote user form submission
  const promoteUserForm = document.getElementById('promoteUserForm');
  if (promoteUserForm) {
    promoteUserForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handlePromoteUserSubmit();
    });
  }

  // Save changes from ticket detail slide-over drawer
  document.getElementById('btnUpdateDrawerTicket')?.addEventListener('click', () => {
    saveDrawerTicketChanges();
  });

  // Save solution from ticket detail drawer
  document.getElementById('btnSaveSolution')?.addEventListener('click', () => {
    saveTicketSolution();
  });

  // Export report buttons
  document.getElementById('btnExportCSV')?.addEventListener('click', () => {
    exportTicketsCSV();
  });
  document.getElementById('btnPrintReport')?.addEventListener('click', () => {
    window.print();
  });
}

// 6. Master Render Function
function renderAll() {
  renderMetricCards();
  renderAgentPerformanceTable();
  renderTicketsDetailsTable();
  renderRecentActivity();
  renderResolutionRate();
  renderFullTicketsTable();
  renderTeamPerformance();
  renderReportsTable();
  renderAnalyticsCharts();
  renderUsersView();
  renderHeaderProfile();

  // Update nav badge count
  const badgeEl = document.getElementById('navTicketsBadge');
  if (badgeEl) badgeEl.textContent = store.tickets.length;
}

// 7. Render Metric Cards matching screenshot (128, 56, 314, 21)
function renderMetricCards() {
  // Count current dynamic numbers or sync with default values
  const openCount = store.tickets.filter(t => t.status === 'Open').length + 126;
  const inProgCount = store.tickets.filter(t => t.status === 'In Progress').length + 55;
  const resCount = store.tickets.filter(t => t.status === 'Resolved' || t.status === 'Closed').length + 312;
  const escCount = store.tickets.filter(t => t.status === 'Escalated').length + 20;

  const elOpen = document.getElementById('valOpenTickets');
  const elProg = document.getElementById('valInProgress');
  const elRes = document.getElementById('valResolved');
  const elEsc = document.getElementById('valEscalated');

  if (elOpen) elOpen.textContent = openCount;
  if (elProg) elProg.textContent = inProgCount;
  if (elRes) elRes.textContent = resCount;
  if (elEsc) elEsc.textContent = escCount;
}

// 8. Render Agent Performance Table
function renderAgentPerformanceTable() {
  const tbody = document.getElementById('agentPerfTableBody');
  if (!tbody) return;

  tbody.innerHTML = store.agents.map(agent => {
    const avatar = AVATARS[agent.name] || AVATARS['Customer'];
    return `
      <tr onclick="filterByAgent('${agent.name}')">
        <td>
          <div class="agent-cell">
            ${renderAvatarImg(avatar, agent.name, 'agent-avatar')}
            <span class="agent-name">${agent.name}</span>
          </div>
        </td>
        <td>${agent.responseTime}</td>
        <td>${agent.resRate}</td>
        <td>${agent.pending}</td>
      </tr>
    `;
  }).join('');
}

// 9. Render Tickets Details Table on Dashboard (exact rows #1032, #1428, #1205, #1369)
function renderTicketsDetailsTable() {
  const tbody = document.getElementById('ticketsDetailsTableBody');
  if (!tbody) return;

  // Filter if search query exists
  let displayTickets = store.tickets;
  if (store.searchQuery) {
    displayTickets = displayTickets.filter(t => 
      t.id.toLowerCase().includes(store.searchQuery) ||
      t.customer.toLowerCase().includes(store.searchQuery) ||
      t.title.toLowerCase().includes(store.searchQuery) ||
      t.assignedTo.toLowerCase().includes(store.searchQuery) ||
      t.status.toLowerCase().includes(store.searchQuery)
    );
  }

  // Display top 4 tickets or filtered
  const ticketsToShow = displayTickets.slice(0, 4);

  tbody.innerHTML = ticketsToShow.map(ticket => {
    const avatar = AVATARS[ticket.assignedTo] || AVATARS['Customer'];
    const priorityClass = getPriorityBadgeClass(ticket.priority);
    const statusClass = getStatusBadgeClass(ticket.status);

    return `
      <tr onclick="openTicketDrawer('${ticket.id}')">
        <td style="font-weight: 600; color: var(--text-main);">${ticket.id}</td>
        <td>${ticket.customer}</td>
        <td>
          <span class="badge ${priorityClass}">${ticket.priority}</span>
        </td>
        <td>
          <div class="agent-cell">
            ${renderAvatarImg(avatar, ticket.assignedTo, 'agent-avatar')}
            <span>${ticket.assignedTo}</span>
          </div>
        </td>
        <td>
          <span class="badge ${statusClass}">${ticket.status}</span>
        </td>
      </tr>
    `;
  }).join('');
}

// 10. Render Recent Activity matching the screenshot
function renderRecentActivity() {
  const list = document.getElementById('activityList');
  if (!list) return;

  list.innerHTML = store.activities.map(act => {
    if (act.iconType === 'avatar') {
      const avatarSrc = AVATARS[act.avatarUser] || AVATARS['Customer'];
      return `
        <div class="activity-item">
          ${renderAvatarImg(avatarSrc, act.title, 'activity-avatar')}
          <div class="activity-content">
            <div class="activity-title">${act.title}</div>
            <div class="activity-desc">${act.desc}</div>
          </div>
          <div class="activity-time">${act.time}</div>
        </div>
      `;
    } else {
      return `
        <div class="activity-item">
          <div class="activity-icon-wrap">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
          </div>
          <div class="activity-content">
            <div class="activity-title">${act.title}</div>
            <div class="activity-desc">${act.desc}</div>
          </div>
          <div class="activity-time">${act.time}</div>
        </div>
      `;
    }
  }).join('');
}

// 11. Render Resolution Rate (95%)
function renderResolutionRate() {
  const rateEl = document.getElementById('hugeResolutionRate');
  if (rateEl) rateEl.textContent = '95 %';
}

// 12. Render Full Tickets Table in "My Tickets" View
function renderFullTicketsTable() {
  const tbody = document.getElementById('fullTicketsTableBody');
  if (!tbody) return;

  let filtered = store.tickets;

  // Category filter
  if (store.selectedCategory !== 'all') {
    filtered = filtered.filter(t => t.category.toLowerCase() === store.selectedCategory.toLowerCase());
  }

  // Status filter
  if (store.selectedStatus !== 'all') {
    filtered = filtered.filter(t => t.status.toLowerCase() === store.selectedStatus.toLowerCase());
  }

  // Priority filter
  if (store.selectedPriority !== 'all') {
    filtered = filtered.filter(t => t.priority.toLowerCase() === store.selectedPriority.toLowerCase());
  }

  // Search filter
  if (store.searchQuery) {
    filtered = filtered.filter(t =>
      t.id.toLowerCase().includes(store.searchQuery) ||
      t.title.toLowerCase().includes(store.searchQuery) ||
      t.customer.toLowerCase().includes(store.searchQuery) ||
      t.assignedTo.toLowerCase().includes(store.searchQuery)
    );
  }

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center; padding: 24px; color: var(--text-muted);">No matching tickets found</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(t => {
    const avatar = AVATARS[t.assignedTo] || AVATARS['Customer'];
    const pClass = getPriorityBadgeClass(t.priority);
    const sClass = getStatusBadgeClass(t.status);
    const catClass = getCategoryBadgeClass(t.category);

    return `
      <tr onclick="openTicketDrawer('${t.id}')">
        <td style="font-weight: 700;">${t.id}</td>
        <td>
          <div style="font-weight: 600; color: var(--text-main);">${t.title}</div>
          <div style="font-size: 0.75rem; color: var(--text-muted);">${t.createdAt}</div>
        </td>
        <td><span class="badge ${catClass}">${t.category}</span></td>
        <td>${t.customer}</td>
        <td><span class="badge ${pClass}">${t.priority}</span></td>
        <td>
          <div class="agent-cell">
            ${renderAvatarImg(avatar, t.assignedTo, 'agent-avatar')}
            <span>${t.assignedTo}</span>
          </div>
        </td>
        <td><span class="badge ${sClass}">${t.status}</span></td>
        <td>
          <button class="btn btn-outline" style="padding: 4px 10px; font-size: 0.75rem;" onclick="event.stopPropagation(); openTicketDrawer('${t.id}')">
            View / Edit
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

// 13. Render Team Performance Cards
function renderTeamPerformance() {
  const container = document.getElementById('teamCardsContainer');
  if (!container) return;

  container.innerHTML = store.agents.map(agent => {
    const avatar = AVATARS[agent.name] || AVATARS['Customer'];
    const ticketsAssigned = store.tickets.filter(t => t.assignedTo === agent.name);
    const resolvedCount = ticketsAssigned.filter(t => t.status === 'Resolved' || t.status === 'Closed').length;

    return `
      <div class="dashboard-card">
        <div style="display: flex; align-items: center; gap: 14px; margin-bottom: 16px;">
          ${renderAvatarImg(avatar, agent.name, 'agent-avatar', 'width: 52px; height: 52px; border-radius: 50%; object-fit: cover;')}
          <div>
            <div style="font-weight: 700; font-size: 1.1rem;">${agent.name}</div>
            <div style="font-size: 0.8rem; color: var(--text-muted);">IT Support Specialist</div>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 16px; background: var(--bg-app); padding: 12px; border-radius: var(--radius-md);">
          <div>
            <div style="font-size: 0.75rem; color: var(--text-muted);">Avg Response</div>
            <div style="font-weight: 700; font-size: 1rem;">${agent.responseTime}</div>
          </div>
          <div>
            <div style="font-size: 0.75rem; color: var(--text-muted);">Resolution Rate</div>
            <div style="font-weight: 700; font-size: 1rem; color: var(--success);">${agent.resRate}</div>
          </div>
          <div>
            <div style="font-size: 0.75rem; color: var(--text-muted);">Pending Tickets</div>
            <div style="font-weight: 700; font-size: 1rem; color: var(--warning);">${agent.pending}</div>
          </div>
          <div>
            <div style="font-size: 0.75rem; color: var(--text-muted);">Active in DB</div>
            <div style="font-weight: 700; font-size: 1rem;">${ticketsAssigned.length}</div>
          </div>
        </div>

        <button class="btn btn-outline" style="width: 100%; font-size: 0.85rem;" onclick="filterByAgent('${agent.name}')">
          View Agent Tickets
        </button>
      </div>
    `;
  }).join('');
}

// 14. Render Reports & Error Logs Table
function renderReportsTable() {
  const tbody = document.getElementById('reportTableBody');
  if (!tbody) return;

  tbody.innerHTML = store.tickets.map(t => {
    return `
      <tr>
        <td style="font-weight: 700;">${t.id}</td>
        <td>
          <div style="font-weight: 600;">${t.title}</div>
          <div style="font-size: 0.8rem; color: var(--text-muted);">${t.description}</div>
        </td>
        <td><span class="badge ${getCategoryBadgeClass(t.category)}">${t.category}</span></td>
        <td>${t.customer}</td>
        <td><span class="badge ${getPriorityBadgeClass(t.priority)}">${t.priority}</span></td>
        <td>${t.assignedTo}</td>
        <td style="font-size: 0.85rem;">${t.solution ? `<span style="color:var(--success); font-weight:600;">✔ ${t.solution}</span>` : '<span style="color:var(--text-light); font-style: italic;">No solution recorded yet</span>'}</td>
        <td><span class="badge ${getStatusBadgeClass(t.status)}">${t.status}</span></td>
      </tr>
    `;
  }).join('');
}

// 15. Render Analytics Charts
function renderAnalyticsCharts() {
  const catContainer = document.getElementById('categoryChartContainer');
  const prioContainer = document.getElementById('priorityChartContainer');
  if (!catContainer || !prioContainer) return;

  // Category counts
  const compCount = store.tickets.filter(t => t.category === 'Computer').length;
  const softCount = store.tickets.filter(t => t.category === 'Software').length;
  const netCount = store.tickets.filter(t => t.category === 'Network').length;
  const maxCat = Math.max(compCount, softCount, netCount, 1);

  catContainer.innerHTML = `
    <div style="display: flex; flex-direction: column; align-items: center; flex: 1; height: 100%; justify-content: flex-end;">
      <div style="font-weight: 700; margin-bottom: 6px;">${compCount}</div>
      <div style="width: 48px; height: ${(compCount / maxCat) * 160 + 20}px; background: linear-gradient(180deg, #38bdf8, #0284c7); border-radius: 6px 6px 0 0;"></div>
      <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 8px; text-align: center;">Computer / Hardware</div>
    </div>
    <div style="display: flex; flex-direction: column; align-items: center; flex: 1; height: 100%; justify-content: flex-end;">
      <div style="font-weight: 700; margin-bottom: 6px;">${softCount}</div>
      <div style="width: 48px; height: ${(softCount / maxCat) * 160 + 20}px; background: linear-gradient(180deg, #c084fc, #9333ea); border-radius: 6px 6px 0 0;"></div>
      <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 8px; text-align: center;">Software / App</div>
    </div>
    <div style="display: flex; flex-direction: column; align-items: center; flex: 1; height: 100%; justify-content: flex-end;">
      <div style="font-weight: 700; margin-bottom: 6px;">${netCount}</div>
      <div style="width: 48px; height: ${(netCount / maxCat) * 160 + 20}px; background: linear-gradient(180deg, #fb923c, #ea580c); border-radius: 6px 6px 0 0;"></div>
      <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 8px; text-align: center;">Network / VPN</div>
    </div>
  `;

  // Priority counts
  const highCount = store.tickets.filter(t => t.priority === 'High').length;
  const medCount = store.tickets.filter(t => t.priority === 'Medium').length;
  const lowCount = store.tickets.filter(t => t.priority === 'Low').length;
  const totalPrio = highCount + medCount + lowCount || 1;

  prioContainer.innerHTML = `
    <div>
      <div style="display: flex; justify-content: space-between; font-size: 0.85rem; margin-bottom: 4px;">
        <span style="font-weight: 600; color: #e11d48;">High Priority (${highCount})</span>
        <span>${Math.round((highCount / totalPrio) * 100)}%</span>
      </div>
      <div style="height: 10px; background: #e2e8f0; border-radius: var(--radius-full); overflow: hidden;">
        <div style="width: ${(highCount / totalPrio) * 100}%; height: 100%; background: #f43f5e;"></div>
      </div>
    </div>

    <div>
      <div style="display: flex; justify-content: space-between; font-size: 0.85rem; margin-bottom: 4px;">
        <span style="font-weight: 600; color: #d97706;">Medium Priority (${medCount})</span>
        <span>${Math.round((medCount / totalPrio) * 100)}%</span>
      </div>
      <div style="height: 10px; background: #e2e8f0; border-radius: var(--radius-full); overflow: hidden;">
        <div style="width: ${(medCount / totalPrio) * 100}%; height: 100%; background: #f59e0b;"></div>
      </div>
    </div>

    <div>
      <div style="display: flex; justify-content: space-between; font-size: 0.85rem; margin-bottom: 4px;">
        <span style="font-weight: 600; color: #059669;">Low Priority (${lowCount})</span>
        <span>${Math.round((lowCount / totalPrio) * 100)}%</span>
      </div>
      <div style="height: 10px; background: #e2e8f0; border-radius: var(--radius-full); overflow: hidden;">
        <div style="width: ${(lowCount / totalPrio) * 100}%; height: 100%; background: #10b981;"></div>
      </div>
    </div>
  `;
}

// 16. Badge Helpers
function getPriorityBadgeClass(priority) {
  switch (priority.toLowerCase()) {
    case 'high': return 'badge-priority-high';
    case 'medium': return 'badge-priority-medium';
    case 'low': return 'badge-priority-low';
    case 'urgent': return 'badge-priority-urgent';
    default: return 'badge-priority-medium';
  }
}

function getStatusBadgeClass(status) {
  switch (status.toLowerCase()) {
    case 'open': return 'badge-status-open';
    case 'in progress': return 'badge-status-inprogress';
    case 'resolved': return 'badge-status-resolved';
    case 'escalated': return 'badge-status-escalated';
    case 'closed': return 'badge-status-closed';
    default: return 'badge-status-open';
  }
}

function getCategoryBadgeClass(category) {
  switch (category.toLowerCase()) {
    case 'computer': return 'badge-cat-hardware';
    case 'software': return 'badge-cat-software';
    case 'network': return 'badge-cat-network';
    default: return 'badge-cat-hardware';
  }
}

// 17. Slide-Over Drawer Functions (View / Edit Ticket & Record Solutions with RBAC)
function openTicketDrawer(ticketId) {
  const ticket = store.tickets.find(t => t.id === ticketId);
  if (!ticket) return;

  store.currentTicket = ticket;

  document.getElementById('drawerTicketId').textContent = ticket.id;
  document.getElementById('drawerTicketTitle').textContent = ticket.title;

  const catBadge = document.getElementById('drawerCategoryBadge');
  catBadge.textContent = ticket.category;
  catBadge.className = `badge ${getCategoryBadgeClass(ticket.category)}`;

  const prioBadge = document.getElementById('drawerPriorityBadge');
  prioBadge.textContent = ticket.priority;
  prioBadge.className = `badge ${getPriorityBadgeClass(ticket.priority)}`;

  const statBadge = document.getElementById('drawerStatusBadge');
  statBadge.textContent = ticket.status;
  statBadge.className = `badge ${getStatusBadgeClass(ticket.status)}`;

  const statusSelect = document.getElementById('drawerStatusSelect');
  const prioSelect = document.getElementById('drawerPrioritySelect');
  const agentSelect = document.getElementById('drawerAgentSelect');
  const descInput = document.getElementById('drawerTicketDescInput');
  const descEditBadge = document.getElementById('drawerDescEditBadge');
  const solText = document.getElementById('drawerSolutionText');
  const btnSaveSolution = document.getElementById('btnSaveSolution');
  const btnUpdateTicket = document.getElementById('btnUpdateDrawerTicket');
  const roleNotice = document.getElementById('drawerRoleNotice');

  statusSelect.value = ticket.status;
  prioSelect.value = ticket.priority;
  agentSelect.value = ticket.assignedTo;

  document.getElementById('drawerCustomerName').textContent = ticket.customer;
  document.getElementById('drawerCustomerEmail').textContent = ticket.customerEmail || `${ticket.customer.toLowerCase().replace(' ', '.')}@company.com`;
  
  if (descInput) {
    descInput.value = ticket.description || '';
  }
  const descStatic = document.getElementById('drawerTicketDesc');
  if (descStatic) descStatic.textContent = ticket.description || '';

  solText.value = ticket.solution || '';

  const resStatus = document.getElementById('drawerResolutionStatus');
  if (ticket.solution) {
    resStatus.textContent = '✔ Solution Documented';
  } else {
    resStatus.textContent = 'Pending Documentation';
  }

  // Render history
  const historyEl = document.getElementById('drawerActivityHistory');
  if (ticket.history && ticket.history.length > 0) {
    historyEl.innerHTML = ticket.history.map(h => `
      <div style="font-size: 0.8rem; padding: 8px 12px; background: var(--bg-app); border-radius: var(--radius-sm); border-left: 3px solid var(--primary);">
        <span style="font-weight: 600;">${escapeHtml(h.user)}:</span> ${escapeHtml(h.action)}
        <div style="font-size: 0.7rem; color: var(--text-light);">${escapeHtml(h.time)}</div>
      </div>
    `).join('');
  } else {
    historyEl.innerHTML = `<div style="font-size: 0.8rem; color: var(--text-muted);">No recorded changes yet.</div>`;
  }

  // Role-Based Access Control logic for the drawer
  const user = store.currentUser || DEFAULT_USERS[0];
  const role = user.role || 'employee';
  const isComputerIssue = (ticket.category || '').toLowerCase() === 'computer';

  if (role === 'employee') {
    if (isComputerIssue) {
      if (roleNotice) {
        roleNotice.className = 'drawer-role-notice notice-comp-editable';
        roleNotice.innerHTML = `
          <div style="font-size: 1.25rem;">💻</div>
          <div>
            <strong>Computer Hardware Issue (Cause Editable):</strong> As an Employee (${escapeHtml(user.name)}), you are permitted to edit and update the <em>Issue Description / Root Cause</em> for this computer issue. All other fields are locked.
          </div>
        `;
        roleNotice.style.display = 'flex';
      }
      descInput.readOnly = false;
      descInput.disabled = false;
      if (descEditBadge) {
        descEditBadge.textContent = '✏️ Cause Editable by Employee';
        descEditBadge.style.color = '#059669';
      }
      statusSelect.disabled = true;
      prioSelect.disabled = true;
      agentSelect.disabled = true;
      solText.disabled = true;
      if (btnSaveSolution) btnSaveSolution.style.display = 'none';
      if (btnUpdateTicket) {
        btnUpdateTicket.disabled = false;
        btnUpdateTicket.textContent = 'Save Computer Issue Cause';
      }
    } else {
      if (roleNotice) {
        roleNotice.className = 'drawer-role-notice notice-view-only';
        roleNotice.innerHTML = `
          <div style="font-size: 1.25rem;">👁️</div>
          <div>
            <strong>View-Only Ticket (${escapeHtml(ticket.category)}):</strong> Employees can view all tickets in the system, but editing is restricted solely to the cause of <strong>Computer</strong> issues. Use <em>Contact Service Desk</em> for requests.
          </div>
        `;
        roleNotice.style.display = 'flex';
      }
      descInput.readOnly = true;
      descInput.disabled = true;
      if (descEditBadge) {
        descEditBadge.textContent = '🔒 Locked (View Only)';
        descEditBadge.style.color = 'var(--text-muted)';
      }
      statusSelect.disabled = true;
      prioSelect.disabled = true;
      agentSelect.disabled = true;
      solText.disabled = true;
      if (btnSaveSolution) btnSaveSolution.style.display = 'none';
      if (btnUpdateTicket) {
        btnUpdateTicket.disabled = true;
        btnUpdateTicket.textContent = 'Save Changes (Locked)';
      }
    }
  } else if (role === 'service_desk') {
    if (roleNotice) {
      roleNotice.className = 'drawer-role-notice notice-support';
      roleNotice.innerHTML = `
        <div style="font-size: 1.25rem;">🎧</div>
        <div>
          <strong>Service Desk Triage Mode:</strong> You can modify status, prioritize, reassign agents, edit descriptions, or document initial resolutions and escalate to Specialists.
        </div>
      `;
      roleNotice.style.display = 'flex';
    }
    descInput.readOnly = false;
    descInput.disabled = false;
    if (descEditBadge) {
      descEditBadge.textContent = '✏️ Editable';
      descEditBadge.style.color = 'var(--primary)';
    }
    statusSelect.disabled = false;
    prioSelect.disabled = false;
    agentSelect.disabled = false;
    solText.disabled = false;
    if (btnSaveSolution) btnSaveSolution.style.display = 'inline-flex';
    if (btnUpdateTicket) {
      btnUpdateTicket.disabled = false;
      btnUpdateTicket.textContent = 'Save Changes';
    }
  } else if (role === 'specialist') {
    if (roleNotice) {
      roleNotice.className = 'drawer-role-notice notice-support';
      roleNotice.innerHTML = `
        <div style="font-size: 1.25rem;">⚙️</div>
        <div>
          <strong>Specialist Incident Lab:</strong> Tier 2/3 engineering authority. Full control to diagnose, update descriptions, apply verified solutions, and adjust parameters.
        </div>
      `;
      roleNotice.style.display = 'flex';
    }
    descInput.readOnly = false;
    descInput.disabled = false;
    if (descEditBadge) {
      descEditBadge.textContent = '✏️ Editable';
      descEditBadge.style.color = 'var(--primary)';
    }
    statusSelect.disabled = false;
    prioSelect.disabled = false;
    agentSelect.disabled = false;
    solText.disabled = false;
    if (btnSaveSolution) btnSaveSolution.style.display = 'inline-flex';
    if (btnUpdateTicket) {
      btnUpdateTicket.disabled = false;
      btnUpdateTicket.textContent = 'Save Changes';
    }
  } else {
    // super_admin
    if (roleNotice) {
      roleNotice.className = 'drawer-role-notice notice-support';
      roleNotice.innerHTML = `
        <div style="font-size: 1.25rem;">👑</div>
        <div>
          <strong>Super Admin Full Authority:</strong> Complete master privilege to update all ticket parameters, override status, and manage causes and resolutions.
        </div>
      `;
      roleNotice.style.display = 'flex';
    }
    descInput.readOnly = false;
    descInput.disabled = false;
    if (descEditBadge) {
      descEditBadge.textContent = '✏️ Editable (Master)';
      descEditBadge.style.color = '#d97706';
    }
    statusSelect.disabled = false;
    prioSelect.disabled = false;
    agentSelect.disabled = false;
    solText.disabled = false;
    if (btnSaveSolution) btnSaveSolution.style.display = 'inline-flex';
    if (btnUpdateTicket) {
      btnUpdateTicket.disabled = false;
      btnUpdateTicket.textContent = 'Save Changes';
    }
  }

  document.getElementById('ticketDrawerOverlay').classList.add('active');
}

function closeTicketDrawer() {
  document.getElementById('ticketDrawerOverlay').classList.remove('active');
  store.currentTicket = null;
}

function saveDrawerTicketChanges() {
  if (!store.currentTicket) return;

  const user = store.currentUser || DEFAULT_USERS[0];
  const role = user.role || 'employee';
  const isComputerIssue = (store.currentTicket.category || '').toLowerCase() === 'computer';

  if (role === 'employee') {
    if (!isComputerIssue) {
      showToast('Employees can only edit the cause of Computer hardware issues!', 'error');
      return;
    }
    const newDesc = document.getElementById('drawerTicketDescInput').value.trim();
    if (!newDesc) {
      showToast('Please provide a description or cause for the computer issue.', 'error');
      return;
    }

    store.currentTicket.description = newDesc;
    if (!store.currentTicket.history) store.currentTicket.history = [];
    store.currentTicket.history.push({
      user: `${user.name} (Employee)`,
      action: `Updated Computer issue cause/description: "${newDesc.length > 50 ? newDesc.substring(0, 50) + '...' : newDesc}"`,
      time: 'Just now'
    });

    store.activities.unshift({
      iconType: 'avatar',
      avatarUser: user.name,
      title: 'Computer Issue Cause Updated',
      desc: `${user.name} updated the cause of Computer ticket ${store.currentTicket.id}`,
      time: 'Just now'
    });

    const ticketId = store.currentTicket.id;
    store.save();
    renderAll();
    closeTicketDrawer();
    showToast(`Computer ticket ${ticketId} cause updated successfully!`);
    return;
  }

  // For service_desk, specialist, and super_admin:
  const newStatus = document.getElementById('drawerStatusSelect').value;
  const newPriority = document.getElementById('drawerPrioritySelect').value;
  const newAgent = document.getElementById('drawerAgentSelect').value;
  const newDesc = document.getElementById('drawerTicketDescInput').value.trim();

  store.currentTicket.status = newStatus;
  store.currentTicket.priority = newPriority;
  store.currentTicket.assignedTo = newAgent;
  if (newDesc) store.currentTicket.description = newDesc;

  if (!store.currentTicket.history) store.currentTicket.history = [];
  store.currentTicket.history.push({
    user: `${user.name} (${ROLE_CONFIG[role]?.label || role})`,
    action: `Updated status to ${newStatus}, priority to ${newPriority}, assigned to ${newAgent}`,
    time: 'Just now'
  });

  store.activities.unshift({
    iconType: 'avatar',
    avatarUser: newAgent,
    title: newAgent,
    desc: `Updated ticket ${store.currentTicket.id} to ${newStatus.toLowerCase()}`,
    time: 'Just now'
  });

  const ticketId = store.currentTicket.id;
  store.save();
  renderAll();
  closeTicketDrawer();
  showToast(`Ticket ${ticketId} updated successfully!`);
}

function saveTicketSolution() {
  if (!store.currentTicket) return;

  const user = store.currentUser || DEFAULT_USERS[0];
  const role = user.role || 'employee';

  if (role === 'employee') {
    showToast('Employees cannot record official resolutions. Contact Service Desk or Specialist.', 'error');
    return;
  }

  const solution = document.getElementById('drawerSolutionText').value.trim();
  if (!solution) {
    alert(store.lang === 'km' ? 'សូមបញ្ចូលព័ត៌មានលម្អិតអំពីដំណោះស្រាយ' : 'Please provide resolution details before saving.');
    return;
  }

  store.currentTicket.solution = solution;
  store.currentTicket.status = 'Resolved';

  if (!store.currentTicket.history) store.currentTicket.history = [];
  store.currentTicket.history.push({
    user: `${user.name} (${ROLE_CONFIG[role]?.label || role})`,
    action: `Recorded solution and resolved ticket: "${solution.substring(0, 45)}..."`,
    time: 'Just now'
  });

  store.activities.unshift({
    iconType: 'avatar',
    avatarUser: user.name,
    title: 'Ticket Resolved',
    desc: `${user.name} resolved ticket ${store.currentTicket.id}`,
    time: 'Just now'
  });

  const ticketId = store.currentTicket.id;
  store.save();
  renderAll();
  closeTicketDrawer();
  showToast(store.lang === 'km' ? 'បានកត់ត្រាដំណោះស្រាយ និងដោះស្រាយសំបុត្ររួចរាល់!' : `Solution recorded and ticket ${ticketId} marked Resolved!`);
}

// Contact Service Desk Handler Functions
function openContactServiceDeskModal() {
  const modal = document.getElementById('contactServiceDeskModal');
  if (modal) {
    modal.classList.add('active');
    const input = document.getElementById('csdSubject');
    if (input) input.focus();
  }
}

function closeContactServiceDeskModal() {
  const modal = document.getElementById('contactServiceDeskModal');
  if (modal) modal.classList.remove('active');
}

function handleContactServiceDeskSubmit() {
  const subject = document.getElementById('csdSubject').value.trim();
  const category = document.getElementById('csdCategory').value;
  const priority = document.getElementById('csdPriority').value;
  const message = document.getElementById('csdMessage').value.trim();

  if (!subject || !message) {
    showToast('Please fill in both Subject and Message.', 'error');
    return;
  }

  const user = store.currentUser || DEFAULT_USERS[0];
  const nextNumber = 1000 + store.tickets.length + Math.floor(Math.random() * 90) + 1;
  const newTicketId = `#${nextNumber}`;

  const newTicket = {
    id: newTicketId,
    title: subject,
    customer: user.name,
    customerEmail: user.email,
    category: category,
    priority: priority,
    assignedTo: 'Peter Parker', // First responder at Service Desk
    status: 'Open',
    description: message,
    solution: '',
    createdAt: 'Just now',
    history: [
      { user: `${user.name} (Employee)`, action: 'Dispatched direct request to Service Desk', time: 'Just now' },
      { user: 'System', action: 'Auto-routed to Peter Parker (Service Desk Dispatch)', time: 'Just now' }
    ]
  };

  store.tickets.unshift(newTicket);

  store.activities.unshift({
    iconType: 'avatar',
    avatarUser: user.name,
    title: 'Service Desk Request',
    desc: `${user.name} sent request "${subject}" to Service Desk`,
    time: 'Just now'
  });

  store.save();
  closeContactServiceDeskModal();
  document.getElementById('contactServiceDeskForm')?.reset();
  renderAll();
  showToast(`🎧 Request ${newTicketId} dispatched to Service Desk! Agent Peter Parker notified.`);
}

// 18. New Ticket Modal Functions
function openNewTicketModal(prefill = {}) {
  const form = document.getElementById('newTicketForm');
  form.reset();

  const customerInput = document.getElementById('newTicketCustomer');
  if (customerInput && store.currentUser) {
    customerInput.value = store.currentUser.name;
  }

  if (prefill.subject) document.getElementById('newTicketSubject').value = prefill.subject;
  if (prefill.category) document.getElementById('newTicketCategory').value = prefill.category;
  if (prefill.priority) document.getElementById('newTicketPriority').value = prefill.priority;
  if (prefill.desc) document.getElementById('newTicketDesc').value = prefill.desc;

  document.getElementById('newTicketModal').classList.add('active');
}

function closeNewTicketModal() {
  document.getElementById('newTicketModal').classList.remove('active');
}

function createNewTicket() {
  const subject = document.getElementById('newTicketSubject').value.trim();
  const category = document.getElementById('newTicketCategory').value;
  const priority = document.getElementById('newTicketPriority').value;
  const customer = document.getElementById('newTicketCustomer').value.trim();
  const agent = document.getElementById('newTicketAgent').value;
  const desc = document.getElementById('newTicketDesc').value.trim();

  const newId = '#' + (1500 + store.tickets.length + Math.floor(Math.random() * 50));

  const newTicket = {
    id: newId,
    title: subject,
    customer: customer,
    customerEmail: `${customer.toLowerCase().replace(/[^a-z0-9]/g, '.')}@wayne-corp.com`,
    category: category,
    priority: priority,
    assignedTo: agent,
    status: 'Open',
    description: desc,
    solution: '',
    createdAt: 'Just now',
    history: [
      { user: customer, action: `Created ticket with ${priority} priority`, time: 'Just now' }
    ]
  };

  store.tickets.unshift(newTicket);

  store.activities.unshift({
    iconType: 'icon',
    title: 'New Ticket',
    desc: `${subject.substring(0, 30)}...`,
    time: 'Just now'
  });

  store.save();
  renderAll();
  closeNewTicketModal();
  showToast(store.lang === 'km' ? `Ticket ${newId} ត្រូវបានបង្កើតដោយជោគជ័យ!` : `Ticket ${newId} created successfully!`);
}

// 19. Customize Dashboard Modal
function openCustomizeModal() {
  document.getElementById('customizeModal').classList.add('active');
}

function closeCustomizeModal() {
  document.getElementById('customizeModal').classList.remove('active');
}

function resetToDefaultData() {
  if (confirm('Are you sure you want to reset all data back to the original demo values?')) {
    store.resetAll();
    renderAll();
    closeCustomizeModal();
    showToast('Reset data to screenshot default');
  }
}

function filterByAgent(agentName) {
  switchView('tickets');
  const searchInput = document.getElementById('globalSearchInput');
  if (searchInput) {
    searchInput.value = agentName;
    store.searchQuery = agentName.toLowerCase();
    renderFullTicketsTable();
  }
}

// 20. Diagnostics & Testing Suite Simulation (សាកល្បងមុខងារ & បង្កើតរបាយការណ៍កំហុស)
function runDiagnosticTest(type) {
  const user = store.currentUser || DEFAULT_USERS[0];
  if (user.role === 'employee') {
    showToast(
      store.lang === 'km'
        ? '⚠️ មន្ទីរពិសោធន៍ធ្វើតេស្តកំណត់សម្រាប់តែ Specialist និង Super Admin ប៉ុណ្ណោះ។'
        : '⚠️ Diagnostic Lab testing is restricted to Technical Specialists and Super Admins.',
      'error'
    );
    return;
  }

  const bar = document.getElementById(`bar${capitalize(type)}`);
  const prog = document.getElementById(`prog${capitalize(type)}`);
  const res = document.getElementById(`res${capitalize(type)}`);
  const btnTicket = document.getElementById(`btnTicket${capitalize(type)}`);

  if (!bar || !prog || !res) return;

  prog.style.display = 'block';
  res.style.display = 'none';
  if (btnTicket) btnTicket.style.display = 'none';
  bar.style.width = '0%';

  let percent = 0;
  const interval = setInterval(() => {
    percent += 20;
    bar.style.width = percent + '%';

    if (percent >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        prog.style.display = 'none';
        res.style.display = 'block';

        if (type === 'network') {
          res.className = 'diag-result fail';
          res.innerHTML = `<strong>❌ Gateway Latency High:</strong> Packet loss 14.8% on gateway 192.168.1.1. DNS resolve time > 1200ms.`;
          if (btnTicket) btnTicket.style.display = 'inline-flex';
        } else if (type === 'hardware') {
          res.className = 'diag-result fail';
          res.innerHTML = `<strong>⚠️ CPU Thermal Warning:</strong> Core temperature 89°C under 60% load. Fan sensor RPM degradation detected.`;
          if (btnTicket) btnTicket.style.display = 'inline-flex';
        } else {
          res.className = 'diag-result fail';
          res.innerHTML = `<strong>❌ Database Connection Timeout:</strong> ERP worker service pool depleted (98 connections in wait state).`;
          if (btnTicket) btnTicket.style.display = 'inline-flex';
        }
        showToast(`Diagnostic test completed for ${type}`);
      }, 300);
    }
  }, 120);
}

function createTicketFromDiag(type) {
  if (type === 'network') {
    openNewTicketModal({
      subject: 'Critical: Gateway 192.168.1.1 packet loss 14.8% & DNS slow',
      category: 'Network',
      priority: 'High',
      desc: 'Automatic diagnostic test detected severe packet degradation on core switch. Immediate subnet routing verification needed.'
    });
  } else if (type === 'hardware') {
    openNewTicketModal({
      subject: 'Thermal Warning: Workstation CPU core hitting 89°C',
      category: 'Computer',
      priority: 'Medium',
      desc: 'Hardware diagnostic test indicated cooling fan degradation and thermal throttling. Physical inspection and heatsink repasting required.'
    });
  } else {
    openNewTicketModal({
      subject: 'ERP Application Server DB pool exhaustion',
      category: 'Software',
      priority: 'High',
      desc: 'Software diagnostics found 98 locked threads in connection pool causing app freezes. Restart worker pool and inspect deadlock queries.'
    });
  }
}

// 21. CSV Export Functions
function exportTicketsCSV() {
  const headers = ['Ticket ID', 'Title', 'Category', 'Customer', 'Priority', 'Assigned To', 'Status', 'Created At', 'Solution'];
  const rows = store.tickets.map(t => [
    `"${t.id}"`,
    `"${t.title.replace(/"/g, '""')}"`,
    `"${t.category}"`,
    `"${t.customer}"`,
    `"${t.priority}"`,
    `"${t.assignedTo}"`,
    `"${t.status}"`,
    `"${t.createdAt}"`,
    `"${(t.solution || '').replace(/"/g, '""')}"`
  ]);

  const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `helpdesk_incident_report_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  showToast('Exported IT incident report to CSV');
}

function exportTeamStatsCSV() {
  const headers = ['Agent Name', 'Avg Response Time', 'Resolution Rate', 'Pending Tickets'];
  const rows = store.agents.map(a => [
    `"${a.name}"`,
    `"${a.responseTime}"`,
    `"${a.resRate}"`,
    `"${a.pending}"`
  ]);

  const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `team_performance_report_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  showToast('Exported team performance report to CSV');
}

// 22. Toast Notification UI
function showToast(msg, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  const icon = type === 'error' ? '⚠️' : '🔔';
  if (type === 'error') {
    toast.style.borderColor = 'rgba(239, 68, 68, 0.5)';
  }

  toast.innerHTML = `
    <span style="font-size: 1.1rem;">${icon}</span>
    <span>${msg}</span>
  `;

  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// ================= USER & ROLE MANAGEMENT LOGIC (4 ROLES) =================
function renderUsersView() {
  const usersTbody = document.getElementById('usersTableBody');
  const roleAlertBanner = document.getElementById('roleAlertBanner');
  const totalUsersEl = document.getElementById('totalUsersCount');
  const totalAdminsEl = document.getElementById('totalAdminsCount');

  if (totalUsersEl) totalUsersEl.textContent = store.users.length;
  const adminCount = store.users.filter(u => u.role === 'super_admin').length;
  if (totalAdminsEl) totalAdminsEl.textContent = adminCount;

  const currentUser = store.currentUser || DEFAULT_USERS[0];
  const isSuperAdmin = currentUser.role === 'super_admin';

  // Render Role Alert Banner
  if (roleAlertBanner) {
    if (isSuperAdmin) {
      roleAlertBanner.className = 'role-alert-banner banner-admin';
      roleAlertBanner.innerHTML = `
        <div style="font-size: 1.6rem;">👑</div>
        <div style="flex: 1;">
          <div style="font-weight: 700; color: #1e3a8a; font-size: 0.95rem;">
            ${store.lang === 'km' ? 'សិទ្ធិ Super Admin កំពុងដំណើរការ:' : 'Super Admin Authority Active:'} 
            <span style="color: #2563eb;">${escapeHtml(currentUser.name)}</span> (${escapeHtml(currentUser.email)})
          </div>
          <div style="font-size: 0.82rem; color: #3b82f6; margin-top: 3px;">
            ${store.lang === 'km' 
              ? 'អ្នកជា Super Admin តែមួយគត់ដែលអាចកែប្រែ ឬចាត់តាំងតួនាទី (Super Admin, Specialist, Service Desk, Employee) ដល់អ្នកប្រើប្រាស់ទាំងអស់។'
              : 'You have master authority: only Super Admin can assign or change roles (Super Admin, Specialist, Service Desk, Employee) and register staff.'}
          </div>
        </div>
      `;
    } else {
      const cfg = ROLE_CONFIG[currentUser.role] || ROLE_CONFIG['employee'];
      roleAlertBanner.className = 'role-alert-banner banner-user';
      roleAlertBanner.innerHTML = `
        <div style="font-size: 1.6rem;">🔒</div>
        <div style="flex: 1;">
          <div style="font-weight: 700; color: #92400e; font-size: 0.95rem;">
            Logged in as ${cfg.icon} ${cfg.label}: 
            <span style="color: #d97706;">${escapeHtml(currentUser.name)}</span> (${escapeHtml(currentUser.email)})
          </div>
          <div style="font-size: 0.82rem; color: #b45309; margin-top: 3px;">
            ⚠️ <strong>Role Management Restricted:</strong> Only <strong>Super Admin (chengrathana14@gmail.com)</strong> can promote, demote, or assign roles. Use "Switch Account" to log in as Super Admin.
          </div>
        </div>
      `;
    }
  }

  if (!usersTbody) return;

  usersTbody.innerHTML = store.users.map(u => {
    const isMaster = u.email.toLowerCase() === MASTER_ADMIN_EMAIL.toLowerCase();
    const isSelf = currentUser.id === u.id;
    const avatarUri = getUserAvatar(u);
    const roleCfg = ROLE_CONFIG[u.role] || ROLE_CONFIG['employee'];

    // Badges
    const roleBadge = `<span class="${roleCfg.badgeClass}">${roleCfg.icon} ${roleCfg.label}</span>`;

    let accessTypeBadge = '';
    if (isMaster) {
      accessTypeBadge = `<span class="badge-type-primary">Primary Super Admin</span>`;
    } else if (u.role === 'super_admin') {
      accessTypeBadge = `<span class="badge-type-promoted">Promoted Super Admin</span>`;
    } else if (u.role === 'specialist') {
      accessTypeBadge = `<span class="badge-type-standard" style="background:#f3e8ff; color:#7e22ce;">Tier 2/3 Specialist</span>`;
    } else if (u.role === 'service_desk') {
      accessTypeBadge = `<span class="badge-type-standard" style="background:#eff6ff; color:#1d4ed8;">Tier 1 Service Desk</span>`;
    } else {
      accessTypeBadge = `<span class="badge-type-standard">Employee (Standard)</span>`;
    }

    // Role management actions
    let actionButtons = '';
    if (isMaster) {
      actionButtons += `<span class="badge-active-user" style="margin-right: 8px;">Master Account</span>`;
    } else if (isSuperAdmin) {
      // Super admin can click "Promote" to give position or delete
      actionButtons += `
        <button class="btn btn-primary btn-xs btn-promote-glow" style="margin-right: 8px;" onclick="openPromoteUserModal('${u.id}')" title="Promote or assign new position">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          Promote
        </button>
        <button class="btn btn-outline btn-xs text-danger" style="margin-right: 8px;" onclick="deleteUser('${u.id}')" title="Delete User">✕</button>
      `;
    } else {
      // Non-super-admin is locked
      actionButtons += `
        <button class="btn btn-disabled-lock btn-xs" style="margin-right: 8px;" onclick="alertNonAdminPromote()" title="Only Super Admin can promote users">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          Promote (Locked)
        </button>
      `;
    }

    // Switch Account button
    if (isSelf) {
      actionButtons += `<span class="badge-active-user">✓ Logged In</span>`;
    } else {
      actionButtons += `<button class="btn btn-outline btn-xs" onclick="switchCurrentUser('${u.id}')">${t('btn_switch_to') || 'Login As'}</button>`;
    }

    return `
      <tr>
        <td>
          <div class="user-cell">
            ${renderAvatarImg(avatarUri, u.name, 'user-avatar')}
            <div>
              <div class="user-cell-name">${escapeHtml(u.name)} ${isMaster ? '<span style="color:#f59e0b;" title="Primary Super Admin">👑</span>' : ''}</div>
              <div class="user-cell-sub">${escapeHtml(u.email)}</div>
            </div>
          </div>
        </td>
        <td>
          <span style="font-size: 0.85rem; color: var(--text-main); font-weight: 500;">${escapeHtml(u.department || 'HelpDesk')}</span>
        </td>
        <td>${roleBadge}</td>
        <td>${accessTypeBadge}</td>
        <td style="text-align: right; white-space: nowrap;">
          ${actionButtons}
        </td>
      </tr>
    `;
  }).join('');
}

function changeUserRole(userId, newRole) {
  if (!store.currentUser || store.currentUser.role !== 'super_admin') {
    alertNonAdminPromote();
    return;
  }

  const target = store.users.find(u => u.id === userId);
  if (!target) return;

  if (target.email.toLowerCase() === MASTER_ADMIN_EMAIL.toLowerCase()) {
    showToast('Cannot change role of Primary Super Admin (chengrathana14@gmail.com)!', 'error');
    renderUsersView();
    return;
  }

  target.role = newRole;
  if (store.currentUser.id === target.id) {
    store.currentUser = target;
  }
  store.save();

  const roleLabel = ROLE_CONFIG[newRole]?.label || newRole;
  store.activities.unshift({
    iconType: 'avatar',
    avatarUser: store.currentUser.name,
    title: 'User Role Changed',
    desc: `${store.currentUser.name} changed ${target.name}'s role to ${roleLabel}`,
    time: 'Just now'
  });

  renderAll();
  showToast(`🎉 ${target.name}'s role updated to ${roleLabel} by Super Admin!`);
}

// Interactive Promotion & Position Assignment Dialog
function openPromoteUserModal(userId) {
  if (!store.currentUser || store.currentUser.role !== 'super_admin') {
    alertNonAdminPromote();
    return;
  }

  const target = store.users.find(u => u.id === userId);
  if (!target) return;

  if (target.email.toLowerCase() === MASTER_ADMIN_EMAIL.toLowerCase()) {
    showToast('Cannot modify role of Primary Super Admin (chengrathana14@gmail.com)!', 'error');
    return;
  }

  const idInput = document.getElementById('promoteUserId');
  const nameEl = document.getElementById('promoteUserName');
  const emailEl = document.getElementById('promoteUserEmail');
  const avatarPreview = document.getElementById('promoteUserAvatarPreview');
  const currentBadgeEl = document.getElementById('promoteUserCurrentBadge');
  const roleSelect = document.getElementById('promoteNewRole');
  const reasonInput = document.getElementById('promoteReason');

  if (idInput) idInput.value = target.id;
  if (nameEl) nameEl.textContent = target.name;
  if (emailEl) emailEl.textContent = target.email;

  if (avatarPreview) {
    avatarPreview.innerHTML = renderAvatarImg(getUserAvatar(target), target.name, 'user-avatar');
  }

  if (currentBadgeEl) {
    const currCfg = ROLE_CONFIG[target.role] || ROLE_CONFIG['employee'];
    currentBadgeEl.innerHTML = `<span class="${currCfg.badgeClass}">${currCfg.icon} ${currCfg.label}</span>`;
  }

  if (roleSelect) {
    // Intelligently suggest the next promotion step
    if (target.role === 'employee') roleSelect.value = 'service_desk';
    else if (target.role === 'service_desk') roleSelect.value = 'specialist';
    else if (target.role === 'specialist') roleSelect.value = 'super_admin';
    else roleSelect.value = target.role;
  }

  if (reasonInput) reasonInput.value = '';

  const modal = document.getElementById('promoteUserModal');
  if (modal) modal.classList.add('active');
}

function closePromoteUserModal() {
  const modal = document.getElementById('promoteUserModal');
  if (modal) modal.classList.remove('active');
}

function handlePromoteUserSubmit() {
  const userId = document.getElementById('promoteUserId')?.value;
  const newRole = document.getElementById('promoteNewRole')?.value;
  const reason = document.getElementById('promoteReason')?.value.trim();

  if (!userId || !newRole) return;

  if (!store.currentUser || store.currentUser.role !== 'super_admin') {
    alertNonAdminPromote();
    return;
  }

  const target = store.users.find(u => u.id === userId);
  if (!target) return;

  if (target.email.toLowerCase() === MASTER_ADMIN_EMAIL.toLowerCase()) {
    showToast('Cannot change role of Primary Super Admin (chengrathana14@gmail.com)!', 'error');
    closePromoteUserModal();
    return;
  }

  const oldRole = target.role;
  target.role = newRole;

  if (store.currentUser.id === target.id) {
    store.currentUser = target;
  }

  store.save();

  const newRoleCfg = ROLE_CONFIG[newRole] || ROLE_CONFIG['employee'];
  const logDesc = reason 
    ? `${store.currentUser.name} promoted ${target.name} to ${newRoleCfg.label} (Note: ${reason})`
    : `${store.currentUser.name} promoted ${target.name} to ${newRoleCfg.label}`;

  store.activities.unshift({
    iconType: 'avatar',
    avatarUser: store.currentUser.name,
    title: 'Position Promotion',
    desc: logDesc,
    time: 'Just now'
  });

  closePromoteUserModal();
  renderAll();

  showToast(`🎉 ${target.name} has been promoted to ${newRoleCfg.icon} ${newRoleCfg.label} by Super Admin!`);
}

function promoteUserToAdmin(userId) {
  changeUserRole(userId, 'super_admin');
}

function alertNonAdminPromote() {
  showToast(
    store.lang === 'km'
      ? '⚠️ ការបដិសេធសិទ្ធិ: មានតែ Super Admin (chengrathana14@gmail.com) ទេដែលអាចកែប្រែតួនាទីបាន!'
      : '⚠️ Access Denied: Only Super Admin (chengrathana14@gmail.com) can assign or change user roles!',
    'error'
  );
}

function demoteUser(userId) {
  changeUserRole(userId, 'employee');
}

function deleteUser(userId) {
  if (!store.currentUser || store.currentUser.role !== 'super_admin') {
    showToast('Permission Denied: Only Super Admin can delete users!', 'error');
    return;
  }

  const target = store.users.find(u => u.id === userId);
  if (!target) return;

  if (target.email.toLowerCase() === MASTER_ADMIN_EMAIL.toLowerCase()) {
    showToast('Cannot delete the Primary Super Admin!', 'error');
    return;
  }

  if (confirm(`Are you sure you want to delete user ${target.name} (${target.email})?`)) {
    store.users = store.users.filter(u => u.id !== userId);
    if (store.currentUser.id === userId) {
      store.currentUser = store.users[0];
    }
    store.save();
    renderAll();
    showToast(`User ${target.name} removed.`);
  }
}

function switchCurrentUser(userId) {
  const target = store.users.find(u => u.id === userId);
  if (!target) return;

  store.currentUser = target;
  localStorage.setItem('helpdesk_current_user_id', target.id);
  store.save();

  closeSwitchUserModal();
  renderAll();

  const roleLabel = ROLE_CONFIG[target.role]?.label || target.role;
  showToast(
    store.lang === 'km'
      ? `បានប្តូរទៅគណនី: ${target.name} (${roleLabel})`
      : `Active account switched to: ${target.name} (${roleLabel})`
  );
}

function openCreateUserModal() {
  const modal = document.getElementById('createUserModal');
  const roleSelect = document.getElementById('newUserRole');
  const roleHelpNote = document.getElementById('roleHelpNote');

  if (roleSelect) {
    if (store.currentUser && store.currentUser.role === 'super_admin') {
      roleSelect.disabled = false;
      if (roleHelpNote) {
        roleHelpNote.textContent = 'As Super Admin, you can assign any role (Employee, Service Desk, Specialist, Super Admin).';
        roleHelpNote.style.color = 'var(--text-muted)';
      }
    } else {
      roleSelect.value = 'employee';
      roleSelect.disabled = true;
      if (roleHelpNote) {
        roleHelpNote.textContent = 'Notice: Only Super Admin (chengrathana14@gmail.com) can assign elevated roles. Locked to Employee.';
        roleHelpNote.style.color = '#d97706';
      }
    }
  }

  if (modal) modal.classList.add('active');
}

function closeCreateUserModal() {
  document.getElementById('createUserModal')?.classList.remove('active');
}

function handleCreateUserFormSubmit() {
  const nameInput = document.getElementById('newUserName');
  const emailInput = document.getElementById('newUserEmail');
  const deptInput = document.getElementById('newUserDepartment');
  const roleSelect = document.getElementById('newUserRole');

  if (!nameInput || !emailInput) return;

  const name = nameInput.value.trim();
  const email = emailInput.value.trim().toLowerCase();
  const dept = deptInput ? deptInput.value : 'HelpDesk';
  let role = roleSelect ? roleSelect.value : 'employee';

  if (!name || !email) {
    showToast('Please fill in both Name and Email.', 'error');
    return;
  }

  if (store.users.some(u => u.email.toLowerCase() === email)) {
    showToast(`User with email "${email}" already exists!`, 'error');
    return;
  }

  // Security check: only super_admin can create elevated roles directly
  if (role !== 'employee' && (!store.currentUser || store.currentUser.role !== 'super_admin')) {
    role = 'employee';
    showToast('Notice: Only Super Admin can assign elevated roles. Account created as Employee.');
  }

  const newUser = {
    id: 'usr_' + Date.now(),
    name: name,
    email: email,
    role: role,
    department: dept,
    isPrimaryAdmin: false,
    createdAt: 'Just now'
  };

  store.users.push(newUser);
  store.save();

  store.activities.unshift({
    iconType: 'avatar',
    avatarUser: store.currentUser.name,
    title: 'New User Registered',
    desc: `${store.currentUser.name} registered user ${name} (${ROLE_CONFIG[role]?.label || role})`,
    time: 'Just now'
  });

  closeCreateUserModal();
  document.getElementById('createUserForm')?.reset();
  renderAll();
  showToast(`User "${name}" created successfully!`);
}

function openSwitchUserModal() {
  const container = document.getElementById('switchUserCardsContainer');
  if (container) {
    container.innerHTML = store.users.map(u => {
      const isCurrent = store.currentUser && store.currentUser.id === u.id;
      const isMaster = u.email.toLowerCase() === MASTER_ADMIN_EMAIL.toLowerCase();
      const roleCfg = ROLE_CONFIG[u.role] || ROLE_CONFIG['employee'];
      return `
        <div class="switch-user-card ${isCurrent ? 'current' : ''}">
          <div style="display: flex; align-items: center; gap: 12px;">
            ${renderAvatarImg(getUserAvatar(u), u.name, 'user-avatar')}
            <div>
              <div style="font-weight: 600; font-size: 0.9rem; color: var(--text-main);">
                ${escapeHtml(u.name)} ${isMaster ? '<span style="color: #f59e0b;">👑</span>' : ''}
              </div>
              <div style="font-size: 0.76rem; color: var(--text-muted);">${escapeHtml(u.email)}</div>
              <div style="margin-top: 4px; display: flex; align-items: center; gap: 6px;">
                <span class="${roleCfg.badgeClass}" style="font-size: 0.68rem; padding: 1px 7px;">
                  ${roleCfg.icon} ${roleCfg.label}
                </span>
                <span style="font-size: 0.72rem; color: var(--text-muted);">
                  ${escapeHtml(u.department || 'General')}
                </span>
              </div>
            </div>
          </div>
          <div>
            ${isCurrent 
              ? '<span class="badge-active-user">✓ Active</span>' 
              : `<button class="btn btn-outline btn-xs" onclick="switchCurrentUser('${u.id}')">Switch to User</button>`}
          </div>
        </div>
      `;
    }).join('');
  }
  document.getElementById('switchUserModal')?.classList.add('active');
}

function closeSwitchUserModal() {
  document.getElementById('switchUserModal')?.classList.remove('active');
}

// Expose modal and user management functions globally for inline HTML handlers
window.openCreateUserModal = openCreateUserModal;
window.closeCreateUserModal = closeCreateUserModal;
window.openSwitchUserModal = openSwitchUserModal;
window.closeSwitchUserModal = closeSwitchUserModal;
window.openPromoteUserModal = openPromoteUserModal;
window.closePromoteUserModal = closePromoteUserModal;
window.handlePromoteUserSubmit = handlePromoteUserSubmit;
window.openContactServiceDeskModal = openContactServiceDeskModal;
window.closeContactServiceDeskModal = closeContactServiceDeskModal;
window.changeUserRole = changeUserRole;
window.promoteUserToAdmin = promoteUserToAdmin;
window.alertNonAdminPromote = alertNonAdminPromote;
window.demoteUser = demoteUser;
window.deleteUser = deleteUser;
window.switchCurrentUser = switchCurrentUser;
window.handleAvatarError = handleAvatarError;
window.renderAvatarImg = renderAvatarImg;
