import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema({
  name: String,
  title: String,
  summary: String,
  about: String,
  photo: String,
  contact: { email: String, whatsapp: String, location: String },
  skills: [String],
  experience: [{ company: String, place: String, period: String, _id: false }],
  education: [{ degree: String, school: String, place: String, _id: false }]
});

export default mongoose.model('Profile', profileSchema);
