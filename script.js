// Get the main elements from the HTML page.
var page = document.documentElement;
var themeButton = document.getElementById("themeToggle");
var themeIcon = document.getElementById("themeIcon");

// Change between dark mode and light mode.
if (themeButton) {
  themeButton.addEventListener("click", function () {
    var currentTheme = page.getAttribute("data-theme");

    if (currentTheme === "dark") {
      page.setAttribute("data-theme", "light");
      themeIcon.textContent = "☾";
    } else {
      page.setAttribute("data-theme", "dark");
      themeIcon.textContent = "☼";
    }
  });
}

// Open and close the mobile navigation menu.
var menuButton = document.getElementById("menuToggle");
var navigation = document.getElementById("nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", function () {
    navigation.classList.toggle("open");

    if (navigation.classList.contains("open")) {
      menuButton.setAttribute("aria-expanded", "true");
    } else {
      menuButton.setAttribute("aria-expanded", "false");
    }
  });

  // Close the menu after a navigation link is clicked.
  var navigationLinks = navigation.getElementsByTagName("a");

  for (var i = 0; i < navigationLinks.length; i++) {
    navigationLinks[i].addEventListener("click", function () {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  }
}

// Show projects that match the selected category.
var filterButtons = document.getElementsByClassName("filter-btn");
var projectCards = document.getElementsByClassName("project-card");
var emptyMessage = document.getElementById("filterEmpty");

for (var j = 0; j < filterButtons.length; j++) {
  filterButtons[j].addEventListener("click", function () {
    // Remove the active style from every filter button.
    for (var k = 0; k < filterButtons.length; k++) {
      filterButtons[k].classList.remove("active");
    }

    // Highlight the button that was clicked.
    this.classList.add("active");

    var selectedCategory = this.getAttribute("data-filter");
    var visibleProjects = 0;

    // Check each project and show or hide it.
    for (var m = 0; m < projectCards.length; m++) {
      var cardCategory = projectCards[m].getAttribute("data-category");

      if (selectedCategory === "all" || selectedCategory === cardCategory) {
        projectCards[m].classList.remove("hidden");
        visibleProjects++;
      } else {
        projectCards[m].classList.add("hidden");
      }
    }

    // Show a message if no projects match the filter.
    if (emptyMessage) {
      emptyMessage.hidden = visibleProjects > 0;
    }
  });
}

// Get the elements used by the project details popup.
var projectModal = document.getElementById("projectModal");
var modalTitle = document.getElementById("modalTitle");
var modalType = document.getElementById("modalType");
var modalDescription = document.getElementById("modalDescription");
var modalTags = document.getElementById("modalTags");
var modalClose = document.getElementById("modalClose");
var modalRepoLink = document.getElementById("modalRepoLink");
var modalNote = document.getElementById("modalNote");
var projectLinks = document.getElementsByClassName("project-open");

// Put the selected project's information inside the popup.
function openProject(card, link) {
  modalTitle.textContent = card.getAttribute("data-title");
  modalType.textContent = card.getAttribute("data-type");
  modalDescription.textContent = card.getAttribute("data-description");

  // Clear the old tags before adding the new project's tags.
  modalTags.innerHTML = "";

  var tags = card.getAttribute("data-tags").split("|");

  for (var n = 0; n < tags.length; n++) {
    var tag = document.createElement("span");
    tag.textContent = tags[n];
    modalTags.appendChild(tag);
  }

  modalRepoLink.href = link.href;
  modalRepoLink.hidden = false;
  modalNote.textContent = "Open the GitHub repository to view the project files.";

  projectModal.classList.add("open");
  projectModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

// Close the project popup.
function closeProject() {
  projectModal.classList.remove("open");
  projectModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

// Open the popup when a project card is clicked.
for (var p = 0; p < projectLinks.length; p++) {
  projectLinks[p].addEventListener("click", function (event) {
    event.preventDefault();
    openProject(this.parentElement, this);
  });
}

// Close the popup with its close button or by clicking outside it.
if (modalClose) {
  modalClose.addEventListener("click", closeProject);
}

if (projectModal) {
  projectModal.addEventListener("click", function (event) {
    if (event.target === projectModal) {
      closeProject();
    }
  });
}

// The Escape key also closes the popup.
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && projectModal.classList.contains("open")) {
    closeProject();
  }
});

// Copy the email address and show a small message.
var copyButton = document.getElementById("copyEmail");
var toast = document.getElementById("toast");

function showToast(message) {
  if (!toast) {
    return;
  }

  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(function () {
    toast.classList.remove("show");
  }, 2200);
}

if (copyButton) {
  copyButton.addEventListener("click", function () {
    var email = copyButton.getAttribute("data-email");

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(email).then(function () {
        showToast("Email copied!");
      }).catch(function () {
        showToast("Email: " + email);
      });
    } else {
      showToast("Email: " + email);
    }
  });
}

// Add the current year to the footer.
var year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

// Reveal page items when they come into view while scrolling.
var revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  var revealObserver = new IntersectionObserver(function (entries) {
    for (var q = 0; q < entries.length; q++) {
      if (entries[q].isIntersecting) {
        entries[q].target.classList.add("visible");
        revealObserver.unobserve(entries[q].target);
      }
    }
  }, { threshold: 0.12 });

  for (var r = 0; r < revealItems.length; r++) {
    revealObserver.observe(revealItems[r]);
  }
} else {
  // Show everything if the browser does not support IntersectionObserver.
  for (var s = 0; s < revealItems.length; s++) {
    revealItems[s].classList.add("visible");
  }
}

// Send contact form messages to the Supabase Edge Function.
var contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    var name = document.getElementById("contactName");
    var email = document.getElementById("contactEmail");
    var subject = document.getElementById("contactSubject");
    var message = document.getElementById("contactMessage");
    var feedback = document.getElementById("formFeedback");
    var submitButton = contactForm.querySelector('button[type="submit"]');
    var fields = [name, email, subject, message];
    var valid = true;

    for (var t = 0; t < fields.length; t++) {
      if (fields[t].value.trim() === "") {
        fields[t].setAttribute("aria-invalid", "true");
        valid = false;
      } else {
        fields[t].removeAttribute("aria-invalid");
      }
    }

    var emailPattern = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
    if (!emailPattern.test(email.value.trim())) {
      email.setAttribute("aria-invalid", "true");
      valid = false;
    }

    if (!valid) {
      if (feedback) feedback.textContent = "Please complete all fields and enter a valid email address.";
      return;
    }

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Sending...";
    }
    if (feedback) feedback.textContent = "Sending your message...";

    try {
      var response = await fetch("https://ccmtvrzlqyqbhxcjehgx.supabase.co/functions/v1/send-contact-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "apikey": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNjbXR2cnpscXlxYmh4Y2plaGd4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg0NTEyOTksImV4cCI6MjExNDAyNzI5OX0.LPqjYaxkxUiBeNuw1WiwEY6PMetw6EotK8pBl1uW3Es",
          "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNjbXR2cnpscXlxYmh4Y2plaGd4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg0NTEyOTksImV4cCI6MjExNDAyNzI5OX0.LPqjYaxkxUiBeNuw1WiwEY6PMetw6EotK8pBl1uW3Es"
        },
        body: JSON.stringify({
          name: name.value.trim(),
          email: email.value.trim(),
          subject: subject.value.trim(),
          message: message.value.trim()
        })
      });

      var result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to send message.");

      if (feedback) {
        feedback.textContent = result.emailSent === false
          ? "Your message was saved. Email notification setup is still pending."
          : "Thank you! Your message has been sent successfully.";
      }
      contactForm.reset();
    } catch (error) {
      if (feedback) feedback.textContent = "Sorry, your message could not be sent. Please try again or email me directly.";
      console.error("Contact form error:", error);
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.innerHTML = 'Send Message <span>↗</span>';
      }
    }
  });
}

// Highlight the navigation link for the section currently on screen.
var sections = document.querySelectorAll("main section[id]");
var navLinks = document.querySelectorAll('#nav a[href^="#"]');

if ("IntersectionObserver" in window) {
  var sectionObserver = new IntersectionObserver(function (entries) {
    for (var u = 0; u < entries.length; u++) {
      if (entries[u].isIntersecting) {
        for (var v = 0; v < navLinks.length; v++) {
          var link = navLinks[v];
          var sectionLink = "#" + entries[u].target.id;
          link.classList.toggle("active", link.getAttribute("href") === sectionLink);
        }
      }
    }
  }, { rootMargin: "-35% 0px -55% 0px" });

  for (var w = 0; w < sections.length; w++) {
    sectionObserver.observe(sections[w]);
  }
}
