let isPasswordShow = false;
let isFilterSelectOpen = false;
let currentOpenSelect = null;

const togglePassword = (passwordInput, passwordIcon) => {
  // changing input type
  const password = document.querySelector(passwordInput);
  const type =
    password.getAttribute("type") === "password" ? "text" : "password";
  password.setAttribute("type", type);
  //   changing icon
  const icon = document.querySelector(passwordIcon);
  if (!isPasswordShow) {
    icon.classList.replace("fa-eye", "fa-eye-slash");
    icon.setAttribute("title", "Hide Password");
    console.log("show");
  } else {
    icon.classList.replace("fa-eye-slash", "fa-eye");
    icon.setAttribute("title", "Show Password");
    console.log("hide");
  }
  isPasswordShow = !isPasswordShow;
};

// Handling filter selector open
const handleSelectOpen = (options) => {
  const select = document.querySelector(options);

  if (currentOpenSelect && currentOpenSelect !== select) {
    currentOpenSelect.classList.remove("block");
    currentOpenSelect.classList.add("hidden");
    isFilterSelectOpen = false;
  }

  select.classList.toggle("block");
  select.classList.toggle("hidden");
  isFilterSelectOpen = select.classList.contains("block");
  currentOpenSelect = isFilterSelectOpen ? select : null;
};

const handleSelect = (show, value) => {
  const filterShow = document.querySelector(show);
  filterShow.innerHTML = value;
  currentOpenSelect.classList.remove("block");
  currentOpenSelect.classList.add("hidden");
  isFilterSelectOpen = false;
};

// Handling mobile menu open
const handleMobileMenuOpen = (mobileMenuId) => {
  const mobileMenu = document.querySelector(mobileMenuId);
  mobileMenu.classList.toggle("active-sidebar");
};

const actionbtns = document.querySelectorAll(".action-btn");

// Function to close all action bars
const closeAllActionBars = () => {
  document.querySelectorAll(".action-bar").forEach((bar) => {
    bar.classList.add("hidden");
    bar.classList.remove("active-action-bar");
  });
};

// Add click listener to each action button
actionbtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const actionBarSelector = btn.getAttribute("data-target");
    const actionbar = document.querySelector(actionBarSelector);

    // Agar clicked bar already open hai, toh usay close karo
    if (actionbar.classList.contains("active-action-bar")) {
      actionbar.classList.add("hidden");
      actionbar.classList.remove("active-action-bar");
    } else {
      // Sab action bars band karo pehle
      closeAllActionBars();
      // Phir selected bar ko open karo
      actionbar.classList.remove("hidden");
      actionbar.classList.add("active-action-bar");
    }
  });
});

// Handling toggle btn logic

const toggleBtns = document.querySelectorAll(".toggleBtn");

toggleBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const toggleFill = btn.querySelector("#toggleFill");
    const toggleBall = btn.querySelector("#toggalBall");
    console.log(btn);

    toggleFill.classList.toggle("w-0");
    toggleFill.classList.toggle("w-full");

    toggleBall.classList.toggle("-translate-x-full");
    toggleBall.classList.toggle("translate-x-0");
  });
});

const popBtn = document.querySelector("#smsBtn");
const popUpContainer = document.querySelector("#smsPopUpContainer");
const popUp = popUpContainer.querySelector("#smsPopUp");

// Function to toggle popup
function togglePopup() {
  popUpContainer.classList.toggle("active-sms-popup");
  popUp.classList.toggle("scale-0");
  popUp.classList.toggle("scale-100");
}

// Function to close popup when clicking outside
function closePopupOnOutsideClick(e) {
  if (!popUp.contains(e.target) && e.target !== popBtn) {
    togglePopup();
    // Remove the event listener after closing
    document.removeEventListener("click", closePopupOnOutsideClick);
  }
}

popBtn.addEventListener("click", (e) => {
  e.stopPropagation(); // Prevent this click from triggering the document click handler
  togglePopup();

  // Add event listener to close when clicking outside
  if (popUpContainer.classList.contains("active-sms-popup")) {
    document.addEventListener("click", closePopupOnOutsideClick);
  }
});
