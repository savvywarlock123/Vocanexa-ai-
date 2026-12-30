// ==========================================
// VOCANEXA AI - MAIN JAVASCRIPT
// Connecting Worlds Through Voice
// ==========================================

// ==========================================
// 1. TRANSLATOR FUNCTIONALITY
// ==========================================

const sourceLanguage = document.getElementById("source-language");
const targetLanguage = document.getElementById("target-language");

const sourceText = document.getElementById("source-text");
const translatedText = document.getElementById("translated-text");

const translateButton = document.getElementById("translate-button");
const clearButton = document.getElementById("clear-text");
const copyButton = document.getElementById("copy-translation");

const translationStatus = document.getElementById("translation-status");

if (
sourceLanguage &&
targetLanguage &&
sourceText &&
translatedText &&
translateButton &&
clearButton &&
copyButton &&
translationStatus
) {

translateButton.addEventListener("click", function () {

    const text = sourceText.value.trim();

    if (!text) {
        translationStatus.textContent =
            "Please enter text to translate.";
        return;
    }

    if (sourceLanguage.value === targetLanguage.value) {
        translationStatus.textContent =
            "Please select two different languages.";
        return;
    }

    translatedText.value = "";

    translationStatus.textContent =
        "AI translation service is not connected yet.";

});


clearButton.addEventListener("click", function () {

    sourceText.value = "";
    translatedText.value = "";

    translationStatus.textContent = "Text cleared.";

});


copyButton.addEventListener("click", async function () {

    const text = translatedText.value.trim();

    if (!text) {
        translationStatus.textContent =
            "There is no translation to copy.";
        return;
    }

    try {

        await navigator.clipboard.writeText(text);

        translationStatus.textContent =
            "Translation copied successfully!";

    } catch (error) {

        translationStatus.textContent =
            "Unable to copy. Please copy manually.";

    }

});

}

// ==========================================
// 2. SIGN IN PASSWORD VISIBILITY
// ==========================================

const loginPassword = document.getElementById("login-password");
const loginToggle = document.getElementById("toggle-password");

if (loginPassword && loginToggle) {

loginToggle.addEventListener("click", function () {

    if (loginPassword.type === "password") {

        loginPassword.type = "text";
        loginToggle.textContent = "Hide";

    } else {

        loginPassword.type = "password";
        loginToggle.textContent = "Show";

    }

});

}

// ==========================================
// 3. SIGN UP PASSWORD VISIBILITY
// ==========================================

const signupToggles = document.querySelectorAll(
".toggle-signup-password"
);

signupToggles.forEach(function (button) {

button.addEventListener("click", function () {

    const targetId = button.dataset.target;
    const passwordInput = document.getElementById(targetId);

    if (!passwordInput) return;

    if (passwordInput.type === "password") {

        passwordInput.type = "text";
        button.textContent = "Hide";

    } else {

        passwordInput.type = "password";
        button.textContent = "Show";

    }

});

});

// ==========================================
// 4. SIGN UP FORM VALIDATION
// ==========================================

const signupForm = document.getElementById("signup-form");

if (signupForm) {

signupForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const password = document.getElementById(
        "signup-password"
    );

    const confirmPassword = document.getElementById(
        "confirm-password"
    );

    const terms = document.getElementById("accept-terms");

    const status = document.getElementById("signup-status");

    if (
        !password ||
        !confirmPassword ||
        !terms ||
        !status
    ) return;

    if (password.value.length < 8) {

        status.textContent =
            "Password must contain at least 8 characters.";

        return;

    }

    if (password.value !== confirmPassword.value) {

        status.textContent =
            "Your passwords do not match.";

        return;

    }

    if (!terms.checked) {

        status.textContent =
            "Please accept the Terms and Conditions.";

        return;

    }

    status.textContent =
        "Your form is valid. Account registration is not connected yet.";

});

}

// ==========================================
// 5. SIGN IN FORM FEEDBACK
// ==========================================

const loginForm = document.getElementById("login-form");

if (loginForm) {

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const status = document.getElementById("login-status");

    if (!status) return;

    status.textContent =
        "Sign In service is not connected yet.";

});

}

// ==========================================
// 6. CONTACT FORM
// ==========================================

const contactForm = document.getElementById("contact-form");

if (contactForm) {

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const subject = document.getElementById("contact-subject").value.trim();
    const message = document.getElementById("contact-message").value.trim();

    const status = document.getElementById("contact-status");

    if (!name || !email || !subject || !message) {

        status.textContent = "Please complete all fields.";
        return;

    }

    const mailSubject = encodeURIComponent(subject);

    const mailBody = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage:\n" + message
    );

    status.textContent =
        "Opening your email application to prepare the message.";

    window.location.href =
        "mailto:mnice9390@gmail.com?subject=" +
        mailSubject +
        "&body=" +
        mailBody;

});

}

// ==========================================
// 7. APPLICATION STATUS
// ==========================================

console.log("VocaNexa AI JavaScript loaded successfully!");
// ==========================================
// 8. FORGOT PASSWORD FORM
// ==========================================

const forgotPasswordForm = document.getElementById(
"forgot-password-form"
);

if (forgotPasswordForm) {

forgotPasswordForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = document.getElementById("reset-email").value.trim();

    const status = document.getElementById("reset-status");

    if (!email) {

        status.textContent = "Please enter your email address.";
        return;

    }

    status.textContent =
        "Password recovery service is not connected yet. Please contact support.";

});

}
