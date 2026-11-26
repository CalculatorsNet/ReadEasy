let dyslexiaButton = document.getElementById("dyslexia_but");
let adhdButton = document.getElementById("adhd_but");
let lowVisionButton = document.getElementById("lowVis_but");
let simplifyButton = document.getElementById("simplify_but");
let ttsButton = document.getElementById("tts_but");
let activateButton = document.getElementById("activate");
let modernButton = document.getElementById("modern");
let classicButton = document.getElementById("classic");
let visionSlider = document.getElementById("vision_slider");
let visionMulitplierLabel = document.getElementById("vision_multiplier");
let visionLabel = document.getElementById("vision_label")
//Easy scaling for features and implementing toggles
let features = [dyslexiaButton, adhdButton, lowVisionButton, simplifyButton, ttsButton];
let dysCount = 0;
let adhdCount = 0;
let lowCount = 0;
let simplifyCount = 0;
let ttsCount = 0;

// UPDATED BY SUYASH: modifying base colors to be more strongly contrasting (all are of the same shade)
let baseColor = "#000037";//black
let singColor = "#00008a"; // medium/dark blue
let doubColor = "#0000ff"; // darkest blue

function setColor(element, count, save) {
  if (count % 3 == 1 && !save) {
    element.style.backgroundColor = singColor;
  } else  if (count % 3 == 2) {
    element.style.backgroundColor = doubColor;
  } else {
    element.style.backgroundColor = baseColor;
  }

  //Show the multiplier for only the lowvision when it is activated permanently or temporarily and hide otherwise
  if (element === lowVisionButton && count % 3 >= 1) {
    visionLabel.style.display = "block";
    visionSlider.style.display = "block";
    visionMulitplierLabel.style.display = "block";
  } else if (element === lowVisionButton) {
    visionLabel.style.display = "none";
    visionSlider.style.display = "none";
    visionMulitplierLabel.style.display = "none";
  }
}
//Load the corresponding color of the buttons based on presses
chrome.storage.local.get(["dysCount", "adhdCount", "lowCount", "simplifyCount", "ttsCount"], (count) => {
//Reset the count and make it the basic normal color if the previous entry was either a temporary or just normal color anyways
  if (count.dysCount % 3 == 2) {
    dysCount = count.dysCount;
  } else {
    dysCount = 0;
  }
  if (count.adhdCount % 3 == 2) {
    adhdCount = count.adhdCount;
  } else {
    adhdCount = 0;
  }
  if (count.lowCount % 3 == 2) {
    lowCount = count.lowCount;
    visionLabel.style.display = "block";
    visionSlider.style.display = "block";
    visionMulitplierLabel.style.display = "block";
  } else {
    lowCount = 0;
    visionLabel.style.display = "none";
    visionSlider.style.display = "none";
    visionMulitplierLabel.style.display = "none";
  }
  if (count.simplifyCount % 3 == 2) {
    simplifyCount = count.simplifyCount;
  } else {
    simplifyCount = 0;
  }
  if (count.ttsCount % 3 == 2) {
    ttsCount = count.ttsCount;
  } else {
    ttsCount = 0;
  }
//Should make it so that the temporary feature is turned off and update the list so that only permanent still show
  activateTheFeatures();
  setColor(dyslexiaButton, dysCount, true);
  setColor(adhdButton, adhdCount, true);
  setColor(lowVisionButton, lowCount, true);
  setColor(simplifyButton, simplifyCount, true);
  setColor(ttsButton, ttsCount, true);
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
    setColor(element, count, false);
  });
}

//adds the toggle functionality to all of the feature buattons
for (let i = 0; i < features.length; i++){
  toggle(features[i]);
}

//Right now this does not remove the ones that are not currently selected
activateButton.addEventListener('click', async () => {
  //stores the features that are currently permanent (clicked twice)
  let permanent = [];
  //permanent and temp together that need to be called
  let activate = [];
  //Check all features to see which should be called and which should also be saved
  if (dysCount%3 === 1) {
    activate.push("dyslexia");
  }
  if (dysCount % 3 === 2) {
    activate.push("dyslexia");
    permanent.push("dyslexia")
  }

  if (adhdCount%3 === 1) {
    activate.push("adhd");
  }
  if (adhdCount % 3 === 2) {
    activate.push("adhd");
    permanent.push("adhd")
  }

  if (lowCount%3 === 1) {
    activate.push("lowVision");
  }
  if (lowCount % 3 === 2) {
    activate.push("lowVision");
    permanent.push("lowVision")
  }

  if (simplifyCount%3 === 1) {
    activate.push("simplify");
  }
  if (simplifyCount % 3 === 2) {
    activate.push("simplify");
    permanent.push("simplify")
  }

  if (ttsCount%3 === 1) {
    activate.push("tts");
  }
  if (ttsCount % 3 === 2) {
    activate.push("tts");
    permanent.push("tts")
  }

  //Send the actual requests to the ocntent.js
  await chrome.storage.local.set({ activatedFeatures: activate, permanentFeatures: permanent });
  //Store the slider multiplier so that when the activate button is pressed it is stored.
  await chrome.storage.local.set({ lowVisionMultiplier: Number(visionSlider.value) });
  chrome.runtime.sendMessage({
    message: "tts"
  });
});

async function activateTheFeatures(){
  //stores the features that are currently permanent (clicked twice)
  let permanent = [];
  //permanent and temp together that need to be called
  let activate = [];
  //Check all features to see which should be called and which should also be saved
  if (dysCount%3 === 1) {
    activate.push("dyslexia");
  }
  if (dysCount % 3 === 2) {
    activate.push("dyslexia");
    permanent.push("dyslexia")
  }

  if (adhdCount%3 === 1) {
    activate.push("adhd");
  }
  if (adhdCount % 3 === 2) {
    activate.push("adhd");
    permanent.push("adhd")
  }

  if (lowCount%3 === 1) {
    activate.push("lowVision");
  }
  if (lowCount % 3 === 2) {
    activate.push("lowVision");
    permanent.push("lowVision")
  }

  if (simplifyCount%3 === 1) {
    activate.push("simplify");
  }
  if (simplifyCount % 3 === 2) {
    activate.push("simplify");
    permanent.push("simplify")
  }

  if (ttsCount%3 === 1) {
    activate.push("tts");
  }
  if (ttsCount % 3 === 2) {
    activate.push("tts");
    permanent.push("tts")
  }

  //Send the actual requests to the ocntent.js
  await chrome.storage.local.set({ activatedFeatures: activate, permanentFeatures: permanent });
  //Store the slider multiplier so that when the activate button is pressed it is stored.
  await chrome.storage.local.set({ lowVisionMultiplier: Number(visionSlider.value)});
}

//Keeps track of which style is in use currently
function setPopMode(mode) {
  //Deletes the class
  document.body.classList.remove("classic", "modern");

  // to update the button. the current version gets greater bolding than the other version.
  if (mode === "modern") {
    modernButton.style.fontWeight = "bold";
    classicButton.style.fontWeight = "250";
  } else {
    classicButton.style.fontWeight = "bold";
    modernButton.style.fontWeight = "250";
  }

  //Applies the correct style class to body
  document.body.classList.add(mode);
  chrome.storage.local.set({ popMode: mode });
}

modernButton.addEventListener('click', async () => {
  setPopMode("modern");
});

classicButton.addEventListener('click', async () => {
  setPopMode("classic");
})

//Save the state of the style effects
chrome.storage.local.get(["popMode"], (data) => {
  if (data.popMode === "modern") {
    setPopMode("modern");
  } else {
    setPopMode("classic");
  }
});



// SETTINGS PAGE SETUP - done by svaki
const settingsButton = document.getElementById("settings");                 // button to open settings
const closeDrawerButton = document.getElementById("close-drawer-button");   // button to close drawer (the 'x')
const drawer = document.getElementById("settings-drawer");                  // the drawer (the whole aside)
const backdrop = document.getElementById("drawer-backdrop");                // the backdrop to gray out the rest of the screen
// modernButton and classicButton are defined at the start :)

// function to set drawer open
function setDrawerOpen (isOpen) {
  drawer.classList.toggle("is-open", isOpen);
  backdrop.hidden = !isOpen;
  settingsButton.setAttribute("aria-expanded", String(isOpen));
}

settingsButton.addEventListener("click", () => setDrawerOpen(true));
closeDrawerButton.addEventListener("click", () => setDrawerOpen(false));
// you can also close by hitting the backdrop
backdrop.addEventListener("click", () => setDrawerOpen(false));

//Get the value for the vision multiplier visionSlider
visionSlider.addEventListener('change', async () => {
  visionMulitplierLabel.textContent = visionSlider.value;
})

// extension multiplier: extension_multiplier
let extensionSlider = document.getElementById("extension_slider");
let extensionMultiplierLabel = document.getElementById("extension_multiplier");
const originalFontSizes = new WeakMap();

// function to multiply all extension sizes :)
function extensionMultiplier (extFontMult) {
  const mult = Number(extFontMult);

  if (!Number.isFinite(mult) || mult <= 0) return;

  document.querySelectorAll("body *").forEach((el) => {
    if (!originalFontSizes.has(el)) {
      const computedSize = parseFloat(getComputedStyle(el).fontSize);
      if (Number.isFinite(computedSize)) {
        originalFontSizes.set(el, computedSize);
      }
    }

    const baseSize = originalFontSizes.get(el);
    if (baseSize !== undefined) {
      el.style.fontSize = `${baseSize * mult}px`;
    }
  });
}

// This version doesn't save to chrome local storage.
/* extensionSlider.addEventListener('change', async () => {
  const mult = Number(extensionSlider.value);
  extensionMultiplierLabel.textContent = mult;
  extensionMultiplier(mult);
}) */

let adhdOpacitySlider = document.getElementById("adhd_opacity_slider");
let adhdOpacityLabel = document.getElementById("adhd_opacity_multiplier");
let adhdGapSlider = document.getElementById("adhd_gap_slider");
let adhdGapLabel = document.getElementById("adhd_gap_multiplier");
adhdGapSlider.addEventListener("change", () => {
  const height = Number(adhdGapSlider.value);
  adhdGapLabel.textContent = height;
  chrome.storage.local.set({ adhdGap: height });
});
adhdOpacitySlider.addEventListener("change", () => {
  const opacity = Number(adhdOpacitySlider.value);
  adhdOpacityLabel.textContent = opacity;
  chrome.storage.local.set({ adhdOpacity: opacity });
});
// save and apply slider value when changed
extensionSlider.addEventListener("change", () => {
  const mult = Number(extensionSlider.value);
  extensionMultiplierLabel.textContent = mult;
  extensionMultiplier(mult);
  chrome.storage.local.set({extensionMultiplier: mult});
})

// restore the saved slider value when the popup opens
chrome.storage.local.get(["extensionMultiplier", "adhdOpacity", "adhdGap"], (data) => {
  if (data.extensionMultiplier !== undefined) {
    const mult = Number(data.extensionMultiplier);
    extensionSlider.value = mult;
    extensionMultiplierLabel.textContent = mult;
    extensionMultiplier(mult);
  }

  //Save the opacity and load it back wqhen extension opens agian
  if (data.adhdOpacity !== undefined) {
    const opacity = Number(data.adhdOpacity);
    adhdOpacitySlider.value = opacity;
     adhdOpacityLabel.textContent = opacity;
  }

  if (data.adhdGap !== undefined) {
    const height = Number(data.adhdGap);
    adhdGapSlider.value = height;
    adhdGapLabel.textContent = height;
  }
})
