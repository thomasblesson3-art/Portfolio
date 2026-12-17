/* =========================================================
   PART 1: YOUR CONTENT  (edit this part)
   ---------------------------------------------------------
   - sample: true   shows a dashed "Sample" card.
   - sample: false  shows it as genuine. Do this ONLY after
                    replacing the text with real details.
   - image: ""      shows a placeholder. To use your own,
                    write e.g. "images/hackerrank.jpg"
   - link: ""       no external link yet.
   - To remove an item, delete its whole { ... }, line.
   ========================================================= */

// ---------- Achievements ----------
const achievements = [
  { category: "Academic", title: "Good semester results", description: "Sample: add your semester, SGPA or percentage from your marks card.", date: "Academic year 20XX–XX", image: "", link: "", sample: true },
  { category: "Academic", title: "Subject topper", description: "Sample: add the subject and who recognised it.", date: "Semester X", image: "", link: "", sample: true },
  { category: "Academic", title: "Academic award or department recognition", description: "Sample: add the award name and the department that gave it.", date: "Month YYYY", image: "", link: "", sample: true },

  { category: "Programming", title: "HackerRank problem solving", description: "Sample: add how many problems you solved and any badge you earned.", date: "Month YYYY", image: "", link: "", sample: true },
  { category: "Programming", title: "Coding competition", description: "Sample: add the contest name, organiser and your actual result or participation.", date: "Month YYYY", image: "", link: "", sample: true },
  { category: "Programming", title: "Beginner and algorithm challenges", description: "Sample: add the challenge name and what you completed.", date: "Month YYYY", image: "", link: "", sample: true },

  { category: "Projects", title: "Personal portfolio website", description: "Sample: once this site is customised and online, describe what you built and learned.", date: "Month YYYY", image: "", link: "", sample: true },
  { category: "Projects", title: "JavaScript calculator", description: "Sample: add this after you build it, with a link to the code.", date: "Month YYYY", image: "", link: "", sample: true },
  { category: "Projects", title: "Student management or database project", description: "Sample: describe your Python or MySQL application once it works.", date: "Month YYYY", image: "", link: "", sample: true },

  { category: "Technical Events", title: "Hackathon participation", description: "Sample: add the event, your team and your role.", date: "Month YYYY", image: "", link: "", sample: true },
  { category: "Technical Events", title: "Technical workshop", description: "Sample: add the workshop topic and what you practised.", date: "Month YYYY", image: "", link: "", sample: true },
  { category: "Technical Events", title: "Project or paper presentation", description: "Sample: add the topic and where you presented it.", date: "Month YYYY", image: "", link: "", sample: true },

  { category: "Learning", title: "Online programming course", description: "Sample: add the course name and platform.", date: "Month YYYY", image: "", link: "", sample: true },
  { category: "Learning", title: "NPTEL or recognised course", description: "Sample: add the course, duration and certificate type.", date: "Month YYYY", image: "", link: "", sample: true },
  { category: "Learning", title: "A new programming language", description: "Sample: name the language and show something you made with it.", date: "Month YYYY", image: "", link: "", sample: true },

  { category: "Leadership", title: "Event volunteering", description: "Sample: add the college event and your responsibility.", date: "Month YYYY", image: "", link: "", sample: true },
  { category: "Leadership", title: "Coding club or student community", description: "Sample: add the club and how you contribute.", date: "Academic year 20XX–XX", image: "", link: "", sample: true },
  { category: "Leadership", title: "Peer-learning session", description: "Sample: add the topic you taught and who attended.", date: "Month YYYY", image: "", link: "", sample: true }
];

// ---------- Projects ----------
// status: "Idea", "In progress" or "Completed"
const MY_GITHUB = "https://github.com/thomasblesson3-art?tab=repositories";

const projects = [
  { title: "Personal Portfolio Website", description: "A responsive website to share my learning journey.", details: "Practises semantic HTML, CSS Grid, theme switching and form validation.", tech: ["HTML", "CSS", "JavaScript"], status: "In progress", image: "", github: MY_GITHUB, demo: "#home" },
  { title: "Simple Calculator", description: "Basic arithmetic with a clean keypad.", details: "Practises events, functions and handling errors such as dividing by zero.", tech: ["HTML", "CSS", "JavaScript"], status: "Idea", image: "", github: "", demo: "" },
  { title: "Student Record Management System", description: "Add, search, update and delete student records.", details: "Practises lists, dictionaries and saving data to a file.", tech: ["Python"], status: "Idea", image: "", github: "", demo: "" },
  { title: "To-Do List Application", description: "Add tasks, tick them off and keep them after a refresh.", details: "Practises DOM updates, arrays and localStorage.", tech: ["JavaScript"], status: "Idea", image: "", github: "", demo: "" },
  { title: "Library Management System", description: "Track books, members and issue or return dates.", details: "Practises table design, SQL queries and connecting Python to MySQL.", tech: ["Python", "MySQL"], status: "Idea", image: "", github: "", demo: "" },
  { title: "Number Guessing Game", description: "Guess a secret number using higher or lower hints.", details: "Practises loops, conditions, random numbers and input checking.", tech: ["Python"], status: "Idea", image: "", github: "", demo: "" },
  { title: "Tic-Tac-Toe Game", description: "A two-player game on a 3 by 3 board.", details: "Practises arrays, win-checking logic and click events.", tech: ["HTML", "CSS", "JavaScript"], status: "Idea", image: "", github: "", demo: "" }
];

// ---------- Certificates ----------
const certificates = [
  { title: "Programming certificate", issuer: "[Issuing organisation]", date: "Month YYYY", image: "", link: "", sample: true },
  { title: "Python certification", issuer: "[Issuing organisation]", date: "Month YYYY", image: "", link: "", sample: true },
  { title: "Web development certification", issuer: "[Issuing organisation]", date: "Month YYYY", image: "", link: "", sample: true },
  { title: "Database certification", issuer: "[Issuing organisation]", date: "Month YYYY", image: "", link: "", sample: true },
  { title: "Technical workshop certificate", issuer: "[Organiser]", date: "Month YYYY", image: "", link: "", sample: true },
  { title: "Online course completion", issuer: "[Platform]", date: "Month YYYY", image: "", link: "", sample: true }
];

// ---------- Workshops and activities (newest first) ----------
const activities = [
  { type: "College workshop", title: "[Workshop name]", note: "What the session covered and what you tried.", date: "Month YYYY", sample: true },
  { type: "Technical seminar", title: "[Seminar topic]", note: "Speaker or department, and one thing you learned.", date: "Month YYYY", sample: true },
  { type: "Coding bootcamp", title: "[Bootcamp name]", note: "Duration and main topics.", date: "Month YYYY", sample: true },
  { type: "Hackathon", title: "[Hackathon name]", note: "Your team's idea and your part in it.", date: "Month YYYY", sample: true },
  { type: "Department activity", title: "[Activity name]", note: "How you took part.", date: "Month YYYY", sample: true },
  { type: "Tech fest", title: "[Fest name]", note: "Events you joined or helped run.", date: "Month YYYY", sample: true },
  { type: "Volunteering", title: "[Event name]", note: "Your responsibility at the event.", date: "Month YYYY", sample: true },
  { type: "Peer-learning session", title: "[Session topic]", note: "What you explained or learned with classmates.", date: "Month YYYY", sample: true }
];

// Words used by the typing animation
const typingWords = ["learning to program", "solving problems", "building small projects", "exploring web development"];

/* =========================================================
   PART 2: HOW THE SITE WORKS  (no editing needed)
   ========================================================= */

document.documentElement.classList.add("js");

// Short helpers
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

// Makes text safe to place inside HTML
function escapeHTML(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML.replace(/"/g, "&quot;");
}

// Draws a placeholder picture with a label, so no image files are needed
function placeholder(label) {
  const short = label.length > 34 ? label.slice(0, 32) + "..." : label;
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
       <rect width="640" height="360" fill="#1C2541"/>
       <circle cx="560" cy="40" r="130" fill="#FF7A30" opacity="0.35"/>
       <circle cx="70" cy="330" r="100" fill="#F4A261" opacity="0.25"/>
       <text x="320" y="175" fill="#FFFFFF" font-family="sans-serif" font-size="30" text-anchor="middle">${escapeHTML(short)}</text>
       <text x="320" y="220" fill="#B8C1D1" font-family="sans-serif" font-size="20" text-anchor="middle">Image placeholder</text>
     </svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}

// ---------- Short message at the bottom of the screen ----------
let toastTimer;
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3500);
}

// ---------- Preview window ----------
const modal = $("#modal");

function openModal(title, image, text) {
  $("#modal-title").textContent = title;
  $("#modal-image").src = image;
  $("#modal-image").alt = "Preview of " + title;
  $("#modal-text").textContent = text;
  modal.showModal();
}

$("#modal-close").addEventListener("click", () => modal.close());
// Clicking the dark area outside the box also closes it
modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.close();
});

// ---------- Build achievement cards ----------
function renderAchievements(category) {
  const grid = $("#achievement-grid");
  const list = achievements.filter((a) => category === "All" || a.category === category);

  grid.innerHTML = list.map((a) => {
    const image = a.image || placeholder("Proof: " + a.title);
    return `
      <article class="card achievement ${a.sample ? "sample" : "genuine"}">
        <button type="button" class="proof-btn" data-index="${achievements.indexOf(a)}" aria-label="Enlarge proof for ${escapeHTML(a.title)}">
          <img src="${escapeHTML(image)}" alt="${a.sample ? "Proof placeholder" : "Certificate or proof"} for ${escapeHTML(a.title)}">
        </button>
        <div class="meta">
          <span class="tag">${escapeHTML(a.category)}</span>
          <span class="tag">${escapeHTML(a.date)}</span>
          ${a.sample ? '<span class="badge">Sample</span>' : ""}
        </div>
        <h3>${escapeHTML(a.title)}</h3>
        <p>${escapeHTML(a.description)}</p>
        ${a.link ? `<div class="card-footer"><a class="btn btn-small" href="${escapeHTML(a.link)}" target="_blank" rel="noopener">Open link</a></div>` : ""}
      </article>`;
  }).join("");
}

function setupAchievements() {
  const categories = ["All", ...new Set(achievements.map((a) => a.category))];
  const filters = $("#filters");

  filters.innerHTML = categories.map((c) =>
    `<button type="button" class="filter-btn" aria-pressed="${c === "All"}" data-category="${escapeHTML(c)}">${escapeHTML(c)}</button>`
  ).join("");

  filters.addEventListener("click", (event) => {
    const button = event.target.closest(".filter-btn");
    if (!button) return;
    $$(".filter-btn").forEach((b) => b.setAttribute("aria-pressed", b === button));
    renderAchievements(button.dataset.category);
  });

  $("#achievement-grid").addEventListener("click", (event) => {
    const button = event.target.closest(".proof-btn");
    if (!button) return;
    const a = achievements[button.dataset.index];
    openModal(a.title, a.image || placeholder("Proof: " + a.title),
      a.sample ? "Sample placeholder. No achievement is claimed here." : a.description);
  });

  const genuine = achievements.filter((a) => !a.sample).length;
  $("#tally").textContent = `Genuine achievements: ${genuine}. Samples to replace: ${achievements.length - genuine}.`;

  renderAchievements("All");
}

// ---------- Build project cards ----------
function linkButton(url, label, missingMessage) {
  if (!url) {
    return `<button type="button" class="btn btn-small" data-message="${missingMessage}">${label}</button>`;
  }
  const newTab = url.startsWith("#") ? "" : 'target="_blank" rel="noopener"';
  return `<a class="btn btn-small" href="${escapeHTML(url)}" ${newTab}>${label}</a>`;
}

function setupProjects() {
  const grid = $("#project-grid");

  grid.innerHTML = projects.map((p) => `
    <article class="card project reveal">
      <div class="preview"><img src="${escapeHTML(p.image || placeholder(p.title))}" alt="Preview of ${escapeHTML(p.title)}"></div>
      <div class="meta"><span class="badge">${escapeHTML(p.status)}</span></div>
      <h3>${escapeHTML(p.title)}</h3>
      <p>${escapeHTML(p.description)}</p>
      <div class="meta">${p.tech.map((t) => `<span class="tag">${escapeHTML(t)}</span>`).join("")}</div>
      <p class="details">${escapeHTML(p.details)}</p>
      <div class="card-footer">
        ${linkButton(p.github, "GitHub", "Repository link not added yet.")}
        ${linkButton(p.demo, "Live Demo", "Live demo not available yet.")}
        <button type="button" class="btn btn-small toggle-details" aria-expanded="false">More details</button>
      </div>
    </article>`).join("");

  grid.addEventListener("click", (event) => {
    // Buttons without a link explain why
    const missing = event.target.closest("[data-message]");
    if (missing) return showToast(missing.dataset.message);
    if (event.target.closest("a")) return;

    // Anywhere else on the card opens or closes the details
    const card = event.target.closest(".project");
    if (!card) return;
    const isOpen = card.classList.toggle("open");
    const toggle = card.querySelector(".toggle-details");
    toggle.textContent = isOpen ? "Fewer details" : "More details";
    toggle.setAttribute("aria-expanded", isOpen);
  });
}

// ---------- Build certificate cards ----------
function setupCertificates() {
  const grid = $("#certificate-grid");

  grid.innerHTML = certificates.map((c, i) => `
    <article class="card certificate reveal">
      <div class="preview"><img src="${escapeHTML(c.image || placeholder(c.title))}" alt="${c.sample ? "Placeholder for" : "Image of"} ${escapeHTML(c.title)}"></div>
      ${c.sample ? '<div class="meta"><span class="badge">Sample</span></div>' : ""}
      <h3>${escapeHTML(c.title)}</h3>
      <p>Issued by: ${escapeHTML(c.issuer)}<br>Completed: ${escapeHTML(c.date)}</p>
      <div class="card-footer">
        <button type="button" class="btn btn-small" data-index="${i}">View Certificate</button>
        ${c.link ? `<a class="btn btn-small" href="${escapeHTML(c.link)}" target="_blank" rel="noopener">Verify</a>` : ""}
      </div>
    </article>`).join("");

  grid.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-index]");
    if (!button) return;
    const c = certificates[button.dataset.index];
    openModal(c.title, c.image || placeholder(c.title),
      c.sample ? "Sample placeholder. No certificate has been added yet." : `${c.issuer}, ${c.date}`);
  });
}

// ---------- Build the activity timeline ----------
function setupActivities() {
  $("#activity-timeline").innerHTML = activities.map((a) => `
    <li class="reveal">
      <p class="when">${escapeHTML(a.date)} ${a.sample ? '<span class="badge">Sample</span>' : ""}</p>
      <h3>${escapeHTML(a.type)}: ${escapeHTML(a.title)}</h3>
      <p>${escapeHTML(a.note)}</p>
    </li>`).join("");
}

// ---------- Hamburger menu ----------
const hamburger = $("#hamburger");
const navMenu = $("#nav-menu");

function setMenu(open) {
  navMenu.classList.toggle("open", open);
  hamburger.classList.toggle("open", open);
  hamburger.setAttribute("aria-expanded", open);
  hamburger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

hamburger.addEventListener("click", () => setMenu(!navMenu.classList.contains("open")));
$$(".nav-link").forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

// ---------- Active link and back-to-top button ----------
// Smooth scrolling itself is done in CSS with "scroll-behavior: smooth".
const sections = [...$$(".nav-link")].map((link) => $(link.getAttribute("href")));
const backToTop = $("#back-to-top");

function onScroll() {
  let current = sections[0];
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= window.innerHeight * 0.35) current = section;
  });
  // At the very bottom, always highlight the last link
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
    current = sections[sections.length - 1];
  }
  $$(".nav-link").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + current.id);
  });
  backToTop.classList.toggle("show", window.scrollY > 500);
}

window.addEventListener("scroll", onScroll, { passive: true });
backToTop.addEventListener("click", () => window.scrollTo({ top: 0 }));

// ---------- Reveal elements as they scroll into view ----------
function setupReveal() {
  const items = $$(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  items.forEach((item) => observer.observe(item));
}

// ---------- Typing animation ----------
function startTyping() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const target = $("#typing");
  let word = 0;
  let letters = 0;
  let deleting = false;

  function tick() {
    const text = typingWords[word];
    letters += deleting ? -1 : 1;
    target.textContent = text.slice(0, letters);
    let delay = deleting ? 40 : 80;

    if (!deleting && letters === text.length) {
      deleting = true;
      delay = 1500;               // pause on the full phrase
    } else if (deleting && letters === 0) {
      deleting = false;
      word = (word + 1) % typingWords.length;
      delay = 300;
    }
    setTimeout(tick, delay);
  }
  target.textContent = "";
  tick();
}

// ---------- Dark / light mode ----------
const themeToggle = $("#theme-toggle");

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  // The button names the mode you will switch to
  themeToggle.textContent = theme === "dark" ? "Light" : "Dark";
  themeToggle.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} mode`);
}

themeToggle.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(next);
  try { localStorage.setItem("theme", next); } catch (error) { /* storage blocked */ }
});

let savedTheme = "dark";
try { savedTheme = localStorage.getItem("theme") || "dark"; } catch (error) { /* storage blocked */ }
setTheme(savedTheme);

// ---------- Resume button ----------
$("#resume-btn").addEventListener("click", (event) => {
  const file = event.target.dataset.file;
  if (!file) return showToast("Resume not added yet. Please check back soon.");
  const link = document.createElement("a");
  link.href = file;
  link.download = "Blesson-Thomas-Resume.pdf";
  link.click();
});

// ---------- Contact form validation ----------
const form = $("#contact-form");
const fields = ["name", "email", "subject", "message"];

// Returns an error message, or "" when the value is fine
function checkField(id) {
  const value = $("#" + id).value.trim();
  if (!value) return `Enter your ${id}.`;
  if (id === "name" && value.length < 2) return "Name needs at least 2 characters.";
  if (id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Enter an email like name@example.com.";
  if (id === "subject" && value.length < 3) return "Subject needs at least 3 characters.";
  if (id === "message" && value.length < 10) return "Message needs at least 10 characters.";
  return "";
}

function showError(id, message) {
  $(`#${id}-error`).textContent = message;
  $("#" + id).setAttribute("aria-invalid", message !== "");
}

// Clear an error as soon as the value becomes valid
fields.forEach((id) => {
  $("#" + id).addEventListener("input", () => {
    $("#form-status").textContent = "";
    if ($(`#${id}-error`).textContent) showError(id, checkField(id));
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();            // there is no server to send to

  let firstInvalid = null;
  fields.forEach((id) => {
    const message = checkField(id);
    showError(id, message);
    if (message && !firstInvalid) firstInvalid = $("#" + id);
  });
  if (firstInvalid) return firstInvalid.focus();

  const myEmail = $("#email-link").getAttribute("href").replace("mailto:", "");
  const status = $("#form-status");

  if (myEmail.endsWith("@example.com")) {
    status.textContent = "Your details are valid, but nothing was sent: the site owner has not added an email address yet.";
    return;
  }

  const subject = encodeURIComponent($("#subject").value.trim());
  const body = encodeURIComponent(
    `${$("#message").value.trim()}\n\nFrom: ${$("#name").value.trim()} (${$("#email").value.trim()})`
  );
  window.location.href = `mailto:${myEmail}?subject=${subject}&body=${body}`;
  status.textContent = "Your email app should open. Press send there to deliver the message.";
});

// ---------- Start everything ----------
setupAchievements();
setupProjects();
setupCertificates();
setupActivities();
setupReveal();          // runs after the cards exist
startTyping();
onScroll();
$("#year").textContent = new Date().getFullYear();
