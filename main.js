let dyslexiaButton = document.getElementById("dyslexia_but");
let adhdButton = document.getElementById("adhd_but");
let lowVisionButton = document.getElementById("lowVis_but");
let simplifyButton = document.getElementById("simplify_but");
let ttsButton = document.getElementById("tts_but");
//Easy scaling for features and implementing toggles
let features = [dyslexiaButton, adhdButton, lowVisionButton, simplifyButton, ttsButton];
let dysCount = 0;
let adhdCount = 0;
let lowCount = 0;
let simplifyCount = 0;
let ttsCount = 0;
//Button colors
let baseColor = "gray";
let singColor = "pink";
let doubColor = "red";

function setColor(element, count) {
  if (count % 3 == 1) {
    element.style.backgroundColor = singColor;
  } else  if (count % 3 == 2) {
    element.style.backgroundColor = doubColor;
  } else {
    element.style.backgroundColor = baseColor;
  }
}
//Load the corresponding color of the buttons based on presses
chrome.storage.local.get(["dysCount", "adhdCount", "lowCount", "simplifyCount", "ttsCount"], (count) => {
  dysCount = count.dysCount ?? 0;
  adhdCount = count.adhdCount ?? 0;
  lowCount = count.lowCount ?? 0;
  simplifyCount = count.simplifyCount ?? 0;
  ttsCount = count.ttsCount ?? 0;

  setColor(dyslexiaButton, dysCount);
  setColor(adhdButton, adhdCount);
  setColor(lowVisionButton, lowCount);
  setColor(simplifyButton, simplifyCount);
  setColor(ttsButton, ttsCount);
});
//Handles the color scheming for toggles when single and double tapped given button
function toggle(element) {
  let item = element.id.toLowerCase();
  let count = 0;
  element.addEventListener('click', async () => {
    if (item === "dyslexia_but") {
      dysCount++;
      count = dysCount;
    } else if (item === "adhd_but") {
      adhdCount++;
      count = adhdCount;
    }else if (item === "lowvis_but") {
      lowCount++;
      count = lowCount;
    }else if (item === "simplify_but") {
      simplifyCount++;
      count = simplifyCount;
    }else if (item === "tts_but") {
      ttsCount++;
      count = ttsCount;
    }
    chrome.storage.local.set({
      dysCount,
      adhdCount,
      lowCount,
      simplifyCount,
      ttsCount
    })
    setColor(element, count);
  });
}

//adds the toggle functionality to all of the feature buattons
for (let i = 0; i < features.length; i++){
  toggle(features[i]);
}
