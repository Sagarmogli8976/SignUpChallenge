const form = document.getElementById("signupForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const message = document.getElementById("message");

// Validation function
function validateForm() {
  const email = emailInput.value;
  const password = passwordInput.value;

  // Email checks
  const validEmail =
    email.length > 3 &&
    email.includes("@") &&
    email.includes(".");

  // Password check
  const validPassword = password.length > 8;

  if (validEmail && validPassword) {
    message.textContent = "All good to go";
    message.className = "success";
  } else {
    message.textContent = "Invalid email or password";
    message.className = "error";
  }

  return validEmail && validPassword;
}

// Form submit handling
form.addEventListener("submit", function (e) {
  e.preventDefault();

  if (!validateForm()) {
    alert("Please fix errors before submitting");
    return;
  }

  const confirmSubmit = confirm("Do you want to submit the form?");

  if (confirmSubmit) {
    alert("Successful signup!");
  } else {
    // Reset form
    form.reset();
    message.textContent = "";
  }
});