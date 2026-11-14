// HelpDesk - Roles, Avatars & Master Configuration

export const MASTER_ADMIN_EMAIL = 'chengrathana14@gmail.com';

export const ROLES = {
  SUPER_ADMIN: 'super_admin',
  SPECIALIST: 'specialist',
  SERVICE_DESK: 'service_desk',
  EMPLOYEE: 'employee'
};

export const ROLE_CONFIG = {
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

export const AVATARS = {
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

export function svgToBase64(svg) {
  if (typeof btoa === 'function') {
    try {
      return 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svg.trim())));
    } catch {
      // fallback
    }
  }
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg.trim());
}

export function generateInitialsAvatar(name, color = '#2563eb') {
  const initial = name ? name.trim().charAt(0).toUpperCase() : 'U';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="${color}"/><text x="50" y="64" font-size="40" font-family="system-ui,-apple-system,sans-serif" font-weight="700" fill="#ffffff" text-anchor="middle">${initial}</text></svg>`;
  return svgToBase64(svg);
}

export function getUserAvatar(user) {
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

export const DEFAULT_USERS = [
  {
    id: 'usr_master_admin',
    name: 'Cheng Rathana',
    email: 'chengrathana14@gmail.com',
    password: 'Admin@12345',
    role: 'super_admin',
    department: 'IT Administration & Security',
    isPrimaryAdmin: true,
    createdAt: 'System Initialization'
  },
  {
    id: 'usr_bruce_wayne',
    name: 'Bruce Wayne',
    email: 'bruce.wayne@wayne-corp.com',
    password: 'Specialist@123',
    role: 'specialist',
    department: 'Hardware Support',
    isPrimaryAdmin: false,
    createdAt: '2 days ago'
  },
  {
    id: 'usr_sung_jinwoo',
    name: 'Sung Jinwoo',
    email: 'sung.jinwoo@wayne-corp.com',
    password: 'Specialist@123',
    role: 'specialist',
    department: 'Software Engineering',
    isPrimaryAdmin: false,
    createdAt: '4 days ago'
  },
  {
    id: 'usr_peter_parker',
    name: 'Peter Parker',
    email: 'peter.parker@wayne-corp.com',
    password: 'Desk@123',
    role: 'service_desk',
    department: 'Network Operations',
    isPrimaryAdmin: false,
    createdAt: '3 days ago'
  },
  {
    id: 'usr_harry_potter',
    name: 'Harry Potter',
    email: 'harry.potter@wayne-corp.com',
    password: 'Desk@123',
    role: 'service_desk',
    department: 'HelpDesk Tier 1',
    isPrimaryAdmin: false,
    createdAt: '5 days ago'
  },
  {
    id: 'usr_john_smith',
    name: 'John Smith',
    email: 'john.smith@wayne-corp.com',
    password: 'Employee@123',
    role: 'employee',
    department: 'Operations',
    isPrimaryAdmin: false,
    createdAt: '1 week ago'
  },
  {
    id: 'usr_jane_doe',
    name: 'Jane Doe',
    email: 'jane.doe@wayne-corp.com',
    password: 'Employee@123',
    role: 'employee',
    department: 'Finance & Payroll',
    isPrimaryAdmin: false,
    createdAt: '1 week ago'
  }
];
