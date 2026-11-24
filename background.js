const apiKey = "AQ.Ab8RN6JH9bujOC_RqJHBLHsUJKbfnsr6wasqxlgWDWd1fTzmoQ" //move to env variable later
//delete for after testing
let sentenceTest = "Despite the fact that the company had experienced a significant decline in its overall profit margins over the course of the previous fiscal year, the board of directors ultimately made the decision to approve a substantial bonus package for all executive-level employees."
const url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent"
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

    const response = await fetch(url, {
            method: "POST",
            headers:
            {
                "Content-Type": "application/json",
                "x-goog-api-key": apiKey  
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{text: "describe the following text in 1 simple and short way: " + text}]
                }]
            })
        }
    );
    const data = await response.json();
    const gemini_response = data.candidates[0]?.content.parts?.[0].text; 
    console.log("simplified text: ", gemini_response)
}

simplifyText(sentenceTest);