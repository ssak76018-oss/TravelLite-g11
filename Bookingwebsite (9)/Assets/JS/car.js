document.addEventListener("DOMContentLoaded", () => {
  
  // ==========================================================
  // 1. NAV TRANSITION ON SCROLL (Matches Theme Perfectly)
  // ==========================================================
  const navbar = document.querySelector(".navbar");

  window.addEventListener("scroll", () => {
    // Adds a safe, high-contrast backdrop when scrolling past the hero background image
    if (window.scrollY > 60) {
      navbar.classList.add("navbar-solid");
    } else {
      navbar.classList.remove("navbar-solid");
    }
  });

  // ==========================================================
  // 2. CAR SEARCH FORM VALIDATION
  // ==========================================================
  const searchBtn = document.querySelector(".search-btn");
  const formInputs = document.querySelectorAll(".car-form input");

  if (searchBtn) {
    searchBtn.addEventListener("click", (event) => {
      let isFormValid = true;

      // Scan all destination text boxes and date fields
      formInputs.forEach((input) => {
        if (input.value.trim() === "") {
          isFormValid = false;
          input.style.borderColor = "#fc8181"; // Highlight field in warning red
          input.style.backgroundColor = "#fff5f5";
        } else {
          input.style.borderColor = "#cbd5e0"; // Standardize layout back to normal
          input.style.backgroundColor = "#fff";
        }
      });

      if (!isFormValid) {
        alert("សូមបំពេញទីតាំងទទួល-ប្រគល់រថយន្ត និងកាលបរិច្ឆេទឱ្យបានត្រឹមត្រូវ!");
      } else {
        alert("កំពុងស្វែងរករថយន្តដែលសាកសមបំផុតសម្រាប់អ្នក... សូមរង់ចាំមួយភ្លែត!");
        // Your logic to process booking filters or API requests goes here
      }
    });
  }

  // ==========================================================
  // 3. CAR CARD BOOKING INTERCEPT ACTIONS
  // ==========================================================
  const bookButtons = document.querySelectorAll(".car-card button");

  bookButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      // Step up to parent container to pull data attributes
      const card = e.target.closest(".car-card");
      
      // Pull vehicle specifications dynamically from the card elements
      const carName = card.querySelector("h3").textContent;
      const carPrice = card.querySelector(".price-section .amount").textContent;
      const priceUnit = card.querySelector(".price-section span:last-child").textContent;

      alert(`អ្នកបានជ្រើសរើសកក់៖ "${carName}" \nតម្លៃសរុប៖ ${carPrice}${priceUnit} \n\nប្រព័ន្ធនឹងបញ្ជូនអ្នកទៅកាន់ទំព័របំពេញព័ត៌មានលម្អិត និងបង់ប្រាក់ឥឡូវនេះ!`);
    });
  });
});

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  // Solid background turns on when page scrolls down past 60px
  if (window.scrollY > 60) {
    navbar.classList.add("navbar-solid");
  } else {
    navbar.classList.remove("navbar-solid");
  }
});