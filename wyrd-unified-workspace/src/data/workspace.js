
// Fictional demonstration data for the Nexus workspace.

export const clients = [
  {
    id: 'sunrise',
    name: 'Sunrise Foods',
    initials: 'SF',
    industry: 'Food & beverage',
    contact: 'Sarah Mitchell',
    contactRole: 'Marketing lead',
    accountLead: 'Alex Morgan',
    colour: '#DDE8D7',
  },
  {
    id: 'forma',
    name: 'Forma Studio',
    initials: 'FS',
    industry: 'Architecture',
    contact: 'Daniel Reed',
    contactRole: 'Creative director',
    accountLead: 'Maya Chen',
    colour: '#E5E2DB',
  },
  {
    id: 'northline',
    name: 'Northline',
    initials: 'NL',
    industry: 'Automotive',
    contact: 'James Walker',
    contactRole: 'Brand manager',
    accountLead: 'Alex Morgan',
    colour: '#DFE8ED',
  },
  {
    id: 'bloom',
    name: 'Bloom Skincare',
    initials: 'BS',
    industry: 'Beauty',
    contact: 'Emma Wilson',
    contactRole: 'Founder',
    accountLead: 'Maya Chen',
    colour: '#EFE0DA',
  },
  {
    id: 'fieldwork',
    name: 'Fieldwork',
    initials: 'FW',
    industry: 'Lifestyle',
    contact: 'Oliver Hayes',
    contactRole: 'Producer',
    accountLead: 'Alex Morgan',
    colour: '#EAE5D5',
  },
];

export const projects = [
  {
    id: 'PR-101',
    clientId: 'sunrise',
    title: 'Summer campaign film',
    task: 'Send revised delivery schedule',
    owner: 'Alex Morgan',
    status: 'waiting-on-us',
    priority: 'high',
    due: 'Today',
    progress: 75,
  },
  {
    id: 'PR-102',
    clientId: 'sunrise',
    title: 'Social cutdowns',
    task: 'Approve storyboard v3',
    owner: 'Jamie Patel',
    status: 'waiting-on-client',
    priority: 'high',
    due: 'Today',
    progress: 60,
  },
  {
    id: 'PR-103',
    clientId: 'forma',
    title: 'Brand launch film',
    task: 'Review first edit',
    owner: 'Maya Chen',
    status: 'waiting-on-us',
    priority: 'high',
    due: 'Today',
    progress: 80,
  },
  {
    id: 'PR-104',
    clientId: 'northline',
    title: 'Product photography',
    task: 'Confirm shoot location',
    owner: 'Chris Lee',
    status: 'waiting-on-client',
    priority: 'medium',
    due: 'Tomorrow',
    progress: 40,
  },
  {
    id: 'PR-105',
    clientId: 'bloom',
    title: 'Social campaign',
    task: 'Edit campaign reels',
    owner: 'Jamie Patel',
    status: 'in-progress',
    priority: 'medium',
    due: 'Tomorrow',
    progress: 55,
  },
  {
    id: 'PR-106',
    clientId: 'fieldwork',
    title: 'Documentary series',
    task: 'Review interview footage',
    owner: 'Chris Lee',
    status: 'waiting-on-us',
    priority: 'medium',
    due: 'Today',
    progress: 30,
  },
  {
    id: 'PR-107',
    clientId: 'sunrise',
    title: 'Product teaser',
    task: 'Final delivery completed',
    owner: 'Jamie Patel',
    status: 'completed',
    priority: 'low',
    due: 'Yesterday',
    progress: 100,
  },
];

export const messages = [
  {
    id: 'MSG-101',
    clientId: 'sunrise',
    sender: 'Sarah Mitchell',
    text: 'The revised campaign looks good. Can we discuss the delivery timeline and additional reel formats on our call?',
    timestamp: 'Today, 9:42 AM',
    sortOrder: 6,
    task: 'Respond to delivery timeline questions',
    status: 'waiting-on-us',
    priority: 'high',
    due: 'Today',
    owner: 'Alex Morgan',
  },
  {
    id: 'MSG-102',
    clientId: 'sunrise',
    sender: 'Sarah Mitchell',
    text: 'Thanks for sharing the first cut. The team is reviewing the storyboard.',
    timestamp: 'Yesterday, 4:15 PM',
    sortOrder: 1,
    status: 'completed',
  },
  {
    id: 'MSG-103',
    clientId: 'forma',
    sender: 'Daniel Reed',
    text: 'We will send the updated brand guidelines shortly.',
    timestamp: 'Today, 9:15 AM',
    sortOrder: 5,
    task: 'Receive updated brand guidelines',
    status: 'waiting-on-client',
    priority: 'medium',
    due: 'Today',
    owner: 'Maya Chen',
  },
  {
    id: 'MSG-104',
    clientId: 'northline',
    sender: 'James Walker',
    text: 'Please share the revised photography shot list.',
    timestamp: 'Today, 8:50 AM',
    sortOrder: 4,
    task: 'Send revised shot list',
    status: 'waiting-on-us',
    priority: 'medium',
    due: 'Today',
    owner: 'Chris Lee',
  },
  {
    id: 'MSG-105',
    clientId: 'bloom',
    sender: 'Emma Wilson',
    text: 'The creative direction is approved. Please proceed.',
    timestamp: 'Yesterday, 3:30 PM',
    sortOrder: 3,
    status: 'completed',
  },
  {
    id: 'MSG-106',
    clientId: 'fieldwork',
    sender: 'Oliver Hayes',
    text: 'We are confirming the interview participants.',
    timestamp: 'Yesterday, 2:10 PM',
    sortOrder: 2,
    task: 'Confirm interview participants',
    status: 'waiting-on-client',
    priority: 'medium',
    due: 'Tomorrow',
    owner: 'Alex Morgan',
  },
];

export const invoices = [
  {
    id: 'INV-101',
    clientId: 'sunrise',
    title: 'Campaign production',
    task: 'Collect outstanding invoice',
    amount: 85000,
    status: 'waiting-on-client',
    paymentStatus: 'Overdue',
    priority: 'high',
    due: 'Yesterday',
    owner: 'Priya Shah',
  },
  {
    id: 'INV-102',
    clientId: 'forma',
    title: 'Brand launch deposit',
    task: 'Send deposit invoice',
    amount: 45000,
    status: 'waiting-on-us',
    paymentStatus: 'Draft',
    priority: 'medium',
    due: 'Today',
    owner: 'Priya Shah',
  },
  {
    id: 'INV-103',
    clientId: 'northline',
    title: 'Photography production',
    task: 'Collect scheduled payment',
    amount: 62000,
    status: 'waiting-on-client',
    paymentStatus: 'Unpaid',
    priority: 'medium',
    due: 'Today',
    owner: 'Priya Shah',
  },
  {
    id: 'INV-104',
    clientId: 'bloom',
    title: 'Social campaign deposit',
    task: 'Payment received',
    amount: 35000,
    status: 'completed',
    paymentStatus: 'Paid',
    priority: 'low',
    due: 'Yesterday',
    owner: 'Priya Shah',
  },
];

export const hiring = [
  {
    id: 'HR-101',
    clientId: 'sunrise',
    title: 'Freelance motion designer',
    candidate: 'Taylor Brooks',
    task: 'Review portfolio for reel production',
    status: 'waiting-on-us',
    priority: 'high',
    due: 'Today',
    owner: 'Maya Chen',
  },
  {
    id: 'HR-102',
    clientId: 'fieldwork',
    title: 'Documentary camera operator',
    candidate: 'Jordan Ellis',
    task: 'Confirm interview availability',
    status: 'in-progress',
    priority: 'medium',
    due: 'Tomorrow',
    owner: 'Maya Chen',
  },
  {
    id: 'HR-103',
    clientId: 'northline',
    title: 'Production assistant',
    candidate: 'Sam Rivera',
    task: 'Review candidate shortlist',
    status: 'waiting-on-us',
    priority: 'medium',
    due: 'Today',
    owner: 'Maya Chen',
  },
];

export const opportunities = [
  {
    id: 'SL-101',
    clientId: 'sunrise',
    title: 'Additional reel formats',
    task: 'Confirm pricing for additional reels',
    amount: 240000,
    stage: 'Proposal',
    status: 'waiting-on-us',
    priority: 'high',
    due: 'Today',
    owner: 'Alex Morgan',
  },
  {
    id: 'SL-102',
    clientId: 'bloom',
    title: 'Quarterly content retainer',
    task: 'Receive proposal approval',
    amount: 180000,
    stage: 'Negotiation',
    status: 'waiting-on-client',
    priority: 'medium',
    due: 'Today',
    owner: 'Alex Morgan',
  },
  {
    id: 'SL-103',
    clientId: 'forma',
    title: 'Architecture documentary',
    task: 'Prepare initial scope',
    amount: 320000,
    stage: 'Discovery',
    status: 'in-progress',
    priority: 'medium',
    due: 'Tomorrow',
    owner: 'Maya Chen',
  },
];

export const meetings = [
  {
    id: 'MT-101',
    clientId: 'sunrise',
    title: 'Campaign review',
    agenda: 'Delivery timeline and additional reel formats',
    time: '10:10 AM',
    minutesUntil: 10,
    duration: 30,
  },
  {
    id: 'MT-102',
    clientId: 'forma',
    title: 'Brand launch review',
    agenda: 'Creative direction and production schedule',
    time: '12:00 PM',
    minutesUntil: 120,
    duration: 30,
  },
  {
    id: 'MT-103',
    clientId: 'bloom',
    title: 'Content strategy',
    agenda: 'Quarterly retainer and campaign planning',
    time: '3:00 PM',
    minutesUntil: 300,
    duration: 45,
  },
];

export function getClient(clientId) {
  return clients.find(
    (client) => client.id === clientId
  );
}

export function getLatestMessage(clientId) {
  return messages
    .filter((message) => message.clientId === clientId)
    .sort((a, b) => b.sortOrder - a.sortOrder)[0];
}

export function getClientWorkspace(clientId) {
  return {
    client: getClient(clientId),
    projects: projects.filter(
      (item) => item.clientId === clientId
    ),
    messages: messages
      .filter((item) => item.clientId === clientId)
      .sort((a, b) => b.sortOrder - a.sortOrder),
    invoices: invoices.filter(
      (item) => item.clientId === clientId
    ),
    hiring: hiring.filter(
      (item) => item.clientId === clientId
    ),
    opportunities: opportunities.filter(
      (item) => item.clientId === clientId
    ),
    meetings: meetings.filter(
      (item) => item.clientId === clientId
    ),
    latestMessage: getLatestMessage(clientId),
  };
}

const moduleSources = [
  { module: 'projects', label: 'Projects', records: projects },
  { module: 'clients', label: 'Clients', records: messages },
  { module: 'finance', label: 'Finance', records: invoices },
  { module: 'hiring', label: 'Hiring', records: hiring },
  { module: 'sales', label: 'Sales', records: opportunities },
];

const priorityOrder = {
  high: 0,
  medium: 1,
  low: 2,
};

const dueOrder = {
  Yesterday: 0,
  Today: 1,
  Tomorrow: 2,
};

export function getAttentionItems(
  role = 'manager',
  clientId = null
) {
  return moduleSources
    .filter(
      (source) =>
        role === 'manager' ||
        ['projects', 'clients'].includes(source.module)
    )
    .flatMap((source) =>
      source.records
        .filter((item) =>
          [
            'waiting-on-us',
            'waiting-on-client',
          ].includes(item.status)
        )
        .map((item) => ({
          ...item,
          module: source.module,
          moduleLabel: source.label,
          clientName: getClient(item.clientId)?.name,
        }))
    )
    .filter(
      (item) =>
        !clientId || item.clientId === clientId
    )
    .sort(
      (a, b) =>
        (dueOrder[a.due] ?? 3) -
          (dueOrder[b.due] ?? 3) ||
        (priorityOrder[a.priority] ?? 3) -
          (priorityOrder[b.priority] ?? 3)
    );
}

export function getDashboardSummary(role = 'manager') {
  const attention = getAttentionItems(role);

  const todayAttention = attention.filter(
    (item) =>
      item.due === 'Today' ||
      item.due === 'Yesterday'
  );

  return {
    waitingOnUs: todayAttention.filter(
      (item) => item.status === 'waiting-on-us'
    ).length,

    waitingOnClient: todayAttention.filter(
      (item) => item.status === 'waiting-on-client'
    ).length,

    activeProjects: projects.filter(
      (item) => item.status !== 'completed'
    ).length,

    todaysCalls: meetings.length,

    outstandingAmount:
      role === 'manager'
        ? invoices
            .filter(
              (item) => item.status === 'waiting-on-client'
            )
            .reduce(
              (total, item) => total + item.amount,
              0
            )
        : null,
  };
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
