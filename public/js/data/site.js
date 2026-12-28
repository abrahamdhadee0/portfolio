/* Identity, links and the five profiles */
export const BRAND = 'ABRAHAM';

export const links = {
  email: 'abrahamdhadee@gmail.com',
  github: 'https://github.com/abrahamdhadee0',
  linkedin: 'https://www.linkedin.com/in/abdul-hadiee-27487728a/',   // the real profile address
  resume: 'assets/resume/Abraham_Resume.pdf'
};

export const PROFILES = {
  hadee: { name: 'Hadee', tagline: 'Personal Life' },
  experience: { name: 'Experience', tagline: 'Professional Journey' },
  projects: { name: 'Projects', tagline: "Things I've Built" },
  leadership: { name: 'Leadership & Goals', tagline: 'Beyond Technology' }
};

export const card = (key) => `assets/profiles/${key}.jpg`;
