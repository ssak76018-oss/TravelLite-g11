/**
 * Travelite Booking Payment Checkout Engine
 */
document.addEventListener("DOMContentLoaded", () => {
  // Initialize Global Scroll Animations
  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 800,
      once: true
    });
  }

  // 1. EXTRACT DATA VALUES FROM PREVIOUS STEP IN STORAGE
  const populateVoucherInvoiceDetails = () => {
    // Reading values passed down from state management hooks
    const selectedRoomName = localStorage.getItem("travelite_selected_room") || "Deluxe Ocean Suite";
    const totalPaymentDue = localStorage.getItem("travelite_grand_total") || "$120";
    
    const uiRoomLabel = document.getElementById("invoice-room-name");
    const uiTotalLabel = document.getElementById("invoice-grand-total");

    if (uiRoomLabel) uiRoomLabel.textContent = selectedRoomName;
    if (uiTotalLabel) uiTotalLabel.textContent = totalPaymentDue;
  };

  // 2. SWITCH INTERACTIVE TAB PANELS
  const initPaymentMethodTabs = () => {
    const methodCards = document.querySelectorAll(".method-card");
    const operationalPanels = document.querySelectorAll(".method-panel");

    methodCards.forEach(card => {
      card.addEventListener("click", () => {
        // Clear active styles across structural card targets
        methodCards.forEach(c => c.classList.remove("active-method"));
        operationalPanels.forEach(p => p.classList.remove("active-panel"));

        // Establish active assignment target references
        card.classList.add("active-method");
        const radioInputElement = card.querySelector("input[type='radio']");
        if (radioInputElement) radioInputElement.checked = true;

        const targetPanelId = card.getAttribute("data-target");
        const targetPanelDomElement = document.getElementById(targetPanelId);
        if (targetPanelDomElement) {
          targetPanelDomElement.classList.add("active-panel");
        }
      });
    });
  };

  // 3. EXECUTE FORM INPUT VERIFICATION FOR GATEWAY SUBMISSION
  const initPaymentActionSubmission = () => {
    const submitTriggerBtn = document.getElementById("execute-payment-btn");
    
    if (submitTriggerBtn) {
      submitTriggerBtn.addEventListener("click", (event) => {
        event.preventDefault();
        
        // Grab validation fields
        const inputName = document.getElementById("guest-name").value.trim();
        const inputPhone = document.getElementById("guest-phone").value.trim();
        const inputEmail = document.getElementById("guest-email").value.trim();

        if (!inputName || !inputPhone || !inputEmail) {
          alert("សូមបំពេញព័ត៌មានអ្នកស្នាក់នៅជាកាតព្វកិច្ចឲ្យបានត្រឹមត្រូវ!");
          return;
        }

        // Simulating loading transaction sequence window feedback 
        submitTriggerBtn.disabled = true;
        submitTriggerBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> កំពុងដំណើរការទូទាត់...';

        setTimeout(() => {
          alert("ការទូទាត់ប្រាក់ជោគជ័យ! សំបុត្របញ្ជាក់ការកក់ (Voucher) ត្រូវបានផ្ញើទៅកាន់អ៊ីមែលរបស់អ្នកហើយ។ សូមអរគុណ!");
          // Clear operational storage variables safely
          localStorage.removeItem("travelite_selected_room");
          localStorage.removeItem("travelite_grand_total");
          
          // Route back to homepage cleanly
          window.location.href = "homepage3.html";
        }, 2500);
      });
    }
  };

  // Run modules
  populateVoucherInvoiceDetails();
  initPaymentMethodTabs();
  initPaymentActionSubmission();
});