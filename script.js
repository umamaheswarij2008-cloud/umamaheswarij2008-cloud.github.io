document.addEventListener("DOMContentLoaded", () => {
  // 1. Set current year in footer
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Mobile Navigation Toggle
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");
  const navItems = document.querySelectorAll(".nav-link");

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });

    navItems.forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
      });
    });
  }

  // 3. Active Navigation Highlight on Scroll
  const sections = document.querySelectorAll("section[id]");

  const updateActiveNav = () => {
    const scrollY = window.scrollY + 140;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute("id");
      const matchingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

      if (matchingLink) {
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
          navItems.forEach((item) => item.classList.remove("active"));
          matchingLink.classList.add("active");
        }
      }
    });
  };

  window.addEventListener("scroll", updateActiveNav);

  // 4. Smooth Scroll Reveal Animation using IntersectionObserver
  const revealElements = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // 5. Contact Form Validation & Live Submission
const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");

if (contactForm && formFeedback) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const submitBtn = contactForm.querySelector('button[type="submit"]');

    if (!name || !email || !message) {
      formFeedback.style.color = "#f87171";
      formFeedback.textContent = "Please fill in all fields before submitting.";
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      formFeedback.style.color = "#f87171";
      formFeedback.textContent = "Please enter a valid email address.";
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    formFeedback.style.color = "#94a3b8";
    formFeedback.textContent = "Sending your message...";

    try {
      const formData = new FormData(contactForm);
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const result = await response.json();

      if (result.success) {
        formFeedback.style.color = "#34d399";
        formFeedback.textContent = `Thank you, ${name}! Your message has been sent.`;
        contactForm.reset();
      } else {
        formFeedback.style.color = "#f87171";
        formFeedback.textContent = "Could not send message. Please try again.";
      }
    } catch (error) {
      formFeedback.style.color = "#f87171";
      formFeedback.textContent = "Network error. Please try again later.";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Message";
    }
  });
}
