document.addEventListener("DOMContentLoaded", () => {
  
  // ==========================================================
  // 1. NAV TRANSITION ON SCROLL
  // ==========================================================
  const navbar = document.querySelector(".navbar");

  window.addEventListener("scroll", () => {
    // Adds a solid deep blue background color when scrolling past 60px
    if (window.scrollY > 60) {
      navbar.classList.add("navbar-solid");
    } else {
      navbar.classList.remove("navbar-solid");
    }
  });

  // ==========================================================
  // 2. FLIGHT SEARCH FORM VALIDATION
  // ==========================================================
  const searchBtn = document.querySelector(".search-btn");
  const formInputs = document.querySelectorAll(".flight-form input");

  if (searchBtn) {
    searchBtn.addEventListener("click", (event) => {
      let isFormValid = true;

      // Scan all text inputs and date inputs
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
        alert("សូមបំពេញទីតាំងចេញដំណើរ-គោលដៅ និងកាលបរិច្ឆេទហោះហើរឱ្យបានត្រឹមត្រូវ!");
      } else {
        alert("កំពុងស្វែងរកជើងហោះហើរដែលល្អបំផុតសម្រាប់អ្នក... សូមរង់ចាំមួយភ្លែត!");
        // Your logic to process data or submit queries goes here
      }
    });
  }

  // ==========================================================
  // 3. FLIGHT CARD BOOKING INTERCEPT ACTIONS
  // ==========================================================
  const bookButtons = document.querySelectorAll(".flight-card button");

  bookButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      // Step up to parent flight container
      const card = e.target.closest(".flight-card");
      
      // Pull flight details from the layout elements dynamically
      const airlineName = card.querySelector(".airline-info h3").textContent;
      const flightPrice = card.querySelector(".price-section .amount").textContent;

      alert(`អ្នកបានជ្រើសរើសជើងហោះហើររបស់៖ "${airlineName}" \nតម្លៃសរុប៖ ${flightPrice} \n\nប្រព័ន្ធនឹងបញ្ជូនអ្នកទៅកាន់ទំព័របំពេញព័ត៌មានអ្នកដំណើរ និងកក់សំបុត្រឥឡូវនេះ!`);
    });
  });
});