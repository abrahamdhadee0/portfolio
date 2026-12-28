/* HADEE: your personal documentary. Everything here is public to any visitor.
   Leave `text` empty to show the writing prompt. Add your own words only. */
const me = (name, w, h, extra = {}) => ({ src: `assets/me/${name}.jpg`, small: `assets/me/${name}-small.jpg`, w, h, ...extra });

/* `focus` keeps the subject in frame when a photo fills a wide screen */
export const photos = {
  snow: me('snow-ridge', 1800, 2400, { alt: 'Looking out at snow covered mountains', focus: '50% 56%' }),
  meadow: me('meadow', 2400, 1800, { alt: 'Lying in a green meadow among daisies', focus: '40% 35%' }),
  waterfall: me('waterfall', 1440, 1800, { alt: 'Swimming towards a waterfall', focus: '55% 68%' }),
  autumn: me('autumn', 1350, 1800, { alt: 'Standing under a chinar tree in autumn', focus: '48% 62%' }),
  gondola: me('gondola', 1012, 1800, { alt: 'A red gondola leaving the station', focus: '60% 55%' }),
  childhood: me('childhood', 1332, 1800, { alt: 'As a child, holding a steel cup at home' }),
  college: me('college', 1350, 1800, { alt: 'Outside the Mechanical Engineering Department at night' }),
  school: me('school', 1000, 667, { alt: 'A school graduation ceremony, students holding certificates' }),
  friends: me('friends', 1350, 1800, { alt: 'A room full of friends' })
};

export const heroPhotos = [photos.meadow, photos.snow, photos.waterfall];
export const gallery = [photos.childhood, photos.school, photos.friends, photos.college, photos.snow, photos.meadow, photos.autumn, photos.waterfall, photos.gondola];

export const clips = [
  { id: 'autumn', title: 'Under the chinar', src: 'assets/me/autumn.mp4', poster: 'assets/me/autumn.jpg', w: 1080, h: 1440 },
  { id: 'gondola', title: 'The gondola station', src: 'assets/me/gondola.mp4', poster: 'assets/me/gondola.jpg', w: 1080, h: 1920 }
];

export const intro = { title: 'HADEE', line: 'A personal documentary', prompt: '',
  text: 'I am an engineer, 22 years old, who likes to travel and explore new locations. My main hobbies are playing football, singing, coding and researching new core CS topics.' };

export const chapters = [
  { id: 'story', title: 'Childhood & Life Story', text: "I was born and brought up in Srinagar.", prompt: 'Where did you grow up? What do you remember first?', photo: photos.childhood },
  { id: 'school', title: 'School Life', text: "School life shaped my behaviour and character. I met many friends and had a lot of fun there.", prompt: 'Delhi Public School Srinagar, 2021 to 2023. What happened there?', photo: photos.school },
  { id: 'college', title: 'College Life', text: "In college life I got to meet new tech geeks and really cool people, who changed my perspective towards engineering.", prompt: 'NIT Srinagar, from 2023. What changed?', photo: photos.college },
  { id: 'friends', title: 'Friends & Memories', text: "I have more cool friends than you, bro.", prompt: 'The people who make the story worth telling.', photo: photos.friends },
  { id: 'hobbies', title: 'Hobbies & Interests', text: "Playing football, singing, coding and researching new core CS topics.", prompt: 'What do you do when nothing is due?', photo: photos.waterfall },
  { id: 'experiences', title: 'Personal Experiences', text: '', prompt: 'Trips, firsts, failures and lessons.', photo: photos.snow },
  { id: 'personality', title: 'Things I Enjoy', text: '', prompt: 'Your personality, favourite things, small joys.', photo: photos.meadow }
];
