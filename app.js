// Variables to cache JSON data after first fetch
let cachedClasses = null;
let cachedInstructors = null;

// Routes object mapping each hash to a title and render function
const routes = {
  "#/home": {
    title: "Home - Rhythm & Grace Dance Academy",
    render: renderHome
  },
  "#/classes": {
    title: "Classes - Rhythm & Grace Dance Academy",
    render: renderClasses
  },
  "#/instructors": {
    title: "Instructors - Rhythm & Grace Dance Academy",
    render: renderInstructors
  },
  "#/contact": {
    title: "Contact - Rhythm & Grace Dance Academy",
    render: renderContact
  }
};

// Helper function to copy HTML from a <template> into <main id="app">
function loadTemplate(templateId) {
  const app = document.getElementById("app");
  const tpl = document.getElementById(templateId);
  app.innerHTML = "";
  app.appendChild(tpl.content.cloneNode(true));

  // Move keyboard focus to the main heading for accessibility
  const heading = app.querySelector("h2");
  if (heading) {
    heading.focus();
  }
}

// 1. Render Home View
function renderHome() {
  loadTemplate("home-tpl");
}

// 2. Render Classes View (Fetch classes.json once and cache it)
async function renderClasses() {
  loadTemplate("classes-tpl");
  const tbody = document.getElementById("classes-body");

  if (!cachedClasses) {
    const response = await fetch("classes.json");
    cachedClasses = await response.json();
  }

  tbody.innerHTML = "";
  cachedClasses.forEach(function (item) {
    const row = document.createElement("tr");
    row.innerHTML =
      "<td>" + item.name + "</td>" +
      "<td>" + item.style + "</td>" +
      "<td>" + item.level + "</td>" +
      "<td>" + item.days + " (" + item.time + ")</td>" +
      "<td>" + item.instructor + "</td>" +
      "<td>" + item.fee + "</td>";
    tbody.appendChild(row);
  });
}

// 3. Render Instructors View (Fetch instructors.json once and cache it)
async function renderInstructors() {
  loadTemplate("instructors-tpl");
  const list = document.getElementById("instructors-list");

  if (!cachedInstructors) {
    const response = await fetch("instructors.json");
    cachedInstructors = await response.json();
  }

  list.innerHTML = "";
  cachedInstructors.forEach(function (person) {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML =
      '<img src="' + person.image + '" alt="' + person.name + '">' +
      "<h3>" + person.name + "</h3>" +
      "<p><strong>" + person.specialty + "</strong></p>" +
      "<p>Experience: " + person.experience + "</p>" +
      "<p>" + person.bio + "</p>";
    list.appendChild(card);
  });
}

// 4. Render Contact View with Form Validation
function renderContact() {
  loadTemplate("contact-tpl");
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // Stop page reload or URL change
    const name = document.getElementById("student-name").value.trim();
    const style = document.getElementById("dance-choice").value;

    if (name === "") {
      status.style.color = "red";
      status.textContent = "Please enter your name.";
      return;
    }

    status.style.color = "green";
    status.textContent = "Message sent! Thank you, " + name + ". We will contact you for your " + style + " trial class.";
    form.reset();
  });
}

// Highlight active link and set aria-current="page"
function updateActiveNav(currentHash) {
  const links = document.querySelectorAll(".nav-link");
  links.forEach(function (link) {
    if (link.getAttribute("href") === currentHash) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    } else {
      link.classList.remove("active");
      link.removeAttribute("aria-current");
    }
  });
}

// Main Router Function
function router() {
  const currentHash = window.location.hash;

  // Redirect empty hash to #/home
  if (currentHash === "" || currentHash === "#") {
    window.location.hash = "#/home";
    return;
  }

  const route = routes[currentHash];
  if (route) {
    document.title = route.title;
    updateActiveNav(currentHash);
    route.render();
  } else {
    // Unknown hash shows Page Not Found view
    document.title = "Page Not Found - Rhythm & Grace";
    updateActiveNav("");
    loadTemplate("notfound-tpl");
  }
}

// Run router on first page load and whenever URL hash changes
window.addEventListener("load", router);
window.addEventListener("hashchange", router);
