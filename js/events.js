/* ==========================================================================
   DONNÉES DES ÉVÉNEMENTS UNIVERSITAIRES (js/events.js)
   --------------------------------------------------------------------------
   Ce fichier sépare les DONNÉES du code applicatif (js/main.js).
   Pour ajouter ou modifier un événement, il suffit de modifier cette liste !
   ========================================================================== */

// Image locale de secours utilisée automatiquement si une image externe échoue
const FALLBACK_EVENT_IMAGE = "assets/images/event-fallback.svg";

// Liste (tableau) d'objets représentant nos événements universitaires
const UNIVERSITY_EVENTS = [
  {
    id: 1,
    title: "International Conference on Generative AI & Neural Networks",
    category: "AI",
    format: "Conference",
    date: "March 18, 2027 • 09:30 – 17:00",
    location: "Main Auditorium, Building A",
    organizer: "AI Research Lab & Faculty of Computer Science",
    level: "All Levels",
    seats: "120 Seats Available",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Abstract glowing neural network visualization representing Artificial Intelligence",
    shortDescription:
      "Explore modern deep learning architectures, ethical AI, and real-world applications presented by academic researchers and industry experts.",
    fullDescription:
      "Join leading AI researchers, professors, and guest engineers for a full-day academic conference exploring transformer architectures, multimodal models, and responsible AI deployment. The program includes keynote talks, live research demos, and a student Q&A panel on careers in artificial intelligence.",
    tags: ["Deep Learning", "LLMs", "AI Ethics", "Keynote"],
  },
  {
    id: 2,
    title: "Data Science & Interactive Dashboards Workshop",
    category: "Data Science",
    format: "Workshop",
    date: "March 24, 2027 • 14:00 – 17:30",
    location: "Data Analytics Lab, Room B204",
    organizer: "University Data Club",
    level: "Beginner Friendly",
    seats: "45 Seats Available",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Computer screen displaying data analytics charts and interactive dashboards",
    shortDescription:
      "Learn how to clean real-world datasets, uncover trends, and build compelling visual dashboards step by step using Python.",
    fullDescription:
      "This hands-on workshop guides students from raw CSV data to publication-ready visual insights. You will practice exploratory data analysis, statistical summaries, and clear chart storytelling using real open campus datasets. Bring your laptop — starter notebooks are provided.",
    tags: ["Python", "Pandas", "Visualization", "Analytics"],
  },
  {
    id: 3,
    title: "Cloud Computing & Azure Fundamentals Hands-On Day",
    category: "Cloud Computing",
    format: "Cloud Lab",
    date: "April 02, 2027 • 10:00 – 16:00",
    location: "Cloud Innovation Center, Hall C",
    organizer: "Cloud & DevOps Student Society",
    level: "Beginner Friendly",
    seats: "60 Seats Available",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Rows of illuminated modern data center servers representing cloud computing infrastructure",
    shortDescription:
      "Deploy your first static web application to the cloud, understand servers and scalability, and automate releases with CI/CD.",
    fullDescription:
      "Discover how modern cloud platforms power web applications around the globe. Through guided labs, you will learn core cloud concepts, deploy a real project to Microsoft Azure Static Web Apps, and configure automated GitHub Actions workflows from scratch.",
    tags: ["Microsoft Azure", "DevOps", "CI/CD", "Cloud"],
  },
  {
    id: 4,
    title: "Campus Smart-City 48-Hour Hackathon",
    category: "Hackathons",
    format: "Hackathon",
    date: "April 10–12, 2027 • Starts Friday 18:00",
    location: "Student Innovation Hub, Atrium",
    organizer: "Entrepreneurship & Tech Association",
    level: "All Levels",
    seats: "25 Teams Open",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Modern collaborative workspace where university students build hackathon prototypes",
    shortDescription:
      "Form a team of 3 to 5 students and build a working digital prototype to make campus mobility, energy, or student life smarter.",
    fullDescription:
      "Challenge yourself during our flagship 48-hour campus hackathon! Collaborate with developers, designers, and domain students to solve real university sustainability and smart-campus challenges. Mentors from local tech companies will coach teams all weekend, culminating in live demos before a jury.",
    tags: ["Teamwork", "Prototyping", "Smart Campus", "Prizes"],
  },
  {
    id: 5,
    title: "Modern Web Programming Workshop: HTML5, CSS3 & JavaScript",
    category: "Programming",
    format: "Workshop",
    date: "April 16, 2027 • 13:30 – 17:00",
    location: "Computer Science Wing, Lab D102",
    organizer: "Web Developers Campus Chapter",
    level: "Beginner Friendly",
    seats: "50 Seats Available",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Laptop computer displaying clean software programming code on a desk",
    shortDescription:
      "Master responsive layouts, semantic HTML, and interactive Vanilla JavaScript by building a portfolio-ready web interface.",
    fullDescription:
      "Designed specifically for students starting their web development journey, this workshop covers responsive CSS Grid and Flexbox layouts, accessible HTML5 structure, and clean DOM manipulation in Vanilla JavaScript without heavy frameworks.",
    tags: ["HTML5", "CSS3", "JavaScript", "Frontend"],
  },
  {
    id: 6,
    title: "Robotics & Autonomous AI — University Open Day",
    category: "AI",
    format: "Open Day",
    date: "April 22, 2027 • 10:00 – 17:00",
    location: "Robotics Pavilion & Engineering Courtyard",
    organizer: "Department of Robotics & AI",
    level: "Open to All",
    seats: "Unlimited Entry",
    image:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Modern humanoid robot in a bright university robotics and AI research laboratory",
    shortDescription:
      "Tour our robotics laboratories, watch live autonomous drone and robot demonstrations, and meet faculty advisors during Open Day.",
    fullDescription:
      "Explore the university’s cutting-edge robotics and artificial intelligence labs during our annual Campus Open Day. Prospective and current students can interact with autonomous mobile robots, attend short faculty talks, and learn about undergraduate and master’s research tracks.",
    tags: ["Open Day", "Robotics", "Computer Vision", "Campus Tour"],
  },
  {
    id: 7,
    title: "Applied Data Science & Forecasting Tech Seminar",
    category: "Data Science",
    format: "Tech Seminar",
    date: "April 29, 2027 • 16:00 – 18:30",
    location: "Lecture Hall E, Science Building",
    organizer: "Applied Mathematics & Data Science Chair",
    level: "Intermediate",
    seats: "90 Seats Available",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Data scientist reviewing financial and statistical graphs on a laptop screen",
    shortDescription:
      "Discover how predictive models and time-series forecasting support healthcare, climate science, and urban energy planning.",
    fullDescription:
      "In this evening technology seminar, PhD researchers and guest data scientists walk through end-to-end case studies — from handling messy real-world measurements to evaluating model reliability and communicating uncertainty clearly to decision-makers.",
    tags: ["Forecasting", "Machine Learning", "Statistics", "Seminar"],
  },
  {
    id: 8,
    title: "Global Cloud Architecture & DevOps Engineering Seminar",
    category: "Cloud Computing",
    format: "Tech Seminar",
    date: "May 06, 2027 • 15:00 – 18:00",
    location: "Amphitheater B, Tech Campus",
    organizer: "Cloud Systems Engineering Group",
    level: "Intermediate",
    seats: "110 Seats Available",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Digital global network connections over Earth representing distributed cloud computing",
    shortDescription:
      "Understand high availability, content delivery networks, container orchestration, and modern DevOps pipelines at global scale.",
    fullDescription:
      "Ever wondered how modern applications serve millions of users with zero downtime? This seminar breaks down distributed cloud architecture, CDN edge caching, Infrastructure as Code, and automated CI/CD safety checks using clear real-world diagrams.",
    tags: ["Cloud Architecture", "CDN", "Automation", "DevOps"],
  },
  {
    id: 9,
    title: "GreenTech Student Coding Sprint & Mini-Hackathon",
    category: "Hackathons",
    format: "Hackathon",
    date: "May 14, 2027 • 09:00 – 20:00",
    location: "Co-Working Commons, Library Floor 2",
    organizer: "Campus Sustainability & Code Collective",
    level: "Beginner Friendly",
    seats: "80 Seats Available",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Diverse group of university students collaborating around laptops during a coding sprint",
    shortDescription:
      "A single-day friendly coding sprint where students collaborate to design eco-friendly apps and carbon-footprint calculators.",
    fullDescription:
      "Ideal for first-time hackathon participants! Spend one inspiring day brainstorming, coding, and pitching web tools that promote sustainable habits on campus. Mentors help with Git, UI design, and rapid prototyping throughout the day.",
    tags: ["GreenTech", "Collaboration", "Beginner Friendly", "Sprint"],
  },
  {
    id: 10,
    title: "Clean Code, Git & Algorithms Programming Lab",
    category: "Programming",
    format: "Workshop",
    date: "May 21, 2027 • 14:00 – 17:30",
    location: "Software Engineering Studio, Room A305",
    organizer: "ACM Student Chapter",
    level: "All Levels",
    seats: "55 Seats Available",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Close-up of syntax-highlighted programming code on a developer monitor",
    shortDescription:
      "Sharpen your problem-solving skills, learn Git version control best practices, and write clean, maintainable code for interviews.",
    fullDescription:
      "Prepare for technical internships and team software projects in this interactive programming lab. You will solve classic algorithmic challenges, practice collaborative Git workflows (branches and pull requests), and learn how to structure readable code.",
    tags: ["Algorithms", "Git & GitHub", "Clean Code", "Problem Solving"],
  },
];
