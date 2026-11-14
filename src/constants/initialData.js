// HelpDesk - Initial Seed Data (Tickets, Agents, Activities)

export const DEFAULT_AGENTS = [
  { name: 'Bruce Wayne', responseTime: '1.2 hours', resRate: '90 %', pending: 8 },
  { name: 'Peter Parker', responseTime: '1.5 hours', resRate: '80 %', pending: 7 },
  { name: 'Sung Jinwoo', responseTime: '1.1 hours', resRate: '95 %', pending: 5 },
  { name: 'Harry Potter', responseTime: '1.7 hours', resRate: '85 %', pending: 10 }
];

export const DEFAULT_TICKETS = [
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

export const DEFAULT_ACTIVITIES = [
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
