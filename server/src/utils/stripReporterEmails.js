// Purpose: Removes reporter email fields from existing report documents when explicitly run.
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import Report from '../models/Report.js';

dotenv.config();

if (!process.argv.slice(2).includes('--confirm')) {
  console.error(
    'Cleanup refused: this unsets reporterEmail from existing reports. Re-run with "npm run strip-emails -- --confirm" to continue.',
  );
  process.exit(1);
}

async function stripReporterEmails() {
  try {
    await connectDB();

    const result = await Report.updateMany(
      { reporterEmail: { $exists: true } },
      { $unset: { reporterEmail: 1 } },
    );

    console.log(`Reports updated: ${result.modifiedCount}`);
  } catch (err) {
    console.error('Cleanup failed:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
}

stripReporterEmails();
