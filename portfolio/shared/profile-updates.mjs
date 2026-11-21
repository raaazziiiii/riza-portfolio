const REMOVED_SKILLS = new Set(['ms excel', 'ms word', 'ms power point']);
const ADDED_SKILLS = ['D5 renderer', 'Twinmotion'];
const CURRENT_EXPERIENCE = {
  company: 'Jalan Design',
  place: 'Ruwi, Muscat',
  period: 'Apr 2025 - Present'
};

export function applyProfileUpdates(profile) {
  const skills = (profile.skills || []).filter(
    (skill) => !REMOVED_SKILLS.has(skill.trim().toLowerCase())
  );
  const existingSkills = new Set(skills.map((skill) => skill.trim().toLowerCase()));

  for (const skill of ADDED_SKILLS) {
    if (!existingSkills.has(skill.toLowerCase())) skills.push(skill);
  }

  const experience = (profile.experience || []).filter(
    (item) => item.company.trim().toLowerCase() !== CURRENT_EXPERIENCE.company.toLowerCase()
  );

  return {
    ...profile,
    photo: '/images/IMG_2765.PNG',
    about: profile.about?.replace(/\b7\+\s*years\b/i, '9+ years'),
    skills,
    experience: [CURRENT_EXPERIENCE, ...experience]
  };
}
