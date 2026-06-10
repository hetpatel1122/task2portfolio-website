const themeBtn = document.getElementById("themeBtn");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    if (themeBtn) {
        themeBtn.textContent = "☀️ Light Mode";
    }
}

if (themeBtn) {
    themeBtn.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("theme", "dark");
            themeBtn.textContent = "☀️ Light Mode";
        } else {
            localStorage.setItem("theme", "light");
            themeBtn.textContent = "🌙 Dark Mode";
        }
    });
}