document.addEventListener("DOMContentLoaded", () => {
  
  // ==========================================================
  // 1. NAV TRANSITION ON SCROLL (Theme Continuity)
  // ==========================================================
  const navbar = document.querySelector(".navbar");

  window.addEventListener("scroll", () => {
    // Solid background turns on when page scrolls down past 60px
    if (window.scrollY > 60) {
      navbar.classList.add("navbar-solid");
    } else {
      navbar.classList.remove("navbar-solid");
    }
  });

  // ==========================================================
  // 2. HOTEL SEARCH FORM BLANK-FIELD VALIDATION
  // ==========================================================
  const searchBtn = document.querySelector(".search-btn");
  const formInputs = document.querySelectorAll(".hotel-form input");

  if (searchBtn) {
    searchBtn.addEventListener("click", (event) => {
      let isFormValid = true;

      // Scan through destination text boxes and check-in/out dates
      formInputs.forEach((input) => {
        if (input.value.trim() === "") {
          isFormValid = false;
          input.style.borderColor = "#fc8181"; // Warning red border tint
          input.style.backgroundColor = "#fff5f5"; // Soft red background hint
        } else {
          input.style.borderColor = "#cbd5e0"; // Standardize layout back to normal
          input.style.backgroundColor = "#fff";
        }
      });

      if (!isFormValid) {
        alert("សូមបំពេញឈ្មោះទីក្រុង/សណ្ឋាគារ និងកាលបរិច្ឆេទស្នាក់នៅឱ្យបានត្រឹមត្រូវ!");
      } else {
        alert("កំពុងស្វែងរកសណ្ឋាគារដែលល្អបំផុតសម្រាប់អ្នក... សូមរង់ចាំមួយភ្លែត!");
        // Your logic to process booking filters or API requests goes here
      }
    });
  }

  // ==========================================================
  // 3. HOTEL CARD BOOKING INTERCEPT ACTIONS
  // ==========================================================
  const bookButtons = document.querySelectorAll(".hotel-info button");

  bookButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      // Step up to the parent hotel card block layer
      const card = e.target.closest(".hotel-card");
      
      // Extract the specific hotel name and price dynamically from the card elements
      const hotelName = card.querySelector(".hotel-info h3").textContent;
      const hotelPrice = card.querySelector(".hotel-price .price").textContent;

      alert(`អ្នកបានជ្រើសរើសកក់ទុកនៅ៖ "${hotelName}" \nតម្លៃសរុប៖ ${hotelPrice} \n\nប្រព័ន្ធនឹងបញ្ជូនអ្នកទៅកាន់ទំព័របំពេញព័ត៌មានបន្ទប់ និងបង់ប្រាក់ឥឡូវនេះ!`);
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