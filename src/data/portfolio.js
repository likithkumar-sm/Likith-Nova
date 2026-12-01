export const personalInfo = {
  name: "Likith Kumar S M",
  title: "Computer Science Engineering Student",
  tagline: "Building the Future with Code, AI & Innovation",
  bio: "Motivated Computer Science Engineering student at PESITM, Shivamogga, passionate about software development, artificial intelligence, and emerging technologies. I have foundational knowledge of C, Python, and Java, and I'm eager to strengthen practical skills through projects, collaboration, and internship opportunities.",
  email: "likithkumar600@gmail.com",
  phone: "8217736200",
  github: "https://github.com/likithkumarsm", // ← update with real URL
  linkedin: "https://linkedin.com/in/likithkumarsm", // ← update with real URL
  resumeUrl: "/Likith_Kumar_SM_Resume.pdf", // ← place your PDF in /public
  location: "Shivamogga, Karnataka, India",
}

export const skills = [
  {
    category: "Programming Languages",
    icon: "code",
    items: [
      { name: "C", level: 75 },
      { name: "Python", level: 70 },
      { name: "Java", level: 65 },
    ],
  },
  {
    category: "Currently Learning",
    icon: "book",
    items: [
      { name: "Data Structures & Algorithms", level: 60 },
      { name: "Web Development", level: 55 },
      { name: "Artificial Intelligence", level: 50 },
    ],
  },
]

export const projects = [
  {
    id: 1,
    title: "Smart Local Business Tourism Portal",
    subtitle: "Smart India Hackathon 2026",
    description:
      "A web portal developed for Smart India Hackathon 2026 that connects local businesses with tourists, enabling discovery of authentic local experiences, hidden gems, and small businesses in a city or region.",
    tags: ["SIH 2026", "Web Development", "Tourism", "Local Business"],
    status: "Hackathon Project",
    highlight: true,
    github: null, // ← add link when available
    demo: null,   // ← add link when available
  },
]

export const hackathons = [
  {
    id: 1,
    name: "Smart India Hackathon (SIH) 2026",
    organizer: "Ministry of Education, Government of India",
    year: "2026",
    description:
      "Participated in one of India's largest national-level hackathons. Developed the Smart Local Business Tourism Portal as a solution to promote local businesses and tourism.",
    achievement: "Participation",
    icon: "trophy",
  },
]

export const certifications = [
  {
    id: 1,
    title: "Introduction to Artificial Intelligence",
    issuer: "— update issuer —",
    date: "— update date —",
    description: "Foundational course covering core concepts of Artificial Intelligence including machine learning basics, neural networks, and AI applications.",
    icon: "ai",
  },
  {
    id: 2,
    title: "B10X – AI Power Tools in 10 Minutes",
    issuer: "— update issuer —",
    date: "— update date —",
    description: "Practical certification focused on leveraging modern AI-powered productivity tools to accelerate development workflows.",
    icon: "tools",
  },
]

export const education = [
  {
    id: 1,
    degree: "Bachelor of Engineering",
    field: "Computer Science and Engineering",
    institution: "PES Institute of Technology and Management (PESITM)",
    university: "Visvesvaraya Technological University (VTU)",
    location: "Shivamogga, Karnataka",
    duration: "2025 – 2029",
    graduation: "Expected 2029",
    cgpa: "7.6",
    status: "Pursuing",
  },
]

export const navLinks = [
  { label: "Home", to: "hero" },
  { label: "About", to: "about" },
  { label: "Skills", to: "skills" },
  { label: "Projects", to: "projects" },
  { label: "Hackathons", to: "hackathons" },
  { label: "Certifications", to: "certifications" },
  { label: "Education", to: "education" },
  { label: "Contact", to: "contact" },
]
