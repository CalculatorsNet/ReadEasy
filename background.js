let apiKey = "AQ.Ab8RN6JH9bujOC_RqJHBLHsUJKbfnsr6wasqxlgWDWd1fTzmoQ"

//getting values from storage
chrome.storage.local.get(["dysCount", "adhdCount", "lowCount", "simplifyCount", "ttsCount"], (count) => {
    console.log(count);
});

//work in progress activate request contact
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    console.log("activate clicked", request);
    //tabs object handling
    chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
        chrome.tabs.sendMessage(tabs[0].id, {message: "applyingFeatures"});
    }) 
    
    chrome.storage.local.set({"dysCount": request.dysCount, "adhdCount": request.adhdCount, "lowCount": request.lowCount, "simplifyCount": request.simplifyCount, "ttsCount": request.ttsCount}) 

});

//switching to gemini api i got bored of this part

chrome.scripting.executeScript({target: {tabId: tabs[0].id}, files: ["content.js"]}, () => {
    console.log("successful");
});

