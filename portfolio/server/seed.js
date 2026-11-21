import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Project from './models/Project.js';
import Profile from './models/Profile.js';
import { PORTFOLIO_PROJECTS } from '../shared/portfolio-content.mjs';
import { applyProfileUpdates } from '../shared/profile-updates.mjs';

dotenv.config();

const profile = applyProfileUpdates({
  name: 'Avram Riza Deen',
  title: 'Interior Designer',
  summary:
    "I am a skilled and creative interior designer specializing in commercial, residential & exterior design. With a passion for transforming spaces, I focus on blending functionality with aesthetic appeal to create environments that are not only visually striking but also practical and tailored to the client's needs. From dynamic commercial spaces to inviting residential interiors & striking exterior designs, I bring a thoughtful approach to each project, ensuring every detail is considered and every space is optimized. My work is driven by a commitment to quality, innovation and a deep understanding of design principles that enhance both form & function.",
  about:
    'With 9+ years of experience in interior design, I specialize in 3D modeling, rendering & 2D sketches. I create functional, visually engaging spaces for both residential & commercial projects, delivering designs that meet client needs with creativity & precision.',
  photo: '/images/IMG_2765.PNG',
  contact: { email: 'riza.deen2010@gmail.com', whatsapp: '+968 76438968', location: 'Muscat, Oman' },
  skills: ['AutoCAD', '3Ds Max', 'Sketchup', 'V-ray', 'Corona Renderer', 'Enscape', 'Lumion (Basic)', 'Photoshop (Basic)'],
  experience: [
    { company: 'Smart Homes', place: 'Seef, Bahrain', period: 'Apr 2024 - Jan 2025' },
    { company: 'Japan Interiors', place: 'Manama, Bahrain', period: 'Jan 2023 - Mar 2024' },
    { company: 'Curated Spaces', place: 'Mangalore, India', period: 'Aug 2021 - Nov 2022' },
    { company: 'Self Employed', place: 'Mangalore, India', period: 'Oct 2017 - Jul 2021' }
  ],
  education: [
    { degree: 'B.Sc (Interior Design & Decoration)', school: 'Vijayalakshmi Institute of Hospitality Science', place: 'Mangalore, India' },
    { degree: '2nd P.U.C', school: 'St. Aloysius P.U College', place: 'Mangalore, India' }
  ]
});

await mongoose.connect(process.env.MONGO_URI);
await Project.deleteMany({});
await Profile.deleteMany({});
await Project.insertMany(PORTFOLIO_PROJECTS);
await Profile.create(profile);
console.log(`Seeded ${PORTFOLIO_PROJECTS.length} projects and 1 profile`);
await mongoose.disconnect();
