console.log("Portfolio Website Loaded Successfully");

document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function() {
        console.log("Navigated to: " + this.textContent);
    });
});