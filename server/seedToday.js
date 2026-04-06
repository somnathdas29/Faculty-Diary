import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Schedule from './models/Schedule.js';
import dns from 'dns';

dotenv.config();

// Enforce IPv4 mapping to avoid Mongoose timeout glitches on some Windows networks
dns.setServers(['8.8.8.8']);

mongoose.connect(process.env.MONGO_URI, { family: 4 })
  .then(async () => {
    console.log('Connected to Database. Injecting schedules...');
    
    const users = await User.find({});
    
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const todayStr = days[new Date().getDay()];
    
    for (let user of users) {
      // Clear old dummy schedules for today to avoid duplicates
      await Schedule.deleteMany({ facultyId: user._id, day: todayStr });
      
      // Inject random breathtaking schedules
      await Schedule.insertMany([
        { 
          facultyId: user._id, 
          day: todayStr, 
          startTime: "09:00 AM", 
          endTime: "10:30 AM", 
          subject: "Quantum Computing Algorithms", 
          classSection: "A", 
          roomNo: "Lecture Hall 4" 
        },
        { 
          facultyId: user._id, 
          day: todayStr, 
          startTime: "11:00 AM", 
          endTime: "12:30 PM", 
          subject: "Artificial Intelligence Ethics", 
          classSection: "B", 
          roomNo: "Room 215" 
        },
        { 
          facultyId: user._id, 
          day: todayStr, 
          startTime: "02:00 PM", 
          endTime: "04:00 PM", 
          subject: "Advanced Data Structures", 
          classSection: "Lab-3", 
          roomNo: "CompSci Lab" 
        }
      ]);
    }
    
    console.log(`✅ Successfully seeded 3 gorgeous scheduled classes for all users on ${todayStr}!`);
    process.exit(0);
  })
  .catch(err => {
    console.error('Failed to seed schedules:', err);
    process.exit(1);
  });
