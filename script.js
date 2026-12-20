// Edit this list to add your own projects and real URLs.
const projects = [
  {
    title: "Student Grading System",
    description: "A system for managing student assessments and calculating grades. Deploy the PHP application before adding its live link.",
    technologies: "PHP · MySQL",
    icon: "🎓",
    demo: "",
    source: ""
  },
  {
    title: "Scheduling Management System",
    description: "A web application for organizing courses, lecturers, classrooms, and schedules.",
    technologies: "HTML · CSS · JavaScript",
    icon: "📅",
    demo: "",
    source: ""
  },
  {
    title: "Voter Registration System",
    description: "A database project for storing and managing voter registration records. Use only sample data in public demos.",
    technologies: "PHP · MySQL",
    icon: "🗳️",
    demo: "",
    source: ""
  },
  {
    title: "Login and Homepage",
    description: "A beginner web project demonstrating a login screen, homepage, and navigation between sections.",
    technologies: "HTML · CSS · JavaScript",
    icon: "🔐",
    demo: "",
    source: ""
  },
  {
    title: "Database Design Project",
    description: "A collection of database tables, relationships, and SQL exercises.",
    technologies: "SQL · Database Design",
    icon: "🗄️",
    demo: "",
    source: ""
  },
  {
    title: "More projects coming soon",
    description: "Add your next project by copying one object in the projects list and editing its details.",
    technologies: "Your next technology",
    icon: "✨",
    demo: "",
    source: ""
  }
];

const projectGrid = document.getElementById("projectGrid");

function makeLink(url, label) {
  if (!url) {
    return `<span class="disabled" title="Add a real URL in js/script.js">${label} (add link)</span>`;
  }
  return `<a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
}

projects.forEach((project) => {
  const card = document.createElement("article");
  card.className = "project-card";
  card.innerHTML = `
    <div class="project-icon" aria-hidden="true">${project.icon}</div>
    <h3>${project.title}</h3>
    <p>${project.description}</p>
    <div class="tech">${project.technologies}</div>
    <div class="project-links">
      ${makeLink(project.demo, "Live Demo")}
      ${makeLink(project.source, "Source Code")}
    </div>`;
  projectGrid.appendChild(card);
});

document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});
