/* =========================================
   ALI × TOTA
   SIMPLE PASSWORD LOGIN
========================================= */

// =========================================
// 01 - ELEMENTS
// =========================================

const loginForm = document.getElementById("loginForm");

const passwordInput = document.getElementById("password");

const togglePassword = document.getElementById("togglePassword");

const loginScreen = document.getElementById("loginScreen");

const mainWebsite = document.getElementById("mainWebsite");

const loginError = document.getElementById("loginError");

const backgroundMusic = document.getElementById("backgroundMusic");

// =========================================
// 02 - PASSWORD
// =========================================

const correctPassword = "New Year";

// =========================================
// 03 - SHOW / HIDE PASSWORD
// =========================================

togglePassword.addEventListener("click", () => {
  const isPassword = passwordInput.type === "password";

  passwordInput.type = isPassword ? "text" : "password";

  togglePassword.innerHTML = isPassword
    ? '<i class="fa-solid fa-eye-slash"></i>'
    : '<i class="fa-solid fa-eye"></i>';
});

// =========================================
// 04 - ERROR MESSAGE
// =========================================

function showError(message) {
  loginError.textContent = message;

  loginError.classList.add("show");
}

function hideError() {
  loginError.textContent = "";

  loginError.classList.remove("show");
}

// =========================================
// 05 - LOGIN
// =========================================

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  hideError();

  const enteredPassword = passwordInput.value;

  if (enteredPassword === correctPassword) {
    // Hide Login Screen

    loginScreen.classList.add("hide");

    // Show Website

    mainWebsite.hidden = false;

    // Start Background Music

    // =========================================
    // START BACKGROUND MUSIC
    // =========================================

    if (backgroundMusic) {
      backgroundMusic.volume = 0.35;

      backgroundMusic
        .play()
        .then(() => {
          console.log("Music started successfully!");
        })
        .catch((error) => {
          console.error("Music Error:", error);
        });
    } else {
      console.error("Background music element not found!");
    }

    // Clear Password

    passwordInput.value = "";
  } else {
    showError("كلمة المرور غير صحيحة، حاول مرة تانية.");

    passwordInput.value = "";

    passwordInput.focus();
  }
});
