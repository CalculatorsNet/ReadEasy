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

    if (count % 3 == 1) {
      element.style.backgroundColor = singColor;
    } else     if (count % 3 == 2) {
      element.style.backgroundColor = doubColor;
    } else {
      element.style.backgroundColor = baseColor;
    }
  });
}

//adds the toggle functionality to all of the feature buattons
for (let i = 0; i < features.length; i++){
  toggle(features[i]);
}
