// You can expand this later with more interactions
console.log("Page loaded successfully!");

const animateBox = document.getElementById("animateBox");
animateBox.addEventListener("click", () => {
    animateBox.style.transform = "scale(1.2)";
    setTimeout(() => {
        animateBox.style.transform = "scale(1)";
    }, 300);
});
// JavaScript source code
