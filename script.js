
const password = document.getElementById("password");
const result = document.getElementById("result");
const bar = document.getElementById("bar");
const suggestion = document.getElementById("suggestion");

const toggle = document.getElementById("toggle");

// Show and hide password
toggle.addEventListener("click", function () {
    if (password.type === "password") {
        password.type = "text";
        toggle.textContent = "Hide";
    } else {
        password.type = "password";
        toggle.textContent = "Show";
    }
});

// Check password strength
password.addEventListener("input", function () {

    let value = password.value;
    let score = 0;

    const checks = {
        length: value.length >= 8,
        upper: /[A-Z]/.test(value),
        lower: /[a-z]/.test(value),
        number: /[0-9]/.test(value),
        special: /[^A-Za-z0-9]/.test(value)
    };

    for (let key in checks) {
        let item = document.getElementById(key);

        if (checks[key]) {
            score++;
            item.textContent = "✅ " + item.textContent.slice(2);
        } else {
            item.textContent = "❌ " + item.textContent.slice(2);
        }
    }

    if (value.length === 0) {
        result.textContent = "Strength: Not checked";
        bar.style.width = "0%";
        suggestion.textContent = "";
    }
    else if (score <= 2) {
        result.textContent = "Strength: Weak";
        bar.style.width = "25%";
        bar.style.background = "red";
        suggestion.textContent =
            "Add more characters and different character types.";
    }
    else if (score <= 4) {
        result.textContent = "Strength: Medium";
        bar.style.width = "60%";
        bar.style.background = "orange";
        suggestion.textContent =
            "Try making your password longer and more varied.";
    }
    else {
        result.textContent = "Strength: Strong";
        bar.style.width = "100%";
        bar.style.background = "green";
        suggestion.textContent =
            "Good! All five basic requirements are satisfied.";
    }
});
