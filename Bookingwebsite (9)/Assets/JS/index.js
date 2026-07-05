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
  // 2. SEARCH BOX TABS PLACEHOLDER TOGGLING
  // ==========================================================
  const tabButtons = document.querySelectorAll(".tabs button");
  const inputs = document.querySelectorAll(".search-form input");

  // Placeholders matching your navigation categories in Khmer
  const placeholders = {
    "ជើងហោះហើរ": ["តើអ្នកចង់ចេញដំណើរពីណា?", "តើអ្នកចង់ទៅទីណា?"],
    "សណ្ឋាគារ": ["តើអ្នកចង់ទៅសម្រាកនៅឯណា?", "ឈ្មោះសណ្ឋាគារ ឬទីក្រុង?"],
    "រថយន្ត": ["តើអ្នកចង់ទទួលរថយន្តនៅឯណា?", "តើអ្នកចង់ប្រគល់រថយន្តនៅឯណា?"],
    "កន្លែងកម្សាន្ត": ["ស្វែងរកកម្មវិធីកម្សាន្តល្បីៗ...", "តំបន់ទេសចរណ៍វប្បធម៌ ឬធម្មជាតិ?"]
  };

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Clear previous active highlights across all tab buttons
      tabButtons.forEach((btn) => btn.classList.remove("active"));
      
      // Active label highlight
      button.classList.add("active");

      // Swap placeholders dynamically depending on selected tab text context
      const tabText = button.textContent.trim();
      if (placeholders[tabText] && inputs.length >= 2) {
        inputs[0].placeholder = placeholders[tabText][0];
        inputs[1].placeholder = placeholders[tabText][1];
      }
    });
  });

  // ==========================================================
  // 3. SEARCH FORM USER VALIDATION
  // ==========================================================
  const searchBtn = document.querySelector(".search-btn");
  const formInputs = document.querySelectorAll(".search-form input");

  if (searchBtn) {
    searchBtn.addEventListener("click", (event) => {
      let isFormValid = true;

      // Scan through travel parameter data fields
      formInputs.forEach((input) => {
        if (input.value.trim() === "") {
          isFormValid = false;
          input.style.borderColor = "#fc8181"; // Soft warning crimson border
          input.style.backgroundColor = "#fff5f5";
        } else {
          input.style.borderColor = "#cbd5e0"; // Standardize formatting on correction
          input.style.backgroundColor = "#fff";
        }
      });

      if (!isFormValid) {
        alert("សូមបំពេញព័ត៌មានទីតាំង និងកាលបរិច្ឆេទឱ្យបានគ្រប់ជ្រុងជ្រោយ!");
      } else {
        alert("កំពុងស្វែងរកជម្រើសដ៏ល្អបំផុតសម្រាប់អ្នក... សូមរង់ចាំមួយភ្លែត!");
        // Form transmission logic goes here
      }
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  // MOBILE NAVIGATION DRAWER INTERACTIVITY
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector("nav");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("mobile-active");
      
      // Dynamic visual conversion between bars icon and an X close indicator
      if (navMenu.classList.contains("mobile-active")) {
        menuToggle.classList.replace("fa-bars", "fa-xmark");
      } else {
        menuToggle.classList.replace("fa-xmark", "fa-bars");
      }
    });
  }
});