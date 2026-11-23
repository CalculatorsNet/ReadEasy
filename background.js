const apiKey = "will add later for testing" //move to env variable later
let sentenceTest = "if I can see how this this operates on multiple levels, evidence dictates that conceptual understanding is required to fully comprehend the implications of this statement"
const url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key="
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


async function simplifyText(text) {

    const response = await fetch(url + apiKey, {
            method: "POST",
            headers:
            {
                "Content-Type": "application/json",
                "x-goog-api-key": apiKey  
            }
        }
    );
    const data = await response.json();
    console.log(data);
}