document.addEventListener("DOMContentLoaded", () => {
  // Retrieve selected ticket meta from storage
  const selectedClass = sessionStorage.getItem("selectedClass") || "Premium First Class";
  const ticketPrice = parseFloat(sessionStorage.getItem("ticketPrice")) || 15.00;

  // Compute subtotal and VAT
  const subtotal = (ticketPrice / 1.1).toFixed(2);
  const vat = (ticketPrice - subtotal).toFixed(2);

  // Update Invoice Layout Elements
  document.getElementById("invoice-seat-name").textContent = selectedClass;
  document.getElementById("subtotal-display").textContent = `$${subtotal}`;
  document.getElementById("vat-display").textContent = `$${vat}`;
  document.getElementById("invoice-grand-total").textContent = `$${ticketPrice}`;

  // Tabs Switching Mechanics between Payment Methods
  const methodCards = document.querySelectorAll(".method-card");
  const panels = document.querySelectorAll(".method-panel");

  methodCards.forEach(card => {
    card.addEventListener("click", () => {
      methodCards.forEach(c => c.classList.remove("active-method"));
      panels.forEach(p => p.classList.remove("active-panel"));

      card.classList.add("active-method");
      const targetPanel = card.getAttribute("data-target");
      document.getElementById(targetPanel).classList.add("active-panel");
      
      // Sync internal radio check input state
      card.querySelector("input[type='radio']").checked = true;
    });
  });

  // Handle Form Submission Confirmation Action
  const payBtn = document.getElementById("execute-payment-btn");
  payBtn.addEventListener("click", (e) => {
    e.preventDefault();
    alert("សូមអរគុណ! ការកក់សំបុត្ររថភ្លើងរបស់អ្នកបានជោគជ័យ។");
  });
});