export const initialIssues = [
  {
    id: 'issue-1',
    title: 'Pothole near Green Park entrance',
    description:
      'Large pothole at the main entrance of Green Park, causing vehicles to swerve into the opposite lane.',
    category: 'Road',
    priority: 'High',
    status: 'In Progress',
    imageUrl: '',
    location: 'Green Park main gate, Ward 12',
    reporterName: 'Anita Sharma',
    createdAt: new Date().toISOString(),
    updates: [
      {
        id: 'u1',
        author: 'Ward Engineer (mock)',
        message: 'Site inspected, repair scheduled for this week.',
        createdAt: new Date().toISOString(),
      },
    ],
  },
  {
    id: 'issue-2',
    title: 'Overflowing garbage bin near bus stop',
    description:
      'Garbage spilling onto the footpath next to the main bus stop, attracting stray dogs.',
    category: 'Garbage',
    priority: 'Medium',
    status: 'Pending',
    imageUrl: '',
    location: 'Central Bus Stop, Sector 5',
    reporterName: 'Rahul Verma',
    createdAt: new Date().toISOString(),
    updates: [],
  },
  {
    id: 'issue-3',
    title: 'Broken streetlight on community lane',
    description:
      'Streetlight not working on the inner community lane, making the stretch unsafe at night.',
    category: 'Electricity',
    priority: 'High',
    status: 'Resolved',
    imageUrl: '',
    location: 'Lane 3, Shanti Nagar',
    reporterName: 'Meera Iyer',
    createdAt: new Date().toISOString(),
    updates: [
      {
        id: 'u2',
        author: 'Electricity Dept. (mock)',
        message: 'Light replaced and functioning as of last night.',
        createdAt: new Date().toISOString(),
      },
    ],
  },
]

export const initialEvents = [
  {
    id: 'event-1',
    title: 'Neighborhood Clean-Up Drive',
    description: 'Join residents to clean up litter around Green Park and nearby streets.',
    date: 'Next Saturday, 8:00 AM',
    location: 'Green Park Community Center',
    volunteersCount: 18,
    capacity: 30,
    status: 'Open',
  },
  {
    id: 'event-2',
    title: 'Lake Desilting Awareness Walk',
    description:
      'Awareness walk around the lake to highlight desilting, waste segregation, and water conservation.',
    date: 'Sunday, 4:30 PM',
    location: 'City Lakefront',
    volunteersCount: 32,
    capacity: 40,
    status: 'Open',
  },
]

export const initialLeaderboard = [
  { id: 'user-1', name: 'Anita Sharma', points: 320 },
  { id: 'user-2', name: 'Rahul Verma', points: 260 },
  { id: 'user-3', name: 'Meera Iyer', points: 210 },
]

export const initialUser = {
  id: 'current-user',
  name: 'You (Demo Resident)',
  points: 120,
  issuesReportedIds: ['issue-2'],
  eventsJoinedIds: ['event-1'],
}

