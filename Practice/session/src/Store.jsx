import { createContext } from "react";

export const BioContext = createContext();

const portfolioData = {
  name: "Samadhan Gore",
  title: "React JS Full Stack Developer",
  about: "I am a passionate Full Stack Developer with expertise in building modern, responsive, and user-friendly web applications. With strong foundations in React.js and backend technologies, I create seamless digital experiences that combine beautiful UI with robust functionality.",
  email: "samadhan.gore@example.com",
  phone: "+91 9876543210",
  location: "Pune, Maharashtra, India",
  linkedin: "https://linkedin.com/in/samadhan-gore",
  github: "https://github.com/samadhan-gore",
  resume: "#",
  skills: {
    frontend: [
      { name: "React.js", level: 90 },
      { name: "JavaScript", level: 85 },
      { name: "TypeScript", level: 75 },
      { name: "HTML/CSS", level: 90 },
      { name: "Redux", level: 80 },
      { name: "Tailwind CSS", level: 85 },
      { name: "Next.js", level: 70 }
    ],
    backend: [
      { name: "Node.js", level: 75 },
      { name: "Express.js", level: 80 },
      { name: "Python", level: 70 },
      { name: "REST APIs", level: 85 },
      { name: "GraphQL", level: 65 }
    ],
    database: [
      { name: "MongoDB", level: 80 },
      { name: "MySQL", level: 70 },
      { name: "PostgreSQL", level: 65 }
    ],
    tools: [
      "Git",
      "Docker",
      "AWS",
      "VS Code",
      "Postman",
      "Figma"
    ]
  },
  projects: [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A full-featured e-commerce platform with cart functionality, payment integration, and admin dashboard. Built with React, Node.js, and MongoDB.",
      tech: ["React.js", "Node.js", "MongoDB", "Express", "Redux"],
      liveLink: "#",
      githubLink: "#",
      image: "https://via.placeholder.com/400x250/aa3bff/ffffff?text=E-Commerce"
    },
    {
      id: 2,
      title: "Social Media App",
      description: "A social media application with real-time messaging, post creation, likes, comments, and user authentication.",
      tech: ["React.js", "Firebase", "Tailwind CSS"],
      liveLink: "#",
      githubLink: "#",
      image: "https://via.placeholder.com/400x250/aa3bff/ffffff?text=Social+Media"
    },
    {
      id: 3,
      title: "Task Management App",
      description: "A productivity application for managing tasks with drag-and-drop functionality, due dates, and team collaboration features.",
      tech: ["React.js", "TypeScript", "Node.js", "PostgreSQL"],
      liveLink: "#",
      githubLink: "#",
      image: "https://via.placeholder.com/400x250/aa3bff/ffffff?text=Task+Manager"
    },
    {
      id: 4,
      title: "Weather Dashboard",
      description: "A weather application that provides real-time weather data, forecasts, and location-based updates using OpenWeather API.",
      tech: ["React.js", "API Integration", "CSS3"],
      liveLink: "#",
      githubLink: "#",
      image: "https://via.placeholder.com/400x250/aa3bff/ffffff?text=Weather+App"
    },
    {
      id: 5,
      title: "Portfolio Website",
      description: "A personal portfolio website showcasing projects, skills, and professional background with modern design.",
      tech: ["React.js", "CSS3", "Framer Motion"],
      liveLink: "#",
      githubLink: "#",
      image: "https://via.placeholder.com/400x250/aa3bff/ffffff?text=Portfolio"
    },
    {
      id: 6,
      title: "Chat Application",
      description: "Real-time chat application with group chats, file sharing, and online status indicators.",
      tech: ["React.js", "Socket.io", "Node.js", "MongoDB"],
      liveLink: "#",
      githubLink: "#",
      image: "https://via.placeholder.com/400x250/aa3bff/ffffff?text=Chat+App"
    }
  ],
  education: [
    {
      degree: "Bachelor of Engineering in Computer Science",
      institution: "University of Pune",
      year: "2018 - 2022",
      description: "Graduated with honors, focused on web development and software engineering."
    }
  ],
  experience: [
    {
      role: "React JS Developer",
      company: "Tech Solutions Inc.",
      year: "2022 - Present",
      description: "Developing and maintaining web applications using React.js and related technologies."
    },
    {
      role: "Junior Web Developer",
      company: "StartUp Hub",
      year: "2021 - 2022",
      description: "Built responsive websites and collaborated with cross-functional teams."
    }
  ]
};

export const BioProvider = ({ children }) => {
  return (
    <BioContext.Provider value={{ data: portfolioData }}>
      {children}
    </BioContext.Provider>
  );
};
