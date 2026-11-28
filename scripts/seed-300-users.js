/**
 * HelpDesk — 300 User Seed Script
 * Paste this entire script into your browser DevTools Console (F12 → Console tab)
 * while the app is open. Then refresh the page.
 */
(function seedUsers() {
  const MASTER_ADMIN_EMAIL = 'chengrathana14@gmail.com';

  const firstNames = [
    'James','Mary','John','Patricia','Robert','Jennifer','Michael','Linda',
    'William','Barbara','David','Elizabeth','Richard','Susan','Joseph','Jessica',
    'Thomas','Sarah','Charles','Karen','Christopher','Lisa','Daniel','Nancy',
    'Matthew','Betty','Anthony','Margaret','Mark','Sandra','Donald','Ashley',
    'Steven','Dorothy','Paul','Kimberly','Andrew','Emily','Joshua','Donna',
    'Kenneth','Michelle','Kevin','Carol','Brian','Amanda','George','Melissa',
    'Timothy','Deborah','Ronald','Stephanie','Edward','Rebecca','Jason','Sharon',
    'Jeffrey','Laura','Ryan','Cynthia','Jacob','Kathleen','Gary','Amy',
    'Nicholas','Angela','Eric','Shirley','Jonathan','Anna','Stephen','Brenda',
    'Larry','Pamela','Justin','Emma','Scott','Nicole','Brandon','Helen',
    'Benjamin','Samantha','Samuel','Katherine','Raymond','Christine','Gregory',
    'Debra','Frank','Rachel','Alexander','Carolyn','Patrick','Janet','Jack',
    'Catherine','Dennis','Maria','Jerry','Heather','Tyler','Diane','Aaron',
    'Olivia','Jose','Julie','Adam','Joyce','Nathan','Victoria','Henry',
    'Kelly','Zachary','Christina','Douglas','Lauren','Peter','Joan','Kyle'
  ];

  const lastNames = [
    'Smith','Johnson','Williams','Brown','Jones','Garcia','Miller','Davis',
    'Rodriguez','Martinez','Hernandez','Lopez','Gonzalez','Wilson','Anderson',
    'Thomas','Taylor','Moore','Jackson','Martin','Lee','Perez','Thompson',
    'White','Harris','Sanchez','Clark','Ramirez','Lewis','Robinson','Walker',
    'Young','Allen','King','Wright','Scott','Torres','Nguyen','Hill','Flores',
    'Green','Adams','Nelson','Baker','Hall','Rivera','Campbell','Mitchell',
    'Carter','Roberts','Gomez','Phillips','Evans','Turner','Diaz','Parker',
    'Cruz','Edwards','Collins','Reyes','Stewart','Morris','Morales','Murphy',
    'Cook','Rogers','Gutierrez','Ortiz','Morgan','Cooper','Peterson','Bailey',
    'Reed','Kelly','Howard','Ramos','Kim','Cox','Ward','Richardson','Watson',
    'Brooks','Chavez','Wood','James','Bennett','Gray','Mendoza','Ruiz',
    'Hughes','Price','Alvarez','Castillo','Sanders','Patel','Myers','Long',
    'Ross','Foster','Jimenez','Powell','Jenkins','Perry','Russell','Sullivan',
    'Bell','Coleman','Butler','Henderson','Barnes','Gonzales','Fisher','Vasquez'
  ];

  const departments = [
    'Operations & Staff',
    'Finance & Accounting',
    'Marketing & Sales',
    'Human Resources',
    'Engineering & Design',
    'Legal & Compliance'
  ];

  const roles = ['employee', 'employee', 'employee', 'employee', 'employee', 'service_desk', 'specialist'];
  // Weighted: mostly employees, some service_desk, few specialists

  function rand(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function generatePassword(role) {
    if (role === 'specialist') return 'Specialist@123';
    if (role === 'service_desk') return 'Desk@123';
    return 'Employee@123';
  }

  function generateEmail(first, last, index) {
    const domains = ['wayne-corp.com', 'company.local', 'helpdesk.test', 'corp.internal'];
    return `${first.toLowerCase()}.${last.toLowerCase()}${index}@${rand(domains)}`;
  }

  // Load existing users to preserve defaults
  let existing = [];
  try {
    const stored = localStorage.getItem('helpdesk_users');
    existing = stored ? JSON.parse(stored) : [];
  } catch (e) {
    existing = [];
  }

  // Keep only the original default users (by protected IDs)
  const defaultIds = ['usr_master_admin','usr_bruce_wayne','usr_sung_jinwoo','usr_peter_parker','usr_harry_potter','usr_john_smith','usr_jane_doe'];
  const baseUsers = existing.filter(u => defaultIds.includes(u.id));

  // Generate 300 new users (we subtract existing defaults count)
  const toGenerate = 300 - baseUsers.length;
  const newUsers = [];

  for (let i = 0; i < toGenerate; i++) {
    const first = rand(firstNames);
    const last = rand(lastNames);
    const role = rand(roles);
    const email = generateEmail(first, last, i + 1);
    newUsers.push({
      id: `usr_seed_${Date.now()}_${i}`,
      name: `${first} ${last}`,
      email: email,
      password: generatePassword(role),
      role: role,
      department: rand(departments),
      isPrimaryAdmin: false,
      createdAt: `${Math.floor(Math.random() * 30) + 1} days ago`
    });
  }

  const allUsers = [...baseUsers, ...newUsers];

  // Ensure master admin is always first & intact
  const masterIdx = allUsers.findIndex(u => u.email.toLowerCase() === MASTER_ADMIN_EMAIL.toLowerCase());
  if (masterIdx > 0) {
    const [master] = allUsers.splice(masterIdx, 1);
    allUsers.unshift(master);
  }

  localStorage.setItem('helpdesk_users', JSON.stringify(allUsers));

  console.log(`%c✅ Seeded ${allUsers.length} users into localStorage!`, 'color: #22c55e; font-weight: bold; font-size: 14px;');
  console.log(`   ${newUsers.filter(u => u.role === 'specialist').length} Specialists`);
  console.log(`   ${newUsers.filter(u => u.role === 'service_desk').length} Service Desk`);
  console.log(`   ${newUsers.filter(u => u.role === 'employee').length} Employees`);
  console.log('%cRefresh the page now (Ctrl+R / Cmd+R)', 'color: #3b82f6; font-weight: bold;');
})();
