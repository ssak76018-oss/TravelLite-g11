/**
 * Travelite Hotel Detail Interactivity Engine
 */
document.addEventListener("DOMContentLoaded", () => {
  // Initialize Scroll Animation systems if present globally[cite: 1]
  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 800,
      offset: 100,
      once: true
    });
  }

  // 1. READ URL STRINGS & MAP PROPERTIES INTO CARD VIEW WINDOW
  const parseUrlParameters = () => {
    const urlQueryParameters = new URLSearchParams(window.location.search);
    
    const checkinParam = urlQueryParameters.get("checkin");
    const checkoutParam = urlQueryParameters.get("checkout");
    
    // Fallback calculation format if params are completely empty
    const checkinDisplay = document.getElementById("checkin-date-display");
    const checkoutDisplay = document.getElementById("checkout-date-display");

    if (checkinParam && checkinDisplay) {
      checkinDisplay.textContent = formatParamToKhmerDate(checkinParam);
    }
    if (checkoutParam && checkoutDisplay) {
      checkoutDisplay.textContent = formatParamToKhmerDate(checkoutParam);
    }
  };

  // Helper date parsing formatter utility
  const formatParamToKhmerDate = (dateStringValue) => {
    try {
      const parsedDateObj = new Date(dateStringValue);
      if (isNaN(parsedDateObj.getTime())) return dateStringValue;
      
      const khmerMonthsList = [
        "មករា", "កុម្ភៈ", "មីនា", "មេសា", "ឧសភា", "មិថុនា", 
        "កក្កដា", "សីហា", "កញ្ញា", "តុលា", "វិច្ឆិកា", "ធ្នូ"
      ];
      
      const day = parsedDateObj.getDate();
      const month = khmerMonthsList[parsedDateObj.getMonth()];
      const year = parsedDateObj.getFullYear();
      
      return `${day} ${month} ${year}`;
    } catch (error) {
      return dateStringValue;
    }
  };

  // 2. ROOM SELECTION CARD MANAGEMENT INTERACTION
  const setupRoomSelectionLogic = () => {
    const selectButtons = document.querySelectorAll(".select-room-btn");
    const roomNameDisplay = document.getElementById("selected-room-name-display");
    const totalGrandPriceDisplay = document.getElementById("grand-total-display");

    selectButtons.forEach(buttonElement => {
      buttonElement.addEventListener("click", (event) => {
        const targetedButton = event.target;
        const assignedPriceValue = targetedButton.getAttribute("data-price");
        const assignedNameValue = targetedButton.getAttribute("data-name");

        // Clear existing states from sibling cards
        selectButtons.forEach(btn => {
          btn.classList.remove("active-btn");
          btn.textContent = "ជ្រើសរើស";
          btn.closest(".room-card").classList.remove("selected-active");
        });

        // Activate clicked room card properties
        targetedButton.classList.add("active-btn");
        targetedButton.textContent = "បានជ្រើសរើស";
        
        const parentCardBlock = targetedButton.closest(".room-card");
        if (parentCardBlock) {
          parentCardBlock.classList.add("selected-active");
        }

        // Apply interactive sync to right side panel metrics
        if (roomNameDisplay) roomNameDisplay.textContent = assignedNameValue;
        if (totalGrandPriceDisplay) totalGrandPriceDisplay.textContent = `$${assignedPriceValue}`;
      });
    });
  };

  // 3. ACTION VERIFICATION TRIGGER
  const setupCheckoutTrigger = () => {
    const checkoutBtn = document.getElementById("checkout-submit-trigger");
    if (checkoutBtn) {
      checkoutBtn.addEventListener("click", (e) => {
        e.preventDefault();
        const selectedRoomCheck = document.querySelector(".select-room-btn.active-btn");
        
        if (!selectedRoomCheck) {
          alert("សូមជ្រើសរើសប្រភេទបន្ទប់ស្នាក់នៅជាមុនសិន!");
        } else {
          alert("ការកក់របស់អ្នកត្រូវបានបញ្ចូលទៅក្នុងប្រព័ន្ធ! បន្តទៅកាន់ទំព័រទូទាត់ប្រាក់...");
        }
      });
    }
  };

  

  // Execute modular engines
  parseUrlParameters();
  setupRoomSelectionLogic();
  setupCheckoutTrigger();
});