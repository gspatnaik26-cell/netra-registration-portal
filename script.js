
/* ==================================
   1. GET FORM ELEMENTS
================================== */

const registrationForm =
    document.getElementById("registration-form");

const username =
    document.getElementById("username");

const email =
    document.getElementById("email");

const password =
    document.getElementById("password");

const confirmPassword =
    document.getElementById("confirm-password");


const usernameError =
    document.getElementById("username-error");

const emailError =
    document.getElementById("email-error");

const passwordError =
    document.getElementById("password-error");

const confirmError =
    document.getElementById("confirm-error");

const formMessage =
    document.getElementById("form-message");


/* ==================================
   2. VALIDATION FUNCTIONS
================================== */

function showError(input, errorElement, message) {

    errorElement.textContent = message;

    input.classList.remove("valid");
    input.classList.add("invalid");

}


function showSuccess(input, errorElement) {

    errorElement.textContent = "";

    input.classList.remove("invalid");
    input.classList.add("valid");

}


function clearValidation(input, errorElement) {

    errorElement.textContent = "";

    input.classList.remove("valid", "invalid");

}


/* ==================================
   3. PASSWORD REQUIREMENTS
================================== */

function checkPasswordRequirements() {

    const value = password.value;

    const requirements = {

        length: value.length >= 8,

        uppercase: /[A-Z]/.test(value),

        number: /[0-9]/.test(value),

        special: /[^A-Za-z0-9\s]/.test(value)

    };


    document.getElementById("req-length")
        .classList.toggle("completed", requirements.length);

    document.getElementById("req-uppercase")
        .classList.toggle("completed", requirements.uppercase);

    document.getElementById("req-number")
        .classList.toggle("completed", requirements.number);

    document.getElementById("req-special")
        .classList.toggle("completed", requirements.special);


    return Object.values(requirements).every(Boolean);

}


/* ==================================
   4. USERNAME VALIDATION
================================== */

username.addEventListener("input", function() {

    const value = username.value.trim();

    if (value.length < 3) {

        showError(
            username,
            usernameError,
            "Username must contain at least 3 characters."
        );

    } else {

        showSuccess(username, usernameError);

    }

});


/* ==================================
   5. EMAIL VALIDATION
================================== */

email.addEventListener("input", function() {

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.value.trim())) {

        showError(
            email,
            emailError,
            "Please enter a valid email address."
        );

    } else {

        showSuccess(email, emailError);

    }

});


/* ==================================
   6. PASSWORD VALIDATION
================================== */

password.addEventListener("input", function() {

    const isStrong = checkPasswordRequirements();

    calculatePasswordStrength();

    if (!isStrong) {

        showError(
            password,
            passwordError,
            "Please meet all password requirements."
        );

    } else {

        showSuccess(password, passwordError);

    }

    checkConfirmPassword();

});


/* ==================================
   7. CONFIRM PASSWORD VALIDATION
================================== */

function checkConfirmPassword() {

    if (confirmPassword.value === "") {

        clearValidation(confirmPassword, confirmError);

        return false;

    }

    if (confirmPassword.value !== password.value) {

        showError(
            confirmPassword,
            confirmError,
            "Passwords do not match."
        );

        return false;

    }

    showSuccess(confirmPassword, confirmError);

    return true;

}


confirmPassword.addEventListener("input", function() {

    checkConfirmPassword();

});


/* ==================================
   8. FORM SUBMISSION
================================== */

registrationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    formMessage.textContent = "";
    formMessage.className = "";


    const usernameValid =
        username.value.trim().length >= 3;

    const emailValid =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());

    const passwordValid =
        checkPasswordRequirements();

    const passwordsMatch =
        password.value === confirmPassword.value &&
        confirmPassword.value !== "";


    /* Check username */

    if (!usernameValid) {

        showError(
            username,
            usernameError,
            "Username must contain at least 3 characters."
        );

    } else {

        showSuccess(username, usernameError);

    }


    /* Check email */

    if (!emailValid) {

        showError(
            email,
            emailError,
            "Please enter a valid email address."
        );

    } else {

        showSuccess(email, emailError);

    }


    /* Check password */

    if (!passwordValid) {

        showError(
            password,
            passwordError,
            "Please meet all password requirements."
        );

    } else {

        showSuccess(password, passwordError);

    }


    /* Check confirm password */

    if (!passwordsMatch) {

        showError(
            confirmPassword,
            confirmError,
            "Passwords do not match."
        );

    } else {

        showSuccess(confirmPassword, confirmError);

    }


    /* Final validation */

    if (
        usernameValid &&
        emailValid &&
        passwordValid &&
        passwordsMatch
    ) {

        formMessage.textContent =
            "Registration details validated successfully!";

        formMessage.className = "success-message";

        alert("Registration successful!");

        registrationForm.reset();


        /* Clear validation styles */

        const inputs = [
            username,
            email,
            password,
            confirmPassword
        ];

        const errors = [
            usernameError,
            emailError,
            passwordError,
            confirmError
        ];

        inputs.forEach(function(input, index) {

            clearValidation(input, errors[index]);

        });


        /* Reset password requirement indicators */

        checkPasswordRequirements();

    } else {

        formMessage.textContent =
            "Please check the highlighted fields and try again.";

        formMessage.className = "error-message";

    }

});


function calculatePasswordStrength() {

    const value = password.value;

    let score = 0;

    if (value.length >= 8) score++;

    if (value.length >= 12) score++;

    if (/[A-Z]/.test(value) && /[a-z]/.test(value)) {
        score++;
    }

    if (/[0-9]/.test(value)) score++;

    if (/[^A-Za-z0-9\s]/.test(value)) score++;


    const strengthText = document.getElementById("strength-text");
    const strengthFill = document.getElementById("strength-fill");

    const levels = [
        { name: "Weak", width: "20%", color: "#bd5c50" },
        { name: "Weak", width: "20%", color: "#bd5c50" },
        { name: "Medium", width: "40%", color: "#d69b45" },
        { name: "Medium", width: "60%", color: "#d69b45" },
        { name: "Strong", width: "80%", color: "#557e60" },
        { name: "Very Strong", width: "100%", color: "#36734a" }
    ];

    if (value.length === 0) {

    strengthText.textContent = "Not entered";
    strengthText.style.color = "#858980";

    strengthFill.style.width = "0%";
    strengthFill.style.background = "transparent";

    return;

    }

    const result = levels[score];

    strengthText.textContent = result.name;

    strengthText.style.color = result.color;

    strengthFill.style.width = result.width;

    strengthFill.style.background = result.color;

}

