import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import Report from '../models/Report.js';
import User from '../models/User.js';

dotenv.config();

const hasConfirmationFlag = process.argv.slice(2).includes('--confirm');

if (process.env.NODE_ENV === 'production') {
  console.error('Seed refused: database seeding is disabled when NODE_ENV is "production".');
  process.exit(1);
}

if (!hasConfirmationFlag) {
  console.error(
    'Seed refused: this command deletes all users and reports. Re-run with "npm run seed -- --confirm" to continue.',
  );
  process.exit(1);
}

const SEED_REPORTS = [
  {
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

async function seedDatabase() {
  try {
    await connectDB();

    await Report.deleteMany({});
    await User.deleteMany({});

    const demoPassword = process.env.SEED_DEMO_PASSWORD || 'Demo@123';

    const [adminUser, aaravUser] = await User.create([
      {
        name: 'Municipal Admin',
        email: 'admin@demo.com',
        password: demoPassword,
        role: 'admin',
      },
      {
        name: 'Aarav Nair',
        email: 'aarav@demo.com',
        password: demoPassword,
        role: 'user',
      },
    ]);

    const userByEmail = {
      [adminUser.email]: adminUser,
      [aaravUser.email]: aaravUser,
    };

    const reportDocs = SEED_REPORTS.map((report) => {
      const matchedUser = userByEmail[report.reporterEmail.toLowerCase()];
      const createdAt = new Date(`${report.date}T09:00:00.000Z`);

      return {
        ...report,
        reportedBy: matchedUser ? matchedUser._id : adminUser._id,
        createdAt,
        updatedAt: createdAt,
      };
    });

    const insertedReports = await Report.insertMany(reportDocs);

    console.log('--- JalSetu Seed Complete ---');
    console.log(`Users created: 2 (admin@demo.com [admin], aarav@demo.com [user])`);
    console.log(`Demo password: ${demoPassword}`);
    console.log(`Reports seeded: ${insertedReports.length}`);
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
}

seedDatabase();
