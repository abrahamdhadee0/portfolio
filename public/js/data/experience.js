/* EXPERIENCE: three internships. `learned` and `outcomes` stay as placeholders until you fill them in. */
const later = (what) => ({ title: what, placeholder: 'To be added.' });

export const hero = {
  clips: [41656, 23282, 1781],
  eyebrow: 'PROFESSIONAL JOURNEY',
  title: 'EXPERIENCE',
  headline: 'Research, backend security and full-stack web.',
  text: 'Three internships: vision-language research at IIT Delhi, backend work for the Ministry of Housing and Urban Affairs, and web development at Indiease.'
};

export const internships = [
  {
    id: 'iitd', title: 'The Vision Lab', art: 'serif', clip: 41656, tag: 'Episode 1',
    meta: 'Machine Learning Intern · IIT Delhi', when: 'December 2025 – February 2026',
    tags: ['Vision-Language Models', 'Computer Vision', 'Test-Time Adaptation', 'CLIP'],
    summary: 'Vision-language models and test-time adaptation.',
    description: 'Machine learning internship at IIT Delhi on computer vision with vision-language models.',
    sections: [
      { title: 'Responsibilities', items: ['Worked on computer vision problems using vision-language models.', 'Researched test-time adaptation methods: OGA, TPT, TDA and CLIPArTT.', 'Ran model evaluation and benchmarking.'] },
      { title: 'My contributions', items: ['Studied and compared test-time adaptation approaches.', 'Evaluated and benchmarked models.'] },
      later('What I learned'), later('Achievements and outcomes')
    ]
  },
  {
    id: 'mohua', title: 'Securing the Core', art: 'tall', clip: 23282, tag: 'Episode 2',
    meta: 'Backend Intern · Ministry of Housing and Urban Affairs, Government of India',
    tags: ['FastAPI', 'LLM Integrations', 'SQL', 'Backend Security'],
    summary: 'Backend security and AMRUT Database AI.',
    description: 'Backend internship focused on security and on letting people query government data in plain language.',
    sections: [
      { title: 'Responsibilities', items: ['Backend security work.', 'Identified and mitigated vulnerabilities.', 'Built FastAPI and LLM integrations.'] },
      { title: 'My contributions', items: ['AMRUT Database AI: natural-language-to-SQL interaction with a database.'] },
      later('What I learned'), later('Achievements and outcomes')
    ]
  },
  {
    id: 'indiease', title: 'Full Stack', art: 'wide', clip: 1781, tag: 'Episode 3',
    meta: 'Web Development Intern · Indiease',
    tags: ['Full Stack', 'Databases', 'Deployment', 'Graphic Design'],
    summary: 'Websites from design to deployment.',
    description: 'Web development internship covering websites from visual design through to deployment.',
    sections: [
      { title: 'Responsibilities', items: ['Full-stack development.', 'Website deployment.', 'Database engineering.', 'Graphic design.'] },
      later('My contributions'), later('What I learned'), later('Achievements and outcomes')
    ]
  }
];
