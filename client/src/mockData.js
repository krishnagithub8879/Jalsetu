// Constants shared across filters, forms, badges, and dashboard charts
export const ISSUE_TYPES = [
  'Contaminated Water',
  'No Supply',
  'Pipe Leakage',
  'Low Pressure',
  'Other',
];

export const REPORT_STATUSES = ['Reported', 'In Progress', 'Resolved'];

// 10 realistic Indian water issue reports (SDG 6: Clean Water and Sanitation)
export const initialReports = [
  {
    id: 'rep-101',
    title: 'Yellowish muddy tap water in morning supply',
    issueType: 'Contaminated Water',
    description:
      'Tap water has been visibly muddy with a foul odour since Tuesday morning. Multiple households on 4th Cross have stopped drinking it without boiling.',
    area: 'Indiranagar 2nd Stage',
    city: 'Bengaluru',
    reporterName: 'Aarav Nair',
    reporterEmail: 'aarav@demo.com',
    date: '2026-12-14',
    status: 'Reported',
  },
  {
    id: 'rep-102',
    title: 'Main distribution pipe burst near bus stand',
    issueType: 'Pipe Leakage',
    description:
      'A 6-inch underground supply line near the local bus shelter is leaking heavily, flooding the footpath and wasting thousands of litres daily.',
    area: 'Kothrud',
    city: 'Pune',
    reporterName: 'Priya Kulkarni',
    reporterEmail: 'priya@demo.com',
    date: '2026-12-13',
    status: 'In Progress',
  },
  {
    id: 'rep-103',
    title: 'Zero municipal water supply for three days',
    issueType: 'No Supply',
    description:
      'Overhead tank lines have been completely dry for 72 hours. Families in Blocks B and C are forced to buy private water tankers.',
    area: 'Rohini Sector 11',
    city: 'New Delhi',
    reporterName: 'Rohit Verma',
    reporterEmail: 'rohit@demo.com',
    date: '2026-12-12',
    status: 'Reported',
  },
  {
    id: 'rep-104',
    title: 'Extremely weak pressure on upper floors',
    issueType: 'Low Pressure',
    description:
      'Water barely trickles during the 6:00 AM–7:30 AM supply window. Ground-floor sumps fill slowly while first-floor taps remain dry.',
    area: 'Adyar',
    city: 'Chennai',
    reporterName: 'Meenakshi Sundaram',
    reporterEmail: 'meenakshi@demo.com',
    date: '2026-12-11',
    status: 'Resolved',
  },
  {
    id: 'rep-105',
    title: 'Sewage mixing suspected near storm drain',
    issueType: 'Contaminated Water',
    description:
      'Drinking water pipeline runs right next to an overflowing drain near Lane 3. Water smells faintly of sewage after yesterday evening rains.',
    area: 'Salt Lake Sector V',
    city: 'Kolkata',
    reporterName: 'Subhajit Sen',
    reporterEmail: 'subhajit@demo.com',
    date: '2026-12-10',
    status: 'In Progress',
  },
  {
    id: 'rep-106',
    title: 'Broken valve chamber leaking into market road',
    issueType: 'Pipe Leakage',
    description:
      'Sluice valve cover is cracked and water continuously seeps onto the vegetable market lane, creating slippery moss and waterlogging.',
    area: 'Navrangpura',
    city: 'Ahmedabad',
    reporterName: 'Kavan Patel',
    reporterEmail: 'kavan@demo.com',
    date: '2026-12-09',
    status: 'Resolved',
  },
  {
    id: 'rep-107',
    title: 'Irregular tanker schedule and dry borewells',
    issueType: 'No Supply',
    description:
      'Scheduled municipal water supply has been skipped four times this week. Community borewell motor also tripped two days ago.',
    area: 'Malviya Nagar',
    city: 'Jaipur',
    reporterName: 'Ananya Sharma',
    reporterEmail: 'ananya@demo.com',
    date: '2026-12-08',
    status: 'Reported',
  },
  {
    id: 'rep-108',
    title: 'Missing manhole cover over water meter pit',
    issueType: 'Other',
    description:
      'The concrete lid over the junction water meter pit near the primary school gate has collapsed, posing a safety risk and risking dirt entry.',
    area: 'Banjara Hills Road No. 12',
    city: 'Hyderabad',
    reporterName: 'Vikram Reddy',
    reporterEmail: 'vikram@demo.com',
    date: '2026-12-07',
    status: 'In Progress',
  },
  {
    id: 'rep-109',
    title: 'High chlorine smell and white sediment',
    issueType: 'Contaminated Water',
    description:
      'Tap water turns cloudy white when collected in buckets and leaves fine chalky residue after settling. Residents request quality testing.',
    area: 'Gomti Nagar',
    city: 'Lucknow',
    reporterName: 'Fatima Siddiqui',
    reporterEmail: 'fatima@demo.com',
    date: '2026-12-05',
    status: 'Resolved',
  },
  {
    id: 'rep-110',
    title: 'Low pressure following nearby metro roadwork',
    issueType: 'Low Pressure',
    description:
      'Ever since road excavation started near the main junction, water flow pressure has dropped by more than half across 25 homes.',
    area: 'Andheri West',
    city: 'Mumbai',
    reporterName: 'Neha Joshi',
    reporterEmail: 'neha@demo.com',
    date: '2026-12-04',
    status: 'Reported',
  },
];

// Seeded demo users so login/register works out of the box
export const initialUsers = [
  {
    id: 'user-admin',
    name: 'Municipal Admin',
    email: 'admin@demo.com',
    role: 'admin',
  },
  {
    id: 'user-1',
    name: 'Aarav Nair',
    email: 'aarav@demo.com',
    role: 'user',
  },
];
