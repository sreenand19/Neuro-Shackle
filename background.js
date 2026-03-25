chrome.runtime.onInstalled.addListener(() => {
    console.log("FocusMate Ultimate Installed");
});

chrome.runtime.onStartup.addListener(() => {
    chrome.storage.local.set({ focusMode: false });
});