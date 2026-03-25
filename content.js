chrome.storage.local.get(["focusMode", "timer", "startTime", "score"], (data) => {

    if (!data.focusMode) return;

    let totalTime = data.timer || 10;
    let startTime = data.startTime || Date.now();

    let quotes = [
        "Stay focused 💪",
        "Success needs discipline 🚀",
        "Don't quit now 🔥"
    ];

    let overlay = document.createElement("div");
    overlay.id = "timer-box";

    overlay.innerHTML = `
        <p>🧠 Focus Mode</p>
        <h2 id="timer">...</h2>
    `;

    document.body.appendChild(overlay);

    let interval = setInterval(() => {

        let elapsed = Math.floor((Date.now() - startTime) / 1000);
        let remaining = totalTime - elapsed;

        document.getElementById("timer").innerText = remaining + "s";

        if (remaining <= 0) {
            clearInterval(interval);

            // 🔊 sound
            new Audio("https://www.soundjay.com/buttons/beep-01a.mp3").play();

            // 📊 reduce score
            let score = data.score || 100;
            score -= 10;
            chrome.storage.local.set({ score: score });

            let randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

            // 🚫 block screen
            let block = document.createElement("div");
            block.id = "block-screen";

            block.innerHTML = `
                <h1>🚫 Time's Up!</h1>
                <p>${randomQuote}</p>
                <p>Score: ${score}</p>
            `;

            document.body.appendChild(block);
        }

    }, 1000);

});