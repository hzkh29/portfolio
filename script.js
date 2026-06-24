// ================================
// DIRECTOR'S CUT PORTFOLIO SCRIPT
// ================================

// Loading screen
const loader = document.querySelector(".loader");

window.addEventListener("load", () => {
  setTimeout(() => {
    if (loader) {
      loader.classList.add("hide");
    }
  }, 900);
});

// Custom cursor
const cursor = document.querySelector(".cursor");
const cursorFollower = document.querySelector(".cursor-follower");

window.addEventListener("mousemove", (event) => {
  if (cursor && cursorFollower) {
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;

    setTimeout(() => {
      cursorFollower.style.left = `${event.clientX}px`;
      cursorFollower.style.top = `${event.clientY}px`;
    }, 70);
  }
});

const hoverItems = document.querySelectorAll(
  "a, button, .project-card, .work-card, .skill-card",
);

hoverItems.forEach((item) => {
  item.addEventListener("mouseenter", () => {
    if (cursorFollower) {
      cursorFollower.classList.add("grow");
    }
  });

  item.addEventListener("mouseleave", () => {
    if (cursorFollower) {
      cursorFollower.classList.remove("grow");
    }
  });
});

// Mobile menu
const menuToggle = document.querySelector(".menu-toggle");
const fixedNav = document.querySelector(".fixed-nav");
const navLinks = document.querySelectorAll(".fixed-nav a");

if (menuToggle && fixedNav) {
  menuToggle.addEventListener("click", () => {
    menuToggle.classList.toggle("active");
    fixedNav.classList.toggle("open");
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (menuToggle && fixedNav) {
      menuToggle.classList.remove("active");
      fixedNav.classList.remove("open");
    }
  });
});

// Reveal sections
const revealSections = document.querySelectorAll("section");

revealSections.forEach((section) => {
  section.classList.add("section-reveal");
});

// Wrap section title text in span
const sectionTitles = document.querySelectorAll(".section-title");

sectionTitles.forEach((title) => {
  const originalText = title.textContent;
  title.innerHTML = `<span>${originalText}</span>`;
});

// Section reveal observer
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  {
    threshold: 0.2,
  },
);

revealSections.forEach((section) => {
  sectionObserver.observe(section);
});

// Card reveal animation
const revealCards = document.querySelectorAll(
  ".card, .project-card, .skill-card, .work-card",
);

revealCards.forEach((card, index) => {
  card.style.transitionDelay = `${(index % 4) * 0.12}s`;
});

const cardObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  {
    threshold: 0.18,
  },
);

revealCards.forEach((card) => {
  cardObserver.observe(card);
});

// Scroll progress bar
const progressBar = document.querySelector(".scroll-progress");

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const documentHeight = document.body.scrollHeight - window.innerHeight;
  const scrollPercent = (scrollTop / documentHeight) * 100;

  if (progressBar) {
    progressBar.style.width = `${scrollPercent}%`;
  }
});

// Active navigation
const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const currentId = entry.target.getAttribute("id");

        navLinks.forEach((link) => {
          link.classList.remove("active");

          if (link.getAttribute("href") === `#${currentId}`) {
            link.classList.add("active");
          }
        });
      }
    });
  },
  {
    threshold: 0.55,
  },
);

revealSections.forEach((section) => {
  navObserver.observe(section);
});

// Subtle hero parallax
const heroTitle = document.querySelector(".hero-title");

window.addEventListener("scroll", () => {
  if (heroTitle) {
    const scrollValue = window.scrollY;
    heroTitle.style.transform = `translateY(${scrollValue * 0.08}px)`;
  }
});

// Project details expand buttons
const projectButtons = document.querySelectorAll(".project-btn");

projectButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const projectCard = button.closest(".project-card");
    const details = projectCard.querySelector(".project-details");

    if (details) {
      details.classList.toggle("open");

      if (details.classList.contains("open")) {
        button.textContent = "Less details";
      } else {
        button.textContent = "More details";
      }
    }
  });
});
