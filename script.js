
const welcome = document.getElementById("welcome");
const flowerPage = document.getElementById("flowerPage");
const openBtn = document.getElementById("openBtn");
const backBtn = document.getElementById("backBtn");

const flower = document.querySelector(".flower");
const bloom = document.querySelector(".bloom");
const sparkles = document.getElementById("sparkles");

// Create 12 flower petals
for (let i = 0; i < 12; i++) {
    const petal = document.createElement("div");

    petal.className = "petal";
    petal.style.setProperty("--angle", `${i * 30}deg`);

    bloom.appendChild(petal);
}

// Create floating sparkles
for (let i = 0; i < 35; i++) {
    const star = document.createElement("span");

    star.className = "sparkle";
    star.textContent = Math.random() > 0.5 ? "✦" : "✨";

    star.style.left = Math.random() * 100 + "%";
    star.style.fontSize = 10 + Math.random() * 18 + "px";
    star.style.animationDuration = 5 + Math.random() * 7 + "s";
    star.style.animationDelay = -Math.random() * 10 + "s";

    sparkles.appendChild(star);
}

// Open the flower
openBtn.addEventListener("click", () => {
    welcome.hidden = true;
    flowerPage.hidden = false;
});

// Return to the first page and replay
backBtn.addEventListener("click", () => {
    flowerPage.hidden = true;
    welcome.hidden = false;
});
