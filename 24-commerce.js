(() => {
  const loginForm = document.getElementById("login-form");
  if (loginForm) {
    const password = document.getElementById("password");
    const toggle = document.querySelector(".password-toggle");
    const message = document.getElementById("login-message");

    toggle?.addEventListener("click", () => {
      const show = password.type === "password";
      password.type = show ? "text" : "password";
      toggle.textContent = show ? "Hide" : "Show";
      toggle.setAttribute("aria-pressed", String(show));
    });

    document.getElementById("forgot-password")?.addEventListener("click", () => {
      message.textContent = "Password recovery is unavailable in this demo.";
      message.className = "auth-message";
    });

    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!loginForm.reportValidity()) return;

      const email = document.getElementById("email").value.trim();
      sessionStorage.setItem("nebulaExplorer", email);
      message.textContent = "Access confirmed. Opening the launch store...";
      message.className = "auth-message success";
      window.setTimeout(() => { window.location.href = "24-buy.html"; }, 700);
    });
    if (new URLSearchParams(window.location.search).get("mode") === "create") {
      document.getElementById("login-title").innerHTML = "CREATE <span>PROFILE.</span>";
      loginForm.querySelector(".auth-submit").innerHTML = 'Create explorer profile <span aria-hidden="true">↗</span>';
    }
  }

  const editionForm = document.getElementById("edition-form");
  if (editionForm) {
    const editions = {
      standard: { name: "Standard", price: "₹4,999" },
      deluxe: { name: "Deluxe", price: "₹6,999" },
      founder: { name: "Founder", price: "₹8,999" }
    };
    const summaryEdition = document.getElementById("summary-edition");
    const summaryPrice = document.getElementById("summary-price");

    editionForm.addEventListener("change", (event) => {
      const edition = editions[event.target.value];
      if (!edition) return;
      summaryEdition.textContent = edition.name;
      summaryPrice.textContent = edition.price;
    });

    const savedExplorer = sessionStorage.getItem("nebulaExplorer");
    const buyerEmail = document.getElementById("buyer-email");
    if (savedExplorer && buyerEmail) buyerEmail.value = savedExplorer;

    document.querySelectorAll('input[name="edition"]').forEach((input) => {
      input.addEventListener("keydown", (event) => {
        if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
        event.preventDefault();
      });
    });

    const checkoutForm = document.getElementById("checkout-form");
    checkoutForm?.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!checkoutForm.reportValidity()) return;

      const message = document.getElementById("checkout-message");
      const button = checkoutForm.querySelector(".checkout-submit");
      button.disabled = true;
      button.textContent = "Processing...";
      message.textContent = "";

      window.setTimeout(() => {
        const selectedEdition = editionForm.querySelector('input[name="edition"]:checked').value;
        const purchase = {
          edition: selectedEdition,
          email: document.getElementById("buyer-email").value.trim(),
          reference: `NB-${Date.now().toString(36).toUpperCase()}`
        };
        sessionStorage.setItem("nebulaDemoPurchase", JSON.stringify(purchase));
        message.textContent = "Demo purchase complete. Welcome to the frontier.";
        message.className = "checkout-message success";
        window.location.href = "24-confirmation.html";
      }, 900);
    });
  }

  const confirmation = document.getElementById("confirmation-content");
  if (confirmation) {
    const purchase = JSON.parse(sessionStorage.getItem("nebulaDemoPurchase") || "null");
    const editions = {
      standard: { name: "Standard", price: "₹4,999" },
      deluxe: { name: "Deluxe", price: "₹6,999" },
      founder: { name: "Founder", price: "₹8,999" }
    };
    const edition = purchase && editions[purchase.edition];

    if (edition && purchase.email && purchase.reference) {
      document.getElementById("confirmation-edition").textContent = edition.name;
      document.getElementById("confirmation-price").textContent = edition.price;
      document.getElementById("confirmation-email").textContent = purchase.email;
      document.getElementById("confirmation-reference").textContent = purchase.reference;
    } else {
      document.getElementById("confirmation-title").textContent = "NO RECENT ORDER";
      document.getElementById("confirmation-message").textContent = "There is no recent demo purchase to confirm. You can return to the store to start checkout.";
      document.getElementById("confirmation-details").hidden = true;
    }
  }
})();
