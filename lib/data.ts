export type Hue = 'blue' | 'teal' | 'violet' | 'rose' | 'amber' | 'green';

export const HUES: Record<Hue, [string, string]> = {
  blue: ['#2E4DA6', '#6C7FE8'],
  teal: ['#0F6F7C', '#2BC7D6'],
  violet: ['#4B3A9C', '#8B7BEA'],
  rose: ['#9C3B4A', '#E0707F'],
  amber: ['#9A6A1F', '#E3B45A'],
  green: ['#1F7A5A', '#5CD6A0'],
};

export type Club = {
  id: string;
  name: string;
  category: string;
  blurb: string;
  about: string;
  rating: number;
  members: number;
  hue: Hue;
};

export type CampusEvent = {
  id: string;
  title: string;
  tag: string;
  category: string;
  clubId: string;
  offset: number; // days from today
  start: string; // 24h HH:MM
  end: string;
  location: string;
  area: string;
  about: string;
  going: number;
  friends: string[];
};

export const CLUBS: Club[] = [
  { id: 'design-society', name: 'Design Society', category: 'Creative', blurb: 'Workshops for designers and builders.', about: 'A community of designers, builders and curious people turning campus ideas into real impact. Weekly critiques, hands-on workshops and an annual showcase.', rating: 4.8, members: 214, hue: 'blue' },
  { id: 'robotics-club', name: 'Robotics Club', category: 'Tech', blurb: 'Build, break and ship robots.', about: 'From line-followers to autonomous drones. Open lab nights, hack weekends and inter-college competitions.', rating: 4.7, members: 168, hue: 'teal' },
  { id: 'running-club', name: 'Running Club', category: 'Sports', blurb: 'Sunrise runs, all paces welcome.', about: 'Easy-pace group runs three mornings a week, plus the annual campus fun run. No experience needed.', rating: 4.9, members: 342, hue: 'green' },
  { id: 'green-campus', name: 'Green Campus', category: 'Community', blurb: 'Make the campus a little greener.', about: 'Clean-ups, walks and sustainability drives with the campus admin and local partners.', rating: 4.6, members: 129, hue: 'green' },
  { id: 'music-society', name: 'Music Society', category: 'Music', blurb: 'Open mics, jams and gigs.', about: 'Whether you play, sing or just love live music. Monthly open mic and a big end-of-term concert.', rating: 4.8, members: 276, hue: 'rose' },
  { id: 'e-cell', name: 'Entrepreneurship Cell', category: 'Career', blurb: 'Founders, ideas and fireside chats.', about: 'Pitch nights, founder talks and startup mentoring for the ambitious and the curious.', rating: 4.5, members: 203, hue: 'amber' },
  { id: 'book-exchange', name: 'Book Exchange', category: 'Community', blurb: 'Buy, sell and swap textbooks.', about: 'Student-run textbook marketplace and seasonal swap stalls, so nobody pays full price twice.', rating: 4.4, members: 91, hue: 'violet' },
];

export const EVENTS: CampusEvent[] = [
  { id: 'designing-for-the-real-world', title: 'Designing for the Real World', tag: 'Design Workshop', category: 'Workshop', clubId: 'design-society', offset: 0, start: '16:30', end: '18:00', location: 'Innovation Lab', area: 'North Campus', about: 'A hands-on workshop for designers and builders turning campus ideas into real impact.', going: 14, friends: ['Riya', 'James'] },
  { id: 'book-swap-stall', title: 'Book Selling & Buying Stall', tag: 'Community', category: 'Community', clubId: 'book-exchange', offset: 1, start: '12:00', end: '15:00', location: 'Library Plaza', area: 'Main Campus', about: 'Sell the textbooks you are done with and pick up next semester’s at a fraction of the price.', going: 38, friends: ['Meera'] },
  { id: 'robotics-hack-night', title: 'Robotics Hack Night', tag: 'Tech Meetup', category: 'Tech', clubId: 'robotics-club', offset: 1, start: '19:00', end: '22:00', location: 'Tech Block, Lab 2', area: 'East Campus', about: 'Bring a project or join a team. Pizza, soldering irons and a lot of questionable wiring.', going: 22, friends: ['James'] },
  { id: 'sustainable-campus-walk', title: 'Sustainable Campus Walk', tag: 'Community Walk', category: 'Community', clubId: 'green-campus', offset: 2, start: '11:00', end: '12:30', location: 'Central Lawn', area: 'Main Campus', about: 'A guided walk through the campus’ green projects, with a short tree-planting session at the end.', going: 31, friends: [] },
  { id: 'campus-fun-run', title: 'Campus Fun Run 5K', tag: 'Sports', category: 'Sports', clubId: 'running-club', offset: 3, start: '06:00', end: '08:00', location: 'Sports Complex', area: 'South Campus', about: 'A friendly 5K around campus. Walk it, jog it or race it. Breakfast is on us.', going: 87, friends: ['Riya'] },
  { id: 'open-mic-night', title: 'Open Mic Night', tag: 'Live Music', category: 'Music', clubId: 'music-society', offset: 4, start: '20:00', end: '22:30', location: 'Amphitheatre', area: 'Main Campus', about: 'Sing, strum, recite or just listen. Sign up at the door for a five-minute slot.', going: 64, friends: ['James', 'Meera'] },
  { id: 'founders-fireside', title: 'Founders Fireside Chat', tag: 'Career Talk', category: 'Career', clubId: 'e-cell', offset: 5, start: '17:00', end: '18:30', location: 'Auditorium B', area: 'Business School', about: 'Three student founders on what they got wrong and what they would do again.', going: 56, friends: [] },
  { id: 'sunrise-photo-walk', title: 'Sunrise Photo Walk', tag: 'Creative Walk', category: 'Workshop', clubId: 'design-society', offset: 6, start: '06:30', end: '08:00', location: 'Lake Ghat', area: 'West Campus', about: 'Golden-hour photography with tips on framing, light and editing on your phone.', going: 19, friends: ['Riya'] },
];

export const CATEGORIES = ['All', 'Workshop', 'Sports', 'Music', 'Tech', 'Community', 'Career'];

export type Task = { id: string; title: string; meta: string; today: boolean; done: boolean };

export const SEED_TASKS: Task[] = [
  { id: 't1', title: 'Confirm speakers', meta: 'Due today · 2 approvals', today: true, done: true },
  { id: 't2', title: 'Publish attendee brief', meta: 'In review · Content team', today: true, done: false },
  { id: 't3', title: 'Book Innovation Lab', meta: 'Venue team', today: false, done: true },
  { id: 't4', title: 'Design poster & socials', meta: 'Design team', today: false, done: true },
  { id: 't5', title: 'Open registrations', meta: 'Outreach', today: false, done: true },
  { id: 't6', title: 'Arrange refreshments', meta: 'Logistics', today: false, done: true },
  { id: 't7', title: 'Set up AV & mics', meta: 'Tech team', today: false, done: true },
  { id: 't8', title: 'Print signage', meta: 'Logistics · Due tomorrow', today: false, done: false },
];

export const RUN_OF_SHOW = [
  { time: '4:30', title: 'Doors open & welcome', meta: 'Innovation Lab · Main hall' },
  { time: '5:00', title: 'Workshop begins', meta: 'Facilitator: Riya Shah' },
  { time: '5:45', title: 'Build sprint', meta: 'Teams of four' },
  { time: '6:00', title: 'Demos & wrap-up', meta: 'Main hall' },
];

export const CLASSES: Record<number, { title: string; time: string; room: string }> = {
  1: { title: 'Data Structures', time: '10:00–11:15 AM', room: 'Room B-101' },
  2: { title: 'Design Thinking Studio', time: '11:00 AM–12:30 PM', room: 'Studio 3' },
  3: { title: 'Marketing Analytics', time: '1:00–2:15 PM', room: 'Room A-310' },
  4: { title: 'Consumer Behaviour', time: '2:00–3:15 PM', room: 'Room C-204' },
  5: { title: 'Ethics in Technology', time: '10:00–11:00 AM', room: 'Room D-12' },
};

export const SEED_NOTIFICATIONS = [
  'New Event at 6PM, GET READY!',
  'Marathon run tomorrow at 6AM',
  'Book selling & buying stall in front of Library building',
];

export const AVATARS = ['🙂', '😎', '🤓', '🥳', '🦊', '🐼'];

export const getClub = (id: string) => CLUBS.find((c) => c.id === id)!;
export const getEvent = (id: string) => EVENTS.find((e) => e.id === id);
export const sortEvents = (list: CampusEvent[]) =>
  [...list].sort((a, b) => a.offset - b.offset || a.start.localeCompare(b.start));

export type User = { name: string; email: string; college: string; city: string; interests: string[] };

export const DEMO_USER: User = {
  name: 'Aarav Sharma',
  email: 'aarav@harvard.edu',
  college: 'Harvard University',
  city: 'Cambridge, Massachusetts',
  interests: ['Workshop', 'Tech'],
};

export const INTERESTS = CATEGORIES.filter((c) => c !== 'All');
