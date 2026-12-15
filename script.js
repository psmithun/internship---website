/* ==========================================
   NexaTech Solutions - script.js
   Plain JavaScript, no libraries needed
   ========================================== */

document.addEventListener("DOMContentLoaded", function () {

  /* ---------- 1. Mobile menu toggle ---------- */
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  const navLinks = document.querySelectorAll(".nav-link");

  menuToggle.addEventListener("click", function () {
    const isOpen = nav.classList.toggle("open");
    menuToggle.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
  });

  // Close the menu after tapping a link on mobile
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      nav.classList.remove("open");
      menuToggle.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------- 2. Header shadow, back-to-top, active link on scroll ---------- */
  const header = document.getElementById("header");
  const backToTop = document.getElementById("backToTop");
  const sections = document.querySelectorAll("main section[id]");

  function handleScroll() {
    const scrollY = window.scrollY;

    // Header shadow
    header.classList.toggle("scrolled", scrollY > 20);

    // Back to top button
    backToTop.classList.toggle("show", scrollY > 400);

    // Highlight the nav link of the section currently in view
    let currentId = "home";
    sections.forEach(function (section) {
      if (scrollY >= section.offsetTop - 120) {
        currentId = section.id;
      }
    });

    navLinks.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("href") === "#" + currentId);
    });
  }

  window.addEventListener("scroll", handleScroll);
  handleScroll();

  backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- 3. Animated counters in the hero ---------- */
  const counters = document.querySelectorAll(".stat-number");

  function animateCounter(counter) {
    const target = Number(counter.dataset.target);
    const duration = 1500; // milliseconds
    const startTime = performance.now();

    function update(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      counter.textContent = Math.floor(progress * target);
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        counter.textContent = target;
      }
    }
    requestAnimationFrame(update);
  }

  counters.forEach(animateCounter);

  /* ---------- 4. Reveal elements when scrolled into view ---------- */
  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  } else {
    // Very old browsers: just show everything
    revealItems.forEach(function (item) {
      item.classList.add("visible");
    });
  }

  /* ---------- 5. Project filter buttons ---------- */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projects = document.querySelectorAll(".project");

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const filter = button.dataset.filter;

      filterButtons.forEach(function (btn) {
        btn.classList.remove("active");
      });
      button.classList.add("active");

      projects.forEach(function (project) {
        const match = filter === "all" || project.dataset.category === filter;
        project.classList.toggle("hide", !match);
      });
    });
  });

  /* ---------- 6. Contact form validation ---------- */
  const form = document.getElementById("contactForm");
  const successMessage = document.getElementById("formSuccess");

  const fields = {
    name: {
      input: document.getElementById("name"),
      error: document.getElementById("nameError"),
      validate: function (value) {
        if (value === "") return "Please enter your name.";
        if (value.length < 2) return "Name must be at least 2 characters.";
        if (!/^[A-Za-z\s.'-]+$/.test(value)) return "Name can only contain letters and spaces.";
        return "";
      }
    },
    email: {
      input: document.getElementById("email"),
      error: document.getElementById("emailError"),
      validate: function (value) {
        if (value === "") return "Please enter your email address.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) return "Please enter a valid email address.";
        return "";
      }
    },
    phone: {
      input: document.getElementById("phone"),
      error: document.getElementById("phoneError"),
      validate: function (value) {
        if (value === "") return "Please enter your phone number.";
        if (!/^[0-9]{10}$/.test(value)) return "Phone number must be exactly 10 digits.";
        return "";
      }
    },
    message: {
      input: document.getElementById("message"),
      error: document.getElementById("messageError"),
      validate: function (value) {
        if (value === "") return "Please write a message.";
        if (value.length < 10) return "Message must be at least 10 characters.";
        return "";
      }
    }
  };

  // Validate one field and show/hide its error. Returns true if valid.
  function validateField(field) {
    const message = field.validate(field.input.value.trim());
    const group = field.input.parentElement;

    field.error.textContent = message;
    group.classList.toggle("invalid", message !== "");
    group.classList.toggle("valid", message === "");

    return message === "";
  }

  // Check fields as the user types / leaves the field
  Object.keys(fields).forEach(function (key) {
    const field = fields[key];
    field.input.addEventListener("blur", function () {
      validateField(field);
    });
    field.input.addEventListener("input", function () {
      successMessage.textContent = "";
      // Only re-check while typing if the field was already marked invalid
      if (field.input.parentElement.classList.contains("invalid")) {
        validateField(field);
      }
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // stop the page from reloading

    let allValid = true;
    Object.keys(fields).forEach(function (key) {
      if (!validateField(fields[key])) {
        allValid = false;
      }
    });

    if (allValid) {
      // There is no backend, so we only show a success message.
      // To really receive messages, connect a service later
      // (for example AWS API Gateway + Lambda + SES, or Formspree).
      successMessage.textContent = "Thank you! Your message has been validated. We will contact you soon.";
      form.reset();

      Object.keys(fields).forEach(function (key) {
        fields[key].input.parentElement.classList.remove("valid", "invalid");
      });
    } else {
      successMessage.textContent = "";
    }
  });

  /* ---------- 7. Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();

});
