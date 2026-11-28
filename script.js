
// Automatically display the current year

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Welcome message in browser console

console.log("Welcome to Shariq's Portfolio!");
