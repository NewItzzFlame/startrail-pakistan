/* =========================================
   StarTrail Pakistan - JavaScript Features
   Authors: Group 3 (EE 25B) - See README.md
   Includes:
   1. Mobile navigation menu toggle
   2. Stargazing tip generator (Home Page)
   3. Tour difficulty table filter (Packages Page)
   4. Booking form validation & confirmation (Booking Page)
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {
  // 1. Mobile Navigation Toggle
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      navLinks.classList.toggle("active");
    });
  }

  // 2. Random Stargazing Tip Generator (Home Page)
  const tipBtn = document.getElementById("tip-btn");
  const tipText = document.getElementById("tip-text");

  if (tipBtn && tipText) {
    const tips = [
      "Visit during a New Moon phase for the darkest skies and brightest Milky Way views.",
      "Let your eyes adjust to the dark for 20 minutes — avoid bright phone screens.",
      "Pack thermal layers even in summer; nights in Deosai and Hunza drop close to freezing.",
      "Use a red headlamp instead of a white flashlight so you preserve night vision.",
      "Bring a sturdy tripod and set camera exposure to 15–20 seconds for crisp star photos.",
      "Check cloud cover forecasts a day before heading to high-altitude viewpoints."
    ];

    let lastIndex = -1;

    tipBtn.addEventListener("click", function () {
      let randomIndex = Math.floor(Math.random() * tips.length);
      if (randomIndex === lastIndex) {
        randomIndex = (randomIndex + 1) % tips.length;
      }
      lastIndex = randomIndex;
      tipText.textContent = tips[randomIndex];
    });
  }

  // 3. Tour Package Filter (Packages Page)
  const filterButtons = document.querySelectorAll(".filter-btn");
  const tourRows = document.querySelectorAll("#packages-table tbody tr");

  if (filterButtons.length > 0 && tourRows.length > 0) {
    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        // Update active button state
        filterButtons.forEach(function (btn) {
          btn.classList.remove("active");
        });
        button.classList.add("active");

        const selected = button.getAttribute("data-filter");

        // Show or hide table rows based on difficulty level
        tourRows.forEach(function (row) {
          const difficulty = row.getAttribute("data-difficulty");
          if (selected === "all" || difficulty === selected) {
            row.style.display = "";
          } else {
            row.style.display = "none";
          }
        });
      });
    });
  }

// 4. Booking Form Validation & Confirmation (Booking Page)
const bookingForm = document.getElementById("booking-form");

if (bookingForm) {
  const travelDateInput = document.getElementById("travelDate");
  const rentalInput = document.getElementById("rental");

  // Prevent selection of past dates
  const today = new Date();
  const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
  ).toISOString().split("T")[0];

  travelDateInput.min = localToday;

  bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const tourPackage = document.getElementById("tourPackage").value;
    const travelDate = travelDateInput.value;
    const travelers = document.getElementById("travelers").value;
    const rental = rentalInput.value;
    const tripTypeInput = document.querySelector(
      'input[name="tripType"]:checked'
    );

    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const packageError = document.getElementById("package-error");
    const dateError = document.getElementById("date-error");
    const formMessage = document.getElementById("form-message");

    nameError.style.display = "none";
    emailError.style.display = "none";
    packageError.style.display = "none";
    dateError.style.display = "none";
    formMessage.style.display = "none";

    let isValid = true;

    if (fullName.length < 3) {
      nameError.style.display = "block";
      isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      emailError.style.display = "block";
      isValid = false;
    }

    if (tourPackage === "") {
      packageError.style.display = "block";
      isValid = false;
    }

    if (
      travelDate === "" ||
      travelDate < localToday
    ) {
      dateError.style.display = "block";
      isValid = false;
    }

    if (rental === "") {
      isValid = false;
      alert("Please select a telescope rental option.");
    }

    if (isValid) {
      const tripType = tripTypeInput
        ? tripTypeInput.value
        : "Group Tour";

      formMessage.textContent =
        "Thank you, " + fullName +
        "! Your " + tripType +
        " request for " + tourPackage +
        " with " + rental +
        " starting " + travelDate +
        " for " + travelers +
        " traveler(s) has been received. A demo confirmation would be sent to " +
        email + ".";

      formMessage.style.display = "block";
      bookingForm.reset();
      travelDateInput.min = localToday;
    }
  });
}

    // 5. Next Trip Countdown (Home Page)
  const countdownTimer = document.getElementById("countdown-timer");

  if (countdownTimer) {
    const tripDate = new Date("2027-05-15T09:00:00");

        const pad = function (n) {
      return String(n).padStart(2, "0");
    };

    const updateCountdown = function () {
      const now = new Date();
      const diff = tripDate - now;

      if (diff <= 0) {
        countdownTimer.innerHTML = "<p>The trip has started!</p>";
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      document.getElementById("cd-days").textContent = days;
      document.getElementById("cd-hours").textContent = pad(hours);
      document.getElementById("cd-minutes").textContent = pad(minutes);
      document.getElementById("cd-seconds").textContent = pad(seconds);
    };

    updateCountdown();
        setInterval(updateCountdown, 1000);
  }
});


// Booking Date Validation - Issue #5
const startDateInput = document.getElementById('travelDate');
const endDateInput = document.getElementById('endDate');
const bookingForm = document.getElementById('booking-form');

if (bookingForm && startDateInput && endDateInput) {
  const today = new Date().toISOString().split('T')[0];
  startDateInput.min = today;
  endDateInput.min = today;
  startDateInput.addEventListener('change', () => {
    endDateInput.min = startDateInput.value;
  });
  bookingForm.addEventListener('submit', (e) => {
    const start = new Date(startDateInput.value);
    const end = new Date(endDateInput.value);
    const now = new Date();
    now.setHours(0,0,0,0);
    if (start < now || end <= start) {
      e.preventDefault();
      alert('End date must be after start date and start date cannot be in the past.');
    }
  });
}
