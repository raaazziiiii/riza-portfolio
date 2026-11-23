const ABOUT_TEXT = `I’m a creative and passionate interior designer specializing in commercial, residential, and exterior design. With 9+ years of experience in interior design and exterior design, I enjoy transforming spaces into environments that are not only visually appealing but also functional, balanced, and full of character.

My approach to design is driven by creativity, attention to detail, and a genuine understanding of how a space should look, feel, and function. I love exploring materials, textures, colours, and concepts to bring each project to life while reflecting the client's vision and individual needs.

For me, great design is about creating spaces with purpose, personality, and a lasting impression.`;
const SKILLS = [
  'AutoCAD',
  '3ds Max',
  'SketchUp',
  'Corona',
  'Vray',
  'D5 renderer',
  'Twin motion',
  'Lumion (basic)',
  'Photoshop (basic)'
];
const CONTACT_NUMBER = '+968 75158438';
const CURRENT_EXPERIENCE = {
  company: 'Jalan Design',
  place: 'Ruwi, Muscat',
  period: 'Apr 2025 - Present'
};

export function applyProfileUpdates(profile) {
  const experience = (profile.experience || []).filter(
    (item) => item.company.trim().toLowerCase() !== CURRENT_EXPERIENCE.company.toLowerCase()
  );

  return {
    ...profile,
    photo: '/images/IMG_2765.PNG',
    about: ABOUT_TEXT,
    contact: { ...profile.contact, whatsapp: CONTACT_NUMBER },
    skills: SKILLS,
    experience: [CURRENT_EXPERIENCE, ...experience]
  };
}
