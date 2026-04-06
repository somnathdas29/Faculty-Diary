import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import dns from 'node:dns';
dns.setServers(['8.8.8.8', '1.1.1.1']);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '.env') });

import User from './models/User.js';
import CalendarEvent from './models/CalendarEvent.js';

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const user = await User.findOne();
    if (!user) {
      console.log('No user found');
      process.exit();
    }

    await CalendarEvent.deleteMany({ title: { $in: ['Faculty Sync Meeting', 'Mid-Sem Exams Start'] } });

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 7);

    await CalendarEvent.create({
      title: 'Faculty Sync Meeting',
      date: tomorrow,
      endDate: tomorrow,
      category: 'Faculty Meeting',
      description: '11:00 AM required attendance in the main conference hall.',
      createdBy: user._id,
      isPersonal: false
    });

    await CalendarEvent.create({
      title: 'Mid-Sem Exams Start',
      date: nextWeek,
      endDate: nextWeek,
      category: 'Exam Date',
      description: 'Ensure Question papers are submitted to the exam branch.',
      createdBy: user._id,
      isPersonal: false
    });

    console.log('Seeded events successfully!');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}
seed();
