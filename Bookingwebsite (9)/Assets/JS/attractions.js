document.addEventListener("DOMContentLoaded", () => {
  
  // ==========================================================
  // 1. TRIP TYPE TAB TOGGLING
  // ==========================================================
  const filterButtons = document.querySelectorAll(".trip-type button");
  const searchInput = document.querySelector(".input-box input[type='text']");

  // Dynamic placeholders matching chosen local subcategories
  const contextualPlaceholders = {
    "អ្វីដែលគួរធ្វើបំផុត": "e.g., Angkor Wat, Eiffel Tower, Kyoto",
    "ដំណើរកម្សាន្តប្រចាំថ្ងៃ": "e.g., Kulen Mountain, Mekong Cruise, Nara Day Tour",
    "វប្បធម៌ និងសារមន្ទីរ": "e.g., National Museum, Louvre, Tuol Sleng"
  };

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Clear out active styling across siblings
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      
      // Highlight current tab selection
      button.classList.add("active");

      // Swap input placeholder dynamically to guide user intent
      const tabText = button.textContent.trim();
      if (contextualPlaceholders[tabText] && searchInput) {
        searchInput.placeholder = contextualPlaceholders[tabText];
      }
    });
  });

  // ==========================================================
  // 2. NAV ACCENT & SOLIDIFYING TRANSITION ON SCROLL
  // ==========================================================
  const navbar = document.querySelector(".navbar");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 60) {
      navbar.classList.add("navbar-solid");
    } else {
      navbar.classList.remove("navbar-solid");
    }
  });

  // ==========================================================
  // 3. ATTRACTIONS SEARCH INTERCEPT & VALIDATION
  // ==========================================================
  const searchBtn = document.querySelector(".search-btn");
  const formInputs = document.querySelectorAll(".attractions-form input");

  if (searchBtn) {
    searchBtn.addEventListener("click", (event) => {
      let isFormValid = true;

      // Scan target dates and destination strings
      formInputs.forEach((input) => {
        if (!input.value.timer && input.value.trim() === "") {
          isFormValid = false;
          input.style.borderColor = "#fc8181"; // Highlight field in warning red
          input.style.backgroundColor = "#fff5f5";
        } else {
          input.style.borderColor = "#cbd5e0"; // Standardize layout on fix
          input.style.backgroundColor = "#fff";
        }
      });

      if (!isFormValid) {
        alert("សូមបំពេញប្រអប់ស្វែងរក និង កាលបរិច្ឆេទឱ្យបានត្រឹមត្រូវ!");
      } else {
        alert("កំពុងស្វែងរកកម្មវិធីកម្សាន្តដ៏អស្ចារ្យសម្រាប់អ្នក...");
        // Execution code or processing filters would happen here
      }
    });
  }

  // ==========================================================
  // 4. BOOKING BUTTON CONFIRMATION ACTIONS
  // ==========================================================
  const bookButtons = document.querySelectorAll(".attraction-card button");
});