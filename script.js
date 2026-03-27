const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = [...document.querySelectorAll(".nav-menu a")];
const sections = [...document.querySelectorAll("main section[id]")];
const revealItems = document.querySelectorAll(".reveal");
const skillBars = document.querySelectorAll(".skill-bar span");
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");
const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

revealItems.forEach((item) => revealObserver.observe(item));

const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      const width = entry.target.dataset.width || "0";
      entry.target.style.setProperty("--target-width", `${width}%`);
      entry.target.style.width = `${width}%`;
      skillObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.45 }
);

skillBars.forEach((bar) => skillObserver.observe(bar));

const setActiveLink = () => {
  const checkpoint = window.scrollY + 140;

  sections.forEach((section) => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute("id");
    const link = document.querySelector(`.nav-menu a[href="#${id}"]`);

    if (!link) {
      return;
    }

    if (checkpoint >= top && checkpoint < bottom) {
      navLinks.forEach((navLink) => navLink.classList.remove("active"));
      link.classList.add("active");
    }
  });
};

window.addEventListener("scroll", setActiveLink, { passive: true });
setActiveLink();

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(contactForm);
    const name = data.get("name")?.toString().trim() || "";
    const email = data.get("email")?.toString().trim() || "";
    const subject = data.get("subject")?.toString().trim() || "Portfolio Contact";
    const message = data.get("message")?.toString().trim() || "";

    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      "",
      "Message:",
      message
    ].join("\n");

    const mailto = `mailto:Sarvaiyab361@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;

    if (formNote) {
      formNote.textContent = "Your email app should open now with a pre-filled message.";
    }
  });
}
