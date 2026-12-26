const hearts = ["❤️", "💕", "💗", "💖", "💘"];

function createHeart() {
    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML =
        hearts[Math.floor(Math.random() * hearts.length)];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.animationDuration =
        (Math.random() * 3 + 4) + "s";

    heart.style.fontSize =
        (Math.random() * 20 + 15) + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 7000);
}

setInterval(createHeart, 500);

// Allow only one song to play at a time

const audioPlayers = document.querySelectorAll("audio");

audioPlayers.forEach(player => {
    player.addEventListener("play", () => {
        audioPlayers.forEach(otherPlayer => {
            if (otherPlayer !== player) {
                otherPlayer.pause();
            }
        });
    });
});
