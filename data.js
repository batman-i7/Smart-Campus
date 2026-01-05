const dashboard = {
  facultyAvailable: "4 / 6",
  classroomsFree: "5 / 8",
  upcomingEvent: "Annual Tech Fest 2024",
  eventDate: "Monday, January 12, 2026"
};

const events = [
  {
    title: "Annual Tech Fest 2024",
    date: "January 12, 2026",
    location: "Main Auditorium",
    desc: "Showcase of latest technology and innovations."
  },
  {
    title: "Guest Lecture on AI",
    date: "January 19, 2026",
    location: "Science Block, Hall A",
    desc: "Talk by Dr. Evelyn Reed on AI."
  },
  {
    title: "Career Fair",
    date: "January 26, 2026",
    location: "Campus Gymnasium",
    desc: "Meet recruiters from top companies."
  },
  {
    title: "Music Night",
    date: "February 4, 2026",
    location: "Open Air Theatre",
    desc: "Live performances by student bands."
  }
];

const faculty = [
  { name: "Prof. Alan Turing", dept: "Computer Science", available: true },
  { name: "Dr. Marie Curie", dept: "Physics", available: false },
  { name: "Prof. Ada Lovelace", dept: "Mathematics", available: true },
  { name: "Dr. Isaac Newton", dept: "Engineering", available: true },
  { name: "Prof. Rosalind Franklin", dept: "Biology", available: false },
  { name: "Dr. Nikola Tesla", dept: "Electrical Engineering", available: true }
];

const classrooms = [
  { name: "Classroom A101", free: true },
  { name: "Classroom B203", free: false },
  { name: "Lab C05", free: true },
  { name: "Seminar Hall D", free: false },
  { name: "Classroom A102", free: true },
  { name: "Classroom B204", free: true }
];
