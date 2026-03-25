// Start focus
document.getElementById("start").onclick = () => {
    let time = document.getElementById("time").value;

    if (!time) {
        alert("Enter time!");
        return;
    }

    chrome.storage.local.set({
        focusMode: true,
        timer: parseInt(time),
        startTime: Date.now()
    });
};

// Stop focus
document.getElementById("stop").onclick = () => {
    chrome.storage.local.set({ focusMode: false });
};

// Show score
chrome.storage.local.get(["score"], (data) => {
    let score = data.score || 100;
    document.getElementById("score").innerText = "Score: " + score;
});