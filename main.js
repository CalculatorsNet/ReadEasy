let dyslexiaButton = document.getElementById("dyslexia_but");
let adhdButton = document.getElementById("adhd_but");
let lowVisionButton = document.getElementById("lowVis_but");
let simplifyButton = document.getElementById("simplify_but");
let ttsButton = document.getElementById("tts_but");
//Easy scaling for features and implementing toggles
let features = [dyslexiaButton, adhdButton, lowVisionButton, simplifyButton, ttsButton];

//Handles the color scheming for toggles when single and double tapped given button
function toggle(element) {
  element.addEventListener('click', async () => {
    element.style.backgroundColor = "red";
  });
}

//adds the toggle functionality to all of the feature buattons
for (let i = 0; i < features.length; i++){
  toggle(features[i]);
}
